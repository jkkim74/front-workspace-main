import { PlatformLocation } from '@angular/common';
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
import { ArrayUtil, CmmBase, CmmCodeService, CmmExcelExportComponent, CmmFileService, CmmLocaleService, CmmPagingComponent, CmmWjFlexGridComponent, ColumnProvider, DateUtil, FormUtil, ObjectUtil, PageHeaderVo, PaginationInfoVo, StringUtil, WijmoUtil } from 'cmm-lib';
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
export class PtmtPartsInoResolveService {
  constructor(
    private comCodeService?: CmmCodeService
  ) { }
  // RTM_0001 교육상태
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return Promise.all([
      this.comCodeService.setComCodeList('PTM_0001, POT_0070')
    ]);
  }
}

@Component({
  selector: 'ptmt-parts-ino',
  templateUrl: './ptmt-parts-ino.component.html',
  styleUrls: ['./ptmt-parts-ino.component.css']
})
export class PtmtPartsInoComponent extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;


  public radioVo: RadioVo = new RadioVo();
  public radioForm!: FormGroup;

  public searchVo: PotPtmtPartsInVo = new PotPtmtPartsInVo();
  public searchVoBefore: PotPtmtPartsInVo = new PotPtmtPartsInVo();
  public searchVo2: PotPtmtPartsOutVo = new PotPtmtPartsOutVo();
  public searchForm: FormGroup;
  public searchRange: Array<string>;

  public detlVo: PotPtmtPartsInVo = new PotPtmtPartsInVo();
  public detlForm: FormGroup;

  public scmiVo: PotMyptNtarScmiVo = new PotMyptNtarScmiVo();
  public scmiForm: FormGroup;

  public twoScmiVo: PotMyptNtarScmiVo = new PotMyptNtarScmiVo();
  public twoScmiForm: FormGroup;

  public gridList: wjcCore.CollectionView;
  public gridList2: wjcCore.CollectionView;

  gridFilter: wjGridFilter.FlexGridFilter;
  public gridLayout;

  gridFilter2: wjGridFilter.FlexGridFilter;
  public gridLayout2;

  public groupList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public groupList2: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  
  private _isDragEnabled: boolean = false;
  private _dragSrc: HTMLElement = null;
  private _dragDst: HTMLElement = null;

  public loginUserInfoVo: LoginUserInfoVo;
  public isRegist = false; // 등록준비상태
  public detlEdit = false; // 상세영역 수정상태
  public isIn = true;
  public isBack = true;
  public isScroll = true;
  public popupRef: BsModalRef;

  @ViewChild('flexGrid') public flexGrid: CmmWjFlexGridComponent;
  @ViewChild('flexGrid2') private flexGrid2: CmmWjFlexGridComponent;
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
    // private potPtmtPartsInService: PotMyptNtarService,
    private potPtmtPartsInService: PotPtmtPartsInService,
    private potPtmtPartsOutService: PotPtmtPartsOutService,
    private PlatformLocation: PlatformLocation,
    private cdr: ChangeDetectorRef,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.loginUserInfoVo = this.cmmLoginService.loginUserInfoVo;
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.pageHeader.title = 'T_PART_MASTER_IN';
    this.pageHeader.scrnId = this.scrnId;
    this.pageHeader.topMenuNm = "부품관리";
    this.pageHeader.nav2 = "부품관리";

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
      { header: this.localeService.translate('No'), binding: 'rnum', width: 80, align: 'center', aggregate: 'Cnt' },
      { header: this.localeService.translate('L_PART_PURCHS_YMD'), binding: 'purchsYmd', width: '*', align: 'center' },
      { header: this.localeService.translate('L_PART_ID'), binding: 'partsId', width: 80, align: 'center' },
      { header: this.localeService.translate('L_PART_NAME'), binding: 'partsNm', width: '*', align: 'left' },
      { header: this.localeService.translate('L_PART_SPEC'), binding: 'partsSpec', width: '*', align: 'left' },
      { header: this.localeService.translate('L_MDL_NM'), binding: 'mchnFormAlias', width: '*', align: 'left' },
      { header: this.localeService.translate('L_PART_MODEL_NM'), binding: 'mchnGrpAlias', width: '*', align: 'left' },
      // { header: this.localeService.translate('L_MKR_NM'), binding: 'mchnCmpny', width: '*', align: 'center' },
      { header: this.localeService.translate('L_BUP_NAME'), binding: 'agncyNm', width: '*', align: 'left' },
      { header: this.localeService.translate('L_PART_PURCHS_QTY'), binding: 'purchsQty', width: '*', align: 'right', aggregate: 'Sum' },
      { header: this.localeService.translate('L_PART_PER_PURCHS_AMOUNT'), binding: 'purchsUnitAmt', width: '*', align: 'right'},
      { header: this.localeService.translate('L_PART_PURCHS_AMOUNT'), binding: 'purchsAmt', width: '*', align: 'right', aggregate: 'Sum' },
      { header: this.localeService.translate('L_RTL_OFFC'), binding: 'rentlOffCd', width: 100, align: 'center', dataMap: WijmoUtil.buildDataMap('POT_0070') },
      { header: this.localeService.translate('L_PART_INVENT_QUA'), binding: 'inventory', width: '*', align: 'right', aggregate: 'Sum' },
      // { header: 'L_TRNG_PERF', binding: '', width: '*', align: 'center' },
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
    
    flexGrid.itemFormatter = this.flexGrid_itemFormatter.bind(this);
    // this.potPtmtPartsInService_selectPartInList(0);

    if (this.flexGrid) {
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
  }

  public event_initGrid2(flexGrid2: WjFlexGrid) {
    // var s = 'trnStrYmd'.concat('trnEndYmd');
    const gridLayout2 = [
      { header:  this.localeService.translate('L_PART_ID'), binding: 'reprPartsId', width: 100, align: 'center' },
      { header:  this.localeService.translate('L_PART_NAME'), binding: 'partsNm', width: '2*', align: 'center' },
      { header:  this.localeService.translate('L_PART_SPEC'), binding: 'partsSpec', width: '*', align: 'center' },
      { header:  this.localeService.translate('L_MCHN_GRP'), binding: 'mchnId', width: '*', align: 'center' },
      { header:  this.localeService.translate('L_MCHN_DTL'), binding: 'mchnId', width: '*', align: 'center' },
      { header:  this.localeService.translate('L_RECPTS_YMD'), binding: 'reprYmd', width: '*', align: 'center' },
      { header:  this.localeService.translate('L_RECPTS_QY'), binding: 'reprQty', width: '*', align: 'center' },
      { header:  this.localeService.translate('L_RECPTS_AMT'), binding: 'reprAmt', width: '*', align: 'center' },
      // { header: 'L_TRNG_PERF', binding: '', width: '*', align: 'center' },
    ];
    const grid = new ColumnProvider(flexGrid2, gridLayout2);
    this.gridLayout = gridLayout2;
    this.gridFilter = new wjGridFilter.FlexGridFilter(this.flexGrid2);
    flexGrid2.itemFormatter = this.flexGrid2_itemFormatter2.bind(this);

    this.gridFilter.filterApplied.addHandler(() => {
      this.gridFilter.grid.columns.forEach(col => {
        const colFilter = this.gridFilter.getColumnFilter(col);
        if (colFilter?.valueFilter) {
          colFilter.valueFilter.maxValues = 1000;
        }
      });
    });
    // this.potPtmtPartsInService_selectPartInList2(0);
    
    if (this.flexGrid2) {
      console.log("visible2");
      this.columnPicker2.itemsSource = this.flexGrid2.columns;
      this.columnPicker2.checkedMemberPath = 'visible';
      this.columnPicker2.displayMemberPath = 'header';
      this.columnPicker2.lostFocus.addHandler(() => {
        hidePopup(this.columnPicker2.hostElement);
      });
      this.columnPicker2.formatItem.addHandler((s, e) => {
        this._enableDragItem(e.item, this._isDragEnabled);
      });
    }

    if (this.flexGrid2) {
      this.flexGrid2.formatItem.addHandler((s: FlexGrid, e: FormatItemEventArgs) => {
        if (e.panel == s.topLeftCells) {
          e.cell.innerHTML = '<span class="column-picker-icon fa fa-gear"></span>';
        }
      });

      // show the column picker when the user clicks the top-left cell
      let ref = this.flexGrid2.hostElement.querySelector('.wj-topleft');
      ref.addEventListener('mousedown', (e) => {
        if (hasClass(<Element>e.target, 'column-picker-icon')) {
          let host = this.columnPicker2.hostElement;
          // console.log(this.columnPicker);
          // this.columnPicker._items.forEach(element => {
          //   element._hdr = this.localeService.translate(element._hdr);
          //   console.log(element);
          // });
          if (!host.offsetHeight) {
            showPopup(host, ref, false, true, false);
            this.columnPicker2.focus();
          } else {
            hidePopup(host, true, true);
            this.flexGrid2.focus();
          }
          e.preventDefault();
        }
      });

      // work around Safari/IOS bug (TFS 321525, 361500, 402670)
      // https://developer.mozilla.org/en-US/docs/Web/Events/click#Safari_Mobile
      // window.addEventListener('touchstart', (e) => {
      //   let host = this.columnPicker2.hostElement;
      //   if (!contains(host, e.target) && !closest(e.target, '.wj-flexgrid')) {
      //       hidePopup(host, true, true);
      //   }
      // });
    }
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
    if (this.isBack && StringUtil.isNotEmpty(this.PlatformLocation.getState()["searchVo"])) {
      const rawSearchVo = this.PlatformLocation.getState()["searchVo"];

      try {
        if (typeof rawSearchVo === 'string') {
          this.searchVo = JSON.parse(rawSearchVo);
        } else if (typeof rawSearchVo === 'object' && rawSearchVo !== null) {
          this.searchVo = rawSearchVo;
        } else {
          this.searchVo = new PotPtmtPartsInVo; // 혹시나 이상한 값이 들어올 경우 기본값 처리
        }
      } catch (err) {
        console.error('searchVo 파싱 오류:', err);
        this.searchVo = new PotPtmtPartsInVo; // 파싱 실패 시 기본값 처리
      }
      this.searchRange = [this.searchVo.searchKeywordFrom, this.searchVo.searchKeywordTo];
      this.isBack = false;
    } else {
      this.gridFilter.clear();
      this.searchVo = new PotPtmtPartsInVo();
      this.searchVo.searchKeywordFrom = DateUtil.getToday(-30);
      this.searchVo.searchKeywordTo = DateUtil.getToday();
      this.searchRange = [this.searchVo.searchKeywordFrom, this.searchVo.searchKeywordTo];
    }
    this.gridList = new wjcCore.CollectionView<any>([]);
    this.gridList2 = new wjcCore.CollectionView<any>([]);
    this.paging.init();
    this.detlVo = new PotPtmtPartsInVo();
    this.scmiVo = new PotMyptNtarScmiVo();
    //    this.uploader.setDownloader([]);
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
    console.log(this.searchVo.inOut);
    this.searchVo.pageIndex = pageIndex;
    this.searchVoBefore = JSON.parse(JSON.stringify(this.searchVo));
    this.potPtmtPartsInService.selectPartsInPopupListAll(this.searchVo).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        for (let index = 0; index < res.resultList.length; index++) {
          const element = res.resultList[index];
          element.rnum = index + 1;
        }
        this.gridList = new wjcCore.CollectionView(res.resultList);
        this.paging.pagingInfo.totalRecordCount = res.resultList.length;
        console.log(this.PlatformLocation.getState());
        if (this.isScroll && StringUtil.isNotEmpty(this.PlatformLocation.getState()["rnum"])) {
          console.log(this.PlatformLocation.getState()["rnum"]);
          setTimeout(() => {
            try {
              for (let index = 0; index < res.resultList.length; index++) {
                const element = res.resultList[index];
                if (element.rnum == this.PlatformLocation.getState()["rnum"]) {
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
      this.detlVo = new PotPtmtPartsInVo(); // Detail 초기화
      //      this.uploader.setDownloader([]);

      this.isRegist = false;
      this.detlEdit = false;
    });
  }

  public potPtmtPartsInService_selectPartInList2(pageIndex: number) {
    console.log(this.searchVo.inOut);
    this.searchVo.pageIndex = pageIndex;
    this.potPtmtPartsOutService.selectPartOutList(this.searchVo2).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        for (let index = 0; index < res.resultList.length; index++) {
          const element = res.resultList[index];
          element.rnum = index + 1;
        }
        this.gridList2 = new wjcCore.CollectionView(res.resultList);
        // this.paging2.pagingInfo.totalRecordCount = res.resultList.length;
      } else {
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.gridList2 = new wjcCore.CollectionView<any>([]);
        this.paging2.init();
      }
      this.gridList2.currentPosition = -1; // 목록 select 해제
      this.detlVo = new PotPtmtPartsOutVo(); // Detail 초기화
      //      this.uploader.setDownloader([]);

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
      this.potPtmtPartsInService_selectPartInList(this.searchVo.pageIndex);
    }
  }

  public event_changedPagingInfo2(pagingInfo: PaginationInfoVo) {
    this.formUtil.pagingToVo(this.searchVo, pagingInfo);
    if (pagingInfo.totalRecordCount > 0) {
      this.potPtmtPartsInService_selectPartInList2(this.searchVo.pageIndex);
    }
  }
  /**
   * 그리드 선택
   */
  // public event_selectGrid(value: any) {
  //   if (value.row >= 0) {
  //     this.detlVo = ObjectUtil.copy(this.gridList.currentItem);
  //     this.router.navigate(['./d', this.detlVo.partRecvId], { relativeTo: this.route }); // 추후 구현
  //   }
  // }
  public event_clickGrid(e: MouseEvent) {
    const ht: wjcGrid.HitTestInfo = this.flexGrid.hitTest(e);
    //console.log('ht='+ht);
    console.log('wjcGrid.CellType[ht.cellType]=' + wjcGrid.CellType[ht.cellType]);
    if (wjcGrid.CellType.Cell === ht.cellType) {
      try {
        this.detlVo = ObjectUtil.copy(this.gridList.currentItem);
        let rnum = this.gridList.items[this.gridList._idx].rnum;
        const partRecvIdList = this.gridList.items.map(item => item.partRecvId);
        this.PlatformLocation.replaceState({ searchVo: JSON.stringify(this.searchVoBefore), rnum: rnum }, null, null);
        this.router.navigate(['../ptmt-parts-ino-d/d', this.detlVo.partRecvId], { relativeTo: this.route ,state: { partRecvIdList : partRecvIdList, searchVo: this.searchVoBefore} });
      } catch (error) {
        
      }
    }
  }


  // public event_clickGrid(e: MouseEvent) {
  //   const ht: wjcGrid.HitTestInfo = this.flexGrid.hitTest(e);
  //   console.log('wjcGrid.CellType[ht.cellType]=' + wjcGrid.CellType[ht.cellType]);
  //   if (wjcGrid.CellType.Cell === ht.cellType) {
  //     this.detlVo = ObjectUtil.copy(this.gridList.currentItem);
  //     this.router.navigate(['./d', this.detlVo.ycgNo], { relativeTo: this.route });
  //   }
  // }

  // public event_selectGrid2(value: any) {
  //   if (value.row >= 0) {
  //     this.detlVo = ObjectUtil.copy(this.gridList2.currentItem);
  //     // this.router.navigate(['./d', this.detlVo.partsId], { relativeTo: this.route }); // 추후 구현
  //   }
  // }
  public event_clickGrid2(e: MouseEvent) {
    const ht: wjcGrid.HitTestInfo = this.flexGrid.hitTest(e);
    //console.log('ht='+ht);
    console.log('wjcGrid.CellType[ht.cellType]=' + wjcGrid.CellType[ht.cellType]);
    if (wjcGrid.CellType.Cell === ht.cellType) {
      this.detlVo = ObjectUtil.copy(this.gridList2.currentItem);
      // this.router.navigate(['./d', this.detlVo.partRecvId], { relativeTo: this.route });
    }
  }

  // public event_selectGrid(value: any) {
  //   console.log(this);
  //   console.log(value);
  //   this.isRegist = false; // 등록모드 해제
  //   if (value >= 0) {
  //     this.detlVo = ObjectUtil.copy(this.gridList.currentItem);
  //     this.router.navigate(['./d', this.detlVo.partsId], { relativeTo: this.route });
  //   }
  // }

  /**
   * 신규 버튼
   */
  public click_New() {
    this.PlatformLocation.replaceState({ searchVo: JSON.stringify(this.searchVoBefore) }, null, null);
    this.router.navigate(['../ptmt-parts-ino-d/d/_new'], { relativeTo: this.route });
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
    window.localStorage.removeItem('ptmt-part-ino-gridState');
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

    localStorage['ptmt-part-ino-gridState'] = JSON.stringify(state);
    // this.formUtil.toastrMessage('info', 'msg.03607', 'T_INFO');
  }


  ////////////////////////////////// 그리드 레이아웃 불러오기 ///////////////////////////////////

  onRestoreClick() {
    var json = localStorage['ptmt-part-ino-gridState'];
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


}