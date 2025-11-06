import { Component, OnInit, ViewChild, Injectable, ElementRef, AfterViewInit } from '@angular/core';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';

import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import * as wjcGrid from '@grapecity/wijmo.grid';
import * as wjcCore from '@grapecity/wijmo';

import { ObjectUtil, PipeUtil } from 'cmm-lib';
import { ArrayUtil } from 'cmm-lib';
import { DateUtil } from 'cmm-lib';
import { StringUtil } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { WijmoUtil } from 'cmm-lib';
import { PageHeaderVo } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { FileVo } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
import { CmmFileService } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { CmmFileMultiUploadComponent } from 'cmm-lib';
import { CmmPagingComponent } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';

import { LoginUserInfoVo } from '../../../../cmm/model/login-user-info-vo';
import { CmmLoginService } from '../../../../cmm/services/cmm-login.service';
import { PotPtmtSrrmVo } from '../model/pot-ptmt-srrm-vo';
import { PotPtmtSrrmService } from '../service/pot-ptmt-srrm.service';

@Injectable()
export class PotPtmt0209005ResolveService {
  constructor(
    private comCodeService: CmmCodeService
  ){}
  public codeSet = 'COM_0016, COM_0033, POT_0003';
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot){
    return this.comCodeService.setCodeList(this.codeSet);
  }
}

/**
 * 자료실관리
 *
 * jsj
 */
@Component({
  selector: 'pot-ptmt0209005',
  templateUrl: './pot-ptmt0209005.component.html',
  styleUrls: ['./pot-ptmt0209005.component.css']
})
export class PotPtmt0209005Component extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;

  public searchVo: PotPtmtSrrmVo = new PotPtmtSrrmVo();
  public searchForm: FormGroup;
  public searchRange: Array<string>;

  public detlVo: PotPtmtSrrmVo = new PotPtmtSrrmVo();
  public detlForm: FormGroup;

  public gridList: wjcCore.CollectionView;

  public loginUserInfoVo: LoginUserInfoVo;
  public isRegist = false; // 등록준비상태
  public detlEdit = false; // 상세영역 수정상태
  
  @ViewChild('paging') private paging: CmmPagingComponent;
  @ViewChild('fileUploader') uploader: CmmFileMultiUploadComponent;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmLoginService: CmmLoginService,
    private cmmFileService: CmmFileService,
    private potPtmtSrrmService: PotPtmtSrrmService,
    public  elRef: ElementRef
  ) {
    super(elRef);
    this.loginUserInfoVo = this.cmmLoginService.loginUserInfoVo;
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  /**
   * 초기값 설정
   */
  ngOnInit() {
    this.pageHeader.title = 'T_SRRM_MGMT';
    this.pageHeader.scrnId = this.scrnId;

    this.searchForm = this.formUtil.getFormGroup(this.searchVo, this.searchVo.searchValid);
    this.detlForm = this.formUtil.getFormGroup(this.detlVo, this.detlVo.inputValid);
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_Reset(); // 검색조건 초기화
    });
  }

  /**
   * 그리드 초기화
   */
  public event_initGrid(flexGrid: WjFlexGrid){
    const gridLayout = [
      {header: 'L_NO',           binding: 'drnum',         width: 60,    align: 'center'},
      {header: 'L_DTA_TP',       binding: 'srrmTpCd',      width: '*',   align: 'center', dataMap: WijmoUtil.buildDataMap('POT_0003')},
      {header: 'L_TTLE',         binding: 'srrmTtle',      width: '2*',  align: 'left'  },
      {header: 'L_ATCH',         binding: 'atchFileNm',    width: '2*',  align: 'left'  },
      {header: 'L_MDPN',         binding: 'mdpnNm',        width: '*',   align: 'left'  },
      {header: 'L_MAKE_DTTM',    binding: 'makeDttm',      width: 140,   align: 'center'}
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
    flexGrid.itemFormatter = this.flexGrid_itemFormatter;
  }

  private flexGrid_itemFormatter(p: wjcGrid.GridPanel, r: number, c: number, cell: HTMLElement) {
    if(p.cellType === wjcGrid.CellType.Cell){ // regular cells
      const cellValue = p.getCellData(r, c, false);
      const binding = p.columns[c].binding;
      switch (binding){
        case 'makeDttm' :
          cell.textContent = PipeUtil.timestamp(cellValue);
          break;
        default :
          break;
      }
    }
  }

  /**
   * 조회영역 초기화
   */
  public click_Reset(){
    this.searchVo = new PotPtmtSrrmVo();
    this.searchVo.searchKeywordFrom = DateUtil.getToday(-7);
    this.searchVo.searchKeywordTo = DateUtil.getToday();
    this.searchRange = [this.searchVo.searchKeywordFrom, this.searchVo.searchKeywordTo];

    this.gridList = new wjcCore.CollectionView<any>([]);
    this.paging.init();
    this.detlVo = new PotPtmtSrrmVo();
    this.uploader.setDownloader([]);

    this.isRegist = false;
    this.detlEdit = false;
  }

  /**
   * 목록 조회
   */
  public click_Search(){
    const validResult = this.formUtil.formValidMessage(this.searchForm, this.searchVo);
    if(validResult === 'true'){ // Form Validation
      this.potPtmtSrrmService_selectSrrmList(0); // 목록 조회
    }else{
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * 자료실 관리 조회 목록
   */
  public potPtmtSrrmService_selectSrrmList(pageIndex: number){
    this.searchVo.pageIndex = pageIndex;
    this.potPtmtSrrmService.selectSrrmList(this.searchVo).subscribe(res => {
      if(ArrayUtil.isNotEmpty(res.resultList)){
        this.gridList = new wjcCore.CollectionView(res.resultList);
        this.paging.pagingInfo = res.paginationInfo;
      }else{
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.gridList = new wjcCore.CollectionView<any>([]);
        this.paging.init();
      }
      this.gridList.currentPosition = -1;
      this.detlVo = new PotPtmtSrrmVo();
      this.uploader.setDownloader([]);
      this.isRegist = false;
      this.detlEdit = false;
    });
  }

  /**
   * PagingInfo Change Event
   */
  public event_changedPagingInfo(pagingInfo: PaginationInfoVo){
    this.formUtil.pagingToVo(this.searchVo, pagingInfo); // 페이지정보 SearchVo에 세팅
    if(pagingInfo.totalRecordCount > 0){ 
      this.potPtmtSrrmService_selectSrrmList(this.searchVo.pageIndex); // 목록 재조회
    }
  }

  /**
   * Grid Select Event
   */
  public event_selectGrid(value: any){
    this.isRegist = false;
    if(value.row >= 0){
      this.detlVo = ObjectUtil.copy(this.gridList.currentItem);
      this.selectFileInfo();
      this.detlEdit = true;
    }
  }

  /**
   * 신규 버튼
   */
  public click_New(){
    this.detlVo = new PotPtmtSrrmVo(); // 입력폼 초기화
    this.detlVo.mdpnId = this.loginUserInfoVo.userId;
    this.detlVo.mdpnNm = this.loginUserInfoVo.userNm;
    this.detlVo.makeDttm = '';
    this.uploader.setDownloader([]);

    this.isRegist = true; // 버튼활성화여부 처리
    this.detlEdit = true;
  }

  /**
   * 등록
   */
  public click_Regist(){
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if(validResult === 'true'){ 
      this.detlVo.fileList = this.uploader.uploadedFilesObj;
      this.potPtmtSrrmService.insertUseinfoSrrm(this.detlVo).subscribe(res => {
        this.formUtil.toastrMessage('info', 'msg.00084', 'T_INFO');
        this.potPtmtSrrmService_selectSrrmList(0); // 목록 재조회
      });
    }else{ // 이상이 있는 경우
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * 수정
   */
  public click_Update(){
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if(validResult === 'true'){
      this.detlVo.fileList = this.uploader.uploadedFilesObj;
      this.potPtmtSrrmService.updateUseinfoSrrm(this.detlVo).subscribe(res => {
        this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
        this.potPtmtSrrmService_selectSrrmList(0); // 첫번째 페이지 조회
      });
    }else{ // 이상이 있는 경우
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * 삭제
   */
  public click_Delete(){
    this.formUtil.confirmMessage((confirmResult)=>{ 
      if(confirmResult){ 
        let validResult = false;
        if(this.detlVo.srrmSrno){
          validResult = true;
        }
        if(validResult){
          this.potPtmtSrrmService.deleteUseinfoSrrm(this.detlVo).subscribe(res => {
            this.formUtil.modalMessage('info', 'msg.00086', 'T_INFO');
            this.potPtmtSrrmService_selectSrrmList(0); // 첫번째 페이지 조회
          });
        }else{ // 이상이 있는 경우
          this.formUtil.modalMessage('warning', 'msg.00087', 'T_WARN');
        }
      }
    }, 'msg.00004', 'L_CFRM');
  }

  /**
   * 이력정보 표시
   */
  public click_History(){
    this.formUtil.showHistory(this.detlVo);
  }

  /**
   * 첨부파일 조회
   */
  private selectFileInfo() {
    const fileList = [];
    if (this.detlVo.atchFileId) {
      this.cmmFileService.selectFiles(this.detlVo.atchFileId).subscribe(res => {
        const resItems = res.result;
        for (const item of resItems) {
          const fileVo = <FileVo>item;
          fileList.push(fileVo);
        }
        this.uploader.setDownloader(fileList);
      });
    }else {
      this.uploader.setDownloader(fileList);
    }
  }

  /**
   * 등록일자 조회
   */
  public event_changedRange(value){
    this.searchVo.searchKeywordFrom = value[0];
    this.searchVo.searchKeywordTo = value[1];
  }

}
