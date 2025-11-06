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
import * as wjcGridXlsx from '@grapecity/wijmo.grid.xlsx';
import * as wjcXlsx from '@grapecity/wijmo.xlsx';
import { ArrayUtil, CmmBase, CmmCodeService, CmmExcelExportComponent, CmmFileService, CmmLocaleService, CmmPagingComponent, CmmPrintBtnComponent, CmmViewPopupComponent, CmmWjFlexGridComponent, ColumnProvider, DateUtil, FormUtil, ObjectUtil, PageHeaderVo, PaginationInfoVo, PipeUtil, StringUtil, WijmoUtil } from 'cmm-lib';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';
import { LoginUserInfoVo } from '../../../../cmm/model/login-user-info-vo';
import { CmmLoginService } from '../../../../cmm/services/cmm-login.service';
import { LoginVo } from 'projects/amr-client/src/app/cmm/model/LoginVo';
import { lastValueFrom } from 'rxjs';
import { RtPoti0401004q01Component } from 'projects/sample/com/print/rt-poti-0401-004q01/rt-poti-0401-004q01.component';
import { RtPotg0201004s01Component } from 'projects/sample/com/print/rt-potg-0201-004s01/rt-potg-0201-004s01.component';
import { RtClri0103013s01Component } from 'projects/sample/com/print/rt-clri-0103-013s01/rt-clri-0103-013s01.component';
import { RtClri0105015s01Component } from 'projects/sample/com/print/rt-clri-0105-015s01/rt-clri-0105-015s01.component';
import { PlatformLocation } from '@angular/common';
import { RtPoti0924004w01Component } from 'projects/sample/com/print/rt-poti-0924-004w01/rt-poti-0924-004w01.component';
import { RtPoti0925004a01Component } from "projects/sample/com/print/rt-poti-0925-004a01/rt-poti-0925-004a01.component";
import { PotSymtSmsVo } from '../model/pot-symt-sms-vo';
import { PotRtmtReceComListVo } from '../../../rtmt/rece/model/pot-rtmt-rece-com-list-vo';
import { RtmtReceMmPopupComponent } from '../../../rtmt/rece/rtmt-rece-mm-popup/rtmt-rece-mm-popup.component';
import { RtmtRecePayPopupComponent } from '../../../rtmt/rece/rtmt-rece-pay-popup/rtmt-rece-pay-popup.component';
import { PotRtmtReceService } from '../../../rtmt/rece/service/pot-rtmt-rece.service';
import { PotRtmtReceComService } from '../../../rtmt/rece/service/pot-rtmt-rececom.service';
import { PotSymtSmsService } from '../service/pot-symt-sms.service';
import { SymtSmsMmPopupComponent } from '../symt-sms-mm-popup/symt-sms-mm-popup.component';

@Injectable()
export class SymtSmsMgrResolveService {

  constructor(
    private comCodeService?: CmmCodeService
  ) { }
  // RTM_0001 교육상태
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return Promise.all([
      this.comCodeService.setComCodeList('POT_0078, POT_0070, POT_0081, RTM_0002, COM_0102, COM_0116, POT_0071, RTM_0002')
    ]);
  }
}

@Component({
  selector: 'symt-sms-mgr',
  templateUrl: './symt-sms-mgr.component.html',
  styleUrls: ['./symt-sms-mgr.component.css']
})
export class SymtSmsMgrComponent extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;

  public searchVo: PotSymtSmsVo = new PotSymtSmsVo();
  public detlVo: PotSymtSmsVo = new PotSymtSmsVo();
  public conVo: PotSymtSmsVo = new PotSymtSmsVo();
  public searchForm: FormGroup;
  public searchRange: Array<string> = [];

  public gridList: wjcCore.CollectionView;
  public gridLayout;

  public loginUserInfoVo: LoginUserInfoVo;
  public isRegist = false; // 등록준비상태
  public detlEdit = false; // 상세영역 수정상태
  public isReceInCan = false;

  public isContractPrint = false;
  public isCheckPrint = false;
  public isOilPrint = false;
  public isConPrint = false;
  public isTranPrint = false;

  public coContractPrint = false;
  public coCheckPrint = false;
  public coOilPrint = false;
  public coConPrint = false;
  public coTranPrint = false;

  public isBack = true;
  public isScroll = true;
  public snum = 0;
  public popupRef: BsModalRef;
  public printParam: any;

  @ViewChild('flexGrid') private flexGrid: CmmWjFlexGridComponent;
  @ViewChild('paging') private paging: CmmPagingComponent;
  @ViewChild('columnPicker', { static: true }) columnPicker: ListBox;

  public groupList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  gridFilter: wjGridFilter.FlexGridFilter;

  private _isDragEnabled: boolean = false;
  private _dragSrc: HTMLElement = null;
  public selectId = 0;
  private _dragDst: HTMLElement = null;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmLoginService: CmmLoginService,
    private cmmFileService: CmmFileService,
    private cmmCodeService: CmmCodeService,
    private potRtmtReceComService: PotRtmtReceComService,
    private potSymtSmsService: PotSymtSmsService,
    private potRtmtReceService: PotRtmtReceService,
    private PlatformLocation: PlatformLocation,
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
    this.pageHeader.title = 'SMS 발송이력';
    this.pageHeader.scrnId = this.scrnId;
    this.searchForm = this.formUtil.getFormGroup(this.searchVo, this.searchVo.searchValid);
  }

  ngAfterViewInit(): void {
    setTimeout(async () => {
      this.click_Reset();
    });
  }

  public click_printCheckList(printSad: CmmPrintBtnComponent) {
    let param = JSON.parse(JSON.stringify(this.flexGrid.selectedRows[0].dataItem));
    param.payMethCd = this.cmmCodeService.getCode('POT_0071', param.payMethCd);
    param.dutyFreeFuel = this.cmmCodeService.getCode('COM_0116', param.dutyFreeFuel);
    param.phoneNumber = param.phNoFst + '-' + param.phNoMdl + '-' + param.phNoLst;
    if (param.phoneNumber === '--') param.phoneNumber = '';
    param.mobileNumber = param.celPhFst + '-' + param.celPhMdl + '-' + param.celPhLst;
    if (param.mobileNumber === '--') param.mobileNumber = '';
    const printParam = {
      printParam: param,
      printComponent: 'RtPoti0924004w01Component',
      txtParam: 'CODE2',
      sadRefNo: 'RtPoti0924004w01Component',
      dateParam: '20180517',
      numParam: 12345,
      numParam2: 0.12
    };
    // printSad.dataItem = this.flexGrid.selectedRows[0].dataItem;
    printSad.popup_printComponent(printParam);
  }

  public event_initGrid(flexGrid: WjFlexGrid) {
    // var s = 'trnStrYmd'.concat('trnEndYmd');
    flexGrid.columnFooters.rows.push(new wjcGrid.GroupRow());
    const gridLayout = [
      { header: this.localeService.translate('문자ID'), binding: 'smsId', width: 80, align: 'center', aggregate: 'Cnt' },
      { header: this.localeService.translate('발송자'), binding: 'sndrId', width: '*', align: 'center' },
      { header: this.localeService.translate('송신일시'), binding: 'sndrDt', width: '*', align: 'center' },
      { header: this.localeService.translate('수신번호'), binding: 'rcvrCell', width: '*', align: 'center' },
      { header: this.localeService.translate('문자내용'), binding: 'rcvrCn', width: '5*', align: 'center' },
      { header: this.localeService.translate('자동발송'), binding: 'autoYn', width: 80, align: 'center' },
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
  }

  private flexGrid_itemFormatter(p: wjcGrid.GridPanel, r: number, c: number, cell: HTMLElement) {
    if (p.cellType === wjcGrid.CellType.Cell) { // regular cells
      const cellValue = p.getCellData(r, c, false);
      const binding = p.columns[c].binding;
      var formatValue = p.getCellData(r, c, true);
      const rowData = p.rows[r].dataItem;
      let html = '';
      console.log();
      // if (this.detlVo.rcptDt.length > 0) {
      //   this.detlVo.rcptDt = DateUtil.formatDate(new Date(this.detlVo.rcptDt));
      // }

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
 * 버튼 클릭시 수행
 */
  public click_linkButton(value: string) {
    this.toastr.success(`value : ${value}`, '[click_linkButton]');
  }


  /**
   * 조회영역 초기화
   */
  public async click_Reset() {
    if (this.isBack && StringUtil.isNotEmpty(this.PlatformLocation.getState()["searchVo"])) {
      this.searchVo = JSON.parse(this.PlatformLocation.getState()["searchVo"]);
      this.isBack = false;
    } else {
      // this.searchVo = new PotRtmtReceComListVo();
      this.searchVo.searchKeywordFrom = DateUtil.getToday(-30);
      this.searchVo.searchKeywordTo = DateUtil.getToday(+30);
    }
    this.searchRange = [this.searchVo.searchKeywordFrom, this.searchVo.searchKeywordTo];
    this.gridList = new wjcCore.CollectionView<any>([]);
    const loginVo: LoginVo = this.cmmLoginService.loginVo;
    const loginResult: any = await lastValueFrom(this.cmmLoginService.changeLogin(loginVo));
    this.cmmLoginService.loginVo = loginResult.loginVo;
    this.selectSmsList(0);
  }

  /**
   * 목록 조회
   */
  public click_Search() {
    const validResult = this.formUtil.formValidMessage(this.searchForm, this.searchVo);
    if (validResult === 'true') {
      this.selectSmsList(0);
    } else {
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * 조회 리스트
   */
  public selectSmsList(pageIndex: number) {
    this.potSymtSmsService.selectSmsList(this.searchVo).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        for (let index = 0; index < res.resultList.length; index++) {
          const element0 = res.resultList[index];

          element0.sndrDt = PipeUtil.timestamp(element0.sndrDt);
          element0.rcvrCell = PipeUtil.phone(element0.rcvrCell)
        }
        this.gridList = new wjcCore.CollectionView(res.resultList);
        setTimeout(() => {
          this.onRestoreClick();
        });
        this.paging.pagingInfo.totalRecordCount = res.resultList.length;
        if (this.isScroll && StringUtil.isNotEmpty(this.PlatformLocation.getState()["rnum"])) {
          console.log(this.PlatformLocation.getState()["rnum"]);
          setTimeout(() => {
            try {
              for (let index = 0; index < res.resultList.length; index++) {
                const element = res.resultList[index];
                if (element.rcptSeq == this.PlatformLocation.getState()["rnum"]) {
                  this.gridList.moveCurrentToPosition(index);
                }
              }
            } catch (error) {

            }
          }, 50);
          this.isScroll = false;
        }
      } else {
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.gridList = new wjcCore.CollectionView<any>([]);
        this.paging.init();
      }
      this.gridList.currentPosition = -1; // 목록 select 해제
      this.detlVo = new PotSymtSmsVo(); // Detail 초기화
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
      this.selectSmsList(this.searchVo.pageIndex);
    }
  }



  /**
  * 그리드 선택
  */
  public event_clickGrid(e: MouseEvent) {
    const ht: wjcGrid.HitTestInfo = this.flexGrid.hitTest(e);
    // console.log('ht=' + ht);
    // console.log('wjcGrid.CellType[ht.cellType]=' + wjcGrid.CellType[ht.cellType]);
    if (wjcGrid.CellType.Cell === ht.cellType) {
      try {
        // let item = this.flexGrid.selected;
      } catch (error) { }
    }
  }

  /**
   * SMS 발송
   */
  public click_sendSms() {
    let popupRef: BsModalRef = this.modalService.show(
      SymtSmsMmPopupComponent,
      { class: "modal-xlg", ignoreBackdropClick: true }
    );
    const subscription = this.modalService.onHidden.subscribe(
      (reason: string) => {
        if (this.formUtil.checkClosePopup(this.popupRef)) {
          if (popupRef.content.confirm) {
            this.selectSmsList(this.selectId);
            subscription.unsubscribe();
          }
        }
      }
    );
  }

  /**
   * 신규 버튼
   */
  public click_New() {
  }

  /**
   * 등록일자 조회
   */
  public event_changedRange(value: Array<string>) {
    this.searchVo.searchKeywordFrom = value[0];
    this.searchVo.searchKeywordTo = value[1];
  }

  /**
   * 입고취소
   */
  public click_inCalcelPopup() {
    // cancelRcecInCancel
    this.conVo = this.flexGrid.selectedRows[0].dataItem;
    this.formUtil.confirmMessage((confirmResult) => {
      if (confirmResult) {
      }
    }, 'msg.03610', 'T_WARN');
  }


  /**
 * 결제 팝업
 */
  public click_payPopup() {
    this.selectId = this.flexGrid.selectedRows[0].dataItem.rcptSeq;
    const initParam = {
      dataItem: JSON.parse(
        JSON.stringify(this.flexGrid.selectedRows[0].dataItem)
      ),
    };
    let popupRef: BsModalRef = this.modalService.show(
      RtmtRecePayPopupComponent,
      { class: "modal-xlg", ignoreBackdropClick: true, initialState: initParam }
    );
    const subscription = this.modalService.onHidden.subscribe(
      (reason: string) => {
        if (this.formUtil.checkClosePopup(this.popupRef)) {
          if (popupRef.content.confirm) {
            this.selectSmsList(this.selectId);
            subscription.unsubscribe();
          }
        }
      }
    );
  }


  ////////////////////////////////// 그리드 레이아웃 저장 ///////////////////////////////////

  onResetStateClick() {
    window.localStorage.removeItem('symt-sms-mgr-gridState');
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

    localStorage['symt-sms-mgr-gridState'] = JSON.stringify(state);
  }


  ////////////////////////////////// 그리드 레이아웃 불러오기 ///////////////////////////////////

  onRestoreClick() {
    var json = localStorage['symt-sms-mgr-gridState'];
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

}