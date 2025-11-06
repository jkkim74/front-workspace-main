import { Component, OnInit, ViewChild, ElementRef, OnDestroy, AfterViewInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';
import { BsModalRef } from 'ngx-bootstrap/modal';

import * as wjcCore from '@grapecity/wijmo';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';

import { ObjectUtil } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { CmmPagingComponent } from 'cmm-lib';

import { PotComVrfcBaseDtlVo } from '../../model/pot-com-vrfc-base-dtl-vo';
import { PotPopupService } from '../../service/pot-popup.service';

/**
 * 테이블 팝업
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'pot-tbl-popup',
  templateUrl: './pot-tbl-popup.component.html',
  styleUrls: ['./pot-tbl-popup.component.css']
})
export class PotTblPopupComponent implements OnInit, AfterViewInit, OnDestroy {
  public title = 'T_TBL_LST_INQT';
  public scrnId = '';
  private formUtil: FormUtil;
  /** inputParameter */
  public inputParam: any;
  /** outputParameter */
  public outputParam: any;

  /** VO, FROM */
  public searchVo: PotComVrfcBaseDtlVo = new PotComVrfcBaseDtlVo();
  public searchForm: FormGroup;
  /** Grid List */
  public gridList: wjcCore.CollectionView;

  @ViewChild('paging') private paging: CmmPagingComponent;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private potPopupService: PotPopupService,
    public bsModalRef: BsModalRef,
    private elRef: ElementRef
  ) {
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.scrnId = this.elRef.nativeElement.tagName.toUpperCase();
    this.searchForm = this.formUtil.getFormGroup(this.searchVo);
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_Reset(); // 검색조건 초기화
      this.click_Search(); // 화면 시작시 조회 한다.
    });
  }

  ngOnDestroy(){
    if(this.bsModalRef.content){
      this.bsModalRef.content.closePopup = this.scrnId;
    }
  }

  /**
   * Search Form Initialize : 조회영역 초기화
   */
  public click_Reset(){
    this.searchVo = new PotComVrfcBaseDtlVo();
    this.gridList = new wjcCore.CollectionView<any>([]);
    this.paging.init();
  }

  /**
   * grid Initialize : 그리드 초기화
   */
  public event_initGrid(flexGrid: WjFlexGrid){
    const gridLayout = [
      {header: 'L_BSOP_CLSF', binding: 'bsopClsfCdNm', width: '*', align: 'center'},
      {header: 'L_TBL_ID', binding: 'tblId', width: '*', align: 'left'},
      {header: 'L_TBL_NM', binding: 'tblNm', width: '2*'}
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
  }

  /**
   * Search Form Send : 목록 조회
   */
   public click_Search(){
    this.potPopupService_selectListComVrfcTgtTblList(0);
  }

  /**
   * Search Form Send : 목록 조회
   */
  public potPopupService_selectListComVrfcTgtTblList(pageIndex: number){
    this.searchVo.pageIndex = pageIndex;
    this.searchVo.bsopClsfCd = this.inputParam;
    this.potPopupService.selectListComVrfcTgtTblList(this.searchVo).subscribe(res => {
      if(res.resultList.length > 0){
        this.gridList = new wjcCore.CollectionView(res.resultList); // 조회결과 Grid세팅
        this.paging.pagingInfo = res.paginationInfo; // 페이징정보 세팅
        this.bsModalRef.content.outputParam = res.resultList[0];
      }else{
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.gridList = new wjcCore.CollectionView();
        this.paging.init();
      }
    });
  }

  /**
   * Grid Select Event
   */
  public event_selectGrid(value:any){
    this.outputParam = this.gridList.currentItem; // 그리드 선택시 입력폼 세팅
  }

  /**
   * PagingInfo Change Event
   */
  public event_changedPagingInfo(pagingInfo: PaginationInfoVo){
    this.formUtil.pagingToVo(this.searchVo, pagingInfo);
    if(pagingInfo.totalRecordCount > 0){
      this.potPopupService_selectListComVrfcTgtTblList(this.searchVo.pageIndex); 
    }
  }

  /**
   * 모달창을 닫는다.
   */
  public click_Close(event: MouseEvent){
    this.bsModalRef.hide();
  }

  /**
   * Parent Component로 보낼 값을 세팅한 후 모달창을 닫는다.
   */
  public click_Confirm(event: MouseEvent){
    if(ObjectUtil.isNotEmpty(this.outputParam)) {
      this.bsModalRef.content.confirm = true;
      this.bsModalRef.content.outputParam = this.outputParam;
      this.bsModalRef.hide();
    }
  }
}
