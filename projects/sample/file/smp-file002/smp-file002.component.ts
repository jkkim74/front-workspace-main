import { Component, Injectable, OnInit, AfterViewInit, ViewChild, ElementRef } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';

import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';

import { ObjectUtil } from 'cmm-lib';
import { ArrayUtil } from 'cmm-lib';
import { DateUtil } from 'cmm-lib';
import { StringUtil } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { WijmoUtil } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { PageHeaderVo } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { CmmCodeVo } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { CmmPagingComponent } from 'cmm-lib';
import { CmmWjFlexGridComponent } from 'cmm-lib';
import { FileVo } from 'cmm-lib';
import { CmmFileMultiUploadComponent } from 'cmm-lib';
import { CmmFileService } from 'cmm-lib';

@Injectable()
export class SmpFile002ResolveService {
  constructor(
    private cmmCodeService: CmmCodeService
  ) { }

  public codeSet = 'COM_0016, COM_0022';
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return this.cmmCodeService.setCodeList(this.codeSet);
  }
}

/**
 * 다건파일 업로드
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'smp-file002',
  templateUrl: './smp-file002.component.html',
  styleUrls: ['./smp-file002.component.css']
})
export class SmpFile002Component extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;
  
  /** VO, FROM */
  public searchVo: CmmCodeVo = new CmmCodeVo();
  public searchForm!: FormGroup;
  public detlVo: CmmCodeVo = new CmmCodeVo();
  public detlForm!: FormGroup;

  /** Grid List */
  public gridList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  /** Search Range */
  public searchRange: Array<string> = [];
  
  /** General Variable */
  public isRegist = false; // 등록준비상태
  public detlEdit = false; // 상세영역 수정상태
  
  @ViewChild('paging') private paging!: CmmPagingComponent;
  @ViewChild('fileUploader') uploader!: CmmFileMultiUploadComponent;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmCodeService: CmmCodeService,
    public  cmmFileService: CmmFileService,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  /**
   * Screen Initialize : 초기값 설정
   */
  ngOnInit(): void {
    this.pageHeader.title = 'MultiFile Upload';
    this.pageHeader.scrnId = this.scrnId;
    this.pageHeader.pageGuide = [
      
    ];

    // FormGroup 생성시 validation Rule을 지정한다.
    this.searchForm = this.formUtil.getFormGroup(this.searchVo, this.searchVo.searchValid);
    this.detlForm = this.formUtil.getFormGroup(this.detlVo, this.detlVo.inputValid);
  }

  ngAfterViewInit(): void {
    this.uploader.uploader.evtSuccessItem.subscribe(e=>{
      console.log(`fileCnt=${this.uploader.getCurrentFileCnt()}`);
    });

    // this.uploader.uploader.evtRemoveItem.subscribe(e=>{
    //   console.log(`cnt=${this.uploader.getCurrentFileCnt()}`);
    // });

    setTimeout(()=>{
      this.click_Reset();
    });
  }

  /**
   * Search Form Initialize : 조회영역 초기화
   */
  public click_Reset(){
    this.searchVo.comnCd = '';
    this.searchVo.comnCdNm = '';
    this.searchVo.useYn = 'Y';
    this.searchVo.searchKeywordFrom = DateUtil.getToday(-7);
    this.searchVo.searchKeywordTo = DateUtil.getToday();
    this.searchRange = [this.searchVo.searchKeywordFrom, this.searchVo.searchKeywordTo];

    this.gridList = new wjcCore.CollectionView<any>([]); // 목록 비우기
    this.detlVo = new CmmCodeVo(); // 상세영역 지우기
    this.paging.init();

    this.isRegist = false;
    this.detlEdit = false;
    this.uploader.setDownloader([]);
  }

  /**
   * grid Initialize : 그리드 초기화
   */
  public event_initGrid(flexGrid: CmmWjFlexGridComponent){
    const gridLayout = [
      {header: 'L_COMN_CD_ID',    binding: 'comnCd',       width: '*', minWidth: 100, align: 'center'},
      {header: 'L_COMN_CD_NM',    binding: 'comnCdNm',     width: '*'},
      {header: 'L_COMN_CD_DESC',  binding: 'cdDesc',       width: '2*'},
      {header: 'L_BSOP_CLSF_CD',  binding: 'bsopClsfCd',   width: '*', align: 'center', dataMap: WijmoUtil.buildDataMap('COM_0022')},
      {header: 'L_UPR_COMN_CD',   binding: 'uprComnCd',    width: '*', align: 'center'},
      {header: 'L_XTRN_OFR_YN',   binding: 'xtrnOfrYn',    width: '*', align: 'center', dataMap: WijmoUtil.buildDataMap('COM_0016')},
      {header: '*L_USE_YN!(%)',   binding: 'useYn',        width: '*', align: 'center', dataMap: WijmoUtil.buildDataMap('COM_0016')},
      {header: 'L_REGST',         binding: 'frstRegstId',  width: '*', align: 'center'},
      {header: 'L_RGSR_DT',       binding: 'frstRgsrDttm', width: '*', align: 'center'}
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
  }

  /**
   * SearchRange Change Event : 범위달력 처리 이벤트
   */
  public event_changedRange(value: Array<string>): void{
    this.searchVo.searchKeywordFrom = value[0];
    this.searchVo.searchKeywordTo = value[1];
  }

  /**
   * Search Form Send : 목록 조회
   */
  public click_Search(){
    const validResult = this.formUtil.formValidMessage(this.searchForm, this.searchVo);
    if(validResult === 'true'){ // Form Validation 결과 이상이 없는 경우
      this.cmmCodeService_selectListCode(0); // 목록 조회
    }else{ // 이상이 있는 경우
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * cmmCodeService.selectListCode
   */
  public cmmCodeService_selectListCode(pageIndex: number){
    this.searchVo.pageIndex = pageIndex;
    this.cmmCodeService.selectListCode(this.searchVo).subscribe(res => {
      if(ArrayUtil.isNotEmpty(res.resultList)){
        this.gridList = new wjcCore.CollectionView(res.resultList);
        this.paging.pagingInfo = res.paginationInfo;
      }else{
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.gridList = new wjcCore.CollectionView<any>([]);
        this.paging.init();
      }
      this.gridList.currentPosition = -1;
      this.detlVo = new CmmCodeVo();
      this.isRegist = false;
      this.detlEdit = false;
      this.uploader.setDownloader([]);
    });
  }

  /**
   * PagingInfo Change Event
   */
  public event_changedPagingInfo(pagingInfo: PaginationInfoVo){
    this.formUtil.pagingToVo(this.searchVo, pagingInfo);
    if(pagingInfo.totalRecordCount > 0){
      this.cmmCodeService_selectListCode(this.searchVo.pageIndex);
    }
  }

  /**
   * Grid Select Event
   */
  public event_selectGrid(event: wjcGrid.CellRangeEventArgs){
    this.isRegist = false;
    if(event.row >= 0){
      this.detlEdit = true;
      this.detlVo = ObjectUtil.copy(this.gridList.currentItem);
      this.selectFileInfo();
    }
  }

  /**
   * [New]Button 처리 : 등록작업 준비
   */
  public click_New(){
    this.detlVo = new CmmCodeVo();
    this.detlVo.useYn = 'Y';
    this.isRegist = true;
    this.detlEdit = true;
    this.uploader.setDownloader([]);
  }

  /**
   * [Regist]Button 처리 : cmmCodeService.insertCode 호출
   */
  public click_Regist(){
    if(!this.detlVo.comnCd.startsWith('TEST')){
      this.formUtil.modalMessage('warning', 'TEST코드만 처리 가능', 'T_WARN');
      return;
    }

    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if(validResult === 'true'){
      if(this.uploader.isEmpty()){
        this.formUtil.modalMessage('warning', '파일은 필수입력입니다.', 'T_WARN');
      }else{
        this.detlVo.fileList = this.uploader.uploadedFilesObj; // 파일정보 세팅
      }
      this.cmmCodeService.insertCode(this.detlVo).subscribe(res => {
        this.formUtil.toastrMessage('info', 'msg.00084', 'T_INFO');
        this.cmmCodeService_selectListCode(0); // 첫번째 페이지 조회
      });
    }else{ // 이상이 있는 경우
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * [Update]Button 처리 : cmmCodeService.updateCode 호출
   */
  public click_Update(){
    if(!this.detlVo.comnCd.startsWith('TEST')){
      this.formUtil.modalMessage('warning', 'TEST코드만 처리 가능', 'T_WARN');
      return;
    }

    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if(validResult === 'true'){
      this.detlVo.fileList = this.uploader.uploadedFilesObj;
      this.cmmCodeService.updateCode(this.detlVo).subscribe(res => {
        this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
        this.cmmCodeService_selectListCode(0); // 첫번째 페이지 조회
      });
    }else{ // 이상이 있는 경우
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * [Delete]Button 처리 : cmmCodeService.deleteCode 호출
   */
  public click_Delete(){
    if(!this.detlVo.comnCd.startsWith('TEST')){
      this.formUtil.modalMessage('warning', 'TEST코드만 처리 가능', 'T_WARN');
      return;
    }
    
    this.formUtil.confirmMessage((confirmResult)=>{ 
      if(confirmResult){ // 확인버튼 클릭의 경우
        let validResult = false;
        if(StringUtil.isNotBlank(this.detlVo.comnCd)){
          validResult = true;
        }
        if(validResult){ // Validation 결과 이상이 없는 경우
          this.cmmCodeService.deleteCode(this.detlVo).subscribe(res => {
            this.formUtil.modalMessage('info', 'msg.00086', 'T_INFO');
            this.cmmCodeService_selectListCode(0); // 첫번째 페이지 조회
          });
        }else{ // 이상이 있는 경우
          this.formUtil.modalMessage('warning', 'msg.00087', 'T_WARN');
        }
      }
    }, 'msg.00004', 'L_CFRM');
  }

  /**
   * History icon 클릭시 이력정보 표시
   */
  public click_History(){
    this.formUtil.showHistory(this.detlVo);
  }

  private selectFileInfo() {
    const fileList: Array<FileVo> = [];
    if (this.detlVo.atchFileId !== '') {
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

}
