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

// import { LoginUserInfoVo } from '../../../cmm/model/login-user-info-vo';
// import { CmmLoginService } from '../../../cmm/services/cmm-login.service';
// import { PotPtmtPartsOutService } from '../../ptmt/part/service/pot-ptmt-parts-out.service';
// import { PotPtmtPartsInService } from '../../ptmt/part/service/pot-ptmt-parts-in.service';
// import { PotPtmtPartsInVo } from '../../ptmt/part/model/pot-ptmt-part-in-vo';
// import { PotMyptNtarScmiVo } from '../../mypt/cmmn/model/pot-mypt-ntar-scmi-vo';
// import { PotPtmtPartsOutVo } from '../../ptmt/part/model/pot-ptmt-part-out-vo';
import { RadioVo } from 'projects/sample/model/radio-vo';
// import { StatRentalStateService } from './service/stat-rental-state.service';
import { StatRentalStateVo } from './model/stat-rental-state-vo';
import { LoginUserInfoVo } from 'projects/amr-client/src/app/cmm/model/login-user-info-vo';
import { CmmLoginService } from 'projects/amr-client/src/app/cmm/services/cmm-login.service';
// import { PotMyptNtarScmiVo } from '../../../mypt/cmmn/model/pot-mypt-ntar-scmi-vo';
// import { PotPtmtPartsInVo } from '../../../ptmt/part/model/pot-ptmt-part-in-vo';
// import { PotPtmtPartsInService } from '../../../ptmt/part/service/pot-ptmt-parts-in.service';
// import { PotPtmtPartsOutService } from '../../../ptmt/part/service/pot-ptmt-parts-out.service';
// import { PotPtmtPartsOutVo } from '../../../ptmt/part/model/pot-ptmt-part-out-vo';
// import { StatStateMgrService } from './service/stat-state-mgr.service';
import { PotMyptNtarScmiVo } from '../../mypt/cmmn/model/pot-mypt-ntar-scmi-vo';
import { PotPtmtPartsInVo } from '../../ptmt/part/model/pot-ptmt-part-in-vo';
import { PotPtmtPartsInService } from '../../ptmt/part/service/pot-ptmt-parts-in.service';
import { PotPtmtPartsOutService } from '../../ptmt/part/service/pot-ptmt-parts-out.service';
import { PotPtmtPartsOutVo } from '../../ptmt/part/model/pot-ptmt-part-out-vo';
import { StatRentSateService } from './service/stat-rent-state.service';
import { constant, sum } from 'lodash';
import * as wjChart from '@grapecity/wijmo.chart';
import { StatTestStateVo } from './model/stat-test-state-vo';
import { palette } from '../../../com/main-view/app.palette';
import { HitTestInfo } from '@grapecity/wijmo.chart';
import { isThisHour } from 'date-fns';

@Injectable()
export class StatRentStateResolveService {
  constructor(
    private comCodeService?: CmmCodeService
  ) { }
  // RTM_0001 교육상태
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return Promise.all([
      this.comCodeService.setComCodeList('PTM_0001, POT_0070, COM_0111, COM_0113, COM_0115')
    ]);
  }
}

@Component({
  selector: 'rent-state',
  templateUrl: './rent-state.component.html',
  styleUrls: ['./rent-state.component.css']
})
export class RentStateComponent extends CmmBase implements OnInit, AfterViewInit {

  public isLong1 = false;
  public isLong2 = false;
  public isLong3 = false;
  private count = [];
  private price = [];
  public month = [];
  public day = [];
  public dataList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public allListCount: any;
  [x: string]: any;
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;
  public radioVo: RadioVo = new RadioVo();
  public radioForm!: FormGroup;
  public searchVo: StatRentalStateVo = new StatRentalStateVo();
  public searchVo2: PotPtmtPartsOutVo = new PotPtmtPartsOutVo();
  public searchVo3: StatTestStateVo = new StatTestStateVo();
  public searchForm: FormGroup;
  public searchRange: Array<string>;
  public detlVo: PotPtmtPartsInVo = new PotPtmtPartsInVo();
  public detlForm: FormGroup;
  public scmiVo: PotMyptNtarScmiVo = new PotMyptNtarScmiVo();
  public scmiForm: FormGroup;
  public twoScmiVo: PotMyptNtarScmiVo = new PotMyptNtarScmiVo();
  public twoScmiForm: FormGroup;
  public gridList: wjcCore.CollectionView;
  gridFilter: wjGridFilter.FlexGridFilter;
  public gridLayout;
  gridFilter2: wjGridFilter.FlexGridFilter;
  public gridLayout2;
  public groupList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public com0115 = this.cmmCodeService.codeList.get("COM_0115");

  private _isDragEnabled: boolean = false;
  private _dragSrc: HTMLElement = null;
  private _dragDst: HTMLElement = null;
  public loginUserInfoVo: LoginUserInfoVo;
  public isRegist = false; // 등록준비상태
  public detlEdit = false; // 상세영역 수정상태
  public see = false;
  public isIn = true;
  private setBackCn = '';
  public popupRef: BsModalRef;
  public minDate = '2024-01-01';
  private header = 0;
  public chartHeader = '';
  public display = 'none';

  @ViewChild('flexGrid') public flexGrid: CmmWjFlexGridComponent;
  @ViewChild('paging') private paging: CmmPagingComponent;
  @ViewChild('paging2') private paging2: CmmPagingComponent;
  @ViewChild('columnPicker', { static: true }) columnPicker: ListBox;
  @ViewChild('columnPicker2', { static: true }) columnPicker2: ListBox;
  @ViewChild('theChart', { static: true }) theChart: wjChart.FlexChart;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmLoginService: CmmLoginService,
    private cmmFileService: CmmFileService,
    private cmmCodeService: CmmCodeService,
    private router: Router,
    private route: ActivatedRoute,
    private StatRentSateService: StatRentSateService,
    private cdr: ChangeDetectorRef,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.loginUserInfoVo = this.cmmLoginService.loginUserInfoVo;
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  export(type: string) {
    this.theChart.saveImageToFile('지역별 농기계 실적 그래프.' + type);
    // this.theChart.saveImageToFile('test.png');
  }

  ngOnInit() {
    this.pageHeader.title = '지역별 농기계 실적';
    this.pageHeader.scrnId = this.scrnId;
    // this.radioForm = this.formUtil.getFormGroup(this.radioVo, this.radioVo.inputValid);
    // this.radioVo = new RadioVo();
    // this.radioVo.readOnly = 'IN';
    // this.radioVo.typeCode = 'IN';

    // this.detlVo = new PotPtmtPartsInVo();
    this.searchForm = this.formUtil.getFormGroup(this.searchVo, this.searchVo.searchValid);
    this.scmiForm = this.formUtil.getFormGroup(this.scmiVo, this.scmiVo.inputValid);
    this.twoScmiForm = this.formUtil.getFormGroup(this.twoScmiVo, this.twoScmiVo.inputValid);

    // this.searchVo = new StatRentalStateVo();
    // this.searchVo.selectDt = 'D';

    this.allListCount = setInterval(() => {
      // this.getData();
    }, 60000)
  } get palette() {
    return palette;
  }
  override ngOnDestroy(): void {
    clearInterval(this.allListCount);
  }
  tooltipContent(hti: HitTestInfo) {
    try {
      let item = hti.item;
      return `<b>${item.date}</b></br>건수: ${PipeUtil.number(item.total_count)}</br>총금액: ${PipeUtil.number(item.total_price)}`;
    } catch (error) {
      return '';
    }
  }


  ngAfterViewInit(): void {
    setTimeout(() => {
      this.click_Reset();
    });
  }

  public changed_getData(event: any) {
    this.getData();
  }

  getData() {
    this.searchVo3.moveM = this.flexGrid.selectedRows[0].dataItem.moveM;
    this.searchVo3.workM = this.flexGrid.selectedRows[0].dataItem.workM;
    this.searchVo3.group = this.flexGrid.selectedRows[0].dataItem.group;
    this.searchVo3.type = this.header;
    this.searchVo3.selectDt = this.searchVo.selectDt;
    this.searchVo3.list = [];

    this.searchVo3.list = [];
    for (let i = 0; i < this.com0115.length; i++) {
      this.searchVo3.list.push(this.com0115[i].itemNm);
    }

    const nuoStartHeader = 4; 
    const nuoEndHeader = 5;   
    const regionStartHeader = nuoEndHeader + 1; 

    if (this.header >= nuoStartHeader && this.header <= nuoEndHeader) {
      this.display = 'block';

      this.StatRentSateService.selectNoung(this.searchVo3).subscribe(res => {
        let monthData: Array<any> = [];
        this.month = Array.from({ length: 12 }, (_, i) => `${i + 1}월`);
        this.count = Array(12).fill(0);
        this.price = Array(12).fill(0);

        if (ArrayUtil.isNotEmpty(res.resultList)) {
          const year = res.resultList[0]?.year || '';

          this.chartHeader = `합계`;

          res.resultList.forEach(element => {
            if (ObjectUtil.isNotEmpty(element) && element.key >= 1 && element.key <= 12) {
              const index = element.key - 1;
              this.count[index] = element.kam_c;
              this.price[index] = element.kam_s;
            }
          });

          for (let index = 0; index < 12; index++) {
            monthData.push({
              date: this.month[index],
              total_count: this.count[index],
              total_price: this.price[index]
            });
          }

        } else {
          this.display = 'none';
        }

        this.dataList = new wjcCore.CollectionView(monthData);
      });
    }

    else if (this.header >= regionStartHeader) {
      this.display = 'block';

      this.StatRentSateService.selectNoung(this.searchVo3).subscribe(res => {
        let monthData: Array<any> = [];
        this.month = Array.from({ length: 12 }, (_, i) => `${i + 1}월`);
        this.count = Array(12).fill(0);
        this.price = Array(12).fill(0);

        if (ArrayUtil.isNotEmpty(res.resultList)) {
          const year = res.resultList[0]?.year || '';

          const regionIndex = Math.floor((this.header - regionStartHeader) / 2);

          const regionName = this.com0115[regionIndex]?.itemNm ?? '';

          this.chartHeader = `${regionName}`;

          res.resultList.forEach(element => {
            if (ObjectUtil.isNotEmpty(element) && element.key >= 1 && element.key <= 12) {
              const index = element.key - 1;
              this.count[index] = element.kam_c;
              this.price[index] = element.kam_s;
            }
          });

          for (let index = 0; index < 12; index++) {
            monthData.push({
              date: this.month[index],
              total_count: this.count[index],
              total_price: this.price[index]
            });
          }

        } else {
          this.display = 'none';
        }

        this.dataList = new wjcCore.CollectionView(monthData);
      });
    }

    else {
      this.display = 'none';
    }
  }

  public event_seeAgain() {
    this.display = 'block';
  }
  /**
   * 다중 폼 유효성 검사를 위한 폼 데이터 배열
   */
  get formData(): FormArray {
    const formArr: FormArray = <FormArray>this.detlForm.get('scmiList');
    return formArr;
  }
  public event_initGrid(flexGrid: WjFlexGrid) {
    flexGrid.columnFooters.rows.push(new wjcGrid.GroupRow());

    const transportCountPerRegion = 2;
    const regionCount = this.com0115.length;

    const gridLayout = [
      { header: '기간', binding: 'year', width: 100, align: 'center' },
      { header: '동력기', binding: 'moveM', width: 100, align: 'left' },
      { header: '작업기', binding: 'workM', width: 100, align: 'left' },
      { header: '농기계 그룹', binding: 'group', width: 250, align: 'left' },

      {
        header: '합계',
        columns: [
          {
            header: '건수',
            binding: `a1`,
            width: 150,
            align: 'right',
            aggregate: 'Sum',
          },
          {
            header: '임대 총금액',
            binding: `a2`,
            width: 150,
            align: 'right',
            aggregate: 'Sum',
          },
        ],
      },

      ...this.com0115.map((item, index) => {
        const baseIndex = (index * transportCountPerRegion) + 3;
        return {
          header: item.itemNm,
          columns: [
            {
              header: '건수',
              binding: `a${baseIndex}`,
              width: 150,
              align: 'right',
              aggregate: 'Sum',
            },
            {
              header: '임대 총금액',
              binding: `a${baseIndex + 1}`,
              width: 150,
              align: 'right',
              aggregate: 'Sum',
            },
          ],
        };
      }),
    ];

    const grid = new ColumnGroupProvider(flexGrid, gridLayout);
    this.gridLayout = gridLayout;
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
   *버튼 클릭시 수행 */
  public click_linkButton(value: string) {
    this.toastr.success(`value : ${value}`, '[click_linkButton]');
  }

  public click_Reset() {
    this.searchVo = new StatRentalStateVo();
    this.searchVo.searchKeywordFrom = DateUtil.getYearFirstDay();
    this.searchVo.searchKeywordTo = DateUtil.getToday();
    this.searchVo.selectDt = '0';
    this.searchRange = [this.searchVo.searchKeywordFrom, this.searchVo.searchKeywordTo];
    this.searchVo.rentlOffCd = this.cmmLoginService.loginVo.rentlOffCd;

    this.gridList = new wjcCore.CollectionView<any>([]);
    this.paging.init();
    this.detlVo = new PotPtmtPartsInVo();
    this.scmiVo = new PotMyptNtarScmiVo();
    //    this.uploader.setDownloader([])
    this.isIn = true;
    this.click_Search();
    // this.radioVo.readOnly = 'IN';
    // this.radioVo.typeCode = 'IN';
  }
  public click_Search() {
    this.searchVo.list = [];

    for (var i = 0; i < this.com0115.length; i++) {
      this.searchVo.list.push(this.com0115[i].itemNm);
    }


    const validResult = this.formUtil.formValidMessage(this.searchForm, this.searchVo)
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
    this.searchVo3.searchKeywordFrom = this.searchVo.searchKeywordFrom;
    this.searchVo3.searchKeywordTo = this.searchVo.searchKeywordTo;
    this.searchVo3.rentlOffCd = this.searchVo.rentlOffCd;
    this.StatRentSateService.callPcStatTest(this.searchVo).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        for (let index = 0; index < res.resultList.length; index++) {
          const element = res.resultList[index];
          element.rnum = index + 1;
          element.year = element.year.toString();
        }
        this.gridList = new wjcCore.CollectionView(res.resultList);
        console.log(res.resultList, this.gridList);
        this.paging.pagingInfo.totalRecordCount = res.resultList.length;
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
        this.header = ht.col;
        this.event_seeAgain();
        this.getData();
        console.log(this.getData);
        // this.detlVo = ObjectUtil.copy(this.gridList.currentItem);
        // this.router.navigate(['./d', this.detlVo.partRecvId], { relativeTo: this.route });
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
    window.localStorage.removeItem('rental-state-gridState');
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
    // localStorage['rental-state-gridState'] = JSON.stringify(state);
  }
  ////////////////////////////////// 그리드 레이아웃 불러오기 ///////////////////////////////////
  onRestoreClick() {
    // var json = localStorage['rental-state-gridState'];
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

}
