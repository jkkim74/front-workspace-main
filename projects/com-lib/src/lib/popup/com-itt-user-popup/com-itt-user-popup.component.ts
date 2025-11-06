import { BsModalRef } from 'ngx-bootstrap/modal';
import { BsModalService } from 'ngx-bootstrap/modal';
import { Component, OnInit, ViewChild, ElementRef, OnDestroy, AfterViewInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';

import * as wjcCore from '@grapecity/wijmo';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';

import { CmmPagingComponent } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { ComIttUserVo } from '../../model/com-itt-user-vo';
import { ComPopupService } from './../../services/com-popup.service';
import { FormUtil } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { ObjectUtil } from 'cmm-lib';
import { PageHeaderVo } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { WijmoUtil } from 'cmm-lib';
import { ItemInf } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';

/**
 *
 * 조직 팝업
 *
 * Park HanJung
 */
@Component({
  selector: 'com-itt-user-popup',
  templateUrl: './com-itt-user-popup.component.html',
  styleUrls: ['./com-itt-user-popup.component.css']
})
export class ComIttUserPopupComponent implements OnInit, AfterViewInit, OnDestroy {
  public title = 'T_ITT_USER_INQT';
  public scrnId = '';

  public pageHeader: PageHeaderVo = new PageHeaderVo();

  private formUtil: FormUtil;
  /** inputParameter */
  public inputParam: any;
  /** outputParameter */
  public outputParam: any;
  public ittCd: any;
  public orgnCd: any;

  /** Grid List */
  public gridList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  /** VO, FROM */
  public searchForm!: FormGroup;
  public searchVo: ComIttUserVo = new ComIttUserVo();

  public codeCOM0023: Array<ItemInf> = new Array<ItemInf>();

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
    this.searchForm = this.formUtil.getFormGroup(this.searchVo);
    this.scrnId = this.elRef.nativeElement.tagName.toUpperCase();

    this.cmmCodeService.setCode('COM_0023').subscribe(data => this.codeCOM0023 = data);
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
  public event_initGrid(gridList: WjFlexGrid){
    const gridHeader = [
      {header: 'L_USER_NM', binding: 'userNm',   width: '*',  minwidth:100, align: 'left'},
      {header: 'L_USER_TP', binding: 'userTpNm', width: '*',                align: 'center'},
      {header: 'L_ITT_NM',  binding: 'ittNm',    width: '2*', minwidth:100, align: 'left'},
      {header: 'L_ORGN_NM', binding: 'orgnNm',   width: '2*', minwidth:100, align: 'left'},
      {header: 'L_MOBL_NO', binding: 'moblNo',   width: '*',  minwidth:100, align: 'center'},
      {header: 'L_EML',     binding: 'eml',      width: '*',  minwidth:100, align: 'center'},
      {header: 'L_ADDR',    binding: 'userAddr', width: '3*', minwidth:100, align: 'left'},
      {header: 'L_GNDR',    binding: 'gndrNm',   width: '*',                align: 'center'}
    ];

    const grid = new ColumnProvider(gridList, gridHeader);
    WijmoUtil.setTooltip(gridList, [0, 2, 3, 6, 7]);
  }

  /**
   * Search Form Initialize : 조회영역 초기화
   */
  public click_Reset(){
    this.searchVo.ittNm = '';
    this.searchVo.orgnNm = '';
    this.searchVo.userNm = '';
    this.searchVo.userTpCd = '';
    this.gridList = new wjcCore.CollectionView<any>([]);
    this.paging.init();
  }

  /**
   * Search Form Send : 목록 조회
   */
  public click_Search(){
    this.comPopupService_selectComIttUserList(0);
  }

  /**
   * Search Form Send : 목록 조회
   */
  public comPopupService_selectComIttUserList(pageIndex: number){
    this.searchVo.pageIndex = pageIndex;
    this.searchVo.ittCd = this.ittCd;
    this.searchVo.orgnCd = this.orgnCd;
    this.comPopupService.selectComIttUserList(this.searchVo).subscribe(res => {
      if(res.resultList.length > 0){
        this.gridList = new wjcCore.CollectionView(res.resultList); // 조회결과 Grid세팅
        this.paging.pagingInfo = res.paginationInfo; // 페이징정보 세팅
        this.bsModalRef.content.outputParam = res.resultList[0];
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
      this.comPopupService_selectComIttUserList(this.searchVo.pageIndex);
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
    this.outputParam = this.gridList.currentItem as ComIttUserVo;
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
