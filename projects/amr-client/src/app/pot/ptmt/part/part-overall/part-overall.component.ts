import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, Injectable, OnInit, ViewChild } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ArrayUtil, CmmBase, CmmCodeService, CmmFileService, CmmLocaleService, CmmPagingComponent, CmmWjFlexGridComponent, ColumnGroupProvider, DateUtil, FormUtil, PageHeaderVo } from 'cmm-lib';
import { PotPtmtPartOverallVo } from '../model/pot-ptmt-part-overall-vo';
import * as wjcCore from "@grapecity/wijmo";
import { ListBox } from '@grapecity/wijmo.input';
import { closest, createElement, getElement, hasClass, hidePopup, removeChild, showPopup } from '@grapecity/wijmo';
import * as wjGridFilter from "@grapecity/wijmo.grid.filter";
import * as wjcGrid from "@grapecity/wijmo.grid";
import { ActivatedRoute, ActivatedRouteSnapshot, Router, RouterStateSnapshot } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';
import { CmmLoginService } from 'projects/amr-client/src/app/cmm/services/cmm-login.service';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import { FlexGrid, FormatItemEventArgs } from '@grapecity/wijmo.grid';
import { LoginUserInfoVo } from 'projects/amr-client/src/app/cmm/model/login-user-info-vo';
import { PotPtmtPartsInService } from '../service/pot-ptmt-parts-in.service';
import * as wjcXlsx from '@grapecity/wijmo.xlsx';
import * as wjcGridXlsx from '@grapecity/wijmo.grid.xlsx';

@Injectable()
export class PartOverallResolveService {
  constructor(private comCodeService?: CmmCodeService) { }
  // RTM_0001 교육상태
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return Promise.all([
      this.comCodeService.setComCodeList(
        "PTM_0001, POT_0070, COM_0111, COM_0113, COM_0115,POT_0071,POT_0078"
      ),
    ]);
  }
}

@Component({
  selector: 'part-overall',
  templateUrl: './part-overall.component.html',
  styleUrls: ['./part-overall.component.css']
})
export class PartOverallComponent extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;
  public searchForm: FormGroup;
  public searchRange: Array<string>;
  public searchVo: PotPtmtPartOverallVo = new PotPtmtPartOverallVo();
  public searchVoBefore: PotPtmtPartOverallVo = new PotPtmtPartOverallVo();


  public detlVo: PotPtmtPartOverallVo = new PotPtmtPartOverallVo();
  public detlForm: FormGroup;
  private _dragSrc: HTMLElement = null;
  private _dragDst: HTMLElement = null;
  private _isDragEnabled: boolean = false;
  public gridList1: wjcCore.CollectionView;
  public gridList2: wjcCore.CollectionView;
  public gridList3: wjcCore.CollectionView;
  public gridList4: wjcCore.CollectionView;
  public gridLayout1;
  public gridLayout2;
  public gridLayout3;
  public gridLayout4;

  gridFilter1: wjGridFilter.FlexGridFilter;
  gridFilter2: wjGridFilter.FlexGridFilter;
  gridFilter3: wjGridFilter.FlexGridFilter;
  gridFilter4: wjGridFilter.FlexGridFilter;
  public loginUserInfoVo: LoginUserInfoVo;

  @ViewChild("flexGrid1") public flexGrid1: CmmWjFlexGridComponent;
  @ViewChild("paging1") private paging1: CmmPagingComponent;
  @ViewChild("flexGrid2") public flexGrid2: CmmWjFlexGridComponent;
  @ViewChild("paging2") private paging2: CmmPagingComponent;
  @ViewChild("flexGrid3") public flexGrid3: CmmWjFlexGridComponent;
  @ViewChild("paging3") private paging3: CmmPagingComponent;
  @ViewChild("flexGrid4") public flexGrid4: CmmWjFlexGridComponent;
  @ViewChild("paging4") private paging4: CmmPagingComponent;
  @ViewChild("columnPicker", { static: true }) columnPicker: ListBox;


  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmLoginService: CmmLoginService,
    private potPtmtPartsInService: PotPtmtPartsInService,
    private cmmFileService: CmmFileService,
    private router: Router,
    private route: ActivatedRoute,
    private cmmCodeService: CmmCodeService,
    private cdr: ChangeDetectorRef,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.loginUserInfoVo = this.cmmLoginService.loginUserInfoVo;
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      this.click_Reset();
    });
  }
  ngOnInit(): void {
    this.pageHeader.title = "부품 총괄 집계표";
    this.pageHeader.scrnId = this.scrnId;
    this.searchForm = this.formUtil.getFormGroup(
      this.searchVo,
      this.searchVo.searchValid
    )
  }

  public event_changedRange(value: Array<string>) {
    this.searchVo.searchKeywordFrom = value[0];
    this.searchVo.searchKeywordTo = value[1];
  }

  public click_Reset() {
    this.searchVo = new PotPtmtPartOverallVo();
    this.searchVo.searchKeywordFrom = DateUtil.getYearFirstDay(),
      this.searchVo.searchKeywordTo = DateUtil.getToday(0)
    this.searchRange = [this.searchVo.searchKeywordFrom, this.searchVo.searchKeywordTo];
    this.gridList1 = new wjcCore.CollectionView<any>([]);
    this.gridList2 = new wjcCore.CollectionView<any>([]);
    this.gridList3 = new wjcCore.CollectionView<any>([]);
    this.gridList4 = new wjcCore.CollectionView<any>([]);
    this.paging1.init();
    this.paging2.init();
    this.paging3.init();
    this.paging4.init();
    this.detlVo = new PotPtmtPartOverallVo();
    this.click_Search();

    // this.radioVo.readOnly = 'IN';
    // this.radioVo.typeCode = 'IN';
  }

  public click_Search() {
    const validResult = this.formUtil.formValidMessage(this.searchForm, this.searchVo);
    if (validResult === 'true') {
      this.searchVoBefore = this.searchVo;
      this.select_potPtmtPartsInService0();
      this.select_potPtmtPartsInService1();
      this.select_potPtmtPartsInService2();
      this.select_potPtmtPartsInService3();
    } else {
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  public select_potPtmtPartsInService0() {
    this.potPtmtPartsInService.selectPartOverall2(this.searchVo).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {

        for (let index = 0; index < res.resultList.length; index++) {
          const element = res.resultList[index];
          element.rnum = index + 1;

          // 기본값
          element.stckQty;
          element.stckAmt;

          // 이월
          element.carryOverQty = (element.stckQty ?? 0) + (element.purchsQtyBefore ?? 0) - (element.reprQtySumBefore ?? 0);
          element.carryOverAmt = (element.stckAmt ?? 0) + (element.purchsAmtBefore ?? 0) - (element.reprAmtSumBefore ?? 0);

          // 구입
          element.inQty = element.purchsQtyNow ?? 0;
          element.inAmt = element.purchsAmtNow ?? 0;

          // 출고
          element.outQty = element.reprQtySumNow ?? 0;
          element.outAmt = element.reprAmtSumNow ?? 0;

          // 재고
          element.inventQty = element.carryOverQty + element.inQty - (element.changeQty ?? 0) - element.outQty;
          element.inventAmt = element.carryOverAmt + element.inAmt - (element.changeAmt ?? 0) - element.outAmt;

          element.count = `${element.partsCount}종 합계`
          element.rentlOffCdDis = this.cmmCodeService.getCode("POT_0070", element.rentlOffCd)
        }
        this.gridList1 = new wjcCore.CollectionView(res.resultList);
        this.paging1.pagingInfo.totalRecordCount = res.resultList.length;
      }
      else {
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.gridList1 = new wjcCore.CollectionView<any>([]);
        this.paging1.init();
      }
    });
  }

  public select_potPtmtPartsInService1() {
    this.searchVo.rentlOffCd = "OFF001";
    this.potPtmtPartsInService.selectPartOverall(this.searchVo).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        for (let index = 0; index < res.resultList.length; index++) {
          const element = res.resultList[index];
          element.rnum = index + 1;
          element.stockQtyBefore = element.totalPurchsQty - element.totalReprQty;
          element.stockAmtBefore = element.totalPurchsAmt - element.totalReprAmt;
          element.inventQty = element.stockQtyBefore + element.betweenPurchsQty - element.currentReprQty;
          element.inventAmt = element.stockAmtBefore + element.betweenPurchsAmt - element.currentReprAmt;
          element.rentlOffCdDis = this.cmmCodeService.getCode("POT_0070", element.rentlOffCd)
        }
        this.gridList2 = new wjcCore.CollectionView(res.resultList);
        this.paging2.pagingInfo.totalRecordCount = res.resultList.length;
      } else {
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.gridList2 = new wjcCore.CollectionView<any>([]);
        this.paging2.init();
      }
    });
  }

  public select_potPtmtPartsInService2() {
    this.searchVo.rentlOffCd = "OFF002";
    this.potPtmtPartsInService.selectPartOverall(this.searchVo).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        for (let index = 0; index < res.resultList.length; index++) {
          const element = res.resultList[index];
          element.rnum = index + 1;
          element.stockQtyBefore = element.totalPurchsQty - element.totalReprQty;
          element.stockAmtBefore = element.totalPurchsAmt - element.totalReprAmt;
          element.inventQty = element.stockQtyBefore + element.betweenPurchsQty - element.currentReprQty;
          element.inventAmt = element.stockAmtBefore + element.betweenPurchsAmt - element.currentReprAmt;
          element.rentlOffCdDis = this.cmmCodeService.getCode("POT_0070", element.rentlOffCd)
        }
        this.gridList3 = new wjcCore.CollectionView(res.resultList);
        this.paging3.pagingInfo.totalRecordCount = res.resultList.length;
      } else {
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.gridList3 = new wjcCore.CollectionView<any>([]);
        this.paging3.init();
      }
    });
  }

  public select_potPtmtPartsInService3() {
    this.searchVo.rentlOffCd = "OFF003";
    this.potPtmtPartsInService.selectPartOverall(this.searchVo).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        for (let index = 0; index < res.resultList.length; index++) {
          const element = res.resultList[index];
          element.rnum = index + 1;
          element.stockQtyBefore = element.totalPurchsQty - element.totalReprQty;
          element.stockAmtBefore = element.totalPurchsAmt - element.totalReprAmt;
          element.inventQty = element.stockQtyBefore + element.betweenPurchsQty - element.currentReprQty;
          element.inventAmt = element.stockAmtBefore + element.betweenPurchsAmt - element.currentReprAmt;
          element.rentlOffCdDis = this.cmmCodeService.getCode("POT_0070", element.rentlOffCd)
        }
        this.gridList4 = new wjcCore.CollectionView(res.resultList);
        this.paging4.pagingInfo.totalRecordCount = res.resultList.length;
      } else {
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.gridList4 = new wjcCore.CollectionView<any>([]);
        this.paging4.init();
      }
    });
  }

  public event_initGrid1(flexGrid: WjFlexGrid) {
    // var s = 'trnStrYmd'.concat('trnEndYmd');
    flexGrid.columnFooters.rows.push(new wjcGrid.GroupRow());
    const gridLayout = [
      { header: "사업소명", binding: 'rentlOffCdDis', width: 80, align: 'center' },
      { header: "", binding: 'count', width: '2*', align: 'center' },
      {
        header: '이월', columns: [ // 이월
          { header: this.localeService.translate('L_PART_QTY'), binding: 'carryOverQty', width: '*', align: 'right', aggregate: 'Sum' },
          { header: this.localeService.translate('B_FA_CALCULATOR'), binding: 'carryOverAmt', width: '*', align: 'right', aggregate: 'Sum' },
        ]
      },
      {
        header: '구입', columns: [ // 구입
          { header: this.localeService.translate('L_PART_QTY'), binding: 'inQty', width: '*', align: 'right', aggregate: 'Sum' },
          { header: this.localeService.translate('B_FA_CALCULATOR'), binding: 'inAmt', width: '*', align: 'right', aggregate: 'Sum' },
        ]
      },
      {
        header: '출고', columns: [ // 출고
          { header: this.localeService.translate('L_PART_QTY'), binding: 'outQty', width: '*', align: 'right', aggregate: 'Sum' },
          { header: this.localeService.translate('B_FA_CALCULATOR'), binding: 'outAmt', width: '*', align: 'right', aggregate: 'Sum' },
        ]
      },
      {
        header: '재고', columns: [ // 재고
          { header: this.localeService.translate('L_PART_QTY'), binding: 'inventQty', width: '*', align: 'right', aggregate: 'Sum' },
          { header: this.localeService.translate('B_FA_CALCULATOR'), binding: 'inventAmt', width: '*', align: 'right', aggregate: 'Sum' },
        ]
      }
    ];
    const grid = new ColumnGroupProvider(flexGrid, gridLayout);
    this.gridLayout1 = gridLayout;
    this.gridFilter1 = new wjGridFilter.FlexGridFilter(this.flexGrid1);

    this.gridFilter1.filterApplied.addHandler(() => {
      this.gridFilter1.grid.columns.forEach(col => {
        const colFilter = this.gridFilter1.getColumnFilter(col);
        if (colFilter?.valueFilter) {
          colFilter.valueFilter.maxValues = 1000;
        }
      });
    });


  }

  public event_initGrid2(flexGrid: WjFlexGrid) {
    // var s = 'trnStrYmd'.concat('trnEndYmd');
    flexGrid.columnFooters.rows.push(new wjcGrid.GroupRow());
    const gridLayout = [
      { header: this.localeService.translate('No'), binding: 'rnum', width: 60, align: 'center', aggregate: 'Cnt' },
      { header: "정비일자", binding: 'reprYmd', width: '2*', align: 'center' },
      { header: "상세기종", binding: 'mchnDtlNm', width: '2*', align: 'left' },
      { header: "모 델 명(규격)", binding: 'mchnFormAlias', width: '2*', align: 'left' },
      { header: "부품 ID", binding: 'partsId', width: '2*', align: 'left' },
      // { header: this.localeService.translate('L_MDL_NM'), binding: 'mchnFormAlias', width: '*', align: 'center' },
      { header: "정비내용", binding: 'reprCntnts', width: '2*', align: 'left' },
      {
        header: '이월', columns: [ // 이월
          { header: this.localeService.translate('L_PART_QTY'), binding: 'stockQtyBefore', width: '*', align: 'right', aggregate: 'Sum' },
          { header: this.localeService.translate('B_FA_CALCULATOR'), binding: 'stockAmtBefore', width: '*', align: 'right', aggregate: 'Sum' },
        ]
      },
      {
        header: '구입', columns: [ // 구입
          { header: this.localeService.translate('L_PART_QTY'), binding: 'betweenPurchsQty', width: '*', align: 'right', aggregate: 'Sum' },
          { header: this.localeService.translate('B_FA_CALCULATOR'), binding: 'betweenPurchsAmt', width: '*', align: 'right', aggregate: 'Sum' },
        ]
      },
      {
        header: '출고', columns: [ // 출고
          { header: this.localeService.translate('L_PART_QTY'), binding: 'currentReprQty', width: '*', align: 'right', aggregate: 'Sum' },
          { header: this.localeService.translate('B_FA_CALCULATOR'), binding: 'currentReprAmt', width: '*', align: 'right', aggregate: 'Sum' },
        ]
      },
      {
        header: '재고', columns: [ // 재고
          { header: this.localeService.translate('L_PART_QTY'), binding: 'inventQty', width: '*', align: 'right', aggregate: 'Sum' },
          { header: this.localeService.translate('B_FA_CALCULATOR'), binding: 'inventAmt', width: '*', align: 'right', aggregate: 'Sum' },
        ]
      },
      { header: "임대사업소", binding: 'rentlOffCdDis', width: '*', align: 'center' },
    ];
    const grid = new ColumnGroupProvider(flexGrid, gridLayout);
    this.gridLayout2 = gridLayout;
    this.gridFilter2 = new wjGridFilter.FlexGridFilter(this.flexGrid2);

    this.gridFilter2.filterApplied.addHandler(() => {
      this.gridFilter2.grid.columns.forEach(col => {
        const colFilter = this.gridFilter2.getColumnFilter(col);
        if (colFilter?.valueFilter) {
          colFilter.valueFilter.maxValues = 1000;
        }
      });
    });

  }

  public event_initGrid3(flexGrid: WjFlexGrid) {
    // var s = 'trnStrYmd'.concat('trnEndYmd');
    flexGrid.columnFooters.rows.push(new wjcGrid.GroupRow());
    const gridLayout = [
      { header: this.localeService.translate('No'), binding: 'rnum', width: 60, align: 'center', aggregate: 'Cnt' },
      { header: "정비일자", binding: 'reprYmd', width: '2*', align: 'center' },
      { header: "상세기종", binding: 'mchnDtlNm', width: '2*', align: 'left' },
      { header: "모 델 명(규격)", binding: 'mchnFormAlias', width: '2*', align: 'left' },
      { header: "부품 ID", binding: 'partsId', width: '2*', align: 'left' },
      // { header: this.localeService.translate('L_MDL_NM'), binding: 'mchnFormAlias', width: '*', align: 'center' },
      { header: "정비내용", binding: 'reprCntnts', width: '2*', align: 'left' },
      {
        header: '이월', columns: [ // 이월
          { header: this.localeService.translate('L_PART_QTY'), binding: 'stockQtyBefore', width: '*', align: 'right', aggregate: 'Sum' },
          { header: this.localeService.translate('B_FA_CALCULATOR'), binding: 'stockAmtBefore', width: '*', align: 'right', aggregate: 'Sum' },
        ]
      },
      {
        header: '구입', columns: [ // 구입
          { header: this.localeService.translate('L_PART_QTY'), binding: 'betweenPurchsQty', width: '*', align: 'right', aggregate: 'Sum' },
          { header: this.localeService.translate('B_FA_CALCULATOR'), binding: 'betweenPurchsAmt', width: '*', align: 'right', aggregate: 'Sum' },
        ]
      },
      {
        header: '출고', columns: [ // 출고
          { header: this.localeService.translate('L_PART_QTY'), binding: 'currentReprQty', width: '*', align: 'right', aggregate: 'Sum' },
          { header: this.localeService.translate('B_FA_CALCULATOR'), binding: 'currentReprAmt', width: '*', align: 'right', aggregate: 'Sum' },
        ]
      },
      {
        header: '재고', columns: [ // 재고
          { header: this.localeService.translate('L_PART_QTY'), binding: 'inventQty', width: '*', align: 'right', aggregate: 'Sum' },
          { header: this.localeService.translate('B_FA_CALCULATOR'), binding: 'inventAmt', width: '*', align: 'right', aggregate: 'Sum' },
        ]
      },
      { header: "임대사업소", binding: 'rentlOffCdDis', width: '*', align: 'center' },
    ];
    const grid = new ColumnGroupProvider(flexGrid, gridLayout);
    this.gridLayout3 = gridLayout;
    this.gridFilter3 = new wjGridFilter.FlexGridFilter(this.flexGrid3);

    this.gridFilter3.filterApplied.addHandler(() => {
      this.gridFilter3.grid.columns.forEach(col => {
        const colFilter = this.gridFilter3.getColumnFilter(col);
        if (colFilter?.valueFilter) {
          colFilter.valueFilter.maxValues = 1000;
        }
      });
    });

  }

  public event_initGrid4(flexGrid: WjFlexGrid) {
    // var s = 'trnStrYmd'.concat('trnEndYmd');
    flexGrid.columnFooters.rows.push(new wjcGrid.GroupRow());
    const gridLayout = [
      { header: this.localeService.translate('No'), binding: 'rnum', width: 60, align: 'center', aggregate: 'Cnt' },
      { header: "정비일자", binding: 'reprYmd', width: '2*', align: 'center' },
      { header: "상세기종", binding: 'mchnDtlNm', width: '2*', align: 'left' },
      { header: "모 델 명(규격)", binding: 'mchnFormAlias', width: '2*', align: 'left' },
      { header: "부품 ID", binding: 'partsId', width: '2*', align: 'left' },
      // { header: this.localeService.translate('L_MDL_NM'), binding: 'mchnFormAlias', width: '*', align: 'center' },
      { header: "정비내용", binding: 'reprCntnts', width: '2*', align: 'left' },
      {
        header: '이월', columns: [ // 이월
          { header: this.localeService.translate('L_PART_QTY'), binding: 'stockQtyBefore', width: '*', align: 'right', aggregate: 'Sum' },
          { header: this.localeService.translate('B_FA_CALCULATOR'), binding: 'stockAmtBefore', width: '*', align: 'right', aggregate: 'Sum' },
        ]
      },
      {
        header: '구입', columns: [ // 구입
          { header: this.localeService.translate('L_PART_QTY'), binding: 'betweenPurchsQty', width: '*', align: 'right', aggregate: 'Sum' },
          { header: this.localeService.translate('B_FA_CALCULATOR'), binding: 'betweenPurchsAmt', width: '*', align: 'right', aggregate: 'Sum' },
        ]
      },
      {
        header: '출고', columns: [ // 출고
          { header: this.localeService.translate('L_PART_QTY'), binding: 'currentReprQty', width: '*', align: 'right', aggregate: 'Sum' },
          { header: this.localeService.translate('B_FA_CALCULATOR'), binding: 'currentReprAmt', width: '*', align: 'right', aggregate: 'Sum' },
        ]
      },
      {
        header: '재고', columns: [ // 재고
          { header: this.localeService.translate('L_PART_QTY'), binding: 'inventQty', width: '*', align: 'right', aggregate: 'Sum' },
          { header: this.localeService.translate('B_FA_CALCULATOR'), binding: 'inventAmt', width: '*', align: 'right', aggregate: 'Sum' },
        ]
      },
      { header: "임대사업소", binding: 'rentlOffCdDis', width: '*', align: 'center' },
    ];
    const grid = new ColumnGroupProvider(flexGrid, gridLayout);
    this.gridLayout4 = gridLayout;
    this.gridFilter4 = new wjGridFilter.FlexGridFilter(this.flexGrid4);

    this.gridFilter4.filterApplied.addHandler(() => {
      this.gridFilter4.grid.columns.forEach(col => {
        const colFilter = this.gridFilter4.getColumnFilter(col);
        if (colFilter?.valueFilter) {
          colFilter.valueFilter.maxValues = 1000;
        }
      });
    });

  }
  ////////////////////////////////// 그리드 레이아웃 저장 ///////////////////////////////////

  onResetStateClick() {
    window.localStorage.removeItem("stat-past-gridState");
    history.go(0);
  }

  onSaveStateClick() {
  }

  ////////////////////////////////// 그리드 레이아웃 불러오기 ///////////////////////////////////

  onRestoreClick() {
  }

  _updateColumnMap(col) {
    if (col.dataMap) {
      col.dataMap.getDisplayValues = this.getMapUpdateFunction(col.dataMap);
    }
  }

  getMapUpdateFunction(dMap) {
  }

  ////////////////////////////////// 열 선택 시작 ///////////////////////////////////


  ////////////////////////////////// 열 선택 끝 ///////////////////////////////////

  async exportMultipleGrids(name: string) {
    const Pname = localStorage.getItem('printuserNm') ?? '';
    const now = new Date();
    const currentTime = now.toLocaleString();

    const grids = [
      { grid: this.flexGrid1, name: '총괄집계표' },
      { grid: this.flexGrid2, name: '본소' },
      { grid: this.flexGrid3, name: '산서분소' },
      { grid: this.flexGrid4, name: '산동분소' }
    ];

    const masterBook = new wjcXlsx.Workbook();

    for (const { grid, name: sheetName } of grids) {
      const book = await wjcGridXlsx.FlexGridXlsxConverter.saveAsync(grid, {
        includeColumnHeaders: true,
        includeStyles: true,
        formatItem: this._exportFormatItem ?? undefined
      });

      const sheet = book.sheets[0];
      sheet.name = sheetName;

      // 타이틀 행
      const titleRow = new wjcXlsx.WorkbookRow();
      titleRow.cells.push(new wjcXlsx.WorkbookCell());
      titleRow.cells[0].value = sheetName;
      titleRow.cells[0].colSpan = grid.columns.length;

      // 스타일 구성
      const style = new wjcXlsx.WorkbookStyle();
      style.hAlign = wjcXlsx.HAlign.Center;

      const font = new wjcXlsx.WorkbookFont();
      font.size = 40;
      font.bold = true;

      style.font = font;

      titleRow.cells[0].style = style;

      // 날짜/출력자 행
      const dateRow = new wjcXlsx.WorkbookRow();

      // 빈 셀들 먼저 채우기
      for (let i = 0; i < grid.columns.length; i++) {
        dateRow.cells.push(new wjcXlsx.WorkbookCell());
      }

      const lastIndex = grid.columns.length - 1;
      dateRow.cells[lastIndex].value = `조회기간 : ${this.searchVoBefore.searchKeywordFrom} - ${this.searchVoBefore.searchKeywordTo}`;

      // 스타일 설정ㅈ
      const style1 = new wjcXlsx.WorkbookStyle();
      style1.hAlign = wjcXlsx.HAlign.Right;

      const font1 = new wjcXlsx.WorkbookFont();
      font.size = 12;

      style1.font = font1;
      dateRow.cells[lastIndex].style = style1;

      sheet.rows.splice(0, 0, titleRow);
      sheet.rows.splice(1, 0, dateRow);

      masterBook.sheets.push(sheet); // 시트 누적 추가
    }

    // 마지막에 전체 저장
    masterBook.saveAsync(name + '.xlsx');
  }

}
