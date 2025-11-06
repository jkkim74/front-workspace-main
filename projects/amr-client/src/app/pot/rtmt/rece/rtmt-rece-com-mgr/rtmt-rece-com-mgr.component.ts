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
import { ArrayUtil, CmmBase, CmmCodeService, CmmExcelExportComponent, CmmFileService, CmmLocaleService, CmmPagingComponent, CmmPrintBtnComponent, CmmWjFlexGridComponent, ColumnProvider, DateUtil, FormUtil, ObjectUtil, PageHeaderVo, PaginationInfoVo, PipeUtil, StringUtil, WijmoUtil } from 'cmm-lib';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';
import { LoginUserInfoVo } from '../../../../cmm/model/login-user-info-vo';
import { CmmLoginService } from '../../../../cmm/services/cmm-login.service';
import { PotRtmtReceComListVo } from '../model/pot-rtmt-rece-com-list-vo';
import { PotRtmtReceComService } from '../service/pot-rtmt-rececom.service';
import { LoginVo } from 'projects/amr-client/src/app/cmm/model/LoginVo';
import { lastValueFrom } from 'rxjs';
import { PotRtmtReceVo } from '../model/pot-rtmt-rece-vo';
import { PotRtmtReceService } from '../service/pot-rtmt-rece.service';
import { RtPoti0401004q01Component } from 'projects/sample/com/print/rt-poti-0401-004q01/rt-poti-0401-004q01.component';
import { RtPotg0201004s01Component } from 'projects/sample/com/print/rt-potg-0201-004s01/rt-potg-0201-004s01.component';
import { RtClri0103013s01Component } from 'projects/sample/com/print/rt-clri-0103-013s01/rt-clri-0103-013s01.component';
import { RtClri0105015s01Component } from 'projects/sample/com/print/rt-clri-0105-015s01/rt-clri-0105-015s01.component';
import { PlatformLocation } from '@angular/common';
import { RtPoti0924004w01Component } from 'projects/sample/com/print/rt-poti-0924-004w01/rt-poti-0924-004w01.component';
import { RtPoti0925004a01Component } from "projects/sample/com/print/rt-poti-0925-004a01/rt-poti-0925-004a01.component";
import { PrintService } from '../service/print.service';
import { RtmtRecePayPopupComponent } from '../rtmt-rece-pay-popup/rtmt-rece-pay-popup.component';

@Injectable()
export class RtmtReceComMgrResolveService {

  constructor(
    private comCodeService?: CmmCodeService
  ) { }
  // RTM_0001 교육상태
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return Promise.all([
      this.comCodeService.setComCodeList('COM_0092, POT_0078, POT_0070, POT_0081, RTM_0002, COM_0102, COM_0116, POT_0071,COM_0101')
    ]);
  }
}

@Component({
  selector: 'rtmt-rece-com-mgr',
  templateUrl: './rtmt-rece-com-mgr.component.html',
  styleUrls: ['./rtmt-rece-com-mgr.component.css']
})
export class RtmtReceComMgrComponent extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;

  public RtPoti0401004q01Component = RtPoti0401004q01Component;
  public RtPotg0201004s01Component = RtPotg0201004s01Component;
  public RtClri0103013s01Component = RtClri0103013s01Component;
  public RtClri0105015s01Component = RtClri0105015s01Component;
  public RtPoti0924004w01Component = RtPoti0924004w01Component;
  public RtPoti0925004a01Component = RtPoti0925004a01Component;

  public searchVo: PotRtmtReceComListVo = new PotRtmtReceComListVo();
  public searchVoBefore: PotRtmtReceComListVo = new PotRtmtReceComListVo();
  public detlVo: PotRtmtReceComListVo = new PotRtmtReceComListVo();
  public conVo: PotRtmtReceVo = new PotRtmtReceVo();
  public searchForm: FormGroup;
  public searchRange: Array<string> = [];

  public gridList: wjcCore.CollectionView;
  public gridLayout;

  public loginUserInfoVo: LoginUserInfoVo;
  public isRegist = false; // 등록준비상태
  public detlEdit = false; // 상세영역 수정상태
  public isReceInCan = false;
  public selectId = 0;

  public isContractPrint = false;
  public isCheckPrint = false;
  public isOilPrint = false;
  public isConPrint = false;
  public isTranPrint = false;
  public ispay = false;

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
  public rentlTpCd = 'RTM001';

  @ViewChild('flexGrid') private flexGrid: CmmWjFlexGridComponent;
  @ViewChild('paging') private paging: CmmPagingComponent;
  @ViewChild('columnPicker', { static: true }) columnPicker: ListBox;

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
    private cmmCodeService: CmmCodeService,
    private printService: PrintService,
    private potRtmtReceComService: PotRtmtReceComService,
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
    this.pageHeader.title = '기간별 임대신청현황';
    this.pageHeader.scrnId = this.scrnId;
    this.searchVo = new PotRtmtReceComListVo();
    this.searchVo.rentlTpCd = this.rentlTpCd;
    this.searchForm = this.formUtil.getFormGroup(this.searchVo, this.searchVo.searchValid);

    this.coContractPrint = Number(this.cmmCodeService.getParam("P_PRINT_CONTRACT")) > 0;
    this.coCheckPrint = this.cmmCodeService.getParam("P_PRINT_CHECK") === 'Y';
    this.coOilPrint = this.cmmCodeService.getParam("P_PRINT_OIL") === 'Y';
    this.coConPrint = this.cmmCodeService.getParam("P_PRINT_WORKCON") === 'Y';
    this.coTranPrint = this.cmmCodeService.getParam("P_PRINT_TRANSPORT") === 'Y';
  }

  ngAfterViewInit(): void {
    setTimeout(async () => {
      this.click_Reset();
      // this.selectAllListCount();
    });
  }



  // public click_printAllPopup() {
  //   let param = JSON.parse(JSON.stringify(this.flexGrid.selectedRows[0].dataItem));
  //   param.payMethCd = this.cmmCodeService.getCode('POT_0071', param.payMethCd);
  //   param.rentlOffCd = this.cmmCodeService.getCode('POT_0070', param.rentlOffCd);
  //   param.usgTpCd = this.cmmCodeService.getCode('COM_0103', param.usgTpCd);
  //   param.rentWorkVolCd = this.cmmCodeService.getCode('POT_0079', param.rentWorkVolCd);
  //   const printParam = {
  //     printParam: param,
  //     printComponent: 'RtPoti0401004q01Component',
  //     txtParam: 'CODE2',
  //     sadRefNo: 'RtPoti0401004q01Component',
  //     dateParam: '20180517',
  //     numParam: 12345,
  //     numParam2: 0.12
  //   };
  //   printSad.dataItem = this.flexGrid.selectedRows[0].dataItem;
  //   printSad.popup_printComponent(printParam);
  // }

  public click_printAllPopup() {
    const selectedRowData = this.flexGrid.selectedRows[0].dataItem;
    this.printService.processAndPrintAll(selectedRowData);
  }

  public click_printOnePopup() {
    const selectedRowData = this.flexGrid.selectedRows[0].dataItem;
    this.printService.processAndPrintOne(selectedRowData);
  }

  public click_printPopup() {
    const selectedRowData = this.flexGrid.selectedRows[0].dataItem;
    this.printService.processAndPrint(selectedRowData);
  }

  public click_printCheckPopup() {
    const selectedRowData = this.flexGrid.selectedRows[0].dataItem;
    this.printService.processAndPrintCheck(selectedRowData);
  }

  public click_printOilPopup() {
    const selectedRowData = this.flexGrid.selectedRows[0].dataItem;
    this.printService.processAndPrintOil(selectedRowData);
  }

  public click_printTransPopup() {
    const selectedRowData = this.flexGrid.selectedRows[0].dataItem;
    this.printService.processAndPrintTrans(selectedRowData);
  }


  public event_initGrid(flexGrid: WjFlexGrid) {
    // var s = 'trnStrYmd'.concat('trnEndYmd');
    flexGrid.columnFooters.rows.push(new wjcGrid.GroupRow());
    // const gridLayout = [
    //   { header: this.localeService.translate('L_RSRV_NO'), binding: 'rcptSeq', width: 80, align: 'center', aggregate: 'Cnt'},
    //   { header: this.localeService.translate('L_ACAP_DT'), binding: 'rcptDt', width: '*', align: 'center' },
    //   { header: this.localeService.translate('L_RCPNT'), binding: 'rcptUsrId', width: '*', align: 'center' },
    //   { header: this.localeService.translate('L_MOBL_NO'), binding: 'mobileNumber', width: 110, align: 'center' },
    //   { header: this.localeService.translate('L_REPN_NM'), binding: 'mbrNm', width: '*', align: 'center' },
    //   { header: this.localeService.translate('L_WRKR'), binding: 'workerNm', width: '*', align: 'center' },
    //   { header: this.localeService.translate('L_LOT_NO_ADDR'), binding: 'lotNoAddr', width: '2*', align: 'left' },
    //   { header: this.localeService.translate('L_ROAD_NO_ADDR'), binding: 'roadNoAddr', width: '2*', align: 'left' },
    //   { header: this.localeService.translate('L_RSRV_DT'), binding: 'rentBgnYmd', width: 90, align: 'center' },
    //   { header: this.localeService.translate('L_XPIR_DT_01'), binding: 'rentEndYmd', width: 90, align: 'center' },
    //   { header: this.localeService.translate('임대기간'), binding: 'rentlPerd', width: 80, align: 'center', aggregate: 'Sum' },
    //   { header: this.localeService.translate('L_MCHN_DTL'), binding: 'mchnDtlNm', width: '2*', align: 'left' },
    //   { header: this.localeService.translate('L_RNTL_FEE'), binding: 'rentlAmtTotal', width: '*', align: 'right', aggregate: 'Sum' },
    //   { header: this.localeService.translate('L_OTSTD_AMT'), binding: 'payAmt', width: '*', align: 'right', aggregate: 'Sum' },
    //   { header: this.localeService.translate('메모'), binding: 'rcptMm', width: '*', align: 'left' },
    //   { header: this.localeService.translate('L_PRCS_STTS'), binding: 'odrStsCd', width: '*', align: 'center', dataMap: WijmoUtil.buildDataMap('POT_0078') },
    // ];
    const gridLayout = [
      {
        header: this.localeService.translate("L_RSRV_NO"),
        binding: "rcptSeq",
        width: 80,
        align: "center",
        allowDragging: false,
        aggregate: 'Cnt',
      },
      {
        header: this.localeService.translate("L_ACAP_DT"),
        binding: "rcptDt",
        width: 150,
        align: "center",
      },
      {
        header: this.localeService.translate("접수방법"),
        binding: "rcptClsCdDis",
        width: 70,
        align: "center",
      },
      {
        header: this.localeService.translate("L_RCPNT"),
        binding: "rcptUsrId",
        width: 70,
        align: "center",
      },
      {
        header: this.localeService.translate("L_REPN_NM"),
        binding: "mbrNm",
        width: 70,
        align: "center",
        aggregate: 'Cnt',
      },
      {
        header: this.localeService.translate("L_BUP_PNUM"),
        binding: "phoneNumber",
        width: 110,
        align: "center",
      },
      {
        header: this.localeService.translate("L_MOBL_NO"),
        binding: "mobileNumber",
        width: 110,
        align: "center",
      },
      {
        header: this.localeService.translate("L_WRKR"),
        binding: "workerNm",
        width: 70,
        align: "center",
      },
      {
        header: this.localeService.translate("지번주소"),
        binding: "lotNoAddr",
        width: 150,
        align: "left",
      },
      {
        header: this.localeService.translate("L_STRS_ADDR"),
        binding: "roadNoAddr",
        width: 150,
        align: "left",
      },
      {
        header: this.localeService.translate("L_RSRV_DT"),
        binding: "rentBgnYmd",
        width: 90,
        align: "center",
      },
      {
        header: this.localeService.translate("L_XPIR_DT_01"),
        binding: "rentEndYmd",
        width: 90,
        align: "center",
      },
      {
        header: this.localeService.translate("임대기간"),
        binding: "rentlPerd",
        width: 80,
        align: "center",
        aggregate: 'Sum',
      },
      {
        header: this.localeService.translate("L_MCHN_DTL"),
        binding: "mchnDtlNm",
        width: 150,
        align: "left",
      },
      {
        header: this.localeService.translate("작업량(평)"),
        binding: "wkLoad",
        width: 80,
        align: "right",
      },
      {
        header: this.localeService.translate("농기계 임대료"),
        binding: "rentlAmtEx",
        width: 80,
        align: "right",
        aggregate: 'Sum'
      },
      {
        header: this.localeService.translate("운송료"),
        binding: "dlvryAmt",
        width: 80,
        align: "right",
        aggregate: 'Sum'
      },
      {
        header: this.localeService.translate("총 임대료"),
        binding: "rentlAmtTotal",
        width: 80,
        align: "right",
        aggregate: 'Sum'
      },
      {
        header: this.localeService.translate("결제일"),
        binding: "depoYmd",
        width: 90,
        align: "center",
      },
      {
        header: this.localeService.translate("L_OTSTD_AMT"),
        binding: "payAmt",
        width: 80,
        align: "right",
        aggregate: 'Sum',
      },
      {
        header: this.localeService.translate("출고일시"),
        binding: "dlvryDtDis",
        width: 150,
        align: "center",
      },
      {
        header: this.localeService.translate("입고일시"),
        binding: "storDtDis",
        width: 150,
        align: "center",
      },
      {
        header: this.localeService.translate("취소일시"),
        binding: "lastChgDttmDis",
        width: 150,
        align: "center",
      },
      {
        header: this.localeService.translate("결제방법"),
        binding: "payMethCdDis",
        width: 80,
        align: "center",
      },
      {
        header: this.localeService.translate("결제자"),
        binding: "depoNm",
        width: 80,
        align: "center",
      },
      {
        header: this.localeService.translate("운송유형"),
        binding: "dlvryTypeDis",
        width: 80,
        align: "center",
      },
      {
        header: this.localeService.translate("메모"),
        binding: "rcptMm",
        width: "*",
        align: "left",
      },
      {
        header: this.localeService.translate("L_PRCS_STTS"),
        binding: "odrStsCdDis",
        width: 80,
        align: "center",
      },
      {
        header: this.localeService.translate("임대사업소"),
        binding: "rentlOffCdDis",
        width: 80,
        align: "center",
      },
      {
        header: this.localeService.translate("임대방식"),
        binding: "rentlTpCdDis",
        width: 80,
        align: "center",
      },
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
        }
      });



      flexGrid.selectionChanged.addHandler((s, e) => {
        if (e.col >= 0 && e.row >= 0) {
          this.ispay = true;
          switch (this.flexGrid.selectedRows[0].dataItem.odrStsCd) {
            case "ODR002":
              this.isReceInCan = false;
              this.isContractPrint = false;
              this.isCheckPrint = false;
              this.isConPrint = false;
              this.isOilPrint = false;
              this.isTranPrint = false;
              this.ispay = false;
              break;
            case "ODR004":
              if (this.flexGrid.selectedRows[0].dataItem.rentlTpCd === "RTM001") {
                this.isReceInCan = true;
                this.isContractPrint = true;
                this.isCheckPrint = true;
                this.isConPrint = true;
                this.isOilPrint = ["OIL0001", "OIL0002"].includes(this.flexGrid.selectedRows[0].dataItem.dutyFreeFuel);

                this.isTranPrint = !["DLI001"].includes(this.flexGrid.selectedRows[0].dataItem.dlvryType);
              } else {
                this.isReceInCan = true;
                this.isContractPrint = false;
                this.isCheckPrint = false;
                this.isConPrint = true;
                this.isOilPrint = ["OIL0001", "OIL0002"].includes(this.flexGrid.selectedRows[0].dataItem.dutyFreeFuel);

                this.isTranPrint = !["DLI001"].includes(this.flexGrid.selectedRows[0].dataItem.dlvryType);
              }
              break;
          }
        } else {
          this.isReceInCan = false;
          this.isContractPrint = false;
          this.isCheckPrint = false;
          this.isConPrint = false;
          this.isOilPrint = false;
          this.isTranPrint = false;
          this.ispay = false;
        }
        this.cdr.detectChanges();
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
      const rawSearchVo = this.PlatformLocation.getState()["searchVo"];

      try {
        if (typeof rawSearchVo === 'string') {
          this.searchVo = JSON.parse(rawSearchVo);
        } else if (typeof rawSearchVo === 'object' && rawSearchVo !== null) {
          this.searchVo = rawSearchVo;
        } else {
          this.searchVo = new PotRtmtReceComListVo; // 혹시나 이상한 값이 들어올 경우 기본값 처리
        }
      } catch (err) {
        console.error('searchVo 파싱 오류:', err);
        this.searchVo = new PotRtmtReceComListVo; // 파싱 실패 시 기본값 처리
      }
      this.isBack = false;
    } else {
      this.gridFilter.clear();
      this.searchVo = new PotRtmtReceComListVo();
      this.searchVo.searchKeywordFrom = DateUtil.getToday(-30);
      this.searchVo.searchKeywordTo = DateUtil.getToday(+30);
      this.searchVo.rentlOffCd = this.cmmLoginService.loginVo.rentlOffCd;
      this.searchVo.odrStsCd = "ODR004";
      this.searchVo.rentlTpCd = this.rentlTpCd;
    }
    this.searchRange = [this.searchVo.searchKeywordFrom, this.searchVo.searchKeywordTo];
    this.gridList = new wjcCore.CollectionView<any>([]);
    const loginVo: LoginVo = this.cmmLoginService.loginVo;
    const loginResult: any = await lastValueFrom(this.cmmLoginService.changeLogin(loginVo));
    this.cmmLoginService.loginVo = loginResult.loginVo;
    this.selectRcecComList(0);
  }

  /**
   * 목록 조회
   */
  public click_Search() {
    const validResult = this.formUtil.formValidMessage(this.searchForm, this.searchVo);
    if (validResult === 'true') {
      this.selectRcecComList(0);
    } else {
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * 조회 리스트
   */
  public selectRcecComList(pageIndex: number) {
    this.searchVo.pageIndex = pageIndex;
    this.searchVoBefore = JSON.parse(JSON.stringify(this.searchVo));
    this.potRtmtReceComService.selectRcecComList(this.searchVo).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        for (let index = 0; index < res.resultList.length; index++) {
          const element0 = res.resultList[index];

          element0.mobileNumber =
            element0.celPhFst + "-" + element0.celPhMdl + "-" + element0.celPhLst;
          if (element0.mobileNumber === "--") element0.mobileNumber = "";
          element0.rcptDt = PipeUtil.timestampMin(element0.rcptDt);
          element0.dlvryDtDis = PipeUtil.timestampMin(element0.dlvryDt);
          element0.storDtDis = PipeUtil.timestampMin(element0.storDt);
          element0.rcptClsCdDis = this.cmmCodeService.getCode("COM_0092", element0.rcptClsCd);
          element0.payMethCdDis = this.cmmCodeService.getCode("POT_0071", element0.payMethCd);
          element0.dlvryTypeDis = this.cmmCodeService.getCode("RTM_0002", element0.dlvryType);
          element0.odrStsCdDis = this.cmmCodeService.getCode("POT_0078", element0.odrStsCd);
          element0.rentlOffCdDis = this.cmmCodeService.getCode("POT_0070", element0.rentlOffCd);
          element0.rentlTpCdDis = this.cmmCodeService.getCode("COM_0101", element0.rentlTpCd);
          if (element0.odrStsCd == "ODR002") {
            element0.lastChgDttmDis = PipeUtil.timestampMin(element0.lastChgDttm);
          }
          element0.rentlAmtEx = element0.rentlAmt * element0.rentlPerd;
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
      this.detlVo = new PotRtmtReceComListVo(); // Detail 초기화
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
      this.selectRcecComList(this.searchVo.pageIndex);
    }
  }



  /**
  * 그리드 선택
  */
  public event_clickGrid(e: MouseEvent) {
    const ht: wjcGrid.HitTestInfo = this.flexGrid.hitTest(e);
    console.log('ht=' + ht);
    console.log('wjcGrid.CellType[ht.cellType]=' + wjcGrid.CellType[ht.cellType]);
    if (wjcGrid.CellType.Cell === ht.cellType) {
      try {
        this.detlVo = ObjectUtil.copy(this.gridList.currentItem);
        let rnum = this.gridList.items[this.gridList._idx].rcptSeq;
        const rcptSeqList = this.gridList.items.map(item => item.rcptSeq);
        this.PlatformLocation.replaceState({ searchVo: JSON.stringify(this.searchVoBefore), rnum: rnum }, null, null);
        this.router.navigate(['../rtmt-rece-com-mgr-d/d', this.detlVo.rcptSeq], { relativeTo: this.route ,state: { rcptSeqList : rcptSeqList, searchVo: this.searchVoBefore} });
      } catch (error) {

      }
    }
  }

  /**
   * 신규 버튼
   */
  public click_New() {
    this.PlatformLocation.replaceState({ searchVo: JSON.stringify(this.searchVoBefore) }, null, null);
    this.router.navigate(['../rtmt-rece-com-mgr-d/d/_new'], { relativeTo: this.route });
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
        this.potRtmtReceService.cancelRcecInCancel(this.conVo).subscribe(res => {
          if (ObjectUtil.isNotEmpty(res.resultVo)) {
            this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
          } else {
            this.formUtil.toastrMessage('warning', 'msg.01424', 'T_WARN');
          }
          this.selectRcecComList(0);
        });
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
            this.selectRcecComList(this.selectId);
            subscription.unsubscribe();
          }
        }
      }
    );
  }


  ////////////////////////////////// 그리드 레이아웃 저장 ///////////////////////////////////

  onResetStateClick() {
    window.localStorage.removeItem('rtmt-rece-com-mgr-gridState_2');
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

    localStorage['rtmt-rece-com-mgr-gridState_2'] = JSON.stringify(state);
  }


  ////////////////////////////////// 그리드 레이아웃 불러오기 ///////////////////////////////////

  onRestoreClick() {
    var json = localStorage['rtmt-rece-com-mgr-gridState_2'];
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

  // _updateColumnMap(col) {
  //   if (col.dataMap) {
  //     col.dataMap.getDisplayValues = this.getMapUpdateFunction(col.dataMap);
  //   }
  // }

  // getMapUpdateFunction(dMap) {
  //   let fun = (item => {
  //     if (!item) {
  //       return dMap.collectionView.items.map(item => item[dMap.selectedValuePath]);
  //     }

  //     let curDisplay = dMap.collectionView.items.filter((cml) => {
  //       if (cml.key < item.id) {
  //         return true;
  //       }
  //       return false;
  //     }).map(pz => pz.name);

  //     return curDisplay;
  //   });
  //   return fun;
  // }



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