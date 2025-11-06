import { Component, OnInit, ViewChild, ElementRef, OnDestroy, AfterViewInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';

import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';

import { FormUtil } from 'cmm-lib';
import { WijmoUtil } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { PageHeaderVo } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { CmmPagingComponent } from 'cmm-lib';
import { ComOrgnInfoVo } from '../../model/com-orgn-info-vo';
import { ComPopupService } from './../../services/com-popup.service';

/**
 *
 * !==조직 팝업==!
 *
 * Park HanJung
 */
@Component({
  selector: 'com-orgn-tp-popup',
  templateUrl: './com-orgn-tp-popup.component.html',
  styleUrls: ['./com-orgn-tp-popup.component.css']
})
export class ComOrgnTpPopupComponent implements OnInit, AfterViewInit, OnDestroy {

  public title = 'T_ORGN_INFO_INQT';
  public scrnId = '';

  public pageHeader: PageHeaderVo = new PageHeaderVo();

  private formUtil: FormUtil;
  /** inputParameter */
  public sctrCd: any;
  public orgnTpCd: any;
  public uprOrgnCd: any;
  public uprOrgnMgmtCd: any;
  public hsrkOrgnMgmtCd: any; // 속성명은 조직관리코드이지만, 조직코드로 매핑해야함
  public orgnCdNot: any;
  /** outputParameter */
  public outputParam: any;

  /** Grid List */
  public gridList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  /** VO, FROM */
  public searchForm!: FormGroup;
  public searchVo: ComOrgnInfoVo = new ComOrgnInfoVo();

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
    this.searchForm = this.formUtil.getFormGroup(this.searchVo);
    this.scrnId = this.elRef.nativeElement.tagName.toUpperCase();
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
      {header: 'L_ORGN_CD', binding: 'orgnCd', width: '*', align: 'center'},
      {header: 'L_ORGN_TP_CD', binding: 'orgnTpNm', width: '*', align: 'center'},
      {header: 'L_ORGN_NM', binding: 'orgnNm', width: '3*', align: 'left'}
    ];

    const grid = new ColumnProvider(gridList, gridHeader);
    gridList.itemFormatter = this.grid_itemFormatter;
    WijmoUtil.setTooltip(gridList, [2]);
  }
  private grid_itemFormatter(p: wjcGrid.GridPanel, r: number, c: number, cell: HTMLElement) {
    if(p.cellType === wjcGrid.CellType.Cell){
      let cellValue = p.getCellData(r, c, false);
      const rowValue = p.rows[r].dataItem;

      let html = '';
      let styleYn = 'N';
      let orgnCd = '';

      if(rowValue.lev === '1'){
        orgnCd = '<span style="color:#000000">'+rowValue.orgnCd+'</span>';
      }else if(rowValue.lev === '2'){
        orgnCd = '<span style="color:#FF0000">'+rowValue.orgnCd+'</span>';
      }else if(rowValue.lev === '3'){
        orgnCd = '<span style="color:#3669CF">'+rowValue.orgnCd+'</span>';
      }else if(rowValue.lev === '4'){
        orgnCd = '<span style="color:#FF6600">'+rowValue.orgnCd+'</span>';
      }else if(rowValue.lev === '5'){
        orgnCd = '<span style="color:#0B7903">'+rowValue.orgnCd+'</span>';
      }else if(rowValue.lev === '6'){
        orgnCd = '<span style="color:#00CCFF">'+rowValue.orgnCd+'</span>';
      }else{
        orgnCd = '<span style="color:#000000">'+rowValue.orgnCd+'</span>';
      }

      switch (c){ // 컬럼위치
        case 0 : html = orgnCd;
          styleYn = 'Y';
          break;
        case 1 : cellValue = rowValue.orgnTpNm;
          break;
        case 2 : cellValue = rowValue.orgnNm;
          break;
        default : break;
      }
      if(styleYn === 'Y'){
        if (cell.innerHTML !== html && html !== '') {
          cell.innerHTML = html;
        }
      }
    }
  }

  /**
   * Search Form Initialize : 조회영역 초기화
   */
  public click_Reset(){
    this.searchVo.orgnCd = '';
    this.searchVo.orgnNm = '';
    this.gridList = new wjcCore.CollectionView<any>([]);
    this.paging.init();
  }

  /**
   * Search Form Send : 목록 조회
   */
  public click_Search(){
    this.comPopupService_selectComOrgnList(0);
  }

  /**
   * Search Form Send : 목록 조회
   */
  public comPopupService_selectComOrgnList(pageIndex: number){
    this.searchVo.sctrCd = this.sctrCd;
    this.searchVo.orgnTpCd = this.orgnTpCd;
    this.searchVo.uprOrgnCd = this.uprOrgnCd;
    this.searchVo.uprOrgnMgmtCd = this.uprOrgnMgmtCd;
    this.searchVo.hsrkOrgnMgmtCd = this.hsrkOrgnMgmtCd; // 속성명은 조직관리코드이지만, 쿼리에서는 조직코드로 검색함
    this.searchVo.orgnCdNot = this.orgnCdNot;
    this.searchVo.pageIndex = pageIndex;

    this.comPopupService.selectComOrgnTpList(this.searchVo).subscribe(res => {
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
      this.comPopupService_selectComOrgnList(this.searchVo.pageIndex);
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
    this.outputParam = this.gridList.currentItem as ComOrgnInfoVo;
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
