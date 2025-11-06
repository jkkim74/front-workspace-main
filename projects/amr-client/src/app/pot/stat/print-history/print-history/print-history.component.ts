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
import { palette } from "projects/amr-client/src/app/com/main-view/app.palette";
import { MainViewService } from "projects/amr-client/src/app/com/main-view/service/main-view.service";
import * as wjChart from "@grapecity/wijmo.chart";
import { isThisSecond } from "date-fns";
import { jsDocComment } from "@angular/compiler";
import { StatPrintHistoryVo } from "../model/stat-print-history-vo";
import { StatPrintHistoryService } from "../service/print-history.service";

@Injectable()
export class PrintHistoryResolveService {
  constructor(private comCodeService?: CmmCodeService) { }
  // RTM_0001 교육상태
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return Promise.all([
      this.comCodeService.setComCodeList(
        "PTM_0001, POT_0070, COM_0111, COM_0113, COM_0115,POT_0071,POT_0082"
      ),
    ]);
  }
}

@Component({
  selector: "print-history",
  templateUrl: "./print-history.component.html",
  styleUrls: ["./print-history.component.css"],
})
export class PrintHistoryComponent extends CmmBase implements OnInit, AfterViewInit {
  public dataList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;

  public searchVo: StatPrintHistoryVo = new StatPrintHistoryVo();
  public searchForm: FormGroup;
  public searchRange: Array<string>;

  public detlVo: StatPrintHistoryVo = new StatPrintHistoryVo();
  public detlForm: FormGroup;
  private _dragSrc: HTMLElement = null;
  private _dragDst: HTMLElement = null;
  private _isDragEnabled: boolean = false;
  public gridList: wjcCore.CollectionView;
  gridFilter: wjGridFilter.FlexGridFilter;
  public gridLayout;
  public groupList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  @ViewChild("flexGrid") public flexGrid: CmmWjFlexGridComponent;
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
    private statPrintHistoryService: StatPrintHistoryService,
    private cdr: ChangeDetectorRef,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.pageHeader.title = "출력물 이력 관리";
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
    // var s = 'trnStrYmd'.concat('trnEndYmd');
    const gridLayout = [
      { header: '출력물ID', binding: 'printNo', width: 100, align: 'center' },
      { header: '출력물이름', binding: 'printNm', width: '3*', align: 'left' },
      { header: '출력물형태', binding: 'printTypeCd', width: '*', align: 'center', dataMap: WijmoUtil.buildDataMap("POT_0082")  },
      { header: '개인정보포함여부', binding: 'prvcYn', width: '*', align: 'center' },
      { header: '출력자', binding: 'frstRegstId', width: '*', align: 'center' },
      { header: '출력시간', binding: 'frstRgsrDttm', width: '*', align: 'center' },
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
    this.gridLayout = gridLayout;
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
    this.searchVo = new StatPrintHistoryVo();
    this.searchRange = [
      this.searchVo.searchKeywordFrom = DateUtil.getToday(-90),
      this.searchVo.searchKeywordTo = DateUtil.getToday(0)
    ];

    this.gridList = new wjcCore.CollectionView<any>([]);
    this.detlVo = new StatPrintHistoryVo();
    this.click_Search();

    // this.radioVo.readOnly = 'IN';
    // this.radioVo.typeCode = 'IN';
  }

  /**
   * 목록 조회
   */
  public click_Search() {
    this.statPrintHistoryService.selectPrintHisList(this.searchVo).subscribe((res) => {
      for (let index = 0; index < res.resultList.length; index++) {
        const element = res.resultList[index];
        element.frstRgsrDttm = PipeUtil.timestamp(element.frstRgsrDttm);
        if(element.prvcYn=='Y'){
          element.prvcYn = "포함";
        }else{
          element.prvcYn = "미포함";
        }
      }
      this.gridList = new wjcCore.CollectionView(res.resultList);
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


}
