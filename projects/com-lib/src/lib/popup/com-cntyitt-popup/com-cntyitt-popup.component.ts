import { BsModalRef } from 'ngx-bootstrap/modal';
import { BsModalService } from 'ngx-bootstrap/modal';
import { Component, OnInit, ViewChild, ElementRef, OnDestroy, AfterViewInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';

import * as wjcCore from '@grapecity/wijmo';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';

import { CmmPagingComponent } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { ComCntyittVo } from '../../model/com-cntyitt-vo';
import { ComPopupService } from './../../services/com-popup.service';
import { FormUtil } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { ObjectUtil } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { WijmoUtil } from 'cmm-lib';

/**
 *
 * !==국가기관 팝업==!
 *
 * Park HanJung
 */
@Component({
  selector: 'com-cntyitt-popup',
  templateUrl: './com-cntyitt-popup.component.html',
  styleUrls: ['./com-cntyitt-popup.component.css']
})
export class ComCntyittPopupComponent implements OnInit, AfterViewInit, OnDestroy {
  public title = 'T_CNTY_ITT_CD_INQT';
  public scrnId = '';
  private formUtil: FormUtil;
  /** inputParameter */
  public coDclrTpCd: any;
  public inputParam: any;
  /** outputParameter */
  public outputParam: any;

  /** Grid List */
  public gridList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  /** VO, FROM */
  public searchForm!: FormGroup;
  public searchVo: ComCntyittVo = new ComCntyittVo();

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
      this.formUtil.changeWinSize();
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
      {header: 'L_NO',               binding: 'rnum',          width: 60,   align: 'center'}, // N° !==번호==!
      {header: 'L_CNTY_ITT_CD',      binding: 'cntyIttCd',     width: '*',  minWidth: 100, align: 'center'}, // Code d'administration !==국가기관코드==!
      {header: 'L_CNTY_ITT_NM',      binding: 'cntyIttNm',     width: '2*', minWidth: 100, align: 'left'}, // Nom de l'administration !==국가기관명==!
      {header: 'L_CNTY_ITT_ABRT_NM', binding: 'cntyIttAbrtNm', width: '*',  minWidth: 100, align: 'left'}, // 번역필요 !== 국가기관약어명 ==!
      {header: 'L_ABLT_YN',          binding: 'abltYn',        width: '*',  minWidth: 100, align: 'center'} // 번역필요 !== 폐지여부 ==!
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
    WijmoUtil.setTooltip(flexGrid, [2]);
  }

  /**
   * Search Form Initialize : 조회영역 초기화
   */
  public click_Reset(){
    this.searchVo.cntyIttCd = '';
    this.searchVo.cntyIttAbrtNm = '';
    this.searchVo.cntyIttNm = '';
    this.gridList = new wjcCore.CollectionView<any>([]);
    this.paging.init();
  }

  /**
   * Search Form Send : 목록 조회
   */
  public click_Search(){
    this.comPopupService_selectCntyittList(0);
  }

  /**
   * Search Form Send : 목록 조회
   */
  public comPopupService_selectCntyittList(pageIndex: number){
    this.searchVo.pageIndex = pageIndex;
    this.comPopupService.selectCntyittList(this.searchVo).subscribe(res => {
      if(res.resultList.length > 0){
        this.gridList = new wjcCore.CollectionView(res.resultList); // 조회결과 Grid세팅
        this.paging.pagingInfo = res.paginationInfo; // 페이징정보 세팅
        this.bsModalRef.content.outputParam = res.resultList[0];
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
      this.comPopupService_selectCntyittList(this.searchVo.pageIndex);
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
    this.outputParam = this.gridList.currentItem as ComCntyittVo;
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
