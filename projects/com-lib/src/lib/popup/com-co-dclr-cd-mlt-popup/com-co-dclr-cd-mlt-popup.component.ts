import { BsModalRef } from 'ngx-bootstrap/modal';
import { BsModalService } from 'ngx-bootstrap/modal';
import { Component, OnInit, ViewChild, ElementRef, OnDestroy, AfterViewInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';

import * as wjcCore from '@grapecity/wijmo';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';

import { CmmPagingComponent } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { ComCoDclrCdVo } from '../../model/com-co-dclr-cd-vo';
import { CmmCodeService } from 'cmm-lib';
import { ComPopupService } from './../../services/com-popup.service';
import { FormUtil } from 'cmm-lib';
import { ItemInf } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { ObjectUtil } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { WijmoUtil } from 'cmm-lib';

/**
 *
 * !==업체신고코드(다중선택) 팝업==!
 *
 * Park HanJung
 */
@Component({
  selector: 'com-co-dclr-cd-mlt-popup',
  templateUrl: './com-co-dclr-cd-mlt-popup.component.html',
  styleUrls: ['./com-co-dclr-cd-mlt-popup.component.css']
})
export class ComCoDclrCdMltPopupComponent implements OnInit, AfterViewInit, OnDestroy {
  public title = 'T_CO_DCLR_CD_INQT';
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
  public searchVo: ComCoDclrCdVo = new ComCoDclrCdVo();

  @ViewChild('paging') private paging!: CmmPagingComponent;

  /** select, checkbox */
  public coDclrTpCdList: Array<ItemInf> = new Array<ItemInf>();
  public itemArray: Array<ItemInf> = new Array<ItemInf>();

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
    this.cmmCodeService.setCode('COM_0030').subscribe(data => this.coDclrTpCdList = data);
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
      {header: '',          binding: 'chkSel',     width: 40 },
      {header: 'L_TIN',     binding: 'tin',        width: '2*', minwidth:100, align: 'center', isReadOnly: true},
      {header: 'L_CO_NM_1', binding: 'coNm',       width: '3*', minwidth:100, align: 'left', isReadOnly: true},
      {header: 'L_DCLR_CD', binding: 'coDclrCd',   width: '*',  minwidth:150, align: 'center', isReadOnly: true},
      {header: 'L_DCLR_PT', binding: 'coDclrTpNm', width: '*',  minwidth:150, align: 'center', isReadOnly: true},
      {header: 'L_CARR',    binding: 'carrNm',     width: '2*', align: 'left', isReadOnly: true}
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
    WijmoUtil.setTooltip(flexGrid, [2, 5]);
  }

  /**
   * Search Form Initialize : 조회영역 초기화
   */
  public click_Reset(){
    this.searchVo = new ComCoDclrCdVo();
    this.gridList = new wjcCore.CollectionView<any>([]);
    this.paging.init();
  }

  /**
   * Search Form Send : 목록 조회
   */
  public click_Search(){
    this.comPopupService_selectComCoDclrCdList(0);
  }

  /**
   * Search Form Send : 목록 조회
   */
  public comPopupService_selectComCoDclrCdList(pageIndex: number){
    this.searchVo.inputCds = this.inputParam;
    this.searchVo.pageIndex = pageIndex;

    this.comPopupService.selectComCoDclrCdList(this.searchVo).subscribe(res => {
      if(res.resultList.length > 0){
        this.gridList = new wjcCore.CollectionView(res.resultList); // 조회결과 Grid세팅
        this.paging.pagingInfo = res.paginationInfo; // 페이징정보 세팅
        this.bsModalRef.content.outputParam = res.resultList[0];

        // 최초에 한번 값을 담는다.
        if(this.searchVo.frstChk === 'on') {
          if(this.inputParam !== '') {
            for(let i = 0; i < res.inputList.length; i++){
              const newItem: ItemInf = {item:res.inputList[i].coDclrCd, itemNm:res.inputList[i].coNm};
              this.itemArray.push(newItem);
            }
          }

          this.searchVo.frstChk = 'off';
        }

        // 선택이 되어 있던 대상은 페이지 이동 후 체크 한다.
        for(let i = 0; i < this.gridList.items.length; i++){
          for(let j = 0; j < this.itemArray.length; j++){
            if(this.gridList.items[i].coDclrCd === this.itemArray[j].item) {
              this.gridList.items[i].chkSel = true;
            }
          }
        }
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
    this.setOutParameter();
    this.formUtil.pagingToVo(this.searchVo, pagingInfo);
    if(pagingInfo.totalRecordCount > 0){
      this.comPopupService_selectComCoDclrCdList(this.searchVo.pageIndex);
    }
  }

  /**
   * Grid Select Event
   */
  public click_selectGrid(event){
    this.outputParam = this.gridList.currentItem as ComCoDclrCdVo;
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

      this.setOutParameter();

      // 코드, 코드값, 배열 3가지 값을 넘긴다.
      let coDclrCds = '';
      let coNms = '';

      for(let i = 0; i < this.itemArray.length; i++){
        coDclrCds += this.itemArray[i].item + ',';
        coNms += this.itemArray[i].itemNm + ',';
      }
      coDclrCds = coDclrCds.substring(0, coDclrCds.length - 1);
      coNms = coNms.substring(0, coNms.length - 1);

      this.outputParam.coDclrCds = coDclrCds;
      this.outputParam.coNms = coNms;
      this.outputParam.itemArray = this.itemArray;

      this.bsModalRef.content.outputParam = this.outputParam;
      this.bsModalRef.hide();
    }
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
          if(this.itemArray[j].item === item.coDclrCd) {
            isDupChk = true;
          }
        }

        if(!isDupChk) {
          const newItem: ItemInf = {item:item.coDclrCd, itemNm:item.coNm};
          this.itemArray.push(newItem);
        }
      } else { // 체크 박스 미 선택
        for(let j = 0; j < this.itemArray.length; j++){
          if(this.itemArray[j].item === item.coDclrCd) {
            if(!item.chkSel) {
              this.itemArray.splice(j, 1);
            }
          }
        }
      }
    }
  }
}
