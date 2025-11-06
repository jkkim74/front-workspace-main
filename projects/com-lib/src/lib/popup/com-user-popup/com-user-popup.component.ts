import { BsModalRef } from 'ngx-bootstrap/modal';
import { BsModalService } from 'ngx-bootstrap/modal';
import { Component, OnInit, ViewChild, ElementRef, OnDestroy, AfterViewInit, Injectable } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';

import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';

import { CmmPagingComponent, PipeUtil, WijmoUtil } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
// import { ComCoVo } from '../../model/com-co-vo';
import { ComPopupService } from '../../services/com-popup.service';
import { FormUtil } from 'cmm-lib';
import { ItemInf } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { PageHeaderVo } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { ComMemberVo } from '../../model/com-member-vo';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';

@Injectable()
export class ComUserPopupResolveService {
  constructor(
    private cmmCodeService: CmmCodeService
  ) { }

  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return Promise.all([
      this.cmmCodeService.setComCodeList('COM_0027, POT_0065, COM_0082, COM_0016')
    ]);
  }
}
@Component({
  selector: 'com-user-popup',
  templateUrl: './com-user-popup.component.html',
  styleUrls: ['./com-user-popup.component.css']
})
export class ComUserPopupComponent implements OnInit, AfterViewInit, OnDestroy {
  public title = 'T_MBMT_INQT';
  public scrnId = '';
  private formUtil: FormUtil;

  /** inputParameter */
  public userId: any;
  public userNm: any;
  public tinTpCd: any;
  public coNm: any;
  public inputParam: any;
  /** outputParameter */
  public outputParam: any;

  public value: any;
  public valueNm: any;

  /** Grid List */
  public gridList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  /** VO, FROM */
  public searchForm!: FormGroup;
  public searchVo: ComMemberVo = new ComMemberVo();
  // public searchVo: ComCoVo = new ComCoVo();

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
    // this.cmmCodeService.setCode('COM_0027, POT_0065, COM_0082, COM_0016').subscribe(data => this.tinTpCdList = data);
  }

  ngOnInit() {
    this.scrnId = this.elRef.nativeElement.tagName.toUpperCase();
    this.searchForm = this.formUtil.getFormGroup(this.searchVo, this.searchVo.searchValid);

    this.searchVo.userId = this.userId;
    this.searchVo.userNm = this.userNm;
    this.searchVo.widrwYn = 'N';
    this.searchVo.userSttsCd = 'A';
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
      { header: 'L_MEMBER_ID', binding: 'ycgNo', width: 80, align: 'center', fomat: 'd' },
      { header: 'L_USER_NM', binding: 'userNm', width: '*', align: 'center' },
      { header: 'L_USER_ID', binding: 'userId', width: '*', align: 'center' },
      { header: 'L_TLPH_NO', binding: 'phoneNumber', width: '*', align: 'center', allowSorting: false },
      { header: 'L_MOBL_NO', binding: 'mobileNumber', width: '*', align: 'center', allowSorting: false },
      { header: 'L_GNDR', binding: 'gndrCd', width: '*', align: 'center', dataMap: WijmoUtil.buildDataMap('COM_0027') },
      { header: 'L_YR_BRTH', binding: 'brthYmd', width: '*', align: 'center' },
      // { header: 'L_MBSP_GD', binding: 'mbrLvlCd', width: '*', align: 'center', dataMap: WijmoUtil.buildDataMap('POT_0065') }, // TODO: 회원등급 수정 필요
      // { header: 'L_REG_DATE', binding: 'frstRgsrDttm', width: '*', align: 'center' },
      // { header: 'L_ADDR', binding: 'lotNoAddr', width: '2*', align: 'left' },
      { header: 'L_MEMO', binding: 'userDesc', width: '2*', align: 'left' }
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
    // flexGrid.itemFormatter = this.flexGrid_itemFormatter;
    // this.comPopupService_selectComUserList(0);
  }

  private flexGrid_itemFormatter(p: wjcGrid.GridPanel, r: number, c: number, cell: HTMLElement) {
    if (p.cellType === wjcGrid.CellType.Cell) { // regular cells
      const cellValue = p.getCellData(r, c, false);
      const binding = p.columns[c].binding;
      var formatValue = p.getCellData(r, c, true);
      const rowData = p.rows[r].dataItem;
      let html = '';

      switch (binding) {
        case 'phoneNumber':
          formatValue = rowData.phNoFst + '-' + rowData.phNoMdl + '-' + rowData.phNoLst;
          if (formatValue === '--') formatValue = '';
          break;
        case 'mobileNumber':
          formatValue = rowData.celPhFst + '-' + rowData.celPhMdl + '-' + rowData.celPhLst;
          if (formatValue === '--') formatValue = '';
          break;
        default:
          break;
      }

      html = '<div>' + formatValue + '</div>';
      if (cell.innerHTML !== html) {
        cell.innerHTML = html;
      }
    }
  }

  /**
   * Search Form Initialize : 조회영역 초기화
   */
  public click_Reset(){
    this.searchVo.userNm = '';
    this.gridList = new wjcCore.CollectionView<any>([]);
    this.searchVo.widrwYn = 'N';
    this.searchVo.userSttsCd = 'A';
    this.paging.init();
    // this.comPopupService_selectComUserList(0);
  }

  /**
   * Search Form Send : 목록 조회
   */
  public click_Search(){
    this.comPopupService_selectComUserList(0);
  }

  /**
   * Search Form Send : 목록 조회
   */
  public comPopupService_selectComUserList(pageIndex: number) {
    const validResult = this.formUtil.formValidMessage(this.searchForm, this.searchVo);
    if (validResult === 'true') {
      this.comPopupService.selectComUserList(this.searchVo).subscribe(res => {
        if (res.resultList.length > 0) {


          for (let index = 0; index < res.resultList.length; index++) {
            const element = res.resultList[index];
            element.phoneNumber = element.phNoFst + '-' + element.phNoMdl + '-' + element.phNoLst;
            if (element.phoneNumber === '--') element.phoneNumber = '';
            element.mobileNumber = element.celPhFst + '-' + element.celPhMdl + '-' + element.celPhLst;
            if (element.mobileNumber === '--') element.mobileNumber = '';
            element.frstRgsrDttm = PipeUtil.timestampYYYYMMDD(element.frstRgsrDttm);
          }


          this.gridList = new wjcCore.CollectionView(res.resultList); // 조회결과 Grid세팅
          this.paging.pagingInfo.totalRecordCount = res.resultList.length;
          this.bsModalRef.content.outputParam = res.resultList[0];
        } else {
          this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
          this.gridList = new wjcCore.CollectionView();
          this.paging.init();
        }
      });
    } else {
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }




  }

  /**
   * PagingInfo Change Event
   */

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
    this.outputParam = this.gridList.currentItem as ComMemberVo;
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
