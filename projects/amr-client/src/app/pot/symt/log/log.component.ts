import { AfterViewInit, Component, ElementRef, Injectable, OnInit, ViewChild } from '@angular/core';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { ListBox } from '@grapecity/wijmo.input';
import { ArrayUtil, CmmBase, CmmCodeService, CmmLocaleService, CmmPagingComponent, CmmWjFlexGridComponent, ColumnProvider, FormUtil, PageHeaderVo, PipeUtil, StringUtil } from 'cmm-lib';
import { PotSymtLogService } from './service/pot-symt-log.service';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import * as wjcGrid from '@grapecity/wijmo.grid';
import * as wjcCore from '@grapecity/wijmo';
import { CmmLoginService } from '../../../cmm/services/cmm-login.service';
import { LoginUserInfoVo } from '../../../cmm/model/login-user-info-vo';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';
import * as wjGridFilter from '@grapecity/wijmo.grid.filter';
import { PotSymtLogVo } from './model/pot-symt-log-vo';
import { PlatformLocation } from '@angular/common';
import { FormGroup } from '@angular/forms';
import { closest, createElement, getElement, removeChild } from '@grapecity/wijmo';
import { SymtLogPopupComponent } from './symt-log-popup/symt-log-popup.component';

@Injectable()    //공통코드
export class SymtLogResolveService {
  constructor(private comCodeService?: CmmCodeService) { }
  // RTM_0001 교육상태
  resolve(_route: ActivatedRouteSnapshot, _state: RouterStateSnapshot) {
    return Promise.all([
      this.comCodeService.setComCodeList(
        "POT_0078, COM_0092, POT_0070, COM_0107, POT_0065, COM_0090, POT_0071, COM_0027,COM_0016,POT_0065,COM_0088,POT_0068,COM_0082,COM_0083, POT_0070, COM_0088, POT_0078, RTM_0001, COM_0105, POT_0072, COM_0082, POT_0081, RTM_0002, COM_0102, COM_0116, COM_0087"
      ),
    ]);
  }
}

@Component({
  selector: 'log',
  templateUrl: './log.component.html',
  styleUrls: ['./log.component.css']
})
export class PotSymtLogComponent extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;
  public gridLayout;
  public loginUserInfoVo: LoginUserInfoVo;
  public searchVo: PotSymtLogVo = new PotSymtLogVo();
  public searchVoBefore: PotSymtLogVo = new PotSymtLogVo();
  public dashVo: PotSymtLogVo = new PotSymtLogVo();
  public searchForm: FormGroup;

  public gridList: wjcCore.CollectionView;

  public detlVo: PotSymtLogVo = new PotSymtLogVo();


  public selectedOff = '';
  public lastLoad = 0;
  public selectId = 0;
  public popupRef: BsModalRef;


  public isScroll = true;
  public isBack = true;
  public searchRange: Array<string>;

  @ViewChild('flexGrid') private flexGrid: CmmWjFlexGridComponent;
  @ViewChild('paging') private paging: CmmPagingComponent;
  @ViewChild('columnPicker', { static: true }) columnPicker: ListBox;

  private _isDragEnabled: boolean = false;
  private _dragSrc: HTMLElement = null;
  private _dragDst: HTMLElement = null;

  gridFilter: wjGridFilter.FlexGridFilter;

  constructor(
    private toastr: ToastrService,
    private potSymtLogService: PotSymtLogService,
    private localeService: CmmLocaleService,
    private cmmLoginService: CmmLoginService,
    private modalService: BsModalService,
    private PlatformLocation: PlatformLocation,
    private cmmCodeService: CmmCodeService,

    public elRef: ElementRef
  ) {
    super(elRef);
    this.loginUserInfoVo = this.cmmLoginService.loginUserInfoVo;
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit(): void {
    this.pageHeader.title = '로그 관리';
    this.pageHeader.scrnId = this.scrnId;

    this.searchForm = this.formUtil.getFormGroup(this.searchVo, this.searchVo.searchValid);
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      this.click_Reset();
    });
  }

  public event_initGrid(flexGrid: WjFlexGrid) {
    // var s = 'trnStrYmd'.concat('trnEndYmd');
    flexGrid.columnFooters.rows.push(new wjcGrid.GroupRow());
    const gridLayout = [
      { header: this.localeService.translate('로그ID'), binding: 'logId', width: 80, align: 'center', aggregate: 'Cnt' },
      { header: this.localeService.translate("임대사업소"), binding: "rentlOffCdDis", width: 100, align: "center", },
      { header: this.localeService.translate('대상'), binding: 'userId', width: 80, align: 'left' },
      { header: this.localeService.translate('기능'), binding: 'logType', width: 110, align: 'left' },
      { header: this.localeService.translate('위치'), binding: 'rcptType', width: 100, align: 'center' },
      { header: this.localeService.translate('로그'), binding: 'comment', width: '*', align: 'left' },
      { header: this.localeService.translate('사용자ID'), binding: 'frstRegstId', width: 100, align: 'left' },
      { header: this.localeService.translate('일시'), binding: 'frstTegstDttm', width: 150, align: 'center' },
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

  public reloadSerch(rnum: number) {
    switch (this.lastLoad) {
      case 0:
        this.click_Search(rnum);
        break;
    }
  }


  public click_Reset() {
    if (this.isBack && StringUtil.isNotEmpty(this.PlatformLocation.getState()["searchVo"])) {
      // this.searchVo.rentlOffCd = this.cmmLoginService.loginVo.rentlOffCd;
      // this.dashVo.rentlOffCd = this.cmmLoginService.loginVo.rentlOffCd;
      this.searchVo = JSON.parse(this.PlatformLocation.getState()["searchVo"]);
      this.searchRange = [this.searchVo.searchKeywordFrom, this.searchVo.searchKeywordTo];
      this.isBack = false;
    } else {
      // this.searchVo.rentlOffCd = this.cmmLoginService.loginVo.rentlOffCd;
      // this.dashVo.rentlOffCd = this.cmmLoginService.loginVo.rentlOffCd;
      console.log('test2', this.dashVo.rentlOffCd)
      this.gridFilter.clear();
      this.searchVo = new PotSymtLogVo();
      this.searchRange = [this.searchVo.searchKeywordFrom, this.searchVo.searchKeywordTo];
      this.searchVo.delYn = 'N';
      // this.searchVo.rentlTpCd = 'RTM001';
      // ✅ 오늘 날짜와 일주일 전 날짜 계산
      const today = new Date();
      const oneWeekAgo = new Date();
      oneWeekAgo.setDate(today.getDate() - 7);

      // ✅ ISO 또는 yyyy-MM-dd 형식으로 변환 (서버 요청 형식에 따라 조정 가능)
      const formatDate = (date: Date): string => {
        return date.toISOString().slice(0, 10); // 'yyyy-MM-dd'
      };

      this.searchVo.searchKeywordFrom = formatDate(oneWeekAgo);
      this.searchVo.searchKeywordTo = formatDate(today);
      this.searchRange = [this.searchVo.searchKeywordFrom, this.searchVo.searchKeywordTo];
    }
    try {
      // this.searchVo.rentlOffCd = this.cmmLoginService.loginVo.rentlOffCd;
      // this.dashVo.rentlOffCd = this.cmmLoginService.loginVo.rentlOffCd;

    } catch (error) { }
    this.gridList = new wjcCore.CollectionView<any>([]);
    this.paging.init();
    this.click_Search(0);
  }

  public click_Search(rnum: number) {
    const validResult = this.formUtil.formValidMessage(this.searchForm, this.searchVo);
    if (validResult === 'true') {
      this.searchVo.frstTegstDttm = PipeUtil.timestampMin(this.searchVo.frstTegstDttm);
      console.log("fst : ", this.searchVo.frstTegstDttm)
      this.selectList(rnum);
    } else {
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  public selectList(pageIndex: number) {
    this.searchVo.pageIndex = pageIndex;
    this.dashVo.rentlOffCd = this.searchVo.rentlOffCd;
    this.searchVoBefore = JSON.parse(JSON.stringify(this.searchVo));
    this.potSymtLogService.selectLogList(this.searchVo).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        // res.resultList.forEach(element => {
        //   if (element.disposalDt != "") {
        //     const date = new Date(element.disposalDt);
        //     element.disposalDt = date.toISOString().split('T')[0];
        //   }
        // });

        res.resultList.forEach(element => {
          // 날짜 포맷 처리 (예: 'YYYY-MM-DD HH:mm' 형식으로 변환)
          element.frstTegstDttm = PipeUtil.timestampMin(element.frstTegstDttm);
          element.rentlOffCdDis = this.cmmCodeService.getCode("POT_0070", element.rentlOffCd);
        }
        )

        this.gridList = new wjcCore.CollectionView(res.resultList);
        this.paging.pagingInfo.totalRecordCount = res.resultList.length;


        if (this.isScroll && StringUtil.isNotEmpty(this.PlatformLocation.getState()["rnum"])) {
          console.log(this.PlatformLocation.getState()["rnum"]);
          setTimeout(() => {
            try {
              for (let index = 0; index < res.resultList.length; index++) {
                const element = res.resultList[index];
                if (element.mchnId == this.PlatformLocation.getState()["rnum"]) {
                  this.gridList.moveCurrentToPosition(index);
                }
              }

            } catch (error) {

            }
          }, 50);
          this.isScroll = false;
        } else {

        }
      } else {
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.gridList = new wjcCore.CollectionView<any>([]);
        this.paging.init();
      }
      this.gridList.currentPosition = -1; // 목록 select 해제
      this.detlVo = new PotSymtLogVo(); // Detail 초기화
    });
  }

  // onRestoreClick() {
  //   var json = localStorage['ptmt-mchn-mgr-gridState-20241021'];
  //   if (json) {
  //     var state = JSON.parse(json);
  //     //
  //     // restore column layout (order/width)
  //     this.flexGrid.columnLayout = state.columns;
  //     // restore filter definitions
  //     this.gridFilter.filterDefinition = state.filterDefinition;
  //     //
  //     // restore sort state
  //     var view = this.flexGrid.collectionView;
  //     console.log(this.flexGrid.collectionView);
  //     if (view) {
  //       view.deferUpdate(function () {
  //         view.sortDescriptions.clear();
  //         for (var i = 0; i < state.sortDescriptions.length; i++) {
  //           var sortDesc = state.sortDescriptions[i];
  //           view.sortDescriptions.push(
  //             new wjcCore.SortDescription(sortDesc.property, sortDesc.ascending)
  //           );
  //         }
  //       });

  //     }
  //     //restore dataMap
  //     state.mapCols.forEach(map => {
  //       var col = this.flexGrid.columns.getColumn(map.binding);
  //       if (col) {
  //         col.dataMap = new wjcGrid.DataMap(map.mapData, map.valuePath, map.displayPath);
  //       }
  //     });

  //     // let col = this.flexGrid.columns.getColumn('odrStsCd');
  //     // this._updateColumnMap(col);
  //   }
  // }
  ////////////////////////////////// 열 선택 시작 ///////////////////////////////////

  public event_clickGrid(e: MouseEvent) {
    const ht: wjcGrid.HitTestInfo = this.flexGrid.hitTest(e);
    // console.log('ht=' + ht);
    // console.log('wjcGrid.CellType[ht.cellType]=' + wjcGrid.CellType[ht.cellType]);
    if (wjcGrid.CellType.Cell === ht.cellType) {
      try {
        this.click_mmPopup();
        // let item = this.flexGrid.selected;
      } catch (error) { }
    }
  }

  public click_mmPopup() {
    this.selectId = this.flexGrid.selectedRows[0].dataItem.rcptSeq;
    const initParam = {
      dataItem: JSON.parse(
        JSON.stringify(this.flexGrid.selectedRows[0].dataItem)
      ),
    };
    let popupRef: BsModalRef = this.modalService.show(
      SymtLogPopupComponent,
      { class: "modal-xlg", ignoreBackdropClick: true, initialState: initParam }
    );
    const subscription = this.modalService.onHidden.subscribe(
      (_reason: string) => {
        if (this.formUtil.checkClosePopup(this.popupRef)) {
          if (popupRef.content.confirm) {
            this.reloadSerch(this.selectId);
            subscription.unsubscribe();
          }
        }
      }
    );
  }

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

  handleDragEnd(_e: DragEvent) {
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
  /**
   * 등록일자 조회
   */
  public event_changedRange(value: Array<string>) {
    this.searchVo.searchKeywordFrom = value[0];
    this.searchVo.searchKeywordTo = value[1];
    console.log('test', this.searchVo.searchKeywordFrom, this.searchVo.searchKeywordTo)
  }

}