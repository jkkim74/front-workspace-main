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
import { PageHeaderVo } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { StringUtil } from 'cmm-lib';

/**
 *
 * !==업체 팝업==!
 *
 * Park HanJung
 */
@Component({
  selector: 'com-co-popup',
  templateUrl: './com-co-popup.component.html',
  styleUrls: ['./com-co-popup.component.css']
})
export class ComCoPopupComponent implements OnInit, AfterViewInit, OnDestroy {
  public title = 'T_CO_INQT';
  public scrnId = '';
  private formUtil: FormUtil;

  /** inputParameter */
  public tin: any;
  public tinTpCd: any;
  public coNm: any;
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
    
    if(StringUtil.isNotEmpty(this.tin)){
      this.searchVo.tin = this.tin;
    }
    if(StringUtil.isNotEmpty(this.tinTpCd)){
      this.searchVo.tinTpCd = this.tinTpCd;
    }
    if(StringUtil.isNotEmpty(this.coNm)){
      this.searchVo.coNm = this.coNm;
    }
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_Reset(); // 검색조건 초기화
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
      {header: 'L_TIN', binding: 'tin', width: '2*', minwidth:100, align: 'center'},
      {header: 'L_CO_NM_1', binding: 'coNm', width: '2*', minwidth:100, align: 'left'},
      {header: 'L_TP_CD', binding: 'coTpNm', width: '*', align: 'center'},
      {header: 'L_STTS', binding: 'sttsTpNm', width: '*', align: 'center'},
      {header: 'L_ADDR', binding: 'coAddr', width: '3*', minwidth:100, align: 'left'}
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
    if(StringUtil.isNotEmpty(this.tin)){
      this.searchVo.tin = this.tin;
    }
    if(StringUtil.isNotEmpty(this.tinTpCd)){
      this.searchVo.tinTpCd = this.tinTpCd;
    }
    if(StringUtil.isNotEmpty(this.coNm)){
      this.searchVo.coNm = this.coNm;
    }
    this.searchVo.pageIndex = pageIndex;

    this.comPopupService.selectComCoList(this.searchVo).subscribe(res => {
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
   * PagingInfo Change Event
   */
  public event_changedPagingInfo(pagingInfo: PaginationInfoVo){
    this.formUtil.pagingToVo(this.searchVo, pagingInfo);
    if(pagingInfo.totalRecordCount > 0){
      this.comPopupService_selectComCoList(this.searchVo.pageIndex);
    }
  }

  /**
   * Grid Select Event
   */
  public event_selectGrid(value:any){
    this.outputParam = this.gridList.currentItem; // 그리드 선택시 입력폼 세팅
  }

  /**
   * Grid Select Event
   */
  public click_selectGrid(event){
    this.outputParam = this.gridList.currentItem as ComCoVo;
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
    this.bsModalRef.content.confirm = true;
    this.bsModalRef.content.outputParam = this.outputParam;
    this.bsModalRef.hide();
  }
}
