import { Component, OnInit, ViewChild, Injectable, ElementRef, AfterViewInit } from '@angular/core';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { BsModalService } from 'ngx-bootstrap/modal';

import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';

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
import { PotPtmtNtarScmiVo } from '../model/pot-ptmt-ntar-scmi-vo';
import { PotPtmtNtarService } from '../service/pot-ptmt-ntar.service';
import { PotPtmtNtarVo } from '../model/pot-ptmt-ntar-vo';

@Injectable()
export class PotPtmt0209003ResolveService{
  constructor(
    private comCodeService: CmmCodeService
  ){}

  public codeSet = 'COM_0033';
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot){
    return this.comCodeService.setCodeList(this.codeSet);
  }
}

/**
 * 게시판 관리
 *
 * jsj
 */
@Component({
  selector: 'pot-ptmt0209003',
  templateUrl: './pot-ptmt0209003.component.html',
  styleUrls: ['./pot-ptmt0209003.component.css']
})
export class PotPtmt0209003Component extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;
  
  public searchVo: PotPtmtNtarVo = new PotPtmtNtarVo();
  public searchForm: FormGroup;
  public searchRange: Array<string>;

  public detlVo: PotPtmtNtarVo = new PotPtmtNtarVo();
  public detlForm: FormGroup;

  public scmiVo: PotPtmtNtarScmiVo = new PotPtmtNtarScmiVo();
  public scmiForm: FormGroup;

  public gridList: wjcCore.CollectionView;

  public popupRef: BsModalRef;
  public loginUserInfoVo: LoginUserInfoVo;
  public cmmnManagerYn = false; // 커뮤니티관리자 여부

  @ViewChild('paging') private paging: CmmPagingComponent;
  @ViewChild('fileUploader') uploader: CmmFileMultiUploadComponent;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmLoginService: CmmLoginService,
    private cmmCodeService: CmmCodeService,
    private cmmFileService: CmmFileService,
    private potPtmtNtarService: PotPtmtNtarService,
    public  elRef: ElementRef
  ) {
    super(elRef);
    this.loginUserInfoVo = this.cmmLoginService.loginUserInfoVo;
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.pageHeader.title = 'T_BBS_MGMT';
    this.pageHeader.scrnId = this.scrnId;

    this.searchForm = this.formUtil.getFormGroup(this.searchVo, this.searchVo.searchValid);
    this.detlForm = this.formUtil.getFormGroup(this.detlVo, this.detlVo.inputValid);

    const roleId = this.cmmCodeService.getParam('P_ROLE_ID_CMMN_OPTR');
    if(ArrayUtil.findBy(this.loginUserInfoVo.roleList, 'roleId', roleId)){ // 커뮤니티 관리자
      this.cmmnManagerYn = true;
    }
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
      {header: 'L_NO',          binding: 'drnum',         width: 50,    align: 'center'},
      {header: 'L_APP_CLSF_CD', binding: 'appClsfCd',     width: '*',   align: 'center', dataMap: WijmoUtil.buildDataMap('COM_0033')},
      {header: 'L_TTLE',        binding: 'ntarTtle',      width: '2*',  align: 'left'  },
      {header: 'L_MDPN',        binding: 'mdpnNm',        width: '*',   align: 'left'  },
      {header: 'L_MAKE_DTTM',   binding: 'makeDttm',      width: 120,   align: 'center'},
      {header: 'L_INQT_CNT',    binding: 'inqtCnt',       width: 80,    align: 'right'},
      {header: 'L_RCOG_CNT',    binding: 'rcogCnt',       width: 110,   align: 'right'}
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
    flexGrid.itemFormatter = this.flexGrid_itemFormatter;
  }

  private flexGrid_itemFormatter(p: wjcGrid.GridPanel, r: number, c: number, cell: HTMLElement) {
    if(p.cellType === wjcGrid.CellType.Cell){ // regular cells
      const cellValue = p.getCellData(r, c, false);
      const binding = p.columns[c].binding;
      var formatValue = p.getCellData(r, c, true);
      let html = '';

      switch (binding){
        case 'makeDttm' :
          formatValue = PipeUtil.timestamp(cellValue);
          break;
        default :
          break;
      }

      if( p.rows[r].dataItem.ntarDelYn === 'Y' ){
        html = '<div><font color="red">' + formatValue + '</font></div>';
      }else{
        html = '<div>' + formatValue + '</div>';
      }
      if (cell.innerHTML !== html) {
        cell.innerHTML = html;
      }
    }
  }

  /**
   * 조회영역 초기화
   */
  public click_Reset(){
    this.searchVo = new PotPtmtNtarVo();
    this.searchVo.searchKeywordFrom = DateUtil.getToday(-7);
    this.searchVo.searchKeywordTo = DateUtil.getToday();
    this.searchRange = [this.searchVo.searchKeywordFrom, this.searchVo.searchKeywordTo];

    this.gridList = new wjcCore.CollectionView<any>([]);
    this.paging.init();
    this.detlVo = new PotPtmtNtarVo();
    this.scmiVo = new PotPtmtNtarScmiVo();
    this.uploader.setDownloader([]);
  }

  /**
   * 목록 조회
   */
  public click_Search(){
    const validResult = this.formUtil.formValidMessage(this.searchForm, this.searchVo);
    if(validResult === 'true') {
      this.potPtmtNtarService_selectNtarList(0);
    }else{
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * 게시판 관리 목록조회
   */
  public potPtmtNtarService_selectNtarList(pageIndex: number, flag?: boolean){
    this.searchVo.pageIndex = pageIndex;
    this.potPtmtNtarService.selectNtarList(this.searchVo).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        this.gridList = new wjcCore.CollectionView(res.resultList);
        this.paging.pagingInfo = res.paginationInfo;
      } else {
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.gridList = new wjcCore.CollectionView<any>([]);
        this.paging.init();
      }
      this.gridList.currentPosition = -1; // 목록 select 해제
      this.detlVo = new PotPtmtNtarVo(); // Detail 초기화
      this.uploader.setDownloader([]);

      this.scmiVo = new PotPtmtNtarScmiVo();
    });
  }

  /**
   * PagingInfo Change Event
   */
  public event_changedPagingInfo(pagingInfo: PaginationInfoVo){
    this.formUtil.pagingToVo(this.searchVo, pagingInfo);
    if(pagingInfo.totalRecordCount > 0){ 
      this.potPtmtNtarService_selectNtarList(this.searchVo.pageIndex);
    }
  }

  /**
   * Grid Select Event
   */
  public event_selectGrid(value: any){
    if(value.row >= 0){
      this.detlVo = ObjectUtil.copy(this.gridList.currentItem);
      this.selectDetail();
    }
  }

  /**
   * 게시판 상세 조회
   */
  private selectDetail() {
    this.potPtmtNtarService.selectNtar(this.detlVo).subscribe(res => {
      if (StringUtil.isNotEmpty(res.resultVo)) {
        this.detlVo = res.resultVo;
        this.selectFileInfo();
      } else {
        this.formUtil.modalMessage('warning', 'msg.01867', 'T_CFRM_RSLT');
        this.detlVo = new PotPtmtNtarVo();
        this.detlVo.scmiList = [];
      }
    });
  }

  /**
   * 삭제
   */
  public click_Delete() {
    this.formUtil.confirmMessage((confirmResult) => {
      if (confirmResult) {
        this.potPtmtNtarService.deleteNtar(this.detlVo).subscribe(res => {
          this.formUtil.modalMessage('info', 'msg.00086', 'T_INFO');
          this.potPtmtNtarService_selectNtarList(this.searchVo.pageIndex);
        });
      }
    }, 'msg.00004', 'L_CFRM');
  }

  /**
   * 댓글 삭제
   */
  public click_DeleteScmi(idx: number) {
    this.formUtil.confirmMessage((confirmResult) => {
      if (confirmResult) {
        this.potPtmtNtarService.deleteNtarScmi(this.detlVo.scmiList[idx]).subscribe(res => {
          this.formUtil.modalMessage('info', 'msg.00086', 'T_INFO');
          this.selectDetail();
        });
      }
    }, 'msg.00004', 'L_CFRM');
  }

  public click_DeleteTwoScmi(idx: number, jdx: number) {
    this.formUtil.confirmMessage((confirmResult) => {
      if (confirmResult) {
        this.detlVo.scmiList[idx].twoDepScmiList[jdx].ntarSrno = this.detlVo.scmiList[idx].ntarSrno;
        this.detlVo.scmiList[idx].twoDepScmiList[jdx].uprScmiSrno = this.detlVo.scmiList[idx].scmiSrno;
        this.potPtmtNtarService.deleteNtarScmi(this.detlVo.scmiList[idx].twoDepScmiList[jdx]).subscribe(res => {
          this.formUtil.modalMessage('info', 'msg.00086', 'T_INFO');
          this.selectDetail();
        });
      }
    }, 'msg.00004', 'L_CFRM');
  }

  /**
   * 등록일자 조회
   */
  public event_changedRange(value: Array<string>){
    this.searchVo.searchKeywordFrom = value[0];
    this.searchVo.searchKeywordTo = value[1];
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
   * 이력정보 표시
   */
  public click_History(){
    this.formUtil.showHistory(this.detlVo);
  }

}
