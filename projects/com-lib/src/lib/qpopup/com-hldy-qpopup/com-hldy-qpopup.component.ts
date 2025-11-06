import { Component, OnInit, AfterViewInit, OnDestroy, ViewChild, ElementRef, ChangeDetectorRef } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';
import { BsModalRef } from 'ngx-bootstrap/modal';

import * as wjcCore from '@grapecity/wijmo';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';

import { FormUtil } from 'cmm-lib';
import { ObjectUtil } from 'cmm-lib';
import { StringUtil } from 'cmm-lib';
import { CmmModalSelectComponent } from 'cmm-lib';
import { CmmPagingComponent } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { ItemInf } from 'cmm-lib';

import { ComPopupService } from './../../services/com-popup.service';
import { CmmCodeService } from 'cmm-lib';
import { ComHldyVo } from '../../model/com-hldy-vo';
import { ComQuickMenuService } from '../../services/com-quick-menu.service';
import { ComOrgnPopupComponent } from '../../popup/com-orgn-popup/com-orgn-popup.component';
import { ComOrgnInfoVo } from '../../model/com-orgn-info-vo';

/**
 * Holyday
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'com-hldy-qpopup',
  templateUrl: './com-hldy-qpopup.component.html',
  styleUrls: ['./com-hldy-qpopup.component.css']
})
export class ComHldyQpopupComponent implements OnInit, AfterViewInit, OnDestroy {

  public title = 'L_HLDY';
  public scrnId = '';
  public bodyState = 'down';

  private formUtil: FormUtil;
  public gridList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public searchForm!: FormGroup;
  public searchVo: ComHldyVo = new ComHldyVo();
  public codePot0008: Array<ItemInf> = new Array<ItemInf>();

  /** 팝업 레퍼런스(팝업창) */
  public popupRef?: BsModalRef;
  public isMobile = false;

  @ViewChild('flexGrid') private flexGrid!: WjFlexGrid;
  @ViewChild('paging') private paging!: CmmPagingComponent;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmCodeService: CmmCodeService,
    private comPopupService: ComPopupService,
    private comQuickMenuService: ComQuickMenuService,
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
    this.cmmCodeService.setCode('POT_0008').subscribe(data => this.codePot0008 = data);

    if(window.innerWidth < 760){
      this.isMobile = true;
    }
  }

  ngAfterViewInit() {
    this.click_Reset();
    setTimeout(()=>{
      this.event_initGrid(this.flexGrid);
      this.formUtil.changeWinSize();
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
      {header: 'L_BASE_DT',   binding: 'baseDt',   width: '*',  align: 'center'}, // Date de référence !==기준일자==!
      {header: 'L_HLDY_NM',   binding: 'hldyNm',   width: '2*', align: 'left'}, // Nom du jour férié !==공휴일명==!
      {header: 'L_HLDY_TP',   binding: 'hldyTpNm', width: '2*', align: 'left'}, // Type de jour férié !==공휴일구분코드==!
      {header: 'L_APLY_ORGN', binding: 'orgNm',    width: '2*', align: 'left'} // Bureau de douane d'application !==적용세관==!
    ];
    if(window.innerWidth < 760){
      gridHeader.splice(3, 1);
    }
    const grid = new ColumnProvider(flexGrid, gridHeader);
  }

  /**
   * Search Form Initialize
   */
  public click_Reset(){
    this.searchVo = new ComHldyVo();
    this.searchVo.baseYy = new Date().getFullYear() + '';
    this.gridList = new wjcCore.CollectionView<any>([]);
    this.paging.init();
  }

  /**
   * Search Button Click event
   */
  public click_Search(){
    this.comQuickMenuService_selectHldyList(0);
  }

  /**
   * Search Form Send
   */
  public comQuickMenuService_selectHldyList(pageIndex: number){
    this.searchVo.pageIndex = pageIndex;

    this.comQuickMenuService.selectHldyList(this.searchVo).subscribe(res => {
      if(res.resultList.length > 0){
        this.gridList = new wjcCore.CollectionView(res.resultList);
        this.paging.pagingInfo = res.paginationInfo;
        this.gridList.currentPosition = -1;
      }else{
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.gridList = new wjcCore.CollectionView<any>([]);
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
      this.comQuickMenuService_selectHldyList(this.searchVo.pageIndex);
    }
  }

  /**
   * cmm-modal-select : 조직코드 popup 이벤트 처리
   */
  public click_popupComOrgn(cmp: CmmModalSelectComponent){
    this.popupRef = this.modalService.show(ComOrgnPopupComponent, {class: 'modal-lg'});
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if(this.formUtil.checkClosePopup(this.popupRef)){
        if(this.popupRef?.content.confirm){
          const outputParam: any = this.popupRef.content.outputParam;
          cmp.value = outputParam.orgnCd; // 조직코드 세팅
          cmp.valueNm = outputParam.orgnNm; // 조직명 세팅
        }
        subscription.unsubscribe();
      }
    });
  }

  /**
   * cmm-modal-select : 조직코드 valueChange 이벤트 처리
   */
  public event_changeComOrgn(cmp: CmmModalSelectComponent){
    if(StringUtil.isBlank(cmp.value)) {
      cmp.valueNm = '';
      return;
    }
    if(cmp.value.length === 5) {
      const comOrgnVo:ComOrgnInfoVo = new ComOrgnInfoVo();
      comOrgnVo.orgnCd = cmp.value;
      this.comPopupService.selectComOrgnNm(comOrgnVo).subscribe(res => {
        if(ObjectUtil.isNotEmpty(res.orgnNm)) {
          cmp.valueNm = res.orgnNm;
        } else {
          cmp.valueNm = this.localeService.translate('L_NOT_FIND');
        }
      });
    } else {
      cmp.valueNm = '';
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
    }
  }

  /**
   * Close popup
   */
  public click_Close(event: any){
    this.bsModalRef.hide();
  }

}
