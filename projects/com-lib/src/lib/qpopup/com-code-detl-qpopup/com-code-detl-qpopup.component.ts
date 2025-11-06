import { Component, OnInit, AfterViewInit, OnDestroy, ViewChild, ElementRef, ChangeDetectorRef } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';

import * as wjcCore from '@grapecity/wijmo';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';

import { FormUtil } from 'cmm-lib';
import { CmmPagingComponent } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { CmmDetailCodeVo } from 'cmm-lib';
import { ComPopupService } from './../../services/com-popup.service';
import { CmmCodeVo } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';

/**
 * Common Code
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'com-code-detl-qpopup',
  templateUrl: './com-code-detl-qpopup.component.html',
  styleUrls: ['./com-code-detl-qpopup.component.css']
})
export class ComCodeDetlQpopupComponent implements OnInit, AfterViewInit, OnDestroy {

  public title = 'L_COMN_CD';
  public scrnId = '';
  public bodyState = 'down';

  private formUtil: FormUtil;
  public gridList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public searchForm!: FormGroup;
  public searchVo: CmmCodeVo = new CmmCodeVo();
  public codeDetlList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  @ViewChild('flexGrid') private flexGrid!: WjFlexGrid;
  @ViewChild('detailGrid') private detailGrid!: WjFlexGrid;
  @ViewChild('paging') private paging!: CmmPagingComponent;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmCodeService: CmmCodeService,
    private comPopupService: ComPopupService,
    private bsModalRef: BsModalRef,
    private cdr: ChangeDetectorRef,
    private elRef: ElementRef
  ) {
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  /**
   * Screen Initialize
   */
  ngOnInit() {
    this.searchForm = this.formUtil.getFormGroup(this.searchVo);
    this.scrnId = this.elRef.nativeElement.tagName.toUpperCase();
  }

  ngAfterViewInit() {
    this.click_Reset();
    setTimeout(()=>{
      this.event_initGrid(this.flexGrid);
      this.event_initDetailGrid(this.detailGrid);
      // this.click_Search();
    }, 100);
  }

  ngOnDestroy(){
    if(this.bsModalRef.content){
      this.bsModalRef.content.closePopup = this.scrnId;
    }
  }

  /**
   * grid Initialize
   */
  public event_initGrid(flexGrid: WjFlexGrid){
    const gridHeader = [
      {header: 'L_COMN_CD',   binding: 'comnCd', width: '*', align: 'center'}, // 상세코드
      {header: 'L_COMN_CD_NM', binding: 'comnCdNm', width: '2*'} // 상세코드명
    ];
    const grid = new ColumnProvider(flexGrid, gridHeader);
  }

  /**
   * codeDetail grid Initialize
   */
  public event_initDetailGrid(detailGrid: WjFlexGrid){
    const gridHeader = [
      {header: 'L_DTL_CD',   binding: 'cdVdval', width: '*', align: 'center'}, // 상세코드
      {header: 'L_DTL_CD_NM', binding: 'cdVdvalNm', width: '2*'} // 상세코드명
    ];
    const grid = new ColumnProvider(detailGrid, gridHeader);
  }

  /**
   * Search Form Initialize
   */
  public click_Reset(){
    this.searchVo = new CmmCodeVo();
    this.gridList = new wjcCore.CollectionView<any>([]);
    this.codeDetlList = new wjcCore.CollectionView<any>([]);
    this.paging.pageSize = 5;
    this.paging.init();
    this.formUtil.pagingToVo(this.searchVo, this.paging.pagingInfo);
  }

  /**
   * Search Button Click event
   */
  public click_Search(){
    this.cmmCodeService_selectListCode(0);
  }

  /**
   * Search Form Send
   */
  public cmmCodeService_selectListCode(pageIndex: number){
    this.searchVo.pageIndex = pageIndex;
    this.cmmCodeService.selectListCode(this.searchVo).subscribe(res => {
      if(res.resultList.length > 0){
        this.gridList = new wjcCore.CollectionView(res.resultList);
        this.paging.pagingInfo = res.paginationInfo;
        this.gridList.currentPosition = -1;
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
    if(value.row >= 0){
      const comCodeVo = this.gridList.currentItem; // 그리드 선택시 입력폼 세팅
      this.comPopupService_selectCodeDetlPopList(comCodeVo.comnCd); // 답글목록 재조회
    }
  }

  public comPopupService_selectCodeDetlPopList(comnCd: string){
    const dtnSearchVo: CmmDetailCodeVo = new CmmDetailCodeVo();
    dtnSearchVo.comnCd = comnCd;
    dtnSearchVo.pageUnit = 1000;

    this.comPopupService.selectCodeDetlPopList(dtnSearchVo).subscribe(res => {
      if(res.resultList.length > 0){
        this.codeDetlList = new wjcCore.CollectionView(res.resultList); // 조회결과 Grid세팅
        this.codeDetlList.currentPosition = -1;
      }else{
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.codeDetlList = new wjcCore.CollectionView();
      }
    });
  }

  /**
   * PagingInfo Change Event
   */
  public event_onChangePagingInfo(pagingInfo: PaginationInfoVo){
    this.formUtil.pagingToVo(this.searchVo, pagingInfo);
    if(pagingInfo.totalRecordCount > 0){
      this.cmmCodeService_selectListCode(this.searchVo.pageIndex);
    }
  }

  /**
   * Body Area open / close
   */
  public click_changeBody(upDown: string){
    if(upDown === 'up'){
      this.bodyState = 'up';
    }else{ // down
      this.bodyState = 'down';
      this.cdr.detectChanges();
      this.event_initGrid(this.flexGrid);
      this.event_initDetailGrid(this.detailGrid);
    }
  }

  /**
   * Close popup
   */
  public click_Close(event: any){
    this.bsModalRef.hide();
  }

}
