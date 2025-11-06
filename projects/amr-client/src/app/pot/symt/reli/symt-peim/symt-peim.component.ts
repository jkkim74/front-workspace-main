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
import { SymtPeimService } from '../service/symt-peim.service';
import { SymtReliPeimVo } from '../model/symt-reli-peim-vo';
import { PlatformLocation } from '@angular/common';
import { DateUtil } from 'cmm-lib';
import { CmmCodeVo } from 'cmm-lib';
import { ColumnGroupProvider } from 'cmm-lib';
import { symtPeimData } from './symt-peim.data';
@Injectable()
export class SymtPeimResolveService {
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
  selector: 'symt-peim',
  templateUrl: './symt-peim.component.html',
  styleUrls: ['./symt-peim.component.css']
})
export class SymtPeimComponent extends CmmBase implements OnInit, AfterViewInit {

  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;
  public dateForm!: FormGroup;

  public searchVo: SymtReliPeimVo = new SymtReliPeimVo();
  public searchVoBefore: SymtReliPeimVo = new SymtReliPeimVo();
  public detlVo: SymtReliPeimVo = new SymtReliPeimVo();
  public searchForm: FormGroup;
  public searchRange: Array<string> = [];
  public ciCo: string;
  public ciPr: string;

  public gridList: wjcCore.CollectionView;
  public gridLayout;

  public lastLoad = 0;
  public isBack = true;
  public isScroll = true;
  public snum = 0;
  public allListCount: any;
  public dateVo: DateVo = new DateVo();


  public loginUserInfoVo: LoginUserInfoVo;

  @ViewChild('paging0') private paging0: CmmPagingComponent;
  @ViewChild('paging1') private paging1: CmmPagingComponent;
  @ViewChild('paging2') private paging2: CmmPagingComponent;
  @ViewChild('paging3') private paging3: CmmPagingComponent;
  @ViewChild('paging4') private paging4: CmmPagingComponent;
  @ViewChild('paging5') private paging5: CmmPagingComponent;
  @ViewChild('paging6') private paging6: CmmPagingComponent;
  @ViewChild('columnPicker', { static: true }) columnPicker: ListBox;
  @ViewChild('flexGrid0', { static: false }) public flexGrid0: CmmWjFlexGridComponent;
  @ViewChild('flexGrid1', { static: false }) public flexGrid1: CmmWjFlexGridComponent;
  @ViewChild('flexGrid2', { static: false }) public flexGrid2: CmmWjFlexGridComponent;
  @ViewChild('flexGrid3', { static: false }) public flexGrid3: CmmWjFlexGridComponent;
  @ViewChild('flexGrid3', { static: false }) public flexGrid4: CmmWjFlexGridComponent;
  @ViewChild('flexGrid5', { static: false }) public flexGrid5: CmmWjFlexGridComponent;
  @ViewChild('flexGrid6', { static: false }) public flexGrid6: CmmWjFlexGridComponent;

  /** GroupGrid List */
  public groupList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  gridFilter: wjGridFilter.FlexGridFilter;
  gridFilter2: wjGridFilter.FlexGridFilter;

  private _isDragEnabled: boolean = false;
  private _dragSrc: HTMLElement = null;
  private _dragDst: HTMLElement = null;
  private tabindex = 0;
  public flexGrid;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmLoginService: CmmLoginService,
    private cmmFileService: CmmFileService,
    private PlatformLocation: PlatformLocation,
    private cmmCodeService: CmmCodeService,
    private symtPeimData : symtPeimData,
    private router: Router,
    private route: ActivatedRoute,
    private symtPeimService: SymtPeimService,
    private cdr: ChangeDetectorRef,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.loginUserInfoVo = this.cmmLoginService.loginUserInfoVo;
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit(): void {
    this.pageHeader.title = '추진실적'; // 회원목록 저번에 등록했음. 이것도 없으면 등록해야 함.
    this.pageHeader.scrnId = this.scrnId;
    this.searchForm = this.formUtil.getFormGroup(this.searchVo, this.searchVo.searchValid);
    this.dateForm = this.formUtil.getFormGroup(this.dateVo, this.dateVo.inputValid);
    this.ciCo = this.cmmCodeService.getParam('P_CICO');
    this.ciPr = this.cmmCodeService.getParam('P_CIPR');
    this.flexGrid = this.flexGrid0;
  }

  public event_selectTab(tabIndex: number, event: any) {
    if (!event.hasOwnProperty('tabset')) { // grid click시에 tab select이벤트 타는 부분 제거
      return;
    }

    if (tabIndex === 0) {
      this.flexGrid = this.symtPeimData.gridLayout0;

    } else if (tabIndex === 1) {
      this.flexGrid = this.symtPeimData.gridLayout1;
    }
    else if (tabIndex === 2) {
      this.flexGrid = this.symtPeimData.gridLayout2;
    }
    else if (tabIndex === 3) {
      this.flexGrid = this.symtPeimData.gridLayout3;
    }
    else if (tabIndex === 4) {
      this.flexGrid = this.symtPeimData.gridLayout4;
    }
    else if (tabIndex === 5) {
      this.flexGrid = this.symtPeimData.gridLayout5;
    }
    else if (tabIndex === 6) {
      this.flexGrid = this.symtPeimData.gridLayout6;
    }
    this.tabindex = tabIndex;
    this.click_Reset();
  }

  /**
   *그리드 초기화
   */
  public event_initGrid(flexGrid: WjFlexGrid, layoutIndex: number) {
    if (layoutIndex === 0) {
      const grid = new ColumnGroupProvider(flexGrid, this.symtPeimData.gridLayout0);

    } else if (layoutIndex === 1) {
      flexGrid.columnFooters.rows.push(new wjcGrid.GroupRow());
      const grid = new ColumnGroupProvider(flexGrid, this.symtPeimData.gridLayout1);
    }
    else if (layoutIndex === 2) {
      const grid = new ColumnGroupProvider(flexGrid, this.symtPeimData.gridLayout2);
    }
    else if (layoutIndex === 3) {
      const grid = new ColumnGroupProvider(flexGrid, this.symtPeimData.gridLayout3);
    }
    else if (layoutIndex === 4) {
      flexGrid.columnFooters.rows.push(new wjcGrid.GroupRow());
      const grid = new ColumnGroupProvider(flexGrid, this.symtPeimData.gridLayout4); 
    }
    else if (layoutIndex === 5) {
      const grid = new ColumnGroupProvider(flexGrid, this.symtPeimData.gridLayout5);
    }
    else if (layoutIndex === 6) {
      const grid = new ColumnGroupProvider(flexGrid, this.symtPeimData.gridLayout6);
    }
  }

  /**
   * 조회영역 초기화
   */
  public click_Reset() {
    if (this.searchVo.searchYmd !== "") {
    } else {
      this.searchVo = new SymtReliPeimVo();
      this.searchVo.searchYmd = DateUtil.getYear();
    }
    this.gridList = new wjcCore.CollectionView<any>([]);
    this.click_Search();
  }

  /**
   * 목록 조회
   */
  public click_Search() {
    this.lastLoad = 0;
    const validResult = this.formUtil.formValidMessage(this.searchForm, this.searchVo);
    if (validResult === 'true') {
      this.selectList(0);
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
    this.searchVoBefore = JSON.parse(JSON.stringify(this.searchVo));
    if (this.tabindex === 0) {
      this.symtPeimService.selectPeimList1(this.searchVo).subscribe(res => {
        if (ArrayUtil.isNotEmpty(res.resultList)) {
          for (let index = 0; index < res.resultList.length; index++) {
            res.resultList[index].ciCo = this.ciCo;
            res.resultList[index].ciPr = this.ciPr;
          }

          this.paging0.pagingInfo.totalRecordCount = res.resultList.length;
          this.gridList = new wjcCore.CollectionView(res.resultList);
          // this.gridList = new wjcCore.CollectionView(res.resultList);

        } else {
          this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
          this.gridList = new wjcCore.CollectionView<any>([]);
        }
        this.gridList.currentPosition = -1; // 목록 select 해제
      });
    }
    else if (this.tabindex === 1) {
      this.symtPeimService.selectPeimList2(this.searchVo).subscribe(res => {
        if (ArrayUtil.isNotEmpty(res.resultList)) {
          for (let index = 0; index < res.resultList.length; index++) {
            res.resultList[index].ciCo = this.ciCo;
            res.resultList[index].ciPr = this.ciPr;
          }

          this.paging1.pagingInfo.totalRecordCount = res.resultList.length;
          this.gridList = new wjcCore.CollectionView(res.resultList);
          // this.gridList = new wjcCore.CollectionView(res.resultList);

        } else {
          this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
          this.gridList = new wjcCore.CollectionView<any>([]);
        }
        this.gridList.currentPosition = -1; // 목록 select 해제
      });
    }
    else if (this.tabindex === 2) {
      this.symtPeimService.selectPeimList3(this.searchVo).subscribe(res => {
        if (ArrayUtil.isNotEmpty(res.resultList)) {
          for (let index = 0; index < res.resultList.length; index++) {
            res.resultList[index].ciCo = this.ciCo;
            res.resultList[index].ciPr = this.ciPr;
          }

          this.paging2.pagingInfo.totalRecordCount = res.resultList.length;
          this.gridList = new wjcCore.CollectionView(res.resultList);
          // this.gridList = new wjcCore.CollectionView(res.resultList);

        } else {
          this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
          this.gridList = new wjcCore.CollectionView<any>([]);
        }
        this.gridList.currentPosition = -1; // 목록 select 해제
      });
    }
    else if (this.tabindex === 3) {
      this.symtPeimService.selectPeimList4(this.searchVo).subscribe(res => {
        if (ArrayUtil.isNotEmpty(res.resultList)) {
          for (let index = 0; index < res.resultList.length; index++) {
            res.resultList[index].ciCo = this.ciCo;
            res.resultList[index].ciPr = this.ciPr;
          }

          this.paging3.pagingInfo.totalRecordCount = res.resultList.length;
          this.gridList = new wjcCore.CollectionView(res.resultList);
          // this.gridList = new wjcCore.CollectionView(res.resultList);

        } else {
          this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
          this.gridList = new wjcCore.CollectionView<any>([]);
        }
        this.gridList.currentPosition = -1; // 목록 select 해제
      });
    }
    else if (this.tabindex === 4) {
      this.symtPeimService.selectPeimList5(this.searchVo).subscribe(res => {
        if (ArrayUtil.isNotEmpty(res.resultList)) {
          for (let index = 0; index < res.resultList.length; index++) {
            res.resultList[index].ciCo = this.ciCo;
            res.resultList[index].ciPr = this.ciPr;
          }

          this.paging4.pagingInfo.totalRecordCount = res.resultList.length;
          this.gridList = new wjcCore.CollectionView(res.resultList);
          // this.gridList = new wjcCore.CollectionView(res.resultList);

        } else {
          this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
          this.gridList = new wjcCore.CollectionView<any>([]);
        }
        this.gridList.currentPosition = -1; // 목록 select 해제
      });
    }
    else if (this.tabindex === 5) {
      this.symtPeimService.selectPeimList6(this.searchVo).subscribe(res => {
        if (ArrayUtil.isNotEmpty(res.resultList)) {
          for (let index = 0; index < res.resultList.length; index++) {
            res.resultList[index].ciCo = this.ciCo;
            res.resultList[index].ciPr = this.ciPr;
          }

          this.paging5.pagingInfo.totalRecordCount = res.resultList.length;
          this.gridList = new wjcCore.CollectionView(res.resultList);
          // this.gridList = new wjcCore.CollectionView(res.resultList);

        } else {
          this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
          this.gridList = new wjcCore.CollectionView<any>([]);
        }
        this.gridList.currentPosition = -1; // 목록 select 해제
      });
    }
    else if (this.tabindex === 6) {
      this.symtPeimService.selectPeimList7(this.searchVo).subscribe(res => {
        if (ArrayUtil.isNotEmpty(res.resultList)) {
          for (let index = 0; index < res.resultList.length; index++) {
            res.resultList[index].ciCo = this.ciCo;
            res.resultList[index].ciPr = this.ciPr;
          }

          this.paging6.pagingInfo.totalRecordCount = res.resultList.length;
          this.gridList = new wjcCore.CollectionView(res.resultList);
          // this.gridList = new wjcCore.CollectionView(res.resultList);

        } else {
          this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
          this.gridList = new wjcCore.CollectionView<any>([]);
        }
        this.gridList.currentPosition = -1; // 목록 select 해제
      });
    }
  }

  /**
 * 등록일자 조회
 */
  public event_changedRange(value: Array<string>) {
    this.searchVo.searchKeywordFrom = value[0];
    this.searchVo.searchKeywordTo = value[1];
  }


  private getData() {
    let countries = 'US,Germany,UK,Japan,Italy,Greece'.split(','),
      data = [];
    for (let i = 0; i < 200; i++) {
      data.push({
        id: i,
        country: countries[i % countries.length],
        downloads: Math.round(Math.random() * 20000),
        sales: Math.random() * 10000,
        expenses: Math.random() * 5000,
        num1: Math.random() * 5000,
        num2: Math.random() * 5000,
        num3: Math.random() * 5000,
        num4: Math.random() * 5000,
        num5: Math.random() * 5000,
      });
    }
    return data;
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
    // const ht: wjcGrid.HitTestInfo = this.flexGrid0.hitTest(e);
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
    this.PlatformLocation.replaceState({ searchVo: JSON.stringify(this.searchVoBefore) }, null, null);
    this.router.navigate(['../stas-info-d/d/_new'], { relativeTo: this.route });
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
  ////////////////////////////////// 그리드 레이아웃 저장 ///////////////////////////////////

  onResetStateClick() {
    window.localStorage.removeItem('mbmt-member-mgr-gridState');
    history.go(0);
  }

  onSaveStateClick() {
    var state = {
      columns: this.flexGrid0.columnLayout,
      filterDefinition: this.gridFilter.filterDefinition,
      sortDescriptions: this.flexGrid0.collectionView.sortDescriptions.map(function (sortDesc) {
        return { property: sortDesc.property, ascending: sortDesc.ascending };
      })
    }

    var mapCols = [];
    this.flexGrid0.columns.forEach(col => {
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
      this.flexGrid0.columns.moveElement(src, dst);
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
