import { BsModalRef } from 'ngx-bootstrap/modal';
import { BsModalService } from 'ngx-bootstrap/modal';
import { Component, OnInit, ViewChild, ElementRef, OnDestroy, AfterViewInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';

import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';

import { ObjectUtil } from 'cmm-lib';
import { ArrayUtil } from 'cmm-lib';
import { StringUtil } from 'cmm-lib';
import { WijmoUtil } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { CmmPagingComponent } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { PageHeaderVo } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { ComPopupService } from './../../services/com-popup.service';
import { ComIttOrgnVo } from '../../model/com-itt-orgn-vo';


/**
 *
 * !==기관부서 팝업==!
 *
 * Park HanJung
 */
@Component({
  selector: 'com-itt-orgn-popup',
  templateUrl: './com-itt-orgn-popup.component.html',
  styleUrls: ['./com-itt-orgn-popup.component.css']
})
export class ComIttOrgnPopupComponent implements OnInit, AfterViewInit, OnDestroy {
  public title = 'T_ITT_ORGN_INQT';
  public scrnId = '';

  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;
  /** inputParameter */
  public ittCd: any;
  public inputParam: any;
  /** outputParameter */
  public outputParam: any;

  /** Grid List */
  public gridList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  /** VO, FROM */
  public searchForm!: FormGroup;
  public searchVo: ComIttOrgnVo = new ComIttOrgnVo();

  @ViewChild('paging') private paging!: CmmPagingComponent;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private comPopupService: ComPopupService,
    public bsModalRef: BsModalRef,
    public elRef: ElementRef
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
    this.searchVo.orgnCd = '';
    this.searchVo.orgnNm = '';
    this.searchVo.ittNm = '';
    this.gridList = new wjcCore.CollectionView<any>([]);
    this.paging.init();
  }

  /**
   * grid Initialize : 그리드 초기화
   */
  public event_initGrid(flexGrid: WjFlexGrid){
    const gridLayout = [
      {header: 'L_ORGN_CD', binding: 'orgnCd', width: '*', align: 'center'},
      {header: 'L_ORGN_NM', binding: 'orgnNm', width: '2*', align: 'left'},
      {header: 'L_ITT_NM', binding: 'ittNm', width: '2*', align: 'left'},
      {header: 'L_ORGN_DESC', binding: 'orgnDesc', width: '3*', align: 'left'}
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
    WijmoUtil.setTooltip(flexGrid, [1]);
  }

  /**
   * Search Form Send : 목록 조회
   */
  public click_Search(){
    this.comPopupService_selectComIttOrgnList(0);
  }

  /**
   * Search Form Send : 목록 조회
   */
  public comPopupService_selectComIttOrgnList(pageIndex: number){
    if(StringUtil.isNotEmpty(this.ittCd)){
      this.searchVo.ittCd = this.ittCd;
    }
    this.searchVo.pageIndex = pageIndex;
    this.comPopupService.selectComIttOrgnList(this.searchVo).subscribe(res => {
      if(ArrayUtil.isNotEmpty(res.resultList)){
        this.gridList = new wjcCore.CollectionView(res.resultList); // 조회결과 Grid세팅
        this.paging.pagingInfo = res.paginationInfo; // 페이징정보 세팅
        this.gridList.currentPosition = 0;
      }else{
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.gridList = new wjcCore.CollectionView();
        this.paging.init();
      }
    });
  }

  /**
   * PagingInfo Change Event
   */
  public event_changedPagingInfo(pagingInfo: PaginationInfoVo){
    this.formUtil.pagingToVo(this.searchVo, pagingInfo);
    if(pagingInfo.totalRecordCount > 0){
      this.comPopupService_selectComIttOrgnList(this.searchVo.pageIndex);
    }
  }

  /**
   * Grid Select Event
   */
  public event_selectGrid(event: wjcGrid.CellRangeEventArgs){
    if(event.row >= 0){
      this.outputParam = ObjectUtil.copy(this.gridList.currentItem);
    }
  }

  /**
   * Grid Select Event
   */
  public click_selectGrid(event){
    this.outputParam = this.gridList.currentItem as ComIttOrgnVo;
    this.click_Confirm(event);
  }

  /**
   * 모달창을 닫는다.
   */
  public click_Close(event: any){
    this.bsModalRef.hide();
  }

  /**
   * Parent Component로 보낼 값을 세팅한 후 모달창을 닫는다.
   */
  public click_Confirm(event: any){
    if(ObjectUtil.isNotEmpty(this.outputParam)) {
      this.bsModalRef.content.confirm = true;
      this.bsModalRef.content.outputParam = this.outputParam;
      this.bsModalRef.hide();
    }
  }
}
