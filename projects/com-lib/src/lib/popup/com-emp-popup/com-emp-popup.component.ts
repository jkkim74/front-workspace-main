import { BsModalRef } from 'ngx-bootstrap/modal';
import { BsModalService } from 'ngx-bootstrap/modal';
import { Component, Injectable, Inject, OnInit, ViewChild, Input, ElementRef, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';

import * as wjcCore from '@grapecity/wijmo';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';

import { CmmModalSelectComponent } from 'cmm-lib';
import { CmmPagingComponent } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { ComEmpInfoVo } from './../../model/com-emp-info-vo';
import { ComOrgnInfoVo } from '../../model/com-orgn-info-vo';
import { ComOrgnPopupComponent } from '../com-orgn-popup/com-orgn-popup.component';
import { ComPopupService } from './../../services/com-popup.service';
import { FormUtil } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { ObjectUtil } from 'cmm-lib';
import { PageHeaderVo } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { StringUtil } from 'cmm-lib';
import { WijmoUtil } from 'cmm-lib';

/**
 *
 * !==직원 팝업==!
 *
 * Park HanJung
 */
@Component({
  selector: 'com-emp-popup',
  templateUrl: './com-emp-popup.component.html',
  styleUrls: ['./com-emp-popup.component.css']
})
export class ComEmpPopupComponent implements OnInit, OnDestroy {

  public title = 'T_EMP_INQT';
  public scrnId = '';

  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;
  /** inputParameter */
  public inputParam: any;
  /** outputParameter */
  public outputParam: any;

  /** Grid List */
  public gridList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  /** VO, FROM */
  public searchForm!: FormGroup;
  public searchVo: ComEmpInfoVo = new ComEmpInfoVo();

  /** 팝업 레퍼런스(팝업창) */
  public popupRef?: BsModalRef;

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

  /**
   * Screen Initialize : 초기값 설정
   */
  ngOnInit() {
    this.searchForm = this.formUtil.getFormGroup(this.searchVo);
    this.scrnId = this.elRef.nativeElement.tagName.toUpperCase();
    
    setTimeout(()=>{
      this.formUtil.changeWinSize();
      this.click_Reset(); // 검색조건 초기화
      this.click_Search(); // 화면 시작시 조회 한다.
    }, 50);
  }

  /**
   * Popup Closed
   */
  ngOnDestroy(){
    if(this.bsModalRef.content){
      this.bsModalRef.content.closePopup = this.scrnId;
    }
  }

  /**
   * grid Initialize : 그리드 초기화
   */
  public event_initGrid(gridList: WjFlexGrid){
    const gridHeader = [
      {header: 'L_PBSR_NO', binding: 'pbsrNo', width: '*', align: 'center'},
      {header: 'L_USER_NM', binding: 'empNm', width: '2*', align: 'left'},
      {header: 'L_ORGN_NM', binding: 'orgnNm', width: '3*', align: 'left'},
      {header: 'L_CLPS', binding: 'clpsNm', width: '*', align: 'center'},
      { header: 'L_YR_BRTH', binding: 'brdy', width: '*', align: 'center'},
      {header: 'L_GNDR', binding: 'gndrNm', width: '*', align: 'center'}
    ];
    const grid = new ColumnProvider(gridList, gridHeader);
    WijmoUtil.setTooltip(gridList, [1, 2]);
  }

  /**
   * Search Form Initialize : 조회영역 초기화
   */
  public click_Reset(){
    this.searchVo = new ComEmpInfoVo();
    this.gridList = new wjcCore.CollectionView<any>([]);
    this.paging.init();
  }

  /**
   * Search Form Send : 목록 조회
   */
  public click_Search(){
    this.comPopupService_selectComEmpList(0); // 목록 재조회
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
      this.comPopupService_selectComEmpList(this.searchVo.pageIndex);
    }
  }

  /**
   * Search Form Send : 목록 조회
   */
  public comPopupService_selectComEmpList(pageIndex: number){
    this.searchVo.pageIndex = pageIndex;

    this.comPopupService.selectComEmpList(this.searchVo).subscribe(res => {
      if(res.resultList.length > 0){
        this.gridList = new wjcCore.CollectionView(res.resultList); // 조회결과 Grid세팅
        this.paging.pagingInfo = res.paginationInfo; // 페이징정보 세팅
        this.bsModalRef.content.outputParam = res.resultList[0];

      }else{
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.gridList = new wjcCore.CollectionView<any>([]);
        this.paging.init()
      }
    });
  }

  /**
   * Grid Select Event
   */
  public click_selectGrid(event){
    this.outputParam = this.gridList.currentItem as ComEmpInfoVo;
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

  /**
   * cmm-modal-select : 조직 정보 조회 popup 이벤트 처리
   */
  public click_popupComOrgn(cmp: CmmModalSelectComponent){

    this.popupRef = this.modalService.show(ComOrgnPopupComponent, {class: 'modal-lg'});
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if(this.formUtil.checkClosePopup(this.popupRef)){
        if(this.popupRef?.content.confirm){
          const outputParam: any = this.popupRef.content.outputParam;
          cmp.value = outputParam.orgnMgmtCd; // 조직관리코드 세팅
          cmp.valueNm = outputParam.orgnNm; // 조직명 세팅
        }
        subscription.unsubscribe();
      }
    });
  }

  /**
   * cmm-modal-select : 조직 정보 조회 valueChange 이벤트 처리
   */
  public event_changeComOrgn(cmp: CmmModalSelectComponent, minLen: number, maxLen: number){

    // 빈값일 경우 리턴
    if(StringUtil.isBlank(cmp.value)) {
      cmp.valueNm = '';
      return;
    }

    if(cmp.value.length >= minLen && cmp.value.length <= maxLen) {
      const comOrgnVo:ComOrgnInfoVo = new ComOrgnInfoVo();
      comOrgnVo.orgnMgmtCd = cmp.value;

      this.comPopupService.selectComOrgnNm(comOrgnVo).subscribe(res => {

        if(ObjectUtil.isNotEmpty(res.orgnNm)) {
          cmp.valueNm = res.orgnNm;
        } else {
          cmp.valueNm = 'CANNOT FIND';
        }

      });
    } else {
      cmp.valueNm = '';
    }
  }
}
