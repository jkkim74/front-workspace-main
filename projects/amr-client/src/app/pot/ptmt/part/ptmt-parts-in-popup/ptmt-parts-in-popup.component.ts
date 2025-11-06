import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, Injectable, OnDestroy, OnInit, ViewChild } from '@angular/core';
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
import { ArrayUtil, CmmBase, CmmCheckynComponent, CmmCodeService, CmmExcelExportComponent, CmmFileService, CmmLocaleService, CmmPagingComponent, CmmTextinputComponent, CmmWjFlexGridComponent, ColumnProvider, DateUtil, FormUtil, ObjectUtil, PageHeaderVo, PaginationInfoVo, WijmoUtil } from 'cmm-lib';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';
import { RadioVo } from 'projects/sample/model/radio-vo';
import { LoginUserInfoVo } from '../../../../cmm/model/login-user-info-vo';
import { CmmLoginService } from '../../../../cmm/services/cmm-login.service';
import { PotMyptNtarScmiVo } from '../../../mypt/cmmn/model/pot-mypt-ntar-scmi-vo';
import { PotPtmtPartsInService } from '../service/pot-ptmt-parts-in.service';
import { PotPtmtPartsOutService } from '../service/pot-ptmt-parts-out.service';
import { PotRtmtReceService } from '../../../rtmt/rece/service/pot-rtmt-rece.service';
import { PotPtmtPartsInVo } from '../model/pot-ptmt-part-in-vo';

@Injectable()
export class PtmtPartsInPopupResolveService {

  constructor(
    private comCodeService?: CmmCodeService
  ) { }
  // RTM_0001 교육상태
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return Promise.all([
      this.comCodeService.setComCodeList('POT_0078, POT_0070, COM_0107, POT_0065')
    ]);
  }
}

@Component({
  selector: 'ptmt-parts-in-popup',
  templateUrl: './ptmt-parts-in-popup.component.html',
  styleUrls: ['./ptmt-parts-in-popup.component.css']
})

export class PtmtPartsInPopupComponent implements OnInit, AfterViewInit, OnDestroy {
  public title = '';
  public scrnId = '';
  private formUtil: FormUtil;

  /** inputParameter */
  public inputParam: any;
  public uprComnCd: any;
  public uprCdVdval: any;

  public dataItem: any;
  public checkyn2: any;

  /** outputParameter */
  public outputParam: any;



  public gridList: wjcCore.CollectionView;
  public gridList2: wjcCore.CollectionView;

  gridFilter: wjGridFilter.FlexGridFilter;
  public gridLayout;

  gridFilter2: wjGridFilter.FlexGridFilter;
  public gridLayout2;


  /** Grid List */
  public codeDetlList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  /** VO, FROM */
  public searchForm!: FormGroup;
  public checkForm!: FormGroup;
  public searchVo: PotPtmtPartsInVo = new PotPtmtPartsInVo();
  public detlVo: PotPtmtPartsInVo = new PotPtmtPartsInVo();
  public conVo: PotPtmtPartsInVo = new PotPtmtPartsInVo();

  public isFirstChk = false;
  public siSgin = false;

  @ViewChild('flexGrid') private flexGrid!: CmmWjFlexGridComponent;
  @ViewChild('paging') private paging!: CmmPagingComponent;
  @ViewChild('textinputUserNm') public textinputUserNm?: CmmTextinputComponent;
  @ViewChild('checkyn') public checkyn?: CmmCheckynComponent;
  @ViewChild('flexGrid2') private flexGrid2: CmmWjFlexGridComponent;
  // @ViewChild('paging2') private paging2: CmmPagingComponent;

  constructor(
    public toastr: ToastrService,
    public localeService: CmmLocaleService,
    public modalService: BsModalService,
    private cmmCodeService: CmmCodeService,
    public potRtmtReceService: PotRtmtReceService,
    private potPtmtPartsInService: PotPtmtPartsInService,
    public bsModalRef: BsModalRef,
    public elRef: ElementRef
  ) {
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.title = 'T_PART_MASTER_IN';
    this.scrnId = this.elRef.nativeElement.tagName.toUpperCase();
    this.searchForm = this.formUtil.getFormGroup(this.searchVo);
    this.searchVo = this.dataItem;
    // this.checkVo = new CheckVo();
    // this.checkVo.checkyn1 = 'Y';
    // const newDate = new Date()
    // console.log(newDate)
    // this.detlVo.dlvryDt = PipeUtil.timestamp(newDate);
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      this.click_Search(); // 화면 시작시 조회 한다.
    }, 50);
  }

  ngOnDestroy() {
    if (this.bsModalRef.content) {
      this.bsModalRef.content.closePopup = this.scrnId;
    }
  }

  /**
   * grid Initialize : 그리드 초기화
   */
  public event_initGrid2(flexGrid2: WjFlexGrid) {
    // var s = 'trnStrYmd'.concat('trnEndYmd');
    const gridLayout2 = [
      { header: this.localeService.translate('No'), binding: 'rnum', width: 80, align: 'center' },
      { header: this.localeService.translate('L_PART_PURCHS_YMD'), binding: 'purchsYmd', width: '*', align: 'center' },
      { header: this.localeService.translate('L_PART_ID'), binding: 'partsId', width: 80, align: 'center' },
      { header: this.localeService.translate('L_PART_NAME'), binding: 'partsNm', width: '*', align: 'left' },
      { header: this.localeService.translate('L_PART_SPEC'), binding: 'partsSpec', width: '*', align: 'left' },
      { header: this.localeService.translate('L_MDL_NM'), binding: 'mchnFormAlias', width: '*', align: 'left' },
      { header: this.localeService.translate('L_PART_MODEL_NM'), binding: 'mchnGrpAlias', width: '*', align: 'left' },
      // { header: this.localeService.translate('L_MKR_NM'), binding: 'mchnCmpny', width: '*', align: 'center' },
      { header: this.localeService.translate('L_BUP_NAME'), binding: 'agncyNm', width: '*', align: 'center' },
      { header: this.localeService.translate('L_PART_PURCHS_QTY'), binding: 'purchsQty', width: '*', align: 'center' },
      { header: this.localeService.translate('L_PART_PER_PURCHS_AMOUNT'), binding: 'purchsUnitAmt', width: '*', align: 'center' },
      { header: this.localeService.translate('L_PART_PURCHS_AMOUNT'), binding: 'purchsAmt', width: '*', align: 'center' },
      { header: this.localeService.translate('L_RTL_OFFC'), binding: 'rentlOffCd', width: 100, align: 'center', dataMap: WijmoUtil.buildDataMap('POT_0070') },
      // { header: this.localeService.translate('L_PART_INVENT_QUA'), binding: 'inventory', width: '*', align: 'center' },
      // { header: 'L_TRNG_PERF', binding: '', width: '*', align: 'center' },
    ];
    const grid = new ColumnProvider(flexGrid2, gridLayout2);
    this.gridLayout = gridLayout2;
    this.gridFilter = new wjGridFilter.FlexGridFilter(this.flexGrid2);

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
   * Search Form Send : 목록 조회
   */
  public click_Search() {
    this.comPopupService_selectCodeDetlPopList(0);
  }

  /**
   * Search Form Send : 목록 조회
   */
  public comPopupService_selectCodeDetlPopList(pageIndex: number) {
    this.searchVo.pageIndex = pageIndex;
    this.potPtmtPartsInService.isPartsInList(this.searchVo).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        for (let index = 0; index < res.resultList.length; index++) {
          const element = res.resultList[index];
          element.rnum = index + 1;
          element.invent = element.purchsQty - element.reprQty;
        }
        this.gridList2 = new wjcCore.CollectionView(res.resultList);
        // this.paging2.pagingInfo.totalRecordCount = res.resultList.length;
      } else {
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.gridList2 = new wjcCore.CollectionView<any>([]);
        // this.paging2.init();
      }
      this.gridList2.currentPosition = -1; // 목록 select 해제
      this.detlVo = new PotPtmtPartsInVo(); // Detail 초기화
      //      this.uploader.setDownloader([]);
    });
  }

  /**
   * PagingInfo Change Event
   */
  public event_changedPagingInfo(pagingInfo: PaginationInfoVo) {
    this.formUtil.pagingToVo(this.searchVo, pagingInfo);
    if (pagingInfo.totalRecordCount > 0) {
      this.comPopupService_selectCodeDetlPopList(this.searchVo.pageIndex);
    }
  }

  /**
   * Grid Select Event
   */
  public event_selectGrid(value: any) {
    this.outputParam = this.codeDetlList.currentItem; // 그리드 선택시 입력폼 세팅
  }

  /**
   * Grid Select Event
   */
  // public click_selectGrid(event) {
  //   const ht: wjcGrid.HitTestInfo = this.flexGrid.hitTest(event);
  //   //console.log('ht='+ht);
  //   console.log('wjcGrid.CellType[ht.cellType]=' + wjcGrid.CellType[ht.cellType]);
  //   if (wjcGrid.CellType.Cell === ht.cellType) {
  //     this.outputParam = this.codeDetlList.currentItem as PotPtmtPartsInVo;
  //     this.click_Confirm(event);
  //   }
  // }

  /**
   * 모달창을 닫는다.
   */
  public click_Close(event: any) {
    this.bsModalRef.hide();
  }

  /**
   * Parent Component로 보낼 값을 세팅한 후 모달창을 닫는다.
   */
  // public click_Confirm(event: any) {
  //   this.conVo = JSON.parse(JSON.stringify(this.detlVo));
  //   this.conVo.storDt = new Date(this.conVo.storDt);
  //   this.conVo.dlvryDt = new Date(this.conVo.dlvryDt);
  //   this.conVo.rcptDt = new Date(this.conVo.dlvryDt);
  //   this.potRtmtReceService.cancelRcec(this.conVo).subscribe(res => {
  //     if (ObjectUtil.isNotEmpty(res.resultVo)) {
  //       this.bsModalRef.content.confirm = true;
  //       this.bsModalRef.content.outputParam = this.detlVo;
  //       this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
  //       this.bsModalRef.hide();
  //     } else {
  //       this.formUtil.toastrMessage('warning', 'msg.01424', 'T_WARN');
  //       this.codeDetlList = new wjcCore.CollectionView();
  //       // this.paging.init();
  //     }
  //   });
  //   // this.bsModalRef.content.confirm = true;
  //   // this.bsModalRef.content.outputParam = this.detlVo;
  //   // this.bsModalRef.hide();
  // }
}