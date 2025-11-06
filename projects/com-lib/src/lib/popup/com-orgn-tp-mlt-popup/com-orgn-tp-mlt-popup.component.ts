import { BsModalRef } from 'ngx-bootstrap/modal';
import { BsModalService } from 'ngx-bootstrap/modal';
import { Component, OnInit, ViewChild, ElementRef, OnDestroy, AfterViewInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';

import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';

import { CmmPagingComponent } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { ComOrgnInfoVo } from '../../model/com-orgn-info-vo';
import { ComPopupService } from './../../services/com-popup.service';
import { FormUtil } from 'cmm-lib';
import { ItemInf } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { PageHeaderVo } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { WijmoUtil } from 'cmm-lib';
import { ObjectUtil } from 'cmm-lib';

@Component({
  selector: 'com-orgn-tp-mlt-popup',
  templateUrl: './com-orgn-tp-mlt-popup.component.html',
  styleUrls: ['./com-orgn-tp-mlt-popup.component.css']
})
export class ComOrgnTpMltPopupComponent implements OnInit, AfterViewInit, OnDestroy {

  public title = 'T_ORGN_INFO_INQT';
  public scrnId = '';

  public pageHeader: PageHeaderVo = new PageHeaderVo();

  private formUtil: FormUtil;
  /** inputParameter */
  public orgnTpCd: any;
  public uprOrgnCd: any;
  public uprOrgnMgmtCd: any;
  public hsrkOrgnMgmtCd: any;
  public lev: any;
  public orgnMgmtCds: any; // 파라미터명은 조직관리코드로 되어 있으나, 쿼리조회는 조직코드로 조회하고 있음. 수정필요
  public inputParam: any;
  /** outputParameter */
  public outputParam: any;

  /** Grid List */
  public gridList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  /** VO, FROM */
  public searchForm!: FormGroup;
  public searchVo: ComOrgnInfoVo = new ComOrgnInfoVo();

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
    this.searchForm = this.formUtil.getFormGroup(this.searchVo);
    this.scrnId = this.elRef.nativeElement.tagName.toUpperCase();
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
  public event_initGrid(gridList: WjFlexGrid){
    const gridHeader = [
      {header: '',        binding: 'chkSel',   width: 40 },
      {header: 'L_ORGN_CD', binding: 'orgnCd', width: '*', align: 'center'},
      {header: 'L_ORGN_TP_CD', binding: 'orgnTpNm', width: '*', align: 'left'},
      {header: 'L_ORGN_NM', binding: 'orgnNm', width: '3*', align: 'left'}
    ];

    const grid = new ColumnProvider(gridList, gridHeader);
    gridList.itemFormatter = this.grid_itemFormatter;
    WijmoUtil.setTooltip(gridList, [2, 3]);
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
        case 1 : html = orgnCd;
          styleYn = 'Y';
          break;
        case 2 : cellValue = rowValue.orgnTpNm;
          break;
        case 3 : cellValue = rowValue.orgnNm;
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
   * PagingInfo Change Event
   */
  public event_changedPagingInfo(pagingInfo: PaginationInfoVo){
    this.setOutParameter();
    this.formUtil.pagingToVo(this.searchVo, pagingInfo);
    if(pagingInfo.totalRecordCount > 0){
      this.comPopupService_selectComOrgnList(this.searchVo.pageIndex);
    }
  }

  /**
   * Search Form Send : 목록 조회
   */
  public click_Search(){
    this.comPopupService_selectComOrgnList(0);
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
    if(ObjectUtil.isNotEmpty(this.outputParam)) {
      this.bsModalRef.content.confirm = true;

      this.setOutParameter();

      // 코드, 코드값, 배열 3가지 값을 넘긴다.
      let orgnMgmtCds = '';
      let orgnNms = '';
      let orgnCds = '';

      for(let i = 0; i < this.itemArray.length; i++){
        orgnMgmtCds += this.itemArray[i].item + ',';
        orgnNms += this.itemArray[i].itemNm + ',';
        orgnCds += this.itemArray[i].itemLabel + ',';
      }
      orgnMgmtCds = orgnMgmtCds.substr(0, orgnMgmtCds.length - 1);
      orgnNms = orgnNms.substr(0, orgnNms.length - 1);
      orgnCds = orgnCds.substr(0, orgnCds.length - 1);

      this.outputParam.orgnMgmtCds = orgnMgmtCds;
      this.outputParam.orgnNms = orgnNms;
      this.outputParam.orgnCds = orgnCds;
      this.outputParam.itemArray = this.itemArray;

      this.bsModalRef.content.outputParam = this.outputParam;
      this.bsModalRef.hide();
    }
  }

  /**
   * Search Form Send : 목록 조회
   */
  public comPopupService_selectComOrgnList(pageIndex: number){
    this.searchVo.orgnTpCd = this.orgnTpCd;
    this.searchVo.uprOrgnCd = this.uprOrgnCd;
    this.searchVo.uprOrgnMgmtCd = this.uprOrgnMgmtCd;
    this.searchVo.hsrkOrgnMgmtCd = this.hsrkOrgnMgmtCd;
    this.searchVo.lev = this.lev;
    this.searchVo.inputCds = this.orgnMgmtCds;
    this.searchVo.pageIndex = pageIndex;

    this.comPopupService.selectComOrgnTpList(this.searchVo).subscribe(res => {
      if(res.resultList.length > 0){
        this.gridList = new wjcCore.CollectionView(res.resultList); // 조회결과 Grid세팅
        this.paging.pagingInfo = res.paginationInfo; // 페이징정보 세팅
        this.bsModalRef.content.outputParam = res.resultList[0];

        // 최초에 한번 값을 담는다.
        if(this.searchVo.frstChk === 'on') {
          if(this.orgnMgmtCds !== '') {

            if(res.inputList != null){
              for(let i = 0; i < res.inputList.length; i++){
                const newItem: ItemInf = {item:res.inputList[i].orgnMgmtCd, itemNm:res.inputList[i].orgnNm, itemLabel:res.inputList[i].orgnCd};
                this.itemArray.push(newItem);
              }
            }
            this.searchVo.frstChk = 'off';
          }
        }

        // 선택이 되어 있던 대상은 페이지 이동 후 체크 한다.
        for(let i = 0; i < this.gridList.items.length; i++){
          if(this.itemArray != null){
            for(let j = 0; j < this.itemArray.length; j++){
              if(this.gridList.items[i].orgnMgmtCd === this.itemArray[j].item) {
                this.gridList.items[i].chkSel = true;
              }
            }
          }
        }
      }else{
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.gridList = new wjcCore.CollectionView<any>([]);
        this.paging.init();
      }
    });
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
          if(this.itemArray[j].item === item.orgnMgmtCd) {
            isDupChk = true;
          }
        }

        if(!isDupChk) {
          const newItem: ItemInf = {item:item.orgnMgmtCd, itemNm:item.orgnNm, itemLabel:item.orgnCd};
          this.itemArray.push(newItem);
        }
      } else { // 체크 박스 미 선택
        for(let j = 0; j < this.itemArray.length; j++){
          if(this.itemArray[j].item === item.orgnMgmtCd) {
            if(!item.chkSel) {
              this.itemArray.splice(j, 1);
            }
          }
        }
      }
    }
  }

}
