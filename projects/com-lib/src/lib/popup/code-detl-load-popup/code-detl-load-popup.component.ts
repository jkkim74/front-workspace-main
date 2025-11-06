import { Component, OnInit, ViewChild, ElementRef, OnDestroy, AfterViewInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { BsModalService } from 'ngx-bootstrap/modal';

import * as wjcCore from '@grapecity/wijmo';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';

import { ArrayUtil } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { ObjectUtil } from 'cmm-lib';
import { StringUtil } from 'cmm-lib';
import { CmmPagingComponent } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { CmmDetailCodeVo } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { ItemInf } from 'cmm-lib';

/**
 *
 * !==공통코드상세 팝업==!
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'com-code-detl-load-popup',
  templateUrl: './code-detl-load-popup.component.html',
  styleUrls: ['./code-detl-load-popup.component.css']
})

export class CodeDetlLoadPopupComponent implements OnInit, AfterViewInit, OnDestroy {
  public title = '';
  public scrnId = '';
  private formUtil: FormUtil;
  /** inputParameter */
  public inputParam?: Array<ItemInf>;
  /** outputParameter */
  public outputParam: any;

  /** Grid List */
  public codeList: Array<any> = [];
  public codeDetlList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  /** VO, FROM */
  public searchForm!: FormGroup;
  public searchVo: CmmDetailCodeVo = new CmmDetailCodeVo();

  public isFirstChk = false;

  @ViewChild('flexGrid') private flexGrid!: WjFlexGrid;
  @ViewChild('paging') private paging!: CmmPagingComponent;

  constructor(
    public toastr: ToastrService,
    public localeService: CmmLocaleService,
    public modalService: BsModalService,
    public bsModalRef: BsModalRef,
    public elRef: ElementRef
  ) {
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.searchForm = this.formUtil.getFormGroup(this.searchVo);
    this.scrnId = this.elRef.nativeElement.tagName.toUpperCase();

    this.inputParam?.forEach((key: any, idx: number) => {
      this.codeList.push({cdVdval: key.item, cdVdvalNm: key.itemNm});
    });
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_Reset(); // 검색조건 초기화
      this.click_Search(); // 화면 시작시 조회 한다.
    }, 50);
  }

  ngOnDestroy(){
    if(this.bsModalRef.content){
      this.bsModalRef.content.closePopup = this.scrnId;
    }
  }

  /**
   * grid Initialize : 그리드 초기화
   */
  public event_initGrid(flexGrid: WjFlexGrid){
    const gridLayout = [
      {header: 'L_DTL_CD',   binding: 'cdVdval', width: '*', align: 'center'}, // 상세코드
      {header: 'L_DTL_CD_NM', binding: 'cdVdvalNm', width: '2*'} // 상세코드명
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
  }

  /**
   * Search Form Initialize : 조회영역 초기화
   */
  public click_Reset(){
    this.searchVo.cdVdvalNm = '';
    this.codeDetlList = new wjcCore.CollectionView<any>([]);
    this.paging.init();
  }

  /**
   * Search Form Send : 목록 조회
   */
  public click_Search(){
    this.comPopupService_selectCodeDetlPopList(0);
  }

  /**
   * Search Form Send : 목록 조회
   */
  public comPopupService_selectCodeDetlPopList(pageIndex: number){
    let filteredList: Array<any> = [];
    if(StringUtil.isBlank(this.searchVo.cdVdvalNm)){
      filteredList = ArrayUtil.copy(this.codeList);
    }else{
      for(let i = 0; i<this.codeList.length; i++){
        const compareValue = this.codeList[i].cdVdvalNm.toUpperCase();
        if(compareValue.indexOf(this.searchVo.cdVdvalNm.toUpperCase()) !== -1){
          filteredList.push(this.codeList[i]);
        }
      }
    }
    this.paging.pagingInfo.totalRecordCount = filteredList.length;
    this.paging.pagingInfo.currentPageNo = pageIndex + 1;
    this.paging.pagingInfo.totalPageCount = Math.ceil(filteredList.length / this.paging.pageSize);

    const startIdx = this.paging.pageSize * pageIndex;
    const endIdx = startIdx + this.paging.pageSize;
    const pagedCodeList: Array<any> = [];
    for(let i = startIdx; i<endIdx; i++){
      pagedCodeList.push(filteredList[i]);
    }
    this.codeDetlList = new wjcCore.CollectionView(pagedCodeList);
    this.flexGrid.invalidate();
  }

  /**
   * PagingInfo Change Event
   */
  public event_changedPagingInfo(pagingInfo: PaginationInfoVo){
    this.formUtil.pagingToVo(this.searchVo, pagingInfo);
    if(pagingInfo.totalRecordCount > 0){
      this.comPopupService_selectCodeDetlPopList(this.searchVo.pageIndex);
    }
  }

  /**
   * Grid Select Event
   */
  public event_selectGrid(value:any){
    this.outputParam = this.codeDetlList.currentItem; // 그리드 선택시 입력폼 세팅
  }

  /**
   * Grid Select Event
   */
  public click_selectGrid(event){
    this.outputParam = this.codeDetlList.currentItem as CmmDetailCodeVo;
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
  public click_Confirm($event){
    if(ObjectUtil.isNotEmpty(this.outputParam)) {
      this.bsModalRef.content.confirm = true;
      this.bsModalRef.content.outputParam = this.outputParam;
      this.bsModalRef.hide();
    }
  }
}
