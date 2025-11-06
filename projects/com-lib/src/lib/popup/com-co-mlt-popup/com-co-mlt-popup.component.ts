import { BsModalRef } from 'ngx-bootstrap/modal';
import { BsModalService } from 'ngx-bootstrap/modal';
import { Component, OnInit, ViewChild, ElementRef, OnDestroy, AfterViewInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';

import * as wjcCore from '@grapecity/wijmo';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';

import { CmmPagingComponent } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
import { ComCoVo } from '../../model/com-co-vo';
import { ComPopupService } from './../../services/com-popup.service';
import { FormUtil } from 'cmm-lib';
import { ItemInf } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { ObjectUtil } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';

/**
 *
 * !==업체(다중선택) 팝업==!
 *
 * Park HanJung
 */
@Component({
  selector: 'com-co-mlt-popup',
  templateUrl: './com-co-mlt-popup.component.html',
  styleUrls: ['./com-co-mlt-popup.component.css']
})
export class ComCoMltPopupComponent implements OnInit, AfterViewInit, OnDestroy {
  public title = 'T_CO_INQT';
  public scrnId = '';
  private formUtil: FormUtil;
  /** inputParameter */
  public inputParam: any;
  /** outputParameter */
  public outputParam: any;

  /** Grid List */
  public gridList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  /** VO, FROM */
  public searchForm!: FormGroup;
  public searchVo: ComCoVo = new ComCoVo();

  /** select, checkbox */
  public tinTpCdList: Array<ItemInf> = new Array<ItemInf>();

  public itemArray: Array<ItemInf> = new Array<ItemInf>();

  @ViewChild('paging') private paging!: CmmPagingComponent;

  constructor(
    public toastr: ToastrService,
    public localeService: CmmLocaleService,
    public modalService: BsModalService,
    public cmmCodeService: CmmCodeService,
    public comPopupService: ComPopupService,
    public bsModalRef: BsModalRef,
    public elRef: ElementRef
  ) {
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.scrnId = this.elRef.nativeElement.tagName.toUpperCase();
    this.searchForm = this.formUtil.getFormGroup(this.searchVo);
    this.cmmCodeService.setCode('COM_0028').subscribe(data => this.tinTpCdList = data);
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.formUtil.changeWinSize(); // selectBox resize
      this.click_Reset(); // 검색조건 초기화
      this.click_Search();
    });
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
      {header: '',        binding: 'chkSel',   width: 40 },
      {header: 'L_TIN', binding: 'tin', width: '2*', minwidth:100, align: 'center', isReadOnly: true},
      {header: 'L_CO_NM_1', binding: 'coNm', width: '2*', minwidth:100, align: 'left', isReadOnly: true},
      {header: 'L_TP_CD', binding: 'tinTpNm', width: '*', align: 'center', isReadOnly: true},
      {header: 'L_STTS', binding: 'tinSttsNm', width: '*', align: 'center', isReadOnly: true},
      {header: 'L_ADDR', binding: 'coAddr', width: '3*', minwidth:100, align: 'left', isReadOnly: true}
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
  }

  /**
   * Search Form Initialize : 조회영역 초기화
   */
  public click_Reset(){
    this.searchVo.tin = '';
    this.searchVo.coNm = '';
    this.searchVo.tinTpCd = '';
    this.gridList = new wjcCore.CollectionView<any>([]);
    this.paging.init();
  }

  /**
   * Search Form Send : 목록 조회
   */
  public click_Search(){
    this.comPopupService_selectComCoList(0);
  }

  /**
   * Search Form Send : 목록 조회
   */
  public comPopupService_selectComCoList(pageIndex: number){

    this.searchVo.inputCds = this.inputParam;
    this.searchVo.pageIndex = pageIndex;

    this.comPopupService.selectComCoList(this.searchVo).subscribe(res => {
      if(res.resultList.length > 0){
        this.gridList = new wjcCore.CollectionView(res.resultList); // 조회결과 Grid세팅
        this.paging.pagingInfo = res.paginationInfo; // 페이징정보 세팅
        this.bsModalRef.content.outputParam = res.resultList[0];

        // 최초에 한번 값을 담는다.
        if(this.searchVo.frstChk === 'on') {
          if(this.inputParam !== '') {

            for(let i = 0; i < res.inputList.length; i++){
              const newItem: ItemInf = {item:res.inputList[i].tin, itemNm:res.inputList[i].coNm};
              this.itemArray.push(newItem);
            }
            this.searchVo.frstChk = 'off';
          }
        }

        // 선택이 되어 있던 대상은 페이지 이동 후 체크 한다.
        for(let i = 0; i < this.gridList.items.length; i++){
          for(let j = 0; j < this.itemArray.length; j++){
            if(this.gridList.items[i].tin === this.itemArray[j].item) {
              this.gridList.items[i].chkSel = true;
            }
          }
        }
      }else{
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.gridList = new wjcCore.CollectionView<any>([]);
        this.paging.init()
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
      this.comPopupService_selectComCoList(this.searchVo.pageIndex);
    }
  }

  /**
   * Grid Select Event
   */
  public click_selectGrid(event){
    this.outputParam = this.gridList.currentItem as ComCoVo;
    this.click_Confirm(event);
  }

  /**
   * setOutParameter
   */
  public setOutParameter(){
    for(let i = 0; i < this.gridList.items.length; i++){
      const item = this.gridList.items[i];
      // 체크 박스 선택
      if(item.chkSel) {

        let isDupChk = false;

        for(let j = 0; j < this.itemArray.length; j++){
          if(this.itemArray[j].item === item.tin) {
            isDupChk = true;
          }
        }

        if(!isDupChk) {
          const newItem: ItemInf = {item:item.tin, itemNm:item.coNm};
          this.itemArray.push(newItem);
        }
      } else { // 체크 박스 미 선택
        for(let j = 0; j < this.itemArray.length; j++){
          if(this.itemArray[j].item === item.tin) {
            if(!item.chkSel) {
              this.itemArray.splice(j, 1);
            }
          }
        }
      }
    }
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

      this.setOutParameter();

      // 코드, 코드값, 배열 3가지 값을 넘긴다.
      let tins = '';
      let coNms = '';

      for(let i = 0; i < this.itemArray.length; i++){
        tins += this.itemArray[i].item + ',';
        coNms += this.itemArray[i].itemNm + ',';
      }
      tins = tins.substring(0, tins.length - 1);
      coNms = coNms.substring(0, coNms.length - 1);

      this.outputParam.tins = tins;
      this.outputParam.coNms = coNms;
      this.outputParam.itemArray = this.itemArray;

      this.bsModalRef.content.outputParam = this.outputParam;
      this.bsModalRef.hide();
    }
  }

}
