import { PlatformLocation } from '@angular/common';
import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, OnInit, ViewChild, Injectable } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ActivatedRoute, Router, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import * as wjcCore from '@grapecity/wijmo';
import { closest, contains, createElement, getElement, hasClass, hidePopup, removeChild, showPopup } from '@grapecity/wijmo';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import * as wjcGrid from '@grapecity/wijmo.grid';
import { FlexGrid, FormatItemEventArgs } from '@grapecity/wijmo.grid';
import * as wjGridFilter from '@grapecity/wijmo.grid.filter';
import * as wjcGridPdf from '@grapecity/wijmo.grid.pdf';
import { ListBox } from '@grapecity/wijmo.input';
import * as wjcPdf from '@grapecity/wijmo.pdf';
import { ArrayUtil, CmmBase, CmmExcelExportComponent, CmmLocaleService, CmmPagingComponent, CmmWjFlexGridComponent, ColumnProvider, DateUtil, FormUtil, ObjectUtil, PageHeaderVo, PaginationInfoVo, PipeUtil, StringUtil, CmmCodeService, WijmoUtil } from 'cmm-lib';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';
import { LoginUserInfoVo } from '../../../../../cmm/model/login-user-info-vo';
import { CmmLoginService } from '../../../../../cmm/services/cmm-login.service';
import { PotPtmtRepaToursVo } from '../model/pot-ptmt-repa-tours-vo';
import { PotPtmtRepaToursService } from '../service/pot-ptmt-repa-tours.service';
import { PotPtmtPartsOutToursService } from '../../../part/service/pot-ptmt-parts-out-tours.service';
import { PotPtmtPartsOutToursVo } from '../../../part/model/pot-ptmt-part-out-tours-vo';
import { ComPrintService } from '../../../../com/service/com-print.service';
import { PtmtReprPayPopupComponent } from '../../prmt-repr-pay-popup/ptmt-repr-pay-popup.component';


// L_MTN_NO : 정비번호
// L_MTN_YMD : 정비일자
// L_MCHN_NM : 동력기
// L_MCHN_JOB : 작업기
// L_MCHN_GRP : 농기계그룹
// L_MCHN_DTL : 상세기종
// L_BUP_CTPS_NAME : 담당자
// L_MCHN_CHK_DTL : 정비내용
// L_RECPTS_QY : 수불수량
// L_RECPTS_AMT : 수불금액
@Injectable()
export class RepaMgrToursResolveService {
  constructor(
    private comCodeService?: CmmCodeService
  ) { }
  // COM_0027 성별코드 // COM_0016 여부 
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return Promise.all([
      this.comCodeService.setComCodeList('COM_0027,COM_0016,POT_0065, COM_0082, POT_0071')
    ]);
  }
}
@Component({
  selector: 'ptmt-repa-mgr-tours',
  templateUrl: './ptmt-repa-mgr-tours.component.html',
  styleUrls: ['./ptmt-repa-mgr-tours.component.css']
})
export class RepaMgrToursComponent extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;

  public searchVo: PotPtmtRepaToursVo = new PotPtmtRepaToursVo();
  public searchVoBefore: PotPtmtRepaToursVo = new PotPtmtRepaToursVo();
  public searchForm: FormGroup;
  public searchRange: Array<string>;

  public detlVo: PotPtmtRepaToursVo = new PotPtmtRepaToursVo();
  public detlForm: FormGroup;

  public gridList: wjcCore.CollectionView;
  public gridLayout;

  public loginUserInfoVo: LoginUserInfoVo;
  public isRegist = false; // 등록준비상태
  public isPay = false; // 등록준비상태
  public detlEdit = false; // 상세영역 수정상태
  public isBack = true;
  public isScroll = true;
  private setBackCn = '';
  private reprRcptId = '';
  public popupRef: BsModalRef;
  public snum = 0;
  public conVo: any;

  public tourRepairPer = this.cmmCodeService.getParam('P_PRINT_TOUR_PER') == 'Y';
  public tourRepairTabul = this.cmmCodeService.getParam('P_PRINT_TOUR_TABUL') == 'Y';
  public tourRepairReceipt = this.cmmCodeService.getParam('P_PRINT_TOUR_RECEIPT') == 'Y';
  public isReceipt = false;

  public machineCategoryMap = [
    { keyword: '경운기', key: 'A1' },
    { keyword: '관리기', key: 'A2' },
    { keyword: '바인더', key: 'A4' },
    { keyword: '방제기', key: 'A5' },
    { keyword: '양수기', key: 'A6' },
    { keyword: '원동기', key: 'A7' },
    { keyword: '이앙기', key: 'A8' },
    { keyword: '콤바인', key: 'A9' },
    { keyword: '트랙터', key: 'A10' }
  ];


  @ViewChild('flexGrid') public flexGrid: CmmWjFlexGridComponent;
  @ViewChild('paging') private paging: CmmPagingComponent;
  @ViewChild('columnPicker', { static: true }) columnPicker: ListBox;

  /** GroupGrid List */
  public groupList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  gridFilter: wjGridFilter.FlexGridFilter;

  private _isDragEnabled: boolean = false;
  private _dragSrc: HTMLElement = null;
  private _dragDst: HTMLElement = null;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private potPtmtRepaToursService: PotPtmtRepaToursService,
    private potPtmtPartsOutToursService: PotPtmtPartsOutToursService,
    private modalService: BsModalService,
    private cmmLoginService: CmmLoginService,
    private PlatformLocation: PlatformLocation,
    private cmmCodeService: CmmCodeService,
    private comPrintService: ComPrintService,
    private router: Router,
    private route: ActivatedRoute,

    private cdr: ChangeDetectorRef,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.loginUserInfoVo = this.cmmLoginService.loginUserInfoVo;
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }
  ngOnInit() {
    this.pageHeader.title = '순회수리 정비 현황';
    this.pageHeader.scrnId = this.scrnId;
    this.searchForm = this.formUtil.getFormGroup(this.searchVo, this.searchVo.searchValid);
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      this.click_Reset();
    });
  }


  /**
   *그리드 초기화
   */
  public event_initGrid(flexGrid: WjFlexGrid) {
    // var s = 'trnStrYmd'.concat('trnEndYmd');
    flexGrid.columnFooters.rows.push(new wjcGrid.GroupRow());
    const gridLayout = [
      { header: this.localeService.translate('No'), binding: 'rnum', width: 70, align: 'center', aggregate: 'Cnt' },
      { header: this.localeService.translate('L_MTN_NO'), binding: 'reprRcptId', width: 100, align: 'center' },
      { header: this.localeService.translate('L_MTN_YMD'), binding: 'reprYmd', width: '*', align: 'center' },
      { header: this.localeService.translate('L_USER_ID'), binding: 'userId', width: '*', align: 'center' },
      { header: this.localeService.translate('L_USER_NM'), binding: 'userNm', width: '*', align: 'center' },
      { header: this.localeService.translate('L_MOBL_NO'), binding: 'mobileNumber', width: '*', align: 'center' },
      { header: "수리지역", binding: 'reprDist', width: '*', align: 'left' },
      { header: "농기계이름", binding: 'mchnNm', width: '*', align: 'center' },
      { header: this.localeService.translate('L_ DFCT_NM'), binding: 'defectNm', width: '*', align: 'left' },
      { header: this.localeService.translate('L_MCHN_CHK_DTL'), binding: 'reprCntnts', width: '*', align: 'left' },
      { header: "소요금액", binding: 'paidAmt', width: '*', align: 'right', aggregate: 'Sum' },
      { header: "무상금액", binding: 'freeAmt', width: '*', align: 'right', aggregate: 'Sum' },
      { header: "유상금액", binding: 'unfreeAmt', width: '*', align: 'right', aggregate: 'Sum' },
      { header: "결제금액", binding: 'depoAmt', width: '*', align: 'right', aggregate: 'Sum' },
      { header: "결제일", binding: 'depoYmd', width: '*', align: 'center'},
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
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

    flexGrid.selectionChanged.addHandler((s, e) => {
      if (e.col >= 0 && e.row >= 0) {
        this.isReceipt = true;
      } else {
        this.isReceipt = false;
      }
      this.cdr.detectChanges();
    });


    // this.potPrtmtRepaService_selectBupaList(0);
    flexGrid.itemFormatter = this.flexGrid_itemFormatter;
    if (this.flexGrid) {
      console.log("visible");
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

      flexGrid.selectionChanged.addHandler((s, e) => {
        if (e.col >= 0 && e.row >= 0) {
          this.isPay = true;
        } else {
          this.isPay = false;
        }
        this.cdr.detectChanges();
      });
    }
  }

  private flexGrid_itemFormatter(p: wjcGrid.GridPanel, r: number, c: number, cell: HTMLElement) {
    if (p.cellType === wjcGrid.CellType.Cell) { // regular cells
      const cellValue = p.getCellData(r, c, false);
      const binding = p.columns[c].binding;
      var formatValue = p.getCellData(r, c, true);
      const rowData = p.rows[r].dataItem;
      let html = '';

      switch (binding) {
        // case 'ycgNo':
        //   formatValue = parseInt(rowData.ycgNo);
        //   if (formatValue === '--') formatValue = '';
        //   break;
        case 'phoneNumber':
          formatValue = rowData.phNoFst + '-' + rowData.phNoMdl + '-' + rowData.phNoLst;
          if (formatValue === '--') formatValue = '';
          break;
        case 'mobileNumber':
          formatValue = rowData.celPhFst + '-' + rowData.celPhMdl + '-' + rowData.celPhLst;
          if (formatValue === '--') formatValue = '';
          break;
        case 'frstRgsrDttm':
          formatValue = PipeUtil.timestampYYYYMMDD(rowData.frstRgsrDttm);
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
 * 버튼 클릭시 수행
 */
  public click_linkButton(value: string) {
    this.toastr.success(`value : ${value}`, '[click_linkButton]');
  }


  /**
   * 조회영역 초기화
   */
  public click_Reset() {
    if (this.isBack && StringUtil.isNotEmpty(this.PlatformLocation.getState()["searchVo"])) {
      this.searchVo = JSON.parse(this.PlatformLocation.getState()["searchVo"]);
      this.searchRange = [this.searchVo.searchKeywordFrom, this.searchVo.searchKeywordTo];
      this.isBack = false;
    } else {
      this.gridFilter.clear();
      this.searchVo = new PotPtmtRepaToursVo();
      this.searchVo.searchKeywordFrom = DateUtil.getToday(-30);
      this.searchVo.searchKeywordTo = DateUtil.getToday();
      this.searchRange = [this.searchVo.searchKeywordFrom, this.searchVo.searchKeywordTo];
    }

    this.gridList = new wjcCore.CollectionView<any>([]);
    this.paging.init();
    this.potPrtmtRepaService_selectBupaList(0);
    this.isRegist = false;
    this.detlEdit = false;
  }

  /**
   * 목록 조회
   */
  public click_Search() {
    const validResult = this.formUtil.formValidMessage(this.searchForm, this.searchVo);
    if (validResult === 'true') {
      this.potPrtmtRepaService_selectBupaList(0);
    } else {
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * 조회 리스트
   */
  public potPrtmtRepaService_selectBupaList(pageIndex: number) {
    this.searchVo.pageIndex = pageIndex;
    this.searchVoBefore = JSON.parse(JSON.stringify(this.searchVo));
    this.potPtmtRepaToursService.selectTrngList(this.searchVo).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        this.conVo = JSON.parse(JSON.stringify(res.resultList));
        for (let index = 0; index < res.resultList.length; index++) {
          const element = res.resultList[index];
          element.rnum = index + 1;
          element.phoneNumber = element.phNoFst + '-' + element.phNoMdl + '-' + element.phNoLst;
          if (element.phoneNumber === '--') element.phoneNumber = '';
          element.mobileNumber = element.celPhFst + '-' + element.celPhMdl + '-' + element.celPhLst;
          if (element.mobileNumber === '--') element.mobileNumber = '';
        }
        this.gridList = new wjcCore.CollectionView(res.resultList);
        // this.paging.pagingInfo = res.paginationInfo;
        this.paging.pagingInfo.totalRecordCount = res.resultList.length;

        if (this.isScroll && StringUtil.isNotEmpty(this.PlatformLocation.getState()["rnum"])) {
          console.log(this.PlatformLocation.getState()["rnum"]);
          setTimeout(() => {
            try {
              for (let index = 0; index < res.resultList.length; index++) {
                const element = res.resultList[index];
                if (element.reprRcptId == this.PlatformLocation.getState()["rnum"]) {
                  this.gridList.moveCurrentToPosition(index);
                }
              }
              setTimeout(() => {
                this.onRestoreClick();
              });
            } catch (error) {

            }
          }, 50);
          this.isScroll = false;
        } else if (pageIndex > 0) {
          setTimeout(() => {
            for (let index = 0; index < res.resultList.length; index++) {
              const element = res.resultList[index];
              if (element.reprRcptId == pageIndex) {
                this.gridList.moveCurrentToPosition(index);
              }
            }
            setTimeout(() => {
              this.onRestoreClick();
            });
          });
        } else {
          setTimeout(() => {
            this.onRestoreClick();
          });
        }
      } else {
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.gridList = new wjcCore.CollectionView<any>([]);
        this.paging.init();
      }
      this.gridList.currentPosition = -1; // 목록 select 해제
      this.detlVo = new PotPtmtRepaToursVo(); // Detail 초기화
      //      this.uploader.setDownloader([]);

      // this.scmiVo = new PotMyptNtarScmiVo();

      this.isRegist = false;
      this.detlEdit = false;
    });
  }

  /**
   * PagingInfo Change Event
   */
  public event_changedPagingInfo(pagingInfo: PaginationInfoVo) {
    this.formUtil.pagingToVo(this.searchVo, pagingInfo);
    if (pagingInfo.totalRecordCount > 0) {
      this.potPrtmtRepaService_selectBupaList(this.searchVo.pageIndex);
    }
  }

  /**
  * 그리드 선택
  */
  //  public event_clickGrid(e: MouseEvent) {
  //   const ht: wjcGrid.HitTestInfo = this.flexGrid.hitTest(e);
  //   console.log('ht=' + ht);
  //   console.log('wjcGrid.CellType[ht.cellType]=' + wjcGrid.CellType[ht.cellType]);
  //   if (wjcGrid.CellType.ColumnHeader !== ht.cellType) {
  //     this.detlVo = ObjectUtil.copy(this.gridList.currentItem);
  //     this.router.navigate(['./d', this.detlVo.reprRcptId], { relativeTo: this.route });
  //   }
  // }
  public event_clickGrid(e: MouseEvent) {
    const ht: wjcGrid.HitTestInfo = this.flexGrid.hitTest(e);
    //console.log('ht='+ht);
    console.log('wjcGrid.CellType[ht.cellType]=' + wjcGrid.CellType[ht.cellType]);
    if (wjcGrid.CellType.Cell === ht.cellType) {
      try {
        this.detlVo = ObjectUtil.copy(this.gridList.currentItem);
        let rnum = this.gridList.items[this.gridList._idx].reprRcptId;
        this.PlatformLocation.replaceState({ searchVo: JSON.stringify(this.searchVoBefore), rnum: rnum }, null, null);
        this.router.navigate(['../ptmt-repa-mgr-tours-d/d', this.detlVo.reprRcptId], { relativeTo: this.route });
      } catch (error) {

      }
    }
  }

  /**
   * 신규 버튼
   */
  public click_New() {
    this.PlatformLocation.replaceState({ searchVo: JSON.stringify(this.searchVoBefore) }, null, null);
    this.router.navigate(['../ptmt-repa-mgr-tours-d/d/_new'], { relativeTo: this.route });
  }

  /**
   * 등록일자 조회
   */
  public event_changedRange(value: Array<string>) {
    this.searchVo.searchKeywordFrom = value[0];
    this.searchVo.searchKeywordTo = value[1];
  }

    /**
     * 결제 팝업
     */
    public click_payPopup() {
      this.reprRcptId = this.flexGrid.selectedRows[0].dataItem.reprRcptId;
      const initParam = {
        dataItem: JSON.parse(
          JSON.stringify(this.flexGrid.selectedRows[0].dataItem)
        ),
      };
      let popupRef: BsModalRef = this.modalService.show(
        PtmtReprPayPopupComponent,
        { class: "modal-xlg", ignoreBackdropClick: true, initialState: initParam }
      );
      const subscription = this.modalService.onHidden.subscribe(
        (_reason: string) => {
          if (this.formUtil.checkClosePopup(this.popupRef)) {
            if (popupRef.content.confirm) {
              this.potPrtmtRepaService_selectBupaList(parseInt(this.reprRcptId));
              subscription.unsubscribe();
            }
          }
        }
      );
    }

  ////////////////////////////////// 그리드 레이아웃 저장 ///////////////////////////////////

  onResetStateClick() {
    window.localStorage.removeItem('ptmt-repa-mgr-tours-gridState');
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

    localStorage['ptmt-repa-mgr-tours-gridState'] = JSON.stringify(state);
    // this.formUtil.toastrMessage('info', 'msg.03607', 'T_INFO');
  }


  ////////////////////////////////// 그리드 레이아웃 불러오기 ///////////////////////////////////

  onRestoreClick() {
    var json = localStorage['ptmt-repa-mgr-tours-gridState'];
    if (json) {
      var state = JSON.parse(json);
      //
      // restore column layout (order/width)
      this.flexGrid.columnLayout = state.columns;
      // restore filter definitions
      this.gridFilter.filterDefinition = state.filterDefinition;
      //
      // restore sort state
      var view = this.flexGrid.collectionView;
      console.log(this.flexGrid.collectionView);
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
        var col = this.flexGrid.columns.getColumn(map.binding);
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


  ////////////////////////////////// 열 선택 끝 ///////////////////////////////////

  ////////////////////////////////// 프린트 선택 끝 ///////////////////////////////////

  click_TourRepairPerPrint() {
    let searchVo = new PotPtmtPartsOutToursVo();
    searchVo.userNm = this.searchVoBefore.userNm;
    searchVo.phoneMobileNumber = this.searchVoBefore.phoneMobileNumber;
    searchVo.brthYmd = this.searchVoBefore.brthYmd;
    searchVo.gndrCd = this.searchVoBefore.gndrCd;
    searchVo.searchKeywordFrom = this.searchVoBefore.searchKeywordFrom;
    searchVo.searchKeywordTo = this.searchVoBefore.searchKeywordTo;
    searchVo.defectNm = this.searchVoBefore.defectNm;
    let printVo = JSON.parse(JSON.stringify(this.conVo));

    this.potPtmtPartsOutToursService.selectPartOutList(searchVo).subscribe(res => {
      this.potPtmtRepaToursService.selectTrngCount(this.searchVoBefore).subscribe(res2 => {

        // ==============================
        // 초기 conVo 처리
        // ==============================
        printVo.forEach(item => {
          item.partList = [];

          item.freeTotalAmt = 0;
          item.paidTotalAmt = 0;
          item.partCount = 0;
          item.maintenance = 0;
          item.repair = 0;

          let matchedParts = res.resultList.filter(part => part.reprRcptId === item.reprRcptId);

          matchedParts.forEach(matchedPart => {
            item.partList.push(matchedPart);

            let unitAmt = Number(matchedPart.reprUnitAmt);
            let qty = Number(matchedPart.reprQty);

            if (isNaN(unitAmt)) unitAmt = 0;
            if (isNaN(qty)) qty = 0;

            if (unitAmt < 20000) {
              item.freeTotalAmt += unitAmt * qty;
            } else {
              item.paidTotalAmt += unitAmt * qty;
            }

            item.partCount += qty;
          });

          if (item.partCount === 0) {
            item.maintenance = 1;
            item.repair = 0;
          } else {
            item.maintenance = 0;
            item.repair = 1;
          }
        });

        // ==============================
        // letVO 기본 구조 생성
        // ==============================
        let letVO: any = {
          now: this.createEmptyVO(),
          total: this.createEmptyVO()
        };

        // A1~A10 카테고리별 now/total 생성
        this.machineCategoryMap.forEach(item => {
          letVO[item.key] = {
            now: this.createEmptyVO(),
            total: this.createEmptyVO()
          };
        });

        // A3는 "아무것도 포함X" 카테고리
        letVO.A3 = {
          now: this.createEmptyVO(),
          total: this.createEmptyVO()
        };

        // ==============================
        // conVo 기준 now 집계
        // ==============================
        const distSetNow = new Set();
        const repairYmdSetNow = new Set();

        const categoryDistSetsNow = {};
        const categoryRepairYmdSetsNow = {};

        // 카테고리별 Set 초기화
        Object.keys(letVO).forEach(key => {
          if (letVO[key].now) {
            categoryDistSetsNow[key] = new Set();
            categoryRepairYmdSetsNow[key] = new Set();

            // 초기화 확실히
            letVO[key].now.maintenance = 0;
            letVO[key].now.repair = 0;
          }
        });

        // 전체 now 초기화
        letVO.now.maintenance = 0;
        letVO.now.repair = 0;

        printVo.forEach(item => {
          const categoryKey = this.getCategoryKey(item.mchnNm);
          const targetVO = letVO[categoryKey]?.now;

          // 전체 now 집계
          this.accumulateVO(letVO.now, item, distSetNow, repairYmdSetNow);

          letVO.now.maintenance += Number(item.maintenance) || 0;
          letVO.now.repair += Number(item.repair) || 0;

          // 카테고리별 now 집계
          if (targetVO) {
            this.accumulateVO(targetVO, item, categoryDistSetsNow[categoryKey], categoryRepairYmdSetsNow[categoryKey]);

            targetVO.maintenance += Number(item.maintenance) || 0;
            targetVO.repair += Number(item.repair) || 0;
          }
        });

        // distCount, repairYmdCount 최종 처리
        this.finalizeVO(letVO.now, distSetNow, repairYmdSetNow);
        Object.keys(categoryDistSetsNow).forEach(key => {
          this.finalizeVO(letVO[key].now, categoryDistSetsNow[key], categoryRepairYmdSetsNow[key]);
        });

        // repairCount 처리
        letVO.now.repairCount = printVo.length;
        Object.keys(letVO).forEach(key => {
          if (letVO[key].now) {
            letVO[key].now.repairCount = printVo.filter(item => this.getCategoryKey(item.mchnNm) === key).length;
          }
        });

        // ==============================
        // res2.resultList 기준 total 집계
        // ==============================
        const distSetTotal = new Set();
        const repairYmdSetTotal = new Set();

        const categoryDistSetsTotal = {};
        const categoryRepairYmdSetsTotal = {};

        Object.keys(letVO).forEach(key => {
          if (letVO[key].total) {
            categoryDistSetsTotal[key] = new Set();
            categoryRepairYmdSetsTotal[key] = new Set();

            // 초기화 확실히
            letVO[key].total.maintenance = 0;
            letVO[key].total.repair = 0;
          }
        });

        // 전체 total 초기화
        letVO.total.maintenance = 0;
        letVO.total.repair = 0;

        res2.resultList.forEach(item => {
          const categoryKey = this.getCategoryKey(item.mchnNm);
          const targetVO = letVO[categoryKey]?.total;

          this.accumulateResultListVO(letVO.total, item, distSetTotal, repairYmdSetTotal);

          let repairPartCount = Number(item.repairPartCount);
          if (isNaN(repairPartCount)) repairPartCount = 0;

          if (repairPartCount === 0) {
            letVO.total.maintenance += 1;
            if (targetVO) {
              this.accumulateResultListVO(targetVO, item, distSetTotal, repairYmdSetTotal);
              targetVO.maintenance += 1;
            }
          } else {
            letVO.total.repair += 1;
            if (targetVO) {
              this.accumulateResultListVO(targetVO, item, distSetTotal, repairYmdSetTotal);
              targetVO.repair += 1;
            }
          }
        });

        // distCount, repairYmdCount 최종 처리
        this.finalizeVO(letVO.total, distSetTotal, repairYmdSetTotal);
        Object.keys(categoryDistSetsTotal).forEach(key => {
          this.finalizeVO(letVO[key].total, categoryDistSetsTotal[key], categoryRepairYmdSetsTotal[key]);
        });

        // repairCount 처리
        letVO.total.repairCount = res2.resultList.length;
        Object.keys(letVO).forEach(key => {
          if (letVO[key].total) {
            letVO[key].total.repairCount = res2.resultList.filter(item => this.getCategoryKey(item.mchnNm) === key).length;
          }
        });

        Object.keys(letVO).forEach(key => {
          // A1 ~ A10만 검사 (A3 포함하려면 조건 수정 가능)
          if (key.startsWith('A')) {
            const now = letVO[key]?.now;
            const total = letVO[key]?.total;

            if (now && total) {
              const nowValues = Object.values(now);
              const totalValues = Object.values(total);

              const isNowAllZero = nowValues.every(v => v === 0);
              const isTotalAllZero = totalValues.every(v => v === 0);

              if (isNowAllZero && isTotalAllZero) {
                console.log(`삭제된 카테고리: ${key}`);
                delete letVO[key]; // 해당 항목 삭제
              }
            }
          }
        });

        // ==============================
        // 남은 항목에 PipeUtil.number() 변환 적용
        // ==============================

        Object.keys(letVO).forEach(key => {
          const vo = letVO[key];

          if (!vo) return;

          // now 변환
          if (vo.now) {
            Object.keys(vo.now).forEach(field => {
              const value = vo.now[field];

              // 숫자만 변환
              if (typeof value === 'number') {
                vo.now[field] = PipeUtil.number(value);
              }
            });
          }

          // total 변환
          if (vo.total) {
            Object.keys(vo.total).forEach(field => {
              const value = vo.total[field];

              if (typeof value === 'number') {
                vo.total[field] = PipeUtil.number(value);
              }
            });
          }
        });

        if (letVO?.now) {
          Object.keys(letVO.now).forEach(field => {
            const value = letVO.now[field];

            if (typeof value === 'number') {
              letVO.now[field] = PipeUtil.number(value);
            }
          });
        }

        if (letVO?.total) {
          Object.keys(letVO.total).forEach(field => {
            const value = letVO.total[field];

            if (typeof value === 'number') {
              letVO.total[field] = PipeUtil.number(value);
            }
          });
        }

        // ==============================
        // 최종 결과 출력 및 추가 로직
        // ==============================
        console.log("letVO 최종 결과", letVO);

        // 추가 로직이 있다면 여기에 작성!
        this.comPrintService.TourRepairPerPrint(letVO);

      });
    });
  }

  click_TourRepairTabulPrint() {
    let searchVo = new PotPtmtPartsOutToursVo();
    searchVo.userNm = this.searchVoBefore.userNm;
    searchVo.phoneMobileNumber = this.searchVoBefore.phoneMobileNumber;
    searchVo.brthYmd = this.searchVoBefore.brthYmd;
    searchVo.gndrCd = this.searchVoBefore.gndrCd;
    searchVo.searchKeywordFrom = this.searchVoBefore.searchKeywordFrom;
    searchVo.searchKeywordTo = this.searchVoBefore.searchKeywordTo;
    searchVo.defectNm = this.searchVoBefore.defectNm;
    let printVo = JSON.parse(JSON.stringify(this.conVo));
    
    this.potPtmtPartsOutToursService.selectPartOutList(searchVo).subscribe(res => {
      this.potPtmtRepaToursService.selectTrngCount(this.searchVoBefore).subscribe(res2 => {

        // ===============================
        // 초기 conVo 처리
        // ===============================
        printVo.forEach(item => {
          item.partList = [];

          item.freeTotalAmt = 0;
          item.paidTotalAmt = 0;
          item.partCount = 0;
          item.maintenance = 0;
          item.repair = 0;
          item.partUnitAmt = 0;

          let matchedParts = res.resultList.filter(part => part.reprRcptId === item.reprRcptId);

          matchedParts.forEach(matchedPart => {
            item.partList.push(matchedPart);

            let unitAmt = Number(matchedPart.reprUnitAmt) || 0;
            let qty = Number(matchedPart.reprQty) || 0;

            if (unitAmt < 20000) {
              item.freeTotalAmt += (unitAmt * qty);
            } else {
              item.paidTotalAmt += (unitAmt * qty);
            }

            item.partUnitAmt += unitAmt;
            item.partCount += qty;
          });

          if (item.partCount === 0) {
            printVo[0].maintenance += 1;
          } else {
            printVo[0].repair += 1;
          }
        });


        // ===============================
        // letVo 생성 및 초기화
        // ===============================
        let letVo: any = {
          now: {
            freeTotalAmt: 0,
            paidTotalAmt: 0,
            reprTotalAmt: 0,
            reprDistCount: 0,
            reprYmdCount: 0,
            maintenance: 0,
            repair: 0,
            partCount: 0,
            partUnitAmt: 0
          },
          total: {
            freeTotalAmt: 0,
            paidTotalAmt: 0,
            reprTotalAmt: 0,
            reprDistCount: 0,
            reprYmdCount: 0
          }
        };

        const reprDistSetNow = new Set();
        const reprYmdSetNow = new Set();

        // ===============================
        // conVo 기준 now 값 집계
        // ===============================
        printVo.forEach(item => {
          letVo.now.freeTotalAmt += Number(item.freeTotalAmt) || 0;
          letVo.now.paidTotalAmt += Number(item.paidTotalAmt) || 0;
          letVo.now.reprTotalAmt += Number(item.reprAmt) || 0;
          letVo.now.partUnitAmt += Number(item.partUnitAmt) || 0;

          letVo.now.maintenance += Number(item.maintenance) || 0;
          letVo.now.repair += Number(item.repair) || 0;
          letVo.now.partCount += Number(item.partCount) || 0;

          if (item.reprDist) reprDistSetNow.add(item.reprDist);
          if (item.reprYmd) reprYmdSetNow.add(item.reprYmd);
        });

        letVo.now.reprDistCount = reprDistSetNow.size;
        letVo.now.reprYmdCount = reprYmdSetNow.size;

        // ===============================
        // res2.resultList 기준 total 값 집계
        // ===============================
        const reprDistSetTotal = new Set();
        const reprYmdSetTotal = new Set();

        res2.resultList.forEach(item => {
          letVo.total.freeTotalAmt += Number(item.freeTotalAmt) || 0;
          letVo.total.paidTotalAmt += Number(item.paidTotalAmt) || 0;
          letVo.total.reprTotalAmt += Number(item.totalAmt) || 0;

          if (item.reprDist) reprDistSetTotal.add(item.reprDist);
          if (item.reprYmd) reprYmdSetTotal.add(item.reprYmd);
        });

        letVo.total.reprDistCount = reprDistSetTotal.size;
        letVo.total.reprYmdCount = reprYmdSetTotal.size;

        // ===============================
        // 추가 데이터 세팅
        // ===============================
        letVo.reprList = printVo;
        letVo.searchKeywordFrom = this.searchVoBefore.searchKeywordFrom;
        letVo.searchKeywordTo = this.searchVoBefore.searchKeywordTo;

        // ===============================
        // 모든 숫자 필드 PipeUtil.number()로 변환
        // ===============================
        const convertNumbersToPipeUtil = (obj: any) => {
          if (Array.isArray(obj)) {
            obj.forEach(item => convertNumbersToPipeUtil(item));
          } else if (typeof obj === 'object' && obj !== null) {
            Object.keys(obj).forEach(key => {
              const value = obj[key];

              if (typeof value === 'number') {
                obj[key] = PipeUtil.number(value);
              } else if (typeof value === 'object' && value !== null) {
                convertNumbersToPipeUtil(value);
              }
            });
          }
        };

        convertNumbersToPipeUtil(letVo);

        // ===============================
        // 최종 출력 및 추가 작업
        // ===============================
        console.log("letVo 전체 결과 (숫자 포맷 적용 후)", letVo);

        this.comPrintService.TourRepairTabulPrint(letVo);
      });
    });
  }



  click_tourRepairReceiptPrint() {
    let searchVo = new PotPtmtRepaToursVo();
    searchVo.reprRcptId = this.flexGrid.selectedRows[0].dataItem.reprRcptId;
    this.potPtmtRepaToursService.selectTrng(searchVo).subscribe(trng => {
      this.potPtmtPartsOutToursService.selectPartOutListSub(this.gridList.items[this.gridList._idx].reprRcptId).subscribe(res => {
        let conVo = JSON.parse(JSON.stringify(trng.resultVo));
        conVo.phoneNumber = this.phoneFormatter(conVo);
        conVo.mobileNumber = this.mobileFormatter(conVo);
        conVo.partCount = 0;
        res.resultList.forEach(item => {
          if (item.reprUnitAmt < 20000) {
            conVo.freeTotalAmt += item.reprAmt;  // 20000 이하일 때 freeAmt에 추가
          } else {
            conVo.paidTotalAmt += item.reprAmt;  // 20000 초과일 때 paidTotalAmt에 추가
          }
          conVo.partCount += item.reprQty;
          conVo.totalAmt += item.reprAmt; // 무조건 totalAmt에 추가
          item.reprAmt = PipeUtil.number(item.reprAmt);
          item.reprUnitAmt = PipeUtil.number(item.reprUnitAmt);

        });
        conVo.partList = JSON.parse(JSON.stringify(res.resultList));
        conVo.totalAmt = PipeUtil.number(conVo.totalAmt);
        conVo.freeTotalAmt = PipeUtil.number(conVo.freeTotalAmt);
        conVo.paidTotalAmt = PipeUtil.number(conVo.paidTotalAmt);
        conVo.partCount = PipeUtil.number(conVo.partCount);
        this.comPrintService.TourRepairReceiptPrint(conVo);
      });
    });
  }

  private mobileFormatter(outputParam: any): string {
    var formatValue = '';

    formatValue = outputParam.celPhFst + '-' + outputParam.celPhMdl + '-' + outputParam.celPhLst;
    if (formatValue === '--') formatValue = '';
    return formatValue;
  }

  private phoneFormatter(outputParam: any): string {
    var formatValue = '';

    formatValue = outputParam.phNoFst + '-' + outputParam.phNoMdl + '-' + outputParam.phNoLst;
    if (formatValue === '--') formatValue = '';
    return formatValue;
  }


  public createEmptyVO() {
    return {
      freeTotalAmt: 0,
      paidTotalAmt: 0,
      repairTotalAmt: 0,
      partCount: 0,
      distCount: 0,
      repairYmdCount: 0,
      repairCount: 0
    };
  }

  // 카테고리 키 결정 함수
  public getCategoryKey(mchnNm: string): string {
    if (!mchnNm) return 'A3'; // 아무것도 포함되지 않은 경우
    for (const item of this.machineCategoryMap) {
      if (mchnNm.includes(item.keyword)) {
        return item.key;
      }
    }
    return 'A3'; // 매칭 안 된 경우
  }

  // conVo 기준 누적 함수
  public accumulateVO(vo, item, distSet, repairYmdSet) {
    vo.freeTotalAmt += item.freeTotalAmt || 0;
    vo.paidTotalAmt += item.paidTotalAmt || 0;
    vo.repairTotalAmt += Number(item.reprAmt) || 0;
    vo.partCount += item.partCount || 0;
    if (item.reprDist) distSet.add(item.reprDist);
    if (item.reprYmd) repairYmdSet.add(item.reprYmd);
  }

  // res2.resultList 기준 누적 함수
  public accumulateResultListVO(vo, item, distSet, repairYmdSet) {
    vo.freeTotalAmt += Number(item.freeTotalAmt) || 0;
    vo.paidTotalAmt += Number(item.paidTotalAmt) || 0;
    vo.repairTotalAmt += Number(item.totalAmt) || 0;
    vo.partCount += Number(item.repairPartCount) || 0;

    if (item.reprDist) distSet.add(item.reprDist);
    if (item.reprYmd) repairYmdSet.add(item.reprYmd);
  }

  // distCount, repairYmdCount 세팅 함수
  public finalizeVO(vo, distSet, repairYmdSet) {
    vo.distCount = distSet.size;
    vo.repairYmdCount = repairYmdSet.size;
  }
}
