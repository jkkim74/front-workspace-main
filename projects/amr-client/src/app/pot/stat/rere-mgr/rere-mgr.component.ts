import {
  AfterViewInit,
  ChangeDetectorRef,
  Component,
  ElementRef,
  Injectable,
  OnInit,
  ViewChild,
} from "@angular/core";
import { FormArray, FormGroup } from "@angular/forms";
import {
  ActivatedRoute,
  ActivatedRouteSnapshot,
  Router,
  RouterStateSnapshot,
} from "@angular/router";
import * as wjcCore from "@grapecity/wijmo";
import {
  closest,
  contains,
  createElement,
  getElement,
  hasClass,
  hidePopup,
  removeChild,
  showPopup,
} from "@grapecity/wijmo";
import { WjFlexGrid } from "@grapecity/wijmo.angular2.grid";
import * as wjcGrid from "@grapecity/wijmo.grid";
import { FlexGrid, FormatItemEventArgs } from "@grapecity/wijmo.grid";
import * as wjGridFilter from "@grapecity/wijmo.grid.filter";
import * as wjcGridPdf from "@grapecity/wijmo.grid.pdf";
import { ListBox } from "@grapecity/wijmo.input";
import * as wjcPdf from "@grapecity/wijmo.pdf";
import {
  ArrayUtil,
  CmmBase,
  CmmCodeService,
  CmmExcelExportComponent,
  CmmFileService,
  CmmLocaleService,
  CmmPagingComponent,
  CmmWjFlexGridComponent,
  ColumnGroupProvider,
  ColumnProvider,
  DateUtil,
  FormUtil,
  ObjectUtil,
  PageHeaderVo,
  PaginationInfoVo,
  PipeUtil,
  WijmoUtil,
} from "cmm-lib";
import { BsModalRef, BsModalService } from "ngx-bootstrap/modal";
import { ToastrService } from "ngx-toastr";
import { HitTestInfo } from "@grapecity/wijmo.chart";

// import { LoginUserInfoVo } from '../../../cmm/model/login-user-info-vo';
// import { CmmLoginService } from '../../../cmm/services/cmm-login.service';
// import { PotPtmtPartsOutService } from '../../ptmt/part/service/pot-ptmt-parts-out.service';
// import { PotPtmtPartsInService } from '../../ptmt/part/service/pot-ptmt-parts-in.service';
// import { PotPtmtPartsInVo } from '../../ptmt/part/model/pot-ptmt-part-in-vo';
// import { PotMyptNtarScmiVo } from '../../mypt/cmmn/model/pot-mypt-ntar-scmi-vo';
// import { PotPtmtPartsOutVo } from '../../ptmt/part/model/pot-ptmt-part-out-vo';
import { RadioVo } from "projects/sample/model/radio-vo";
// import { StatRentalStateService } from './service/stat-rental-state.service';
import { LoginUserInfoVo } from "projects/amr-client/src/app/cmm/model/login-user-info-vo";
import { CmmLoginService } from "projects/amr-client/src/app/cmm/services/cmm-login.service";
import { PotMyptNtarScmiVo } from "../../mypt/cmmn/model/pot-mypt-ntar-scmi-vo";
import { PotPtmtPartsInVo } from "../../ptmt/part/model/pot-ptmt-part-in-vo";
import { StatRereMgrVo } from "./model/stat-rere-mgr-vo";
import { palette } from "projects/amr-client/src/app/com/main-view/app.palette";
import { MainViewService } from "projects/amr-client/src/app/com/main-view/service/main-view.service";
import * as wjChart from "@grapecity/wijmo.chart";
import { isThisSecond } from "date-fns";
import { jsDocComment } from "@angular/compiler";
import { StatRereMgrService } from "./service/stat-rere-mgr.service";
import { StatPrintHistoryVo } from "../print-history/model/stat-print-history-vo";
import { StatPrintHistoryService } from "../print-history/service/print-history.service";
import { ComPrintService } from "../../com/service/com-print.service";

@Injectable()
export class StatRereMgrResolveService {
  constructor(private comCodeService?: CmmCodeService) { }
  // RTM_0001 교육상태
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return Promise.all([
      this.comCodeService.setComCodeList(
        "PTM_0001, POT_0070, COM_0111, COM_0113, COM_0115,POT_0071,POT_0078,POT_0065"
      ),
    ]);
  }
}

@Component({
  selector: "rere-mgr",
  templateUrl: "./rere-mgr.component.html",
  styleUrls: ["./rere-mgr.component.css"],
})
export class StatRereMgrComponent extends CmmBase implements OnInit, AfterViewInit {
  public dataList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;

  public searchVo: StatRereMgrVo = new StatRereMgrVo();
  private colWidths = [
    4,   // 5.56%
    12,   // 16.67%
    7,   // 11.11%
    25,   // 27.78%
    8, // 8.33%
    8, // 8.33%
    7,   // 5.56%
    10,
    10,
    9    // 16.67%
  ];
  private groups;
  public searchForm: FormGroup;
  public searchRange: Array<string>;
  public searchRange2: Array<string>;

  public detlVo: StatRereMgrVo = new StatRereMgrVo();
  public detlForm: FormGroup;
  private _dragSrc: HTMLElement = null;
  private _dragDst: HTMLElement = null;
  private _isDragEnabled: boolean = false;
  public gridList: wjcCore.CollectionView;
  public gridList2: wjcCore.CollectionView;
  gridFilter: wjGridFilter.FlexGridFilter;
  public gridLayout;
  public groupList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public selectedOff = '';
  public rentlOffCd = "";
  public searchDate = "";
  public dataItem;
  public searchIf = this.cmmCodeService.getParam("P_PAST_MGR_SEARCH") === 'Y';
  public PrintPermissionRegister = this.cmmCodeService.getParam("P_PRINT_PER_REG") === 'Y';
  public StorageLedger = this.cmmCodeService.getParam("P_PRINT_STO_LED") === 'Y';
  public city = this.cmmCodeService.getParam("P_CIPR") + " " + this.cmmCodeService.getParam("P_CICO");

  @ViewChild("flexGrid") public flexGrid: CmmWjFlexGridComponent;
  @ViewChild("flexGrid2") public flexGrid2: CmmWjFlexGridComponent;
  @ViewChild("paging") private paging: CmmPagingComponent;
  @ViewChild("columnPicker", { static: true }) columnPicker: ListBox;

  constructor(
    public mainViewService: MainViewService,
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmLoginService: CmmLoginService,
    private cmmFileService: CmmFileService,
    private cmmCodeService: CmmCodeService,
    private router: Router,
    private route: ActivatedRoute,
    private statRereMgrService: StatRereMgrService,
    private cdr: ChangeDetectorRef,
    public elRef: ElementRef,
    private statPrintHistoryService: StatPrintHistoryService,
    private comPrintService: ComPrintService,
  ) {
    super(elRef);
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.pageHeader.title = "임대료 감면 현황";
    this.pageHeader.scrnId = this.scrnId;
    this.searchForm = this.formUtil.getFormGroup(
      this.searchVo,
      this.searchVo.searchValid
    )

  }
  override ngOnDestroy(): void {
  }


  ngAfterViewInit(): void {
    setTimeout(() => {
      this.click_Reset();
    });
  }

  /**
   * 다중 폼 유효성 검사를 위한 폼 데이터 배열
   */
  get formData(): FormArray {
    const formArr: FormArray = <FormArray>this.detlForm.get("scmiList");
    return formArr;
  }
  /**
   *그리드 초기화
   */
  public event_initGrid(flexGrid: WjFlexGrid) {
    flexGrid.loadedRows.addHandler(() => {
      if (flexGrid.rows.length > 0) {
        flexGrid.select(new wjcGrid.CellRange(0, 2), true);
      }
    });
    this.gridFilter = new wjGridFilter.FlexGridFilter(this.flexGrid);

    this.gridFilter.filterApplied.addHandler(() => {
      this.gridFilter.grid.columns.forEach(col => {
        const colFilter = this.gridFilter.getColumnFilter(col);
        if (colFilter?.valueFilter) {
          colFilter.valueFilter.maxValues = 1000;
        }
      });
    });
  }

  public event_clickGrid(e: MouseEvent) {
  }

  private flexGrid_itemFormatter(
    p: wjcGrid.GridPanel,
    r: number,
    c: number,
    cell: HTMLElement
  ) {
    if (p.cellType === wjcGrid.CellType.Cell) {
      // regular cells
      const cellValue = p.getCellData(r, c, false);
      const binding = p.columns[c].binding;
      var formatValue = p.getCellData(r, c, true);
      let html = "";

      switch (
      c // Position de la colonne !==컬럼위치==!
      ) {
        default:
          html = "<div>" + formatValue + "</div>";
          // cell.onclick = () => this.event_selectGrid(c);
          break;
      }
    }
  }

  /**
   * 조회영역 초기화
   */
  public click_Reset() {
    this.searchVo = new StatRereMgrVo();
    if (this.city == "경상북도 청도군") {
      this.searchRange = [
        this.searchVo.searchKeywordFrom = "",
        this.searchVo.searchKeywordTo = ""
      ];
      this.searchRange2 = [
        this.searchVo.searchKeywordFrom2 = DateUtil.getYearFirstDay(),
        this.searchVo.searchKeywordTo2 = DateUtil.getToday(0)
      ];
    } else {
      if (this.searchIf) {
        this.searchRange = [
          this.searchVo.searchKeywordFrom = "",
          this.searchVo.searchKeywordTo = ""
        ];
        this.searchRange2 = [
          this.searchVo.searchKeywordFrom2 = DateUtil.getToday(0),
          this.searchVo.searchKeywordTo2 = DateUtil.getToday(0)
        ];
      } else {
        this.searchRange = [
          this.searchVo.searchKeywordFrom = DateUtil.getToday(0),
          this.searchVo.searchKeywordTo = DateUtil.getToday(0)
        ];
        this.searchRange2 = [
          this.searchVo.searchKeywordFrom2 = "",
          this.searchVo.searchKeywordTo2 = ""
        ];
      }
    }

    this.searchVo.rentlOffCd = this.cmmLoginService.loginVo.rentlOffCd;
    this.searchVo.searchIf = String(this.searchIf);

    this.gridList = new wjcCore.CollectionView<any>([]);
    this.detlVo = new StatRereMgrVo();
    this.click_Search();

    // this.radioVo.readOnly = 'IN';
    // this.radioVo.typeCode = 'IN';
  }

  /**
   * 목록 조회
   */
  public click_Search() {
    this.statRereMgrService.selectRereMgrList(this.searchVo).subscribe((res) => {
      // map()을 사용하여 새로운 배열을 생성하면서 코드 변환 적용
      this.rentlOffCd = this.searchVo.rentlOffCd
        ? this.cmmCodeService.getCode('POT_0070', this.searchVo.rentlOffCd)
        : '전체';
      this.searchDate = this.searchVo.searchKeywordFrom + " ~ " + this.searchVo.searchKeywordTo;
      for (let index = 0; index < res.resultList.length; index++) {
        const element = res.resultList[index];
        this.selectedOff = this.searchVo.rentlOffCd
        if (this.selectedOff == "") {
          element.all = "전체";
        }
        element.rentlOffCd = this.cmmCodeService.getCode('POT_0070', element.rentlOffCd);
        element.payMethCd = this.cmmCodeService.getCode('POT_0071', element.payMethCd);
        element.discCode = this.cmmCodeService.getCode('POT_0065', element.discCode);
        element.discCode = this.extractValueInParentheses(element.discCode);
      }

      this.dataItem = res.resultList.sort((a, b) => {
        return new Date(a.rentBgnYmd).getTime() - new Date(b.rentBgnYmd).getTime();
      });
      this.paging.pagingInfo.totalRecordCount = res.resultList.length;

      this.dataItem = this.dataItem.map((item, index) => ({
        ...item,
        No: index + 1,
        rentlRange: item.rentBgnYmd + " ~ " + item.rentEndYmd,
        mchnIndex: 1,
      }));
      // CollectionView에 정렬 및 그룹화 적용
      if (this.selectedOff == "") {
        this.gridList = new wjcCore.CollectionView(res.resultList, {
          sortDescriptions: ['all', 'rentlOffCd', 'payMethCd'],
          groupDescriptions: ['all', 'rentlOffCd', 'payMethCd']
        });
      } else {
        this.gridList = new wjcCore.CollectionView(res.resultList, {
          sortDescriptions: ['rentlOffCd', 'payMethCd'],
          groupDescriptions: ['rentlOffCd', 'payMethCd']
        });
      }
      this.gridList.sortDescriptions.clear(); // 기존 정렬 초기화
      this.gridList.sortDescriptions.push(new wjcCore.SortDescription("index", true));
    });
  }

  /**
   * 조회 리스트
   */
  public select_datil(pageIndex: number) {

  }

  public event_changedRange(value: Array<string>) {
    this.searchVo.searchKeywordFrom = value[0];
    this.searchVo.searchKeywordTo = value[1];
  }


  public event_changedRange2(value: Array<string>) {
    this.searchVo.searchKeywordFrom2 = value[0];
    this.searchVo.searchKeywordTo2 = value[1];
  }


  extractValueInParentheses(input: string): string | null {
    const match = input.match(/\(([^)]+)\)/); // Regular expression to find text within parentheses
    return match ? match[1] : null; // Return the matched value or null if no match found
  }


  ////////////////////////////////// 그리드 레이아웃 저장 ///////////////////////////////////

  onResetStateClick() {
    // window.localStorage.removeItem("stat-past-gridState");
    // history.go(0);
  }

  onSaveStateClick() {
    // var state = {
    //   columns: this.flexGrid.columnLayout,
    //   filterDefinition: this.gridFilter.filterDefinition,
    //   sortDescriptions: this.flexGrid.collectionView.sortDescriptions.map(function (sortDesc) {
    //     return { property: sortDesc.property, ascending: sortDesc.ascending };
    //   })
    // }
    // var mapCols = [];
    // this.flexGrid.columns.forEach(col => {
    //   if (col.dataMap) {
    //     mapCols.push({
    //       binding: col.binding,
    //       valuePath: col.dataMap.selectedValuePath,
    //       displayPath: col.dataMap.displayMemberPath,
    //       mapData: col.dataMap.collectionView.items
    //     });
    //   }
    // });
    // state['mapCols'] = mapCols;
    // localStorage['stat-past-gridState'] = JSON.stringify(state);
  }

  ////////////////////////////////// 그리드 레이아웃 불러오기 ///////////////////////////////////

  onRestoreClick() {
    // var json = localStorage['stat-past-gridState'];
    // if (json) {
    //   var state = JSON.parse(json);
    //   //
    //   // restore column layout (order/width)
    //   this.flexGrid.columnLayout = state.columns;
    //   // restore filter definitions
    //   this.gridFilter.filterDefinition = state.filterDefinition;
    //   //
    //   // restore sort state
    //   var view = this.flexGrid.collectionView;
    //   console.log(this.flexGrid.collectionView);
    //   if (view) {
    //     view.deferUpdate(function () {
    //       view.sortDescriptions.clear();
    //       for (var i = 0; i < state.sortDescriptions.length; i++) {
    //         var sortDesc = state.sortDescriptions[i];
    //         view.sortDescriptions.push(
    //           new wjcCore.SortDescription(sortDesc.property, sortDesc.ascending)
    //         );
    //       }
    //     });
    //   }
    //   //restore dataMap
    //   state.mapCols.forEach(map => {
    //     var col = this.flexGrid.columns.getColumn(map.binding);
    //     if (col) {
    //       col.dataMap = new wjcGrid.DataMap(map.mapData, map.valuePath, map.displayPath);
    //     }
    //   });
    // }
  }

  _updateColumnMap(col) {
    if (col.dataMap) {
      col.dataMap.getDisplayValues = this.getMapUpdateFunction(col.dataMap);
    }
  }

  getMapUpdateFunction(dMap) {
    let fun = (item) => {
      if (!item) {
        return dMap.collectionView.items.map(
          (item) => item[dMap.selectedValuePath]
        );
      }

      let curDisplay = dMap.collectionView.items
        .filter((cml) => {
          if (cml.key < item.id) {
            return true;
          }
          return false;
        })
        .map((pz) => pz.name);

      return curDisplay;
    };
    return fun;
  }

  ////////////////////////////////// 열 선택 시작 ///////////////////////////////////

  handleDragStart(e: DragEvent) {
    this._dragSrc = <HTMLElement>closest(e.target, ".wj-listbox-item");
    if (this._dragSrc) {
      e.dataTransfer.setData("text", this._dragSrc.innerHTML);
      e.dataTransfer.effectAllowed = "move";
    }
  }

  handleDragOver(e: DragEvent) {
    const dragOver = <HTMLElement>closest(e.target, ".wj-listbox-item");
    if (this._dragDst && this._dragDst !== dragOver) {
      this._removeDropMarker();
    }
    if (dragOver && dragOver !== this._dragSrc) {
      e.preventDefault();
      e.dataTransfer.dropEffect = "move";

      this._dragDst = dragOver;

      const src = this._getElementIndex(this._dragSrc);
      const dst = this._getElementIndex(this._dragDst);
      this._removeDropMarker();
      this._addDropMarker(dst > src);
    } else {
      this._dragDst = null;
    }
  }

  handleDrop(e: DragEvent) {
    if (this._dragSrc && this._dragDst) {
      e.preventDefault();
      const src = this._getElementIndex(this._dragSrc);
      const dst = this._getElementIndex(this._dragDst);
      this.flexGrid.columns.moveElement(src, dst);
    }
  }

  handleDragEnd(e: DragEvent) {
    this._dragSrc = null;
    this._dragDst = null;
    this._removeDropMarker();
  }

  enableDrag(e: Event) {
    const element = <HTMLInputElement>e.target;
    this._isDragEnabled = element.checked;
    const host = this.columnPicker.hostElement;
    const items = host.getElementsByClassName("wj-listbox-item");
    for (let i = 0; i < items.length; i++) {
      this._enableDragItem(items[i], this._isDragEnabled);
    }
  }

  private _enableDragItem(item: Element, enabled: boolean) {
    item.setAttribute("draggable", enabled.toString());
  }

  private _getElementIndex(element: Element): number {
    const parent = element.parentElement;
    const siblings = Array.prototype.slice.call(parent.children);
    return siblings.indexOf(element);
  }

  private _removeDropMarker() {
    removeChild(getElement(".drop-marker"));
  }

  private _addDropMarker(isAfterPos: boolean) {
    const itemsGap = 10;
    const width = 6;
    const margin = itemsGap / width;
    const height = this._dragDst.clientHeight;
    const topPos = this._dragDst.offsetTop;
    const leftPos = isAfterPos
      ? this._dragDst.offsetLeft + this._dragDst.clientWidth + margin
      : this._dragDst.offsetLeft - itemsGap + margin;
    const css = `top:${topPos}px;left:${leftPos}px;height:${height}px;width:${width}px`;
    const html = `<div class="drop-marker" style="${css}">&nbsp</div>`;
    createElement(html, this.columnPicker.hostElement);
  }

  ////////////////////////////////// 열 선택 끝 ///////////////////////////////////



  printDoc() {
    let title = '결제방식별 임대내역';
    const deltVo = new StatPrintHistoryVo();
    let now = new Date();
    let currentDate = now.toLocaleString();
    const Pname = localStorage.getItem('printuserNm');
    deltVo.printNm = title;
    deltVo.prvcYn = 'Y'
    deltVo.printTypeCd = "PRT003";
    deltVo.frstRgsrDttm = now.toISOString();
    this.statPrintHistoryService.insertPrintHis(deltVo).subscribe(res => {
      if (ObjectUtil.isNotEmpty(res.resultVo)) {
        let offName = '';
        const code = this.cmmCodeService.codeList.get("POT_0070");
        code.forEach(item => {
          if (item.item === this.selectedOff) {
            offName = item.itemNm;
          }
        });
        if (offName == "") {
          offName = "전체";
        }
        let doc = new wjcCore.PrintDocument({
          copyCss: false
        });

        doc.addCSS(`
      @media print {
        size: landscape;
        @page {
          margin: 10mm;
        }
        body {
          writing-mode: horizontal-tb !important;
          text-align: center; /* 
        }
        table {
          margin: 0 auto; /* 
          text-align: center; /* 
        }
      }
    `);
        doc.append('<link href="https://maxcdn.bootstrapcdn.com/bootstrap/3.3.7/css/bootstrap.min.css" rel="stylesheet">');
        doc.append('<link href="https://cdn.mescius.com/wijmo/5.latest/styles/wijmo.min.css" rel="stylesheet">');
        doc.append('<br/><br/>');
        doc.append('<h1 style="text-align: center; width: 100%;">' + title + " (" + offName + ")" + '</h1>');
        doc.append(`
          <div style="display: flex; justify-content: space-between; font-size: 14px;">
            <span>조회날짜 : ${this.searchVo.searchKeywordFrom} ~ ${this.searchVo.searchKeywordTo}</span>
            <span>출력일자 : ${currentDate} 출력자 : ${Pname}</span>
          </div>
        `);

        let tbl = this._renderGroupedTable(this.flexGrid);
        doc.append(tbl);
        doc.print();
      }
    });
  }

  private _renderGroupedTable(flex: wjcGrid.FlexGrid) {
    let cv = flex.collectionView;
    let tbl = `<table style="border: 1px solid black; border-collapse: collapse; font-size: small;
                          margin: 0 auto; text-align: center; width: 99%;">`;

    if (flex.headersVisibility & wjcGrid.HeadersVisibility.Column) {
      tbl += '<thead style="border: 1px solid black; background-color: #F4F4F4 !important; text-align: center;">';
      for (let r = 0; r < flex.columnHeaders.rows.length; r++) {
        tbl += this._renderRow(flex.columnHeaders, r);
      }
      tbl += '</thead>';
    }

    tbl += '<tbody>';
    this.groups = this.countSubGroups(cv);

    let renderIndex = 0;  // 전체 출력 줄 수 카운터

    if (cv.groups && cv.groups.length > 0) {
      cv.groups.forEach(group => {
        tbl += this._renderGroupRecursive(group, 0, renderIndex);
      });
    } else {
      for (let r = 0; r < flex.rows.length; r++) {
        tbl += this._renderRow(flex.cells, r, renderIndex++);
      }
    }

    tbl += '</tbody></table>';
    return tbl;
  }

  private _renderRow(panel: wjcGrid.GridPanel, r: number, renderIndex?: number) {
    let tr = '', row = panel.rows[r];
    let visibleColumns = this.getVisibleColumns();

    if (row.renderSize > 0) {
      // 🎨 행 배경색 계산
      const bgColor = renderIndex != null
        ? (renderIndex % 2 === 0 ? '#f9f9f9' : '#e6e6e6')
        : '#ffffff';

      tr += `<tr style="border: 1px solid black; background-color: ${bgColor};">`;

      for (let c = 0; c < visibleColumns.length; c++) {
        let col = visibleColumns[c];
        if (col.renderSize > 0) {
          let widthStyle = this.colWidths[c] ? `width: ${this.colWidths[c]}%;` : '';
          let textAlign = 'center';

          if (c === 3) {
            textAlign = 'left';
          }
          else if (c === 7 || c === 8) {
            textAlign = 'right';
          }

          let style = `${widthStyle} border: 1px solid black; height: 40px; padding-right: 6px; text-align: ${textAlign};`;

          let content = panel.getCellData(r, col.index, true);
          if (!row.isContentHtml && !col.isContentHtml) {
            content = wjcCore.escapeHtml(content);
          }

          if (panel.cellType == wjcGrid.CellType.ColumnHeader) {
            tr += `<th style="border: 1px solid black; height: 40px; padding-right: 6px; text-align: center;">${content}</th>`;
          } else {
            let raw = panel.getCellData(r, col.index, false);
            if (raw === true) content = '&#9745;';
            else if (raw === false) content = '&#9744;';

            tr += `<td style="${style}">${content}</td>`;
          }
        }
      }

      tr += '</tr>';
    }
    return tr;
  }

  private _renderGroupRecursive(group: wjcCore.CollectionViewGroup, level: number, renderIndex: number): string {
    let indent = "";

    if (this.groups == 2) {
      if (level == 0) {
        indent = "입대사업소 : ";
      } else if (level == 1) {
        indent = "&nbsp;&nbsp;결제방식 : ";
      }
    } else {
      if (level == 1) {
        indent = "&nbsp;&nbsp;입대사업소 : ";
      } else if (level == 2) {
        indent = "&nbsp;&nbsp;&nbsp;&nbsp;결제방식 : ";
      }
    }

    let sumRentlPerd = group.getAggregate(wjcCore.Aggregate.Sum, 'rentlPerd');
    let sumRentlAmtTotal = PipeUtil.number(group.getAggregate(wjcCore.Aggregate.Sum, 'rentlAmtTotal'));
    let basicRentlAmt = PipeUtil.number(group.getAggregate(wjcCore.Aggregate.Sum, 'basicRentlAmt'));
    let visibleColumns = this.getVisibleColumns();
    let groupWidth = visibleColumns.slice(0, 6).reduce((acc, val, index) => acc + this.colWidths[index], 0);

    const bgColor = renderIndex % 2 === 0 ? '#DDDDDD' : '#F4F4F4';

    let html = `<tr style="background-color: ${bgColor} !important; font-weight: bold;">`;

    html += `<td colspan="6" style="padding: 8px; border: 1px solid black; text-align: left; width: ${groupWidth}%;">
                ${indent}${group.name} (${group.items.length}건)
             </td>`;

    html += `<td style="padding: 8px; border: 1px solid black; text-align: center; width: ${this.colWidths[6]}%;">
                ${sumRentlPerd}
             </td>`;

    html += `<td style="padding: 8px; border: 1px solid black; text-align: right; width: ${this.colWidths[7]}%;">
                ${basicRentlAmt}
             </td>`;
    html += `<td style="padding: 8px; border: 1px solid black; text-align: right; width: ${this.colWidths[8]}%;">
             ${sumRentlAmtTotal}
          </td>`;
    html += `<td style="padding: 8px; border: 1px solid black; text-align: right; width: ${this.colWidths[9]}%;">
       </td>`;
    html += `</tr>`;

    renderIndex++;  // 다음 줄로 이동

    if (group.groups && group.groups.length > 0) {
      group.groups.forEach(subGroup => {
        html += this._renderGroupRecursive(subGroup, level + 1, renderIndex++);
      });
    } else {
      group.items.forEach(item => {
        const row = this.flexGrid.rows.find(r => r.dataItem === item);
        if (row) {
          html += this._renderRow(this.flexGrid.cells, this.flexGrid.rows.indexOf(row), renderIndex++);
        }
      });
    }

    return html;
  }

  private getVisibleColumns() {
    return this.flexGrid.columns.filter(col => col.visible);
  }

  click_StorageLedgerPrint() {
    let wkLoadTotal = 0;
    let reductionAmtTotal = 0;
    let rentlTotalAmt = 0;
    let dlvryAmtTotal = 0;
    let rentlAmtTotalTotal = 0;
    let rentlPerdTotal = 0;
    let mchnIndexTotal = 0;
    let conVo = JSON.parse(JSON.stringify(this.dataItem));
    for (let index = 0; index < conVo.length; index++) {
      const element = conVo[index];
      wkLoadTotal += element.wkLoad;
      reductionAmtTotal += element.reductionAmt;
      rentlTotalAmt += element.rentlAmt;
      dlvryAmtTotal += element.dlvryAmt;
      rentlAmtTotalTotal += element.rentlAmtTotal;
      rentlPerdTotal += element.rentlPerd;
      mchnIndexTotal += element.mchnIndex;
      element.wkLoad = PipeUtil.number(element.wkLoad);
      element.reductionAmt = PipeUtil.number(element.reductionAmt);
      element.rentlAmt = PipeUtil.number(element.rentlAmt);
      element.dlvryAmt = PipeUtil.number(element.dlvryAmt);
      element.rentlAmtTotal = PipeUtil.number(element.rentlAmtTotal);
    }
    conVo[0].wkLoadTotal = PipeUtil.number(wkLoadTotal);
    conVo[0].reductionAmtTotal = PipeUtil.number(reductionAmtTotal);
    conVo[0].rentlTotalAmt = PipeUtil.number(rentlTotalAmt);
    conVo[0].dlvryAmtTotal = PipeUtil.number(dlvryAmtTotal);
    conVo[0].rentlAmtTotalTotal = PipeUtil.number(rentlAmtTotalTotal);
    conVo[0].rentlPerdTotal = PipeUtil.number(rentlPerdTotal);
    conVo[0].mchnIndexTotal = PipeUtil.number(mchnIndexTotal);
    this.comPrintService.StorageLedgerPrint(conVo);
  }

  click_PermissionRegisterPrint() {
    let wkLoadTotal = 0;
    let reductionAmtTotal = 0;
    let rentlTotalAmt = 0;
    let dlvryAmtTotal = 0;
    let rentlAmtTotalTotal = 0;
    let rentlPerdTotal = 0;
    let mchnIndexTotal = 0;
    let oder1 = 0;
    let oder2 = 0;
    let oder3 = 0;
    let conVo = JSON.parse(JSON.stringify(this.dataItem));
    for (let index = 0; index < conVo.length; index++) {
      const element = conVo[index];
      wkLoadTotal += element.wkLoad;
      reductionAmtTotal += element.reductionAmt;
      rentlTotalAmt += element.rentlAmt;
      dlvryAmtTotal += element.dlvryAmt;
      rentlAmtTotalTotal += element.rentlAmtTotal;
      rentlPerdTotal += element.rentlPerd;
      mchnIndexTotal += element.mchnIndex;
      element.wkLoad = PipeUtil.number(element.wkLoad);
      element.reductionAmt = PipeUtil.number(element.reductionAmt);
      element.rentlAmt = PipeUtil.number(element.rentlAmt);
      element.dlvryAmt = PipeUtil.number(element.dlvryAmt);
      element.rentlAmtTotal = PipeUtil.number(element.rentlAmtTotal);
      if (element.odrStsCd == "ODR001") {
        oder1 += 1;
      } else if (element.odrStsCd == "ODR003" || element.odrStsCd == "ODR006") {
        oder2 += 1;
      } else if (element.odrStsCd == "ODR004" || element.odrStsCd == "ODR005" || element.odrStsCd == "ODR007") {
        oder3 += 1;
      }
      element.odrStsCd = this.cmmCodeService.getCode('POT_0078', element.odrStsCd);
    }
    conVo[0].wkLoadTotal = PipeUtil.number(wkLoadTotal);
    conVo[0].reductionAmtTotal = PipeUtil.number(reductionAmtTotal);
    conVo[0].rentlTotalAmt = PipeUtil.number(rentlTotalAmt);
    conVo[0].dlvryAmtTotal = PipeUtil.number(dlvryAmtTotal);
    conVo[0].rentlAmtTotalTotal = PipeUtil.number(rentlAmtTotalTotal);
    conVo[0].rentlPerdTotal = PipeUtil.number(rentlPerdTotal);
    conVo[0].mchnIndexTotal = PipeUtil.number(mchnIndexTotal);
    conVo[0].oder1 = oder1;
    conVo[0].oder2 = oder2;
    conVo[0].oder3 = oder3;
    this.comPrintService.PermissionRegisterPrint(conVo);
  }

  countSubGroups(group: any): number {
    if (!group.groups || group.groups.length === 0) {
      return 0;
    }

    let count = group.groups.length;

    for (let subGroup of group.groups) {
      count += this.countSubGroups(subGroup);
    }

    return count;
  }

}
