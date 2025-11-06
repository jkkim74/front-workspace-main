import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, Injectable, OnInit, ViewChild } from '@angular/core';
import { FormArray, FormGroup } from '@angular/forms';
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
import { ArrayUtil, CmmBase, CmmCodeService, CmmExcelExportComponent, CmmFileService, CmmLocaleService, CmmPagingComponent, CmmWjFlexGridComponent, ColumnGroupProvider, ColumnProvider, DateUtil, FormUtil, ObjectUtil, PageHeaderVo, PaginationInfoVo, PipeUtil } from 'cmm-lib';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';
import { RadioVo } from 'projects/sample/model/radio-vo';
import { LoginUserInfoVo } from '../../../../cmm/model/login-user-info-vo';
import { CmmLoginService } from '../../../../cmm/services/cmm-login.service';
import { PotMyptNtarScmiVo } from '../../../mypt/cmmn/model/pot-mypt-ntar-scmi-vo';
import { PotPtmtPartsInVo } from '../model/pot-ptmt-part-in-vo';
import { PotPtmtPartsOutVo } from '../model/pot-ptmt-part-out-vo';
import { PotPtmtPartsInService } from '../service/pot-ptmt-parts-in.service';
import { PotPtmtPartsOutService } from '../service/pot-ptmt-parts-out.service';

@Injectable()
export class PtmtPartsStateToursResolveService {
  constructor(
    private comCodeService?: CmmCodeService
  ) { }
  // RTM_0001 교육상태
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return Promise.all([
      this.comCodeService.setComCodeList('PTM_0001, POT_0070, PTM_0002')
    ]);
  }
}

@Component({
  selector: 'ptmt-parts-state-tours',
  templateUrl: './ptmt-parts-state-tours.component.html',
  styleUrls: ['./ptmt-parts-state-tours.component.css']
})
export class PtmtPartsStateToursComponent extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;


  public radioVo: RadioVo = new RadioVo();
  public radioForm!: FormGroup;

  public searchVo: PotPtmtPartsInVo = new PotPtmtPartsInVo();
  public searchVo2: PotPtmtPartsOutVo = new PotPtmtPartsOutVo();
  public searchForm: FormGroup;
  public searchRange: Array<string>;
  public cipr = this.cmmCodeService.getParam('P_CICO') == "영양군" && this.cmmCodeService.getParam('P_CIPR') == "경상북도"

  public detlVo: PotPtmtPartsInVo = new PotPtmtPartsInVo();
  public detlForm: FormGroup;

  public scmiVo: PotMyptNtarScmiVo = new PotMyptNtarScmiVo();
  public scmiForm: FormGroup;

  public twoScmiVo: PotMyptNtarScmiVo = new PotMyptNtarScmiVo();
  public twoScmiForm: FormGroup;
  public printoutNm = "";

  public gridList: wjcCore.CollectionView;

  gridFilter: wjGridFilter.FlexGridFilter;
  public gridLayout;

  gridFilter2: wjGridFilter.FlexGridFilter;
  public gridLayout2;

  public groupList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  private _isDragEnabled: boolean = false;
  private _dragSrc: HTMLElement = null;
  private _dragDst: HTMLElement = null;

  public loginUserInfoVo: LoginUserInfoVo;
  public isRegist = false; // 등록준비상태
  public detlEdit = false; // 상세영역 수정상태
  public isIn = true;
  private setBackCn = '';
  public popupRef: BsModalRef;
  public minDate = '2024-01-01';

  public carryPrintBtn = false;
  public printBtn = false;

  @ViewChild('flexGrid') public flexGrid: CmmWjFlexGridComponent;
  @ViewChild('paging') private paging: CmmPagingComponent;
  @ViewChild('paging2') private paging2: CmmPagingComponent;
  @ViewChild('columnPicker', { static: true }) columnPicker: ListBox;
  @ViewChild('columnPicker2', { static: true }) columnPicker2: ListBox;


  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmLoginService: CmmLoginService,
    private cmmFileService: CmmFileService,
    private router: Router,
    private route: ActivatedRoute,
    private cmmCodeService: CmmCodeService,
    // private potPtmtPartsInService: PotMyptNtarService,
    private potPtmtPartsInService: PotPtmtPartsInService,
    private potPtmtPartsOutService: PotPtmtPartsOutService,
    private cdr: ChangeDetectorRef,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.loginUserInfoVo = this.cmmLoginService.loginUserInfoVo;
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.pageHeader.title = 'T_PART_STATE';
    this.pageHeader.scrnId = this.scrnId;

    // this.radioForm = this.formUtil.getFormGroup(this.radioVo, this.radioVo.inputValid);

    // this.radioVo = new RadioVo();

    // this.radioVo.readOnly = 'IN';
    // this.radioVo.typeCode = 'IN';

    // this.detlVo = new PotPtmtPartsInVo();
    this.searchVo.inOut = 'IN'; // codeLabel

    this.searchForm = this.formUtil.getFormGroup(this.searchVo, this.searchVo.searchValid);
    this.scmiForm = this.formUtil.getFormGroup(this.scmiVo, this.scmiVo.inputValid);
    this.twoScmiForm = this.formUtil.getFormGroup(this.twoScmiVo, this.twoScmiVo.inputValid);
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
    const formArr: FormArray = <FormArray>this.detlForm.get('scmiList');
    return formArr;
  }

  /**
   *그리드 초기화
   */
  public event_initGrid(flexGrid: WjFlexGrid) {
    // var s = 'trnStrYmd'.concat('trnEndYmd');
    flexGrid.columnFooters.rows.push(new wjcGrid.GroupRow());
    const gridLayout = [
      { header: this.localeService.translate('No'), binding: 'rnum', width: 60, align: 'center', aggregate: 'Cnt' },
      { header: this.localeService.translate('L_PART_ID'), binding: 'partsId', width: 80, align: 'center' },
      { header: this.localeService.translate('L_PART_NAME'), binding: 'partsNm', width: '2*', align: 'left' },
      { header: this.localeService.translate('L_PART_SPEC'), binding: 'partsSpec', width: '2*', align: 'left' },
      // { header: this.localeService.translate('L_MDL_NM'), binding: 'mchnFormAlias', width: '*', align: 'center' },
      { header: this.localeService.translate('L_PART_MODEL_NM'), binding: 'mchnGrpAlias', width: '2*', align: 'left' },
      {
        header: '이월', columns: [ // 이월
          { header: this.localeService.translate('L_PART_QTY'), binding: 'carryOverQty', width: '*', align: 'right', aggregate: 'Sum' },
          { header: this.localeService.translate('B_FA_CALCULATOR'), binding: 'carryOverAmt', width: '*', align: 'right', aggregate: 'Sum' },
        ]
      },
      {
        header: '관리전환', columns: [ // 관리전환
          { header: this.localeService.translate('L_PART_QTY'), binding: 'changeQty', width: '*', align: 'right', aggregate: 'Sum' },
          { header: this.localeService.translate('B_FA_CALCULATOR'), binding: 'changeAmt', width: '*', align: 'right', aggregate: 'Sum' },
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
    this.gridLayout = gridLayout;
    this.gridFilter = new wjGridFilter.FlexGridFilter(this.flexGrid);

    this.gridFilter.filterChanged.addHandler(() => {
      this.onSaveStateClick();
    });

    this.gridFilter.filterApplied.addHandler(() => {
      this.gridFilter.grid.columns.forEach(col => {
        const colFilter = this.gridFilter.getColumnFilter(col);
        if (colFilter?.valueFilter) {
          colFilter.valueFilter.maxValues = 1000;
        }
      });
    });

    flexGrid.itemFormatter = this.flexGrid_itemFormatter.bind(this);
    // this.potPtmtPartsInService_selectPartInList(0);

    if (this.flexGrid) {
      console.log("visible1");
      this.columnPicker.itemsSource = this.flexGrid.columns;
      this.columnPicker.checkedMemberPath = 'visible';
      this.columnPicker.displayMemberPath = 'header';
      this.columnPicker.lostFocus.addHandler(() => {
        hidePopup(this.columnPicker.hostElement);
      });
      this.columnPicker.formatItem.addHandler((s, e) => {
        this._enableDragItem(e.item, this._isDragEnabled);
      });
    }

    if (this.flexGrid) {
      this.flexGrid.formatItem.addHandler((s: FlexGrid, e: FormatItemEventArgs) => {
        if (e.panel == s.topLeftCells) {
          e.cell.innerHTML = '<span class="column-picker-icon fa fa-gear"></span>';
        }
      });

      // show the column picker when the user clicks the top-left cell
      let ref = this.flexGrid.hostElement.querySelector('.wj-topleft');
      ref.addEventListener('mousedown', (e) => {
        if (hasClass(<Element>e.target, 'column-picker-icon')) {
          let host = this.columnPicker.hostElement;
          // console.log(this.columnPicker);
          // this.columnPicker._items.forEach(element => {
          //   element._hdr = this.localeService.translate(element._hdr);
          //   console.log(element);
          // });
          if (!host.offsetHeight) {
            showPopup(host, ref, false, true, false);
            this.columnPicker.focus();
          } else {
            hidePopup(host, true, true);
            this.flexGrid.focus();
          }
          e.preventDefault();
          this.onSaveStateClick();
        }
      });

      // work around Safari/IOS bug (TFS 321525, 361500, 402670)
      // https://developer.mozilla.org/en-US/docs/Web/Events/click#Safari_Mobile
      // window.addEventListener('touchstart', (e) => {
      //   let host = this.columnPicker.hostElement;
      //   if (!contains(host, e.target) && !closest(e.target, '.wj-flexgrid')) {
      //       hidePopup(host, true, true);
      //   }
      // });
    }

    flexGrid.selectionChanged.addHandler((_s, e) => {
      if (this.flexGrid.selectedRows[0]?.dataItem.carryOverQty > 0) {
        this.carryPrintBtn = true;
      } else {
        this.carryPrintBtn = false;
      }

      if (this.flexGrid.selectedRows[0]?.dataItem.partsId) {
        this.printBtn = true;
      } else {
        this.printBtn = false;
      }
    });
  }

  private flexGrid_itemFormatter(p: wjcGrid.GridPanel, r: number, c: number, cell: HTMLElement) {
    if (p.cellType === wjcGrid.CellType.Cell) { // regular cells
      const cellValue = p.getCellData(r, c, false);
      const binding = p.columns[c].binding;
      var formatValue = p.getCellData(r, c, true);
      let html = '';

      switch (c) { // Position de la colonne !==컬럼위치==!
        default:
          html = '<div>' + formatValue + '</div>';
          // cell.onclick = () => this.event_selectGrid(c);
          break;
      }
    }
  }

  private flexGrid2_itemFormatter2(p: wjcGrid.GridPanel, r: number, c: number, cell: HTMLElement) {
    if (p.cellType === wjcGrid.CellType.Cell) { // regular cells
      const cellValue = p.getCellData(r, c, false);
      const binding = p.columns[c].binding;
      var formatValue = p.getCellData(r, c, true);
      let html = '';

      switch (c) { // Position de la colonne !==컬럼위치==!
        default:
          html = '<div>' + formatValue + '</div>';
          // cell.onclick = () => this.event_selectGrid(c);
          break;
      }
    }
  }

  /**
 * 버튼 클릭시 수행
 */
  public click_linkButton(value: string) {
    this.toastr.success(`value : ${value}`, '[click_linkButton]');
  }


  /**
   * 조회영역 초기화
   */
  public click_Reset() {
    this.searchVo = new PotPtmtPartsInVo();
    this.searchVo.purchsYmd = DateUtil.getToday();
    this.searchRange = [this.searchVo.searchKeywordFrom, this.searchVo.searchKeywordTo];
    this.gridFilter.clear();
    this.gridList = new wjcCore.CollectionView<any>([]);
    this.paging.init();
    this.detlVo = new PotPtmtPartsInVo();
    this.scmiVo = new PotMyptNtarScmiVo();
    //    this.uploader.setDownloader([])
    this.searchVo.inOut = 'IN'; // codeLabel
    this.isIn = true;
    this.click_Search();

    // this.radioVo.readOnly = 'IN';
    // this.radioVo.typeCode = 'IN';
  }

  /**
   * 목록 조회
   */
  public click_Search() {
    const validResult = this.formUtil.formValidMessage(this.searchForm, this.searchVo);
    if (validResult === 'true') {
      this.isIn = true;
      this.potPtmtPartsInService_selectPartInList(0);
    } else {
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }


  }

  /**
   * 조회 리스트
   */
  public potPtmtPartsInService_selectPartInList(pageIndex: number) {
    this.searchVo.pageIndex = pageIndex;
      this.potPtmtPartsInService.selectPartsToursState(this.searchVo).subscribe(res => {
        if (ArrayUtil.isNotEmpty(res.resultList)) {
          let filteredList = [];
          this.printoutNm = "사업소수리부품 재고현황";
          for (let index = 0; index < res.resultList.length; index++) {
            const element = res.resultList[index];
            element.rnum = index + 1;


            //기본값
            element.stckQty;
            element.stckAmt;

            //이월
            element.carryOverQty = element.stckQty + element.purchsQtyBefore - element.reprQtySumBefore;
            element.carryOverAmt = element.stckAmt + element.purchsAmtBefore - element.reprAmtSumBefore;

            // 관리전환
            element.changeQty = 0;
            element.changeAmt = 0;

            // 구입
            element.inQty = element.purchsQtyNow;
            element.inAmt = element.purchsAmtNow;

            // 출고
            element.outQty = element.reprQtySumNow;
            element.outAmt = element.reprAmtSumNow;

            // 재고
            element.inventQty = element.carryOverQty + element.inQty - element.changeQty - element.outQty;
            element.inventAmt = element.carryOverAmt + element.inAmt - element.changeAmt - element.outAmt;

            if (!(element.carryOverQty === 0 &&
              element.carryOverAmt === 0 &&
              element.changeQty === 0 &&
              element.changeAmt === 0 &&
              element.inQty === 0 &&
              element.inAmt === 0 &&
              element.outQty === 0 &&
              element.outAmt === 0 &&
              element.inventQty === 0 &&
              element.inventAmt === 0)) {
              filteredList.push(element);
            }
          }
          this.gridList = new wjcCore.CollectionView(filteredList);
          this.paging.pagingInfo.totalRecordCount = filteredList.length;
        } else {
          this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
          this.gridList = new wjcCore.CollectionView<any>([]);
          this.paging.init();
        }
        this.gridList.currentPosition = -1; // 목록 select 해제
        this.detlVo = new PotPtmtPartsInVo(); // Detail 초기화
        //      this.uploader.setDownloader([]);

        this.isRegist = false;
        this.detlEdit = false;

        setTimeout(() => {
          this.onRestoreClick();
        });
      });
  }


  /**
   * PagingInfo Change Event
   */
  public event_changedPagingInfo(pagingInfo: PaginationInfoVo) {
    this.formUtil.pagingToVo(this.searchVo, pagingInfo);
    if (pagingInfo.totalRecordCount > 0) {
      this.potPtmtPartsInService_selectPartInList(this.searchVo.pageIndex);
    }
  }


  public event_clickGrid(e: MouseEvent) {
    const ht: wjcGrid.HitTestInfo = this.flexGrid.hitTest(e);
    //console.log('ht='+ht);
    console.log('wjcGrid.CellType[ht.cellType]=' + wjcGrid.CellType[ht.cellType]);
    if (wjcGrid.CellType.Cell === ht.cellType) {
      try {
        this.detlVo = ObjectUtil.copy(this.gridList.currentItem);
        this.router.navigate(['./d', this.detlVo.partRecvId], { relativeTo: this.route });
      } catch (error) {

      }
    }
  }

  /**
   * 신규 버튼
   */
  public click_New() {
    this.router.navigate(['./d/_new'], { relativeTo: this.route });
  }

  /**
   * 등록일자 조회
   */
  public event_changedRange(value: Array<string>) {
    this.searchVo.searchKeywordFrom = value[0];
    this.searchVo.searchKeywordTo = value[1];
  }

  ////////////////////////////////// 그리드 레이아웃 저장 ///////////////////////////////////

  onResetStateClick() {
    window.localStorage.removeItem('ptmt-parts-state-gridState');
    history.go(0);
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

    // localStorage['ptmt-parts-state-gridState'] = JSON.stringify(state);
  }


  ////////////////////////////////// 그리드 레이아웃 불러오기 ///////////////////////////////////

  onRestoreClick() {
    // var json = localStorage['ptmt-parts-state-gridState'];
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


  ////////////////////////////////// 열 선택 끝 ///////////////////////////////////
  public printCarryClick() {
    const partNm = this.flexGrid.selectedRows[0]?.dataItem.partsNm + "   (" + this.flexGrid.selectedRows[0]?.dataItem.partsId + ")";
    const carryOverQty = PipeUtil.number(this.flexGrid.selectedRows[0]?.dataItem.carryOverQty);
    const carryOverAmt = PipeUtil.number(this.flexGrid.selectedRows[0]?.dataItem.carryOverAmt / this.flexGrid.selectedRows[0]?.dataItem.carryOverQty);
    this.printDoc(partNm, carryOverQty, carryOverAmt);
  }

  printClick() {
    const partNm = this.flexGrid.selectedRows[0]?.dataItem.partsNm + "   " + this.flexGrid.selectedRows[0]?.dataItem.partsId;
    this.printDoc("", "", "");
  }


  printDoc(partNm: string, carryOverQty: string, carryOverAmt: string) {
    let today = new Date();
    let date = today.toLocaleString();

    // Wijmo PrintDocument 객체 생성
    let doc = new wjcCore.PrintDocument({
      copyCss: false // cross-origin 문제 방지
    });

    // Bootstrap 및 Wijmo 스타일 추가
    doc.append('<link href="https://maxcdn.bootstrapcdn.com/bootstrap/3.3.7/css/bootstrap.min.css" rel="stylesheet">');
    doc.append('<link href="https://cdn.mescius.com/wijmo/5.latest/styles/wijmo.min.css" rel="stylesheet">');
    if (carryOverQty == "") {
      for (let i = 0; i < 2; i++) {
        doc.append(`<div style="page-break-before: always;">`);
        doc.append(`<br/><br/><br/>`);

        // 제목 추가
        doc.append(`<h3 style="text-align: center; width: 100%;">부속품 수불대장(부속품, 소모품)</h3>`);
        doc.append(`<h4 style="text-align: left; width: 100%;">품명: ${partNm}</h4>`);

        // 테이블 생성
        let tableHTML = this._renderTable(carryOverQty, carryOverAmt);
        doc.append(tableHTML);
        doc.append(`<p style="text-align: left; font-size: 10px;">${date}</p>`);
        doc.append(`</div>`);
      }
    } else {
      doc.append(`<div style="page-break-before: always;">`);
      doc.append(`<br/><br/><br/>`);

      // 제목 추가
      doc.append(`<h3 style="text-align: center; width: 100%;">부속품 수불대장(부속품, 소모품)</h3>`);
      doc.append(`<h4 style="text-align: left; width: 100%;">품명: ${partNm}</h4>`);

      // 테이블 생성
      let tableHTML = this._renderTable(carryOverQty, carryOverAmt);
      doc.append(tableHTML);
      doc.append(`<p style="text-align: left; font-size: 10px;">${date}</p>`);
      doc.append(`</div>`);
    }
    // 프린트 실행
    doc.print();
  }

  // 🟢 동적으로 테이블 생성
  private _renderTable(carryOverQty: string, carryOverAmt: string): string {
    let table = `
    <table style="width:99%; border-collapse:collapse; border:0.5px solid black;">
      <thead>
        <tr>
          <th rowspan="2" style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;">년월일</th>
          <th rowspan="2" style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;">전&nbsp;&nbsp;&nbsp;용<br>(부품구입처)</th>
          <th colspan="3" style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;">구&nbsp;&nbsp;&nbsp;입</th>
          <th colspan="3" style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;">출&nbsp;&nbsp;&nbsp;고</th>
          <th colspan="4" style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;">확&nbsp;&nbsp;&nbsp;인</th>
        </tr>
        <tr>
          <th style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;">수량</th>
          <th style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;">규격</th>
          <th style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;">단가</th>
          <th style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;">당일</th>
          <th style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;">누계</th>
          <th style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;">재고</th>
          <th style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;">담당자</th>
          <th style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;">담당</th>
          <th style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;">과장</th>
          <th style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;">소장</th>
        </tr>
      </thead>
    `;

    // 테이블 바디 추가 (20개 행 생성)
    table += '<tbody>';
    if (carryOverQty != "") {
      table += `<tr>
                  <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;">1/2</td>
                  <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;">전년이월</td>
                  <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;">${carryOverQty}</td>
                  <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;"></td>
                  <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;">${carryOverAmt}</td>
                  <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;"></td>
                  <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;"></td>
                  <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;">${carryOverQty}</td>
                  <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;"></td>
                  <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;"></td>
                  <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;">전결</td>
                  <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;"></td>
              </tr>        
    `
    } else {
      table += `<tr>
                  <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;"></td>
                  <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;">구입</td>
                  <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;"></td>
                  <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;"></td>
                  <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;"></td>
                  <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;"></td>
                  <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;"></td>
                  <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;"></td>
                  <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;"></td>
                  <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;"></td>
                  <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;">전결</td>
                  <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;"></td>
              </tr>        
    `
    }
    for (let i = 0; i < 19; i++) {
      table += '<tr>';
      for (let j = 0; j < 12; j++) {
        table += `<td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;">${j === 10 ? '전결' : ''}</td>`;
      }
      table += '</tr>';
    }
    table += '</tbody>';

    table += '</table>';
    return table;
  }


  public printCarryAllClick() {
    let doc = new wjcCore.PrintDocument({ copyCss: false });

    // 스타일 추가
    doc.append('<link href="https://maxcdn.bootstrapcdn.com/bootstrap/3.3.7/css/bootstrap.min.css" rel="stylesheet">');
    doc.append('<link href="https://cdn.mescius.com/wijmo/5.latest/styles/wijmo.min.css" rel="stylesheet">');

    // 📌 Wijmo Grid의 모든 행을 순회하면서 carryOverQty > 0인 행만 개별 페이지로 출력
    this.flexGrid.rows.forEach((row, index) => {
      const dataItem = row.dataItem;
      const partNm = dataItem?.partsNm + "   (" + dataItem?.partsId + ")";
      const carryOverQty = dataItem?.carryOverQty;
      const carryOverAmt = dataItem?.carryOverAmt / dataItem?.carryOverQty;

      // 📌 carryOverQty > 0인 경우만 출력
      if (carryOverQty > 0) {

        let pageContent = `<div style="page-break-before: always;">`;
        pageContent += `<br/><br/><br/>`;
        // 페이지별 제목 추가
        pageContent += `<h3 style="text-align: center; width: 100%;">부속품 수불대장(부속품, 소모품)</h3>`;
        pageContent += `<h4 style="text-align: left; width: 100%;">품명: ${partNm}</h4>`;

        // 개별 행의 테이블 생성
        let tableHTML = this._renderTable2(index, carryOverQty, carryOverAmt);
        pageContent += tableHTML;

        // 날짜 추가
        let today = new Date().toLocaleString();
        pageContent += `<p style="text-align: left; font-size: 10px;">${today}</p>`;

        pageContent += `</div>`; // 페이지 끝
        doc.append(pageContent);
      }
    });

    // 프린트 실행
    doc.print();
  }

  // 🟢 개별 페이지별 테이블 생성
  private _renderTable2(index: number, carryOverQty: number, carryOverAmt: number): string {
    const carryOverQty1 = PipeUtil.number(carryOverQty);
    const carryOverAmt1 = PipeUtil.number(carryOverAmt);

    let table = `
    <table style="width:99%; border-collapse:collapse; border:0.5px solid black;">
      <thead>
        <tr>
          <th rowspan="2" style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;">년월일</th>
          <th rowspan="2" style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;">전&nbsp;&nbsp;&nbsp;용<br>(부품구입처)</th>
          <th colspan="3" style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;">구&nbsp;&nbsp;&nbsp;입</th>
          <th colspan="3" style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;">출&nbsp;&nbsp;&nbsp;고</th>
          <th colspan="4" style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;">확&nbsp;&nbsp;&nbsp;인</th>
        </tr>
        <tr>
          <th style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;">수량</th>
          <th style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;">규격</th>
          <th style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;">단가</th>
          <th style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;">당일</th>
          <th style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;">누계</th>
          <th style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;">재고</th>
          <th style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;">담당자</th>
          <th style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;">담당</th>
          <th style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;">과장</th>
          <th style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;">소장</th>
        </tr>
      </thead>
    `;

    // 바디 추가
    table += '<tbody>';

    // 첫 번째 행은 전년도 이월 데이터 포함
    table += `
    <tr>
      <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;">1/2</td>
      <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;">전년이월</td>
      <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;">${carryOverQty1}</td>
      <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;"></td>
      <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;">${carryOverAmt1}</td>
      <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;"></td>
      <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;"></td>
      <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;">${carryOverQty1}</td>
      <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;"></td>
      <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;"></td>
      <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;">전결</td>
      <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;"></td>
    </tr>
    `;
    for (let i = 0; i < 19; i++) {
      table += '<tr>';
      for (let j = 0; j < 12; j++) {
        table += `<td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 37px;">${j === 10 ? '전결' : ''}</td>`;
      }
      table += '</tr>';
    }

    table += '</tbody></table>';
    return table;
  }
}
