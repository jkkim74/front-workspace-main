import { BsModalRef } from 'ngx-bootstrap/modal';
import { BsModalService } from 'ngx-bootstrap/modal';
import { Component, OnInit, ViewChild, ElementRef, OnDestroy, AfterViewInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';

import * as wjcCore from '@grapecity/wijmo';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';

import { CmmPagingComponent } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { CmmDetailCodeVo } from 'cmm-lib';
import { ComPopupService } from './../../services/com-popup.service';
import { FormUtil } from 'cmm-lib';
import { ItemInf } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { ObjectUtil } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';

/**
 *
 * !==공통코드상세(다중선택) 팝업==!
 *
 * Hwang yong ha
 */
@Component({
  selector: 'com-code-detl-mlt-popup',
  templateUrl: './code-detl-mlt-popup.component.html',
  styleUrls: ['./code-detl-mlt-popup.component.css']
})

export class CodeDetlMltPopupComponent implements OnInit, AfterViewInit, OnDestroy {
  public title = '';
  public scrnId = '';
  private formUtil: FormUtil;

  /** inputParameter */
  public comnCd: any;
  /** inputParameter */
  public cdVdvals: any;
  /** outputParameter */
  public outputParam: any;

  /** Grid List */
  public codeDetlList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  /** VO, FROM */
  public searchForm!: FormGroup;
  public searchVo: CmmDetailCodeVo = new CmmDetailCodeVo();

  public isFirstChk = false;

  public itemArray: Array<ItemInf> = new Array<ItemInf>();

  @ViewChild('paging') private paging!: CmmPagingComponent;

  constructor(
    public toastr: ToastrService,
    public localeService: CmmLocaleService,
    public modalService: BsModalService,
    public comPopupService: ComPopupService,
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
  public event_initGrid(gridComCode: WjFlexGrid){
    const gridHeader = [
      {header: '',        binding: 'chkSel',   width: 40 },
      {header: 'L_DTL_CD',   binding: 'cdVdval', width: '*', align: 'center', isReadOnly: true},  // 상세코드
      {header: 'L_DTL_CD_NM', binding: 'cdVdvalNm', width: '2*', isReadOnly: true}  // 상세코드명
    ];
    const grid = new ColumnProvider(gridComCode, gridHeader);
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
    this.searchVo.comnCd = this.comnCd;
    this.searchVo.inputCds = this.cdVdvals;
    this.searchVo.pageIndex = pageIndex;

    this.comPopupService.selectCodeDetlPopList(this.searchVo).subscribe(res => {
      if(res.resultList.length > 0){
        this.codeDetlList = new wjcCore.CollectionView(res.resultList); // 조회결과 Grid세팅
        this.paging.pagingInfo = res.paginationInfo; // 페이징정보 세팅
        this.bsModalRef.content.outputParam = res.resultList[0];

        // 최초에 한번 값을 담는다.
        if(this.searchVo.frstChk === 'on') {
          if(this.cdVdvals !== '') {
            for(let i = 0; i < res.inputList.length; i++){
              const newItem: ItemInf = {item:res.inputList[i].cdVdval, itemNm:res.inputList[i].cdVdvalNm};
              this.itemArray.push(newItem);
            }
            this.searchVo.frstChk = 'off';
          }

          this.title = res.resultList[0].comnCdNm+'('+this.comnCd+')';
          this.isFirstChk = true;
        }

        // 선택이 되어 있던 대상은 페이지 이동 후 체크 한다.
        for(let i = 0; i < this.codeDetlList.items.length; i++){
          for(let j = 0; j < this.itemArray.length; j++){
            if(this.codeDetlList.items[i].cdVdval === this.itemArray[j].item) {
              this.codeDetlList.items[i].chkSel = true;
            }
          }
        }

      }else{
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.codeDetlList = new wjcCore.CollectionView<any>([]);
        this.paging.init();
      }
    });

  }

  /**
   * PagingInfo Change Event
   */
  public event_changedPagingInfo(pagingInfo: PaginationInfoVo){
    this.setOutParameter();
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
    this.bsModalRef.content.closePopup = this.scrnId;
    this.bsModalRef.hide();
  }

  /**
   * Parent Component로 보낼 값을 세팅한 후 모달창을 닫는다.
   */
  public click_Confirm(event: any){
    if(ObjectUtil.isNotEmpty(this.outputParam)) {
      this.bsModalRef.content.confirm = true;

      this.setOutParameter();

      // 코드, 코드값, 배열 3가지 값을 넘긴다.
      let cdVdvals = '';
      let cdVdvalNms = '';

      for(let i = 0; i < this.itemArray.length; i++){
        cdVdvals += this.itemArray[i].item + ',';
        cdVdvalNms += this.itemArray[i].itemNm + ',';
      }
      cdVdvals = cdVdvals.substr(0, cdVdvals.length - 1);
      cdVdvalNms = cdVdvalNms.substr(0, cdVdvalNms.length - 1);

      this.outputParam.cdVdvals = cdVdvals;
      this.outputParam.cdVdvalNms = cdVdvalNms;
      this.outputParam.itemArray = this.itemArray;

      this.bsModalRef.content.outputParam = this.outputParam;
      this.bsModalRef.content.closePopup = this.scrnId;
      this.bsModalRef.hide();
    }
  }

  /**
   * setOutParameter
   */
  public setOutParameter(){

    for(let i = 0; i < this.codeDetlList.items.length; i++){
      const item = this.codeDetlList.items[i];
      // 체크 박스 선택
      if(item.chkSel) {

        let isDupChk = false;

        for(let j = 0; j < this.itemArray.length; j++){
          if(this.itemArray[j].item ===item.cdVdval) {
            isDupChk = true;
          }
        }

        if(!isDupChk) {
          const newItem: ItemInf = {item:item.cdVdval, itemNm:item.cdVdvalNm};
          this.itemArray.push(newItem);
        }
      } else { // 체크 박스 미 선택
        for(let j = 0; j < this.itemArray.length; j++){
          if(this.itemArray[j].item === item.cdVdval) {
            if(!item.chkSel) {
              this.itemArray.splice(j, 1);
            }
          }
        }
      }
    }
  }


}
