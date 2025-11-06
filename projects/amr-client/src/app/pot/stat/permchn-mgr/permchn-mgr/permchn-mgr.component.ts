import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, Injectable, OnInit, ViewChild } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ActivatedRoute, ActivatedRouteSnapshot, Router, RouterStateSnapshot } from '@angular/router';
import * as wjcCore from '@grapecity/wijmo';
import { closest, contains, createElement, getElement, hasClass, hidePopup, removeChild, showPopup } from '@grapecity/wijmo';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import * as wjcGrid from '@grapecity/wijmo.grid';
import { FlexGrid, FormatItemEventArgs } from '@grapecity/wijmo.grid';
import * as wjGridFilter from '@grapecity/wijmo.grid.filter';
import * as wjcGridPdf from '@grapecity/wijmo.grid.pdf';
import { ListBox } from '@grapecity/wijmo.input';
import * as wjcPdf from '@grapecity/wijmo.pdf';
import { ArrayUtil, CmmBase, CmmCodeService, CmmExcelExportComponent, CmmFileService, CmmLocaleService, CmmPagingComponent, CmmWjFlexGridComponent, ColumnProvider, FormUtil, ObjectUtil, PageHeaderVo, PaginationInfoVo, PipeUtil, StringUtil, WijmoUtil } from 'cmm-lib';
import { BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';
import { CmmLoginService } from 'projects/amr-client/src/app/cmm/services/cmm-login.service';
import { LoginUserInfoVo } from '../../../../cmm/model/login-user-info-vo';
import { DateVo } from 'projects/sample/model/date-vo';
import { PlatformLocation } from '@angular/common';
import { DateUtil } from 'cmm-lib';
import { CmmCodeVo } from 'cmm-lib';
import { ColumnGroupProvider } from 'cmm-lib';
import { StatPermchnMgrVo } from '../model/stat-permchn-mgr-vo';
import { PermchnMgrService } from '../service/permchn-mgr.service';
@Injectable()
export class PermchnMgrResolveService {
  constructor(
    private comCodeService?: CmmCodeService
  ) { }
  // RTM_0001 교육상태
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return Promise.all([
      this.comCodeService.setComCodeList('POT_0070, COM_0102, COM_0103, COM_0100, COM_0099, POT_0080, COM_0101, COM_0096')
    ]);
  }
}

@Component({
  selector: 'permchn-mgr',
  templateUrl: './permchn-mgr.component.html',
  styleUrls: ['./permchn-mgr.component.css']
})
export class PermchnMgrComponent extends CmmBase implements OnInit, AfterViewInit {

  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;
  public dateForm!: FormGroup;

  public searchVo: StatPermchnMgrVo = new StatPermchnMgrVo();
  public detlVo: StatPermchnMgrVo = new StatPermchnMgrVo();
  public searchForm: FormGroup;
  public searchRange: Array<string> = [];
  public ciCo: string;
  public ciPr: string;

  public gridList: wjcCore.CollectionView;
  public gridLayout;

  public isBack = true;
  public isScroll = true;
  public isAll = false;
  public snum = 0;
  public allListCount: any;
  public dateVo: DateVo = new DateVo();


  public pot0070 = this.cmmCodeService.codeList.get("POT_0070");


  public loginUserInfoVo: LoginUserInfoVo;

  @ViewChild('paging') private paging: CmmPagingComponent;
  @ViewChild('columnPicker', { static: true }) columnPicker: ListBox;
  @ViewChild('flexGrid', { static: false }) public flexGrid: CmmWjFlexGridComponent;
  @ViewChild('flexGrid1', { static: false }) public flexGrid1: CmmWjFlexGridComponent;

  /** GroupGrid List */
  public groupList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  gridFilter: wjGridFilter.FlexGridFilter;

  private _isDragEnabled: boolean = false;
  private _dragSrc: HTMLElement = null;
  private _dragDst: HTMLElement = null;
  private tabindex = 0;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmLoginService: CmmLoginService,
    private cmmFileService: CmmFileService,
    private PlatformLocation: PlatformLocation,
    private cmmCodeService: CmmCodeService,
    private router: Router,
    private route: ActivatedRoute,
    private permchnMgrService: PermchnMgrService,
    private cdr: ChangeDetectorRef,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.loginUserInfoVo = this.cmmLoginService.loginUserInfoVo;
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit(): void {
    this.pageHeader.title = '농업기계별 임대실적'; // 회원목록 저번에 등록했음. 이것도 없으면 등록해야 함.
    this.pageHeader.scrnId = this.scrnId;
    this.searchForm = this.formUtil.getFormGroup(this.searchVo, this.searchVo.searchValid);
    this.dateForm = this.formUtil.getFormGroup(this.dateVo, this.dateVo.inputValid);
    this.ciCo = this.cmmCodeService.getParam('P_CICO');
    this.ciPr = this.cmmCodeService.getParam('P_CIPR');
  }

  /**
   *그리드 초기화
   */
  public event_initGrid(flexGrid: WjFlexGrid) {
    flexGrid.columnFooters.rows.push(new wjcGrid.GroupRow());
    const gridLayout = [
      {
        header: "기종",
        binding: "mchnGrpNm",
        width: '*',
        align: "center",
      },
      {
        header: "보유대수(대)",
        binding: "mchnId",
        width: '*',
        align: "center",
        aggregate: 'Sum',
      },
      {
        header: "임대일수(일)",
        binding: "rentlPerd",
        width: '*',
        align: "center",
        aggregate: 'Sum',
      },
      {
        header: "임대건수(건)",
        binding: "rcptSeq",
        width: '*',
        align: "center",
        aggregate: 'Sum',
      },
      {
        header: "비고",
        binding: "",
        width: '*',
        align: "center",
      },
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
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

  /**
   * 조회영역 초기화
   */
  public click_Reset() {
    this.searchVo = new StatPermchnMgrVo();
    this.searchVo.searchKeywordFrom = DateUtil.getYearFirstDay();
    this.searchVo.searchKeywordTo = DateUtil.getToday();
    this.searchRange = [this.searchVo.searchKeywordFrom, this.searchVo.searchKeywordTo];
    // this.searchVo.rentlOffCd = this.cmmLoginService.loginVo.rentlOffCd;

    this.gridList = new wjcCore.CollectionView<any>([]);
    this.paging.init();
    this.detlVo = new StatPermchnMgrVo();
    //    this.uploader.setDownloader([])
    this.click_Search();
  }

  /**
   * 목록 조회
   */
  public click_Search() {
    const validResult = this.formUtil.formValidMessage(this.searchForm, this.searchVo);
    if (validResult === 'true') {
      if (this.searchVo.rentlOffCd === "") {
        this.isAll = true;
        this.selectAllList(0)
      }
      else {
        this.isAll = false;
        this.selectList(0);
      }
      // this.potSymtMemberService.resetPw(this.searchVo).subscribe(res => {
      // }); 
    } else {
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }


  /**selectList
   * 조회 리스트
   */
  private selectList(pageIndex: number) {
    this.searchVo.pageIndex = pageIndex;
    this.permchnMgrService.selectPermchnList(this.searchVo).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        for (let index = 0; index < res.resultList.length; index++) {
          res.resultList[index].ciCo = this.ciCo;
          res.resultList[index].ciPr = this.ciPr;
        }

        this.paging.pagingInfo.totalRecordCount = res.resultList.length;
        this.gridList = new wjcCore.CollectionView(res.resultList);
        // this.gridList = new wjcCore.CollectionView(res.resultList);

      } else {
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.gridList = new wjcCore.CollectionView<any>([]);
      }
      this.gridList.currentPosition = -1; // 목록 select 해제
    });
  }


  private selectAllList(pageIndex: number) {
    this.searchVo.pageIndex = pageIndex;
    this.permchnMgrService.selectPermchnAllList(this.searchVo).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        for (let index = 0; index < res.resultList.length; index++) {
          res.resultList[index].ciCo = this.ciCo;
          res.resultList[index].ciPr = this.ciPr;
        }

        this.paging.pagingInfo.totalRecordCount = res.resultList.length;
        this.gridList = new wjcCore.CollectionView(res.resultList);
        // this.gridList = new wjcCore.CollectionView(res.resultList);

      } else {
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.gridList = new wjcCore.CollectionView<any>([]);
      }
      this.gridList.currentPosition = -1; // 목록 select 해제
    });
  }
  /**
 * 등록일자 조회
 */
  public event_changedRange(value: Array<string>) {
    this.searchVo.searchKeywordFrom = value[0];
    this.searchVo.searchKeywordTo = value[1];
  }

  /**
   * PagingInfo Change Event
   */
  public event_changedPagingInfo(pagingInfo: PaginationInfoVo) {
    this.formUtil.pagingToVo(this.searchVo, pagingInfo);
    if (pagingInfo.totalRecordCount > 0) {
      this.selectList(this.searchVo.pageIndex);
    }
  }

  /**
   * 그리드 선택
   */
  public event_clickGrid(e: MouseEvent) {
    // const ht: wjcGrid.HitTestInfo = this.flexGrid.hitTest(e);
    // //console.log('ht='+ht);
    // console.log('wjcGrid.CellType[ht.cellType]=' + wjcGrid.CellType[ht.cellType]);
    // if (wjcGrid.CellType.Cell === ht.cellType) {
    //   try {
    //     this.detlVo = ObjectUtil.copy(this.gridList.currentItem);
    //     let rnum = this.gridList.items[this.gridList._idx].searchYmd;
    //     this.PlatformLocation.replaceState({ searchVo: JSON.stringify(this.searchVoBefore), rnum: rnum }, null, null);
    //     this.router.navigate(['../stas-info-d/d', this.detlVo.mchnId], { relativeTo: this.route });
    //   } catch (error) {

    //   }
    // }
  }

  /**
   * 신규 버튼
   */
  public click_New() {
  }




  /**
 * Excel 출력: 목록형태로 출력
 */
  public click_exportListGroupExcel(excelExport: CmmExcelExportComponent) {

    excelExport.initialize(this.gridLayout); // 출력형식 지정

    // const excelLayout = this.gridLayout;
    excelExport.dataList = this.gridList; // 조회결과 세팅 및 출력

    excelExport.fileName = this.localeService.translate('T_MBMT_LIST') + '.xlsx';
    excelExport.download();
  }

  /**
 * GridList PDF 출력
 */

  public exportPDF_Grid(flexGrid: WjFlexGrid) {
    console.log(this.gridList);
    const grid = new wjcGrid.FlexGrid('#grid'); // 헤더및 목록
    console.log(grid);
    try {
      let columns = this.gridLayout;
      // const gridTitle = this.localeService.translate('T_MBMT_LIST');

      grid.initialize({
        autoGenerateColumns: false,
        allowMerging: wjcGrid.AllowMerging.All,
        columns: columns,
        headersVisibility: wjcGrid.HeadersVisibility.Column,
        itemsSource: this.gridList // 조회결과 세팅 및 출력
      });

      // const gridTitle = '[ FlexGrid Title ]';

      wjcGridPdf.FlexGridPdfConverter.export(grid, this.localeService.translate('T_MBMT_LIST') + '.pdf', {
        maxPages: 10,
        exportMode: wjcGridPdf.ExportMode.All,
        scaleMode: wjcGridPdf.ScaleMode.PageWidth,
        // customCellContent: true, // Grid출력시 설정된 itemFormatter 적용 여부
        embeddedFonts: [
          {
            source: "/amr/angular/assets/font/malgun.ttf",
            name: "malgun",
            style: "normal",
            weight: "normal",
            sansSerif: true
          }
        ],
        documentOptions: {
          pageSettings: {
            layout: wjcPdf.PdfPageOrientation.Landscape,
            size: wjcPdf.PdfPageSize.A4,
          },
          header: {

            declarative: {
              // text: gridTitle + '\t&[Page]\\&[Pages]'
              text: '\t&[Page]\\&[Pages]',

            }
          },
          footer: {
            declarative: {
              text: '\t&[Page]\\&[Pages]'
            }
          },
          info: {
            author: 'C1',
            title: 'PdfDocument sample',
            keywords: 'PDF, C1, sample',
            subject: 'PdfDocument'
          }
        },
        styles: {
          cellStyle: {
            backgroundColor: '#ffffff',
            borderColor: '#c6c6c6',
            font: {
              family: "malgun"
            }
          },
          altCellStyle: {
            backgroundColor: '#f9f9f9'
          },
          groupCellStyle: {
            backgroundColor: '#dddddd'
          },
          headerCellStyle: {
            backgroundColor: '#eaeaea'
          }
        }
      });
    } finally {
      if (grid) {
        grid.dispose();
      }
    }
  }


  public event_initGrid1(flexGrid1: WjFlexGrid) {
    flexGrid1.columnFooters.rows.push(new wjcGrid.GroupRow());

    const rentalAgencyTypes = this.pot0070;    // 교통수단 리스트

    let bindingIndex = 1; // 바인딩 인덱스 초기화

    const totalGroup = this.pot0070.map((type, idx) => {
      const binding = `a${idx + 1}`;
      return {
        header: type.itemNm,
        binding: binding,
        width: '*',
        align: 'right',
        aggregate: 'Sum',
        parentHeader: '보유대수', // 사용자 정의 속성
      };
    });

    const gridLayout = [
      {
        header: "기종",
        binding: "mchnGrpNm",
        width: '3*',
        align: "center",
      },
      {
        header: "임대일수(일)",
        binding: "rentlPerd",
        width: '2*',
        align: "center",
        aggregate: 'Sum',
      },
      {
        header: "임대건수(건)",
        binding: "rcptSeq",
        width: '2*',
        align: "center",
        aggregate: 'Sum',
      },
      {
        header: "보유대수(대)",
        binding: "mchnId",
        width: '*',
        align: "center",
        aggregate: 'Sum',
      },
      ...totalGroup
    ];
    const grid = new ColumnProvider(flexGrid1, gridLayout);
    this.gridFilter = new wjGridFilter.FlexGridFilter(this.flexGrid1);

    this.gridFilter.filterApplied.addHandler(() => {
      this.gridFilter.grid.columns.forEach(col => {
        const colFilter = this.gridFilter.getColumnFilter(col);
        if (colFilter?.valueFilter) {
          colFilter.valueFilter.maxValues = 1000;
        }
      });
    });
  }
  ////////////////////////////////// 그리드 레이아웃 저장 ///////////////////////////////////

  onResetStateClick() {
    window.localStorage.removeItem('mbmt-member-mgr-gridState');
    history.go(0);
  }

  onSaveStateClick() {
    var state = {
      columns: this.flexGrid.columnLayout,
      filterDefinition: this.gridFilter.filterDefinition,
      sortDescriptions: this.flexGrid.collectionView.sortDescriptions.map(function (sortDesc) {
        return { property: sortDesc.property, ascending: sortDesc.ascending };
      })
    }

    var mapCols = [];
    this.flexGrid.columns.forEach(col => {
      if (col.dataMap) {
        mapCols.push({
          binding: col.binding,
          valuePath: col.dataMap.selectedValuePath,
          displayPath: col.dataMap.displayMemberPath,
          mapData: col.dataMap.collectionView.items
        });
      }
    });

    state['mapCols'] = mapCols;

    localStorage['mbmt-member-mgr-gridState'] = JSON.stringify(state);
    // this.formUtil.toastrMessage('info', 'msg.03607', 'T_INFO');
  }


  ////////////////////////////////// 그리드 레이아웃 불러오기 ///////////////////////////////////

  onRestoreClick(flexGrid: WjFlexGrid) {
    var json = localStorage['mbmt-member-mgr-gridState'];
    if (json) {
      var state = JSON.parse(json);
      //
      // restore column layout (order/width)
      flexGrid.columnLayout = state.columns;
      // restore filter definitions
      this.gridFilter.filterDefinition = state.filterDefinition;
      //
      // restore sort state
      var view = flexGrid.collectionView;
      console.log(flexGrid.collectionView);
      if (view) {
        view.deferUpdate(function () {
          view.sortDescriptions.clear();
          for (var i = 0; i < state.sortDescriptions.length; i++) {
            var sortDesc = state.sortDescriptions[i];
            view.sortDescriptions.push(
              new wjcCore.SortDescription(sortDesc.property, sortDesc.ascending)
            );
          }
        });

      }
      //restore dataMap
      state.mapCols.forEach(map => {
        var col = flexGrid.columns.getColumn(map.binding);
        if (col) {
          col.dataMap = new wjcGrid.DataMap(map.mapData, map.valuePath, map.displayPath);
        }
      });

      // let col = this.flexGrid.columns.getColumn('odrStsCd');
      // this._updateColumnMap(col);
    }
  }

  _updateColumnMap(col) {
    if (col.dataMap) {
      col.dataMap.getDisplayValues = this.getMapUpdateFunction(col.dataMap);
    }
  }

  getMapUpdateFunction(dMap) {
    let fun = (item => {
      if (!item) {
        return dMap.collectionView.items.map(item => item[dMap.selectedValuePath]);
      }

      let curDisplay = dMap.collectionView.items.filter((cml) => {
        if (cml.key < item.id) {
          return true;
        }
        return false;
      }).map(pz => pz.name);

      return curDisplay;
    });
    return fun;
  }

  ////////////////////////////////// 열 선택 시작 ///////////////////////////////////

  handleDragStart(e: DragEvent) {
    this._dragSrc = <HTMLElement>closest(e.target, '.wj-listbox-item');
    if (this._dragSrc) {
      e.dataTransfer.setData('text', this._dragSrc.innerHTML);
      e.dataTransfer.effectAllowed = 'move';
    }
  }

  handleDragOver(e: DragEvent) {
    const dragOver = <HTMLElement>closest(e.target, '.wj-listbox-item');
    if (this._dragDst && this._dragDst !== dragOver) {
      this._removeDropMarker();
    }
    if (dragOver && dragOver !== this._dragSrc) {
      e.preventDefault();
      e.dataTransfer.dropEffect = 'move';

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
    const items = host.getElementsByClassName('wj-listbox-item');
    for (let i = 0; i < items.length; i++) {
      this._enableDragItem(items[i], this._isDragEnabled);
    }
  }

  private _enableDragItem(item: Element, enabled: boolean) {
    item.setAttribute('draggable', enabled.toString());
  }

  private _getElementIndex(element: Element): number {
    const parent = element.parentElement;
    const siblings = Array.prototype.slice.call(parent.children);
    return siblings.indexOf(element);
  }

  private _removeDropMarker() {
    removeChild(getElement('.drop-marker'));
  }

  private _addDropMarker(isAfterPos: boolean) {
    const itemsGap = 10;
    const width = 6;
    const margin = itemsGap / width;
    const height = this._dragDst.clientHeight;
    const topPos = this._dragDst.offsetTop;
    const leftPos = isAfterPos
      ? (this._dragDst.offsetLeft + this._dragDst.clientWidth + margin)
      : (this._dragDst.offsetLeft - itemsGap + margin);
    const css = `top:${topPos}px;left:${leftPos}px;height:${height}px;width:${width}px`;
    const html = `<div class="drop-marker" style="${css}">&nbsp</div>`;
    createElement(html, this.columnPicker.hostElement);
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      this.click_Reset();
    });
  }

  public event_changedDate(value) {
    this.formUtil.toastrMessage('info', 'changed: ' + value, 'T_INFO');
  }

  public event_changedDaterange(value) {
    this.formUtil.toastrMessage('info', 'changed: ' + JSON.stringify(value), 'T_INFO');
  }

  public click_routeGrid002() {
    this.formUtil.toastrMessage('success', `목록으로 이동합니다.`, '[linkText]');
    const caller = this.pageHeader.scrnId;
    this.router.navigate(['/sample/grid/smp-grid002'], { queryParams: { caller: caller } });
  }

  public click_checkValid() {
    const validResult = this.formUtil.formValidMessage(this.dateForm, this.dateVo);
    if (validResult === 'true') { // Form Validation 결과 이상이 없는 경우
      this.formUtil.toastrMessage('info', 'Vaidation 결과 이상이 없습니다.', 'EVENT');
    } else { // 이상이 있는 경우
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }


  ////////////////////////////////// 열 선택 끝 ///////////////////////////////////


}
