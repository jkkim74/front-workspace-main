import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, Injectable, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, ActivatedRouteSnapshot, Router, RouterStateSnapshot } from '@angular/router';
import { ArrayUtil, CmmBase, CmmCodeService, CmmFileService, CmmLocaleService, CmmPagingComponent, CmmWjFlexGridComponent, ColumnGroupProvider, ColumnProvider, DateUtil, FormUtil, ObjectUtil, PageHeaderVo, PaginationInfoVo, PipeUtil, StringUtil, WijmoUtil } from 'cmm-lib';
import { PotRtmtReceDeliveryVo } from '../../../rtmt/rece/model/pot-rtmt-rece-delivery-vo';
import { FormGroup } from '@angular/forms';
import * as wjcCore from '@grapecity/wijmo';
import { LoginUserInfoVo } from 'projects/amr-client/src/app/cmm/model/login-user-info-vo';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { ListBox } from '@grapecity/wijmo.input';
import * as wjGridFilter from '@grapecity/wijmo.grid.filter';
import { ToastrService } from 'ngx-toastr';
import { CmmLoginService } from 'projects/amr-client/src/app/cmm/services/cmm-login.service';
import { PlatformLocation } from '@angular/common';
import { PotPrtmtBupaService } from '../../../prtmt/bupa/service/pot-prtmt-bupa.service';
import { PotRtmtReceService } from '../../../rtmt/rece/service/pot-rtmt-rece.service';
import * as wjcGrid from '@grapecity/wijmo.grid';
import { closest, contains, createElement, getElement, hasClass, hidePopup, removeChild, showPopup } from '@grapecity/wijmo';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import { FlexGrid, FormatItemEventArgs } from '@grapecity/wijmo.grid';
import { PotRtmtReceComListVo } from '../../../rtmt/rece/model/pot-rtmt-rece-com-list-vo';
import { SymtReliService } from '../service/symt-reli.service';
import { SymtReliStleVo } from '../model/symt-reli-stle-vo';

@Injectable()
export class RentStleResolveComponent {
  constructor(
    private comCodeService?: CmmCodeService
  ) { }
  // RTM_0001 교육상태
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return Promise.all([
      this.comCodeService.setComCodeList('RTM_0001, COM_0108, POT_0070'),
    ]);
  }
}

@Component({
  selector: 'rent-stle',
  templateUrl: './rent-stle.component.html',
  styleUrls: ['./rent-stle.component.css']
})

export class RentStleComponent extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;

  // public searchVo: PotPrtmtBupaVo = new PotPrtmtBupaVo();
  public searchVo1: SymtReliStleVo = new SymtReliStleVo();
  public searchVo: SymtReliStleVo = new SymtReliStleVo();
  // public searchVoBefore: PotPrtmtBupaVo = new PotPrtmtBupaVo();
  public searchVoBefore1: SymtReliStleVo = new SymtReliStleVo();
  public searchForm: FormGroup;
  public searchRange: Array<string>;

  public gridList: wjcCore.CollectionView;

  public detlVo: SymtReliStleVo = new SymtReliStleVo();

  public loginUserInfoVo: LoginUserInfoVo;
  public isRegist = false; // 등록준비상태
  public detlEdit = false; // 상세영역 수정상태
  public isBack = true;
  public isScroll = true;
  public snum = 0;
  public popupRef: BsModalRef;
  public rentlOffCd = "";
  public searchDate = "";

  @ViewChild('grid') public flexGrid: CmmWjFlexGridComponent;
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
    private modalService: BsModalService,
    private cmmLoginService: CmmLoginService,
    private cmmFileService: CmmFileService,
    private PlatformLocation: PlatformLocation,
    private router: Router,
    private route: ActivatedRoute,
    private cmmCodeService: CmmCodeService,
    private potPrtmtBupaService: PotPrtmtBupaService,
    private potRtmtReceService: PotRtmtReceService,
    private symtReliService: SymtReliService,
    // private potRtmtTrngService: PotRtmtTrngService,
    private cdr: ChangeDetectorRef,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.loginUserInfoVo = this.cmmLoginService.loginUserInfoVo;
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.pageHeader.title = '단기임대사업 임대 실적';
    this.pageHeader.scrnId = this.scrnId;

    this.searchForm = this.formUtil.getFormGroup(this.detlVo, this.detlVo.searchValid);
    console.log("this.searchForm", this.detlVo);
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      this.click_Reset();
    });


  }

  onInitialized(grid: wjcGrid.FlexGrid) {
    // create extra header row
    var extraRow = new wjcGrid.Row();
    extraRow.allowMerging = true;
    //
    // add extra header row to the grid
    var panel = grid.columnHeaders;
    console.log("panel", panel.rows[0]);
    panel.rows.splice(0, 0, extraRow);

    //
    // populate the extra header row
    for (let colIndex = 8; colIndex <= 10; colIndex++) {
      panel.setCellData(0, colIndex, '임대료 및 배송료');
    }


    grid.formatItem.addHandler(function (s: wjcGrid.FlexGrid, e: wjcGrid.FormatItemEventArgs) {
      if (e.panel == s.columnHeaders && e.range.rowSpan > 1) {
        var html = e.cell.innerHTML;
        e.cell.innerHTML = '<div class="v-center">' + html + '</div>';
      }
    });
    // });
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


  public click_Reset() {
    // console.log("this.detlVo",this.detlVo);
    this.searchVo1 = new SymtReliStleVo();
    this.searchVo1.delYn = 'N';
    this.detlVo.searchKeywordFrom = DateUtil.getToday(-7);
    this.detlVo.searchKeywordTo = DateUtil.getToday();
    this.searchRange = [this.detlVo.searchKeywordFrom, this.detlVo.searchKeywordTo];
    this.detlVo.rentlOffCd = this.cmmLoginService.loginVo.rentlOffCd;
    this.gridList = new wjcCore.CollectionView<any>([]);

    this.paging.init();
    this.click_Search(0);
    this.isRegist = false;
    this.detlEdit = false;
  }



  public click_Search(rnum: number) {
    this.potPrtmtBupaService_selectBupaList(rnum);
  }

  /**
   * 조회 리스트
   */
  public potPrtmtBupaService_selectBupaList(rnum: number) {
    this.symtReliService.selectRentStleList(this.detlVo).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        this.rentlOffCd = this.detlVo.rentlOffCd
          ? this.cmmCodeService.getCode('POT_0070', this.detlVo.rentlOffCd)
          : '전체';
        this.searchDate = this.detlVo.searchKeywordFrom + " ~ " + this.detlVo.searchKeywordTo;

        let rentlOffCdMap = new Map();

        // 🔹 rentlOffCd별로 데이터를 그룹화
        res.resultList.forEach(element => {
          let rentlOffCd = this.cmmCodeService.getCode('POT_0070', element.rentlOffCd);
          element.rentlOffCd = rentlOffCd;

          if (!rentlOffCdMap.has(rentlOffCd)) {
            rentlOffCdMap.set(rentlOffCd, { 이전: null, 기간: null, 누계: null });
          }

          switch (Number(element.name)) {
            case 1:
              element.name = "이전";
              rentlOffCdMap.get(rentlOffCd).이전 = element;
              break;
            case 2:
              element.name = "기간";
              rentlOffCdMap.get(rentlOffCd).기간 = element;
              break;
            case 3:
              element.name = "누계";
              rentlOffCdMap.get(rentlOffCd).누계 = element;
              break;
          }
        });

        let filledResultList = [];

        // 🔹 rentlOffCd별로 데이터가 빠진 경우 0으로 채운 더미 데이터 생성
        rentlOffCdMap.forEach((values, rentlOffCd) => {
          ["이전", "기간", "누계"].forEach(name => {
            if (!values[name]) {
              values[name] = {
                rentlOffCd,
                name,
                mchnFormNmCount: 0,
                mchnIdCount: 0,
                rentlPredSum: 0,
                ycgMbrNoCount: 0,
                wkLoadSum: 0,
                payAmtSum: 0,
                payMethCdSum: 0,
                dlvryTypeSum: 0,
                dlvryAmtSum: 0,
                sumAmt: 0
              };
            }
            filledResultList.push(values[name]);
          });
        });

        // 🔹 전체 합계를 계산하는 부분
        let totalPrev = {
          rentlOffCd: "전체",
          name: "이전",
          mchnFormNmCount: 0,
          mchnIdCount: 0,
          rentlPredSum: 0,
          ycgMbrNoCount: 0,
          wkLoadSum: 0,
          payAmtSum: 0,
          payMethCdSum: 0,
          dlvryTypeSum: 0,
          dlvryAmtSum: 0,
          sumAmt: 0
        };

        let totalPeriod = { ...totalPrev, name: "기간" };
        let totalCumulative = { ...totalPrev, name: "누계" };

        filledResultList.forEach(element => {
          switch (element.name) {
            case "이전":
              Object.keys(totalPrev).forEach(key => {
                if (typeof element[key] === "number") {
                  totalPrev[key] += element[key] || 0;
                }
              });
              break;
            case "기간":
              Object.keys(totalPeriod).forEach(key => {
                if (typeof element[key] === "number") {
                  totalPeriod[key] += element[key] || 0;
                }
              });
              break;
            case "누계":
              Object.keys(totalCumulative).forEach(key => {
                if (typeof element[key] === "number") {
                  totalCumulative[key] += element[key] || 0;
                }
              });
              break;
          }
        });

        filledResultList.push(totalPrev, totalPeriod, totalCumulative);

        // 🔹 최종 데이터 리스트 적용
        this.gridList = new wjcCore.CollectionView(filledResultList);

        this.paging.pagingInfo.totalRecordCount = res.resultList.length;

        if (this.isScroll && StringUtil.isNotEmpty(this.PlatformLocation.getState()["rnum"])) {
          console.log(this.PlatformLocation.getState()["rnum"]);
          setTimeout(() => {
            try {
              for (let index = 0; index < res.resultList.length; index++) {
                const element = res.resultList[index];
                if (element.agncyId == this.PlatformLocation.getState()["rnum"]) {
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
      // this.detlVo = new PotRtmtReceDeliveryVo(); // Detail 초기화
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
    this.formUtil.pagingToVo(this.searchVo1, pagingInfo);
    if (pagingInfo.totalRecordCount > 0) {
      this.potPrtmtBupaService_selectBupaList(this.searchVo1.pageIndex);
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
  //     this.router.navigate(['./d', this.detlVo.agncyId], { relativeTo: this.route });
  //   }
  // }
  // public event_clickGrid(e: MouseEvent) {
  //   const ht: wjcGrid.HitTestInfo = this.flexGrid.hitTest(e);
  //   //console.log('ht='+ht);
  //   console.log('wjcGrid.CellType[ht.cellType]=' + wjcGrid.CellType[ht.cellType]);
  //   if (wjcGrid.CellType.Cell === ht.cellType) {
  //     try {
  //       this.detlVo = ObjectUtil.copy(this.gridList.currentItem);
  //       let rnum = this.gridList.items[this.gridList._idx].daId;
  //       this.PlatformLocation.replaceState({ searchVo: JSON.stringify(this.searchVoBefore1), rnum: rnum }, null, null);
  //       this.router.navigate(['../rtmt-rece-deli-d/d', this.detlVo.daId], { relativeTo: this.route });
  //     } catch (error) {
  //     }
  //   }
  // }

  /**
   * 신규 버튼
   */
  public click_New() {
    this.PlatformLocation.replaceState({ searchVo: JSON.stringify(this.searchVoBefore1) }, null, null);
    this.router.navigate(['../rtmt-rece-deli-d/d/_new'], { relativeTo: this.route });
  }

  /**
   * 등록일자 조회
   */
  public event_changedRange(value: Array<string>) {
    this.detlVo.searchKeywordFrom = value[0];
    this.detlVo.searchKeywordTo = value[1];
  }

  ////////////////////////////////// 그리드 레이아웃 저장 ///////////////////////////////////

  onResetStateClick() {
    window.localStorage.removeItem('symt-reli-rent-stle');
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

    // localStorage['rtmt-rece-deli-gridState'] = JSON.stringify(state);
    // this.formUtil.toastrMessage('info', 'msg.03607', 'T_INFO');
  }


  ////////////////////////////////// 그리드 레이아웃 불러오기 ///////////////////////////////////

  onRestoreClick() {
    // var json = localStorage['rtmt-rece-deli-gridState'];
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

    //   // let col = this.flexGrid.columns.getColumn('odrStsCd');
    //   // this._updateColumnMap(col);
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
}
