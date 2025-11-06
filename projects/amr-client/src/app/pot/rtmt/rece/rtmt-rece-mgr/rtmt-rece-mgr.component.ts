import { PlatformLocation } from "@angular/common";
import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, Injectable, OnInit, ViewChild, } from "@angular/core";
import { FormGroup } from "@angular/forms";
import { ActivatedRoute, ActivatedRouteSnapshot, Router, RouterStateSnapshot, } from "@angular/router";
import * as wjcCore from "@grapecity/wijmo";
import { closest, createElement, getElement, hasClass, hidePopup, removeChild, showPopup, } from "@grapecity/wijmo";
import { WjFlexGrid } from "@grapecity/wijmo.angular2.grid";
import { FlexGrid, FormatItemEventArgs } from "@grapecity/wijmo.grid";
import * as wjGridFilter from "@grapecity/wijmo.grid.filter";
import * as wjcGridPdf from "@grapecity/wijmo.grid.pdf";
import { ListBox } from "@grapecity/wijmo.input";
import {
  ArrayUtil, CmmBase, CmmCodeService, CmmExcelExportComponent, CmmFileService, CmmLocaleService, CmmPagingComponent,
  CmmPrintBtnComponent, CmmWjFlexGridComponent, ColumnProvider, FormUtil, ObjectUtil, PageHeaderVo, PipeUtil, StringUtil, WijmoUtil,
} from "cmm-lib";
import { BsModalRef, BsModalService } from "ngx-bootstrap/modal";
import { ToastrService } from "ngx-toastr";
import { RtClri0103013s01Component } from "projects/sample/com/print/rt-clri-0103-013s01/rt-clri-0103-013s01.component";
import { RtPotg0201004s01Component } from "projects/sample/com/print/rt-potg-0201-004s01/rt-potg-0201-004s01.component";
import { RtPoti0401004q01Component } from "projects/sample/com/print/rt-poti-0401-004q01/rt-poti-0401-004q01.component";
import { RtClri0105015s01Component } from "projects/sample/com/print/rt-clri-0105-015s01/rt-clri-0105-015s01.component";
import { RtClri0107017s01Component } from "projects/sample/com/print/rt-clri-0107-017s01/rt-clri-0107-017s01.component";
import { LoginUserInfoVo } from "../../../../cmm/model/login-user-info-vo";
import { CmmLoginService } from "../../../../cmm/services/cmm-login.service";
import { PotRtmtReceAllVo } from "../model/pot-rtmt-rece-all-vo";
import { PotRtmtReceVo } from "../model/pot-rtmt-rece-vo";
import { RtmtReceCancelPopupComponent } from "../rtmt-rece-cancel-popup/rtmt-rece-cancel-popup.component";
import { RtmtReceInPopupComponent } from "../rtmt-rece-in-popup/rtmt-rece-in-popup.component";
import { RtmtReceOutPopupComponent } from "../rtmt-rece-out-popup/rtmt-rece-out-popup.component";
import { RtmtRecePayPopupComponent } from "../rtmt-rece-pay-popup/rtmt-rece-pay-popup.component";
import { PotRtmtReceService } from "../service/pot-rtmt-rece.service";
import { RtmtReceMapPopupComponent } from "../rtmt-rece-map-popup/rtmt-rece-map-popup.component";
import { LoginVo } from "projects/amr-client/src/app/cmm/model/LoginVo";
import { RtmtReceMmPopupComponent } from "../rtmt-rece-mm-popup/rtmt-rece-mm-popup.component";
import { CmmViewPopupComponent } from "cmm-lib";
import { ComCompImportService } from "projects/amr-client/src/app/com/services/com-comp-import.service";
import { RtmtReceMaintPopupComponent } from "../rtmt-rece-maint-popup/rtmt-rece-maint-popup.component";
import { RtmtReceOutDelPopupComponent } from "../rtmt-rece-out-popup-del/rtmt-rece-out-del-popup.component";
import { RtPoti0924004w01Component } from "projects/sample/com/print/rt-poti-0924-004w01/rt-poti-0924-004w01.component";
import { RtPoti0925004a01Component } from "projects/sample/com/print/rt-poti-0925-004a01/rt-poti-0925-004a01.component";
import { RtmtReceInDelPopupComponent } from "../rtmt-rece-in-del-popup/rtmt-rece-in-del-popup.component";
import { RtmtReceDlvryDtPopupComponent } from "../rtmt-rece-dlvryDt-popup/rtmt-rece-dlvryDt-popup.component";
import * as wjcPdf from '@grapecity/wijmo.pdf';
import * as wjcGridXlsx from '@grapecity/wijmo.grid.xlsx';
import * as wjcGrid from '@grapecity/wijmo.grid';
// import * as wijmo from '@grapecity/wijmo';
import { PrintService } from "../service/print.service";
import { StatPrintHistoryService } from "../../../stat/print-history/service/print-history.service";
import { StatPrintHistoryVo } from "../../../stat/print-history/model/stat-print-history-vo";
import { SymtSmsMmPopupComponent } from "../../../symt/sms/symt-sms-mm-popup/symt-sms-mm-popup.component";


// import './rtmt-rece-mgr.component.css';

@Injectable()
export class RtmtReceMgrResolveService {
  constructor(private comCodeService?: CmmCodeService) { }
  // RTM_0001 교육상태
  resolve(_route: ActivatedRouteSnapshot, _state: RouterStateSnapshot) {
    return Promise.all([
      this.comCodeService.setComCodeList(
        "POT_0078, COM_0092, POT_0070, COM_0107, POT_0065, COM_0090, POT_0071, COM_0027,COM_0016,POT_0065,COM_0088,POT_0068,COM_0082,COM_0083, POT_0070, COM_0088, POT_0078, RTM_0001, COM_0105, POT_0072, COM_0082, POT_0081, RTM_0002, COM_0102, COM_0116, COM_0087, COM_0101"
      ),
    ]);
  }
}

// declare var kakao: any;
@Component({
  selector: "rtmt-rece-mgr",
  templateUrl: "./rtmt-rece-mgr.component.html",
  styleUrls: ["./rtmt-rece-mgr.component.css"],
})
export class RtmtReceMgrComponent
  extends CmmBase
  implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;
  id: string;

  public RtPoti0401004q01Component = RtPoti0401004q01Component;
  public RtPotg0201004s01Component = RtPotg0201004s01Component;
  public RtClri0103013s01Component = RtClri0103013s01Component;
  public RtClri0105015s01Component = RtClri0105015s01Component;
  public RtPoti0924004w01Component = RtPoti0924004w01Component;
  public RtPoti0925004a01Component = RtPoti0925004a01Component;
  public RtClri0107017s01Component = RtClri0107017s01Component;

  public searchVo: PotRtmtReceVo = new PotRtmtReceVo();
  public searchVoBefore: PotRtmtReceVo = new PotRtmtReceVo();
  public detlVo: PotRtmtReceVo = new PotRtmtReceVo();
  public dashVo: PotRtmtReceVo = new PotRtmtReceVo();
  public conVo: PotRtmtReceVo = new PotRtmtReceVo();
  public PotRtmtReceAllVo: PotRtmtReceAllVo = new PotRtmtReceAllVo();
  public searchForm: FormGroup;
  public loginVo: LoginVo = new LoginVo();
  public searchRange: Array<string>;

  public gridList: wjcCore.CollectionView;
  public gridLayout;

  public loginUserInfoVo: LoginUserInfoVo;
  public isRegist = false; // 등록준비상태
  public detlEdit = false; // 상세영역 수정상태
  public init = true;
  public city = '';

  public isContractPrint = false;
  public isCheckPrint = false;
  public isOilPrint = false;
  public isConPrint = false;
  public isTranPrint = false;
  public isPersonalPrint = false;

  public coContractPrint = false;
  public coCheckPrint = false;
  public coOilPrint = false;
  public coConPrint = false;
  public coTranPrint = false;
  public coPersonalPrint = false;
  public printDlvrydtYn = false;

  public reserveRentl = false;
  public reserveButton = false;

  public isReceCan = false;
  public isPay = false;
  public isPaydisabled = false;
  public isPayCan = false;
  public isReceOut = false;
  public isReceOutCan = false;
  public isReceIn = false;
  public isReceInCan = false;
  public isGps = false;
  public isGpsdisabled = false;
  public isMod = false;
  public isUser = false;
  public isTransport = false;
  public isReceDelInCan = false;
  public isSms = false;
  public app = [];

  public title = '임대신청현황';
  public selectedOff = '';
  public rentlTpCd = 'RTM001';

  public lastLoad = 0;
  public printParam: any;
  public stateArray = [];

  public isBack = true;
  public isScroll = true;
  public selectId = 0;
  public snum = 0;

  public callClickResetAfterViewInit = false;

  public popupRef: BsModalRef;
  public allListCount: any;
  public selectdeRcptSeq = "";

  public isEditPresetMode = false; // 수정모드인지 여부
  public selectedPresetToSave: number | null = null; // 저장할 대상 preset 번호 (1 또는 2)


  @ViewChild('focusableDiv1') focusableDiv1!: ElementRef;
  @ViewChild('focusableDiv2') focusableDiv2!: ElementRef;
  @ViewChild('focusableDiv3') focusableDiv3!: ElementRef;
  @ViewChild('focusableDiv4') focusableDiv4!: ElementRef;
  @ViewChild('focusableDiv5') focusableDiv5!: ElementRef;
  @ViewChild('focusableDiv6') focusableDiv6!: ElementRef;
  @ViewChild('focusableDiv7') focusableDiv7!: ElementRef;
  @ViewChild('focusableDiv8') focusableDiv8!: ElementRef;
  @ViewChild("flexGrid") private flexGrid: CmmWjFlexGridComponent;
  @ViewChild("paging") private paging: CmmPagingComponent;
  @ViewChild("columnPicker", { static: true }) columnPicker: ListBox;
  @ViewChild("map") mapEl: ElementRef;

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
    private cmmCodeService: CmmCodeService,
    private cmmFileService: CmmFileService,
    private printService: PrintService,
    private potRtmtReceService: PotRtmtReceService,
    private PlatformLocation: PlatformLocation,
    private router: Router,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef,
    public elRef: ElementRef,
    private comCompImportService: ComCompImportService,
    private statPrintHistoryService: StatPrintHistoryService,

  ) {
    super(elRef);

    this.cmmLoginService.checkLogin().subscribe((res) => {
      if (ObjectUtil.hasNoValue(res) || ObjectUtil.hasNoValue(res.loginVo)) {
        this.loginVo = new LoginVo();
      } else {
        this.loginVo = res.loginVo;
        this.loginUserInfoVo = res.loginUserInfoVo;
      }

      this.cmmLoginService.loginVo = this.loginVo;
      this.cmmLoginService.loginUserInfoVo = this.loginUserInfoVo;
      this.callClickResetAfterViewInit = true;
    });

    this.formUtil = new FormUtil(toastr, localeService, modalService);
    // this.PlatformLocation.onPopState(() => {
    //   this.isBack = true;
    //   this.searchVo = JSON.parse(this.PlatformLocation.getState()["searchVo"]);
    // });
  }

  ngOnInit() {
    this.pageHeader.title = "T_RENT_STAT";
    this.pageHeader.topMenuNm = "임대관리";
    this.pageHeader.nav2 = "임대신청 관리";
    this.pageHeader.scrnId = this.scrnId;
    this.city = this.cmmCodeService.getParam("P_CIPR") + " " + this.cmmCodeService.getParam("P_CICO");
    this.searchForm = this.formUtil.getFormGroup(
      this.searchVo,
      this.searchVo.searchValid
    );

    this.coContractPrint =
      Number(this.cmmCodeService.getParam("P_PRINT_CONTRACT")) > 0;
    this.coCheckPrint = this.cmmCodeService.getParam("P_PRINT_CHECK") === "Y";
    this.coOilPrint = this.cmmCodeService.getParam("P_PRINT_OIL") === "Y";
    this.coConPrint = this.cmmCodeService.getParam("P_PRINT_WORKCON") === "Y";
    this.printDlvrydtYn = this.cmmCodeService.getParam("P_PRINT_DLVRYDT_YN") === "Y";
    this.coTranPrint =
      this.cmmCodeService.getParam("P_PRINT_TRANSPORT") === "Y";
    this.coPersonalPrint =
      this.cmmCodeService.getParam("P_PRINT_PERSONAL") === "Y";
    this.reserveRentl = this.cmmCodeService.getParam("P_RESERVE_RENTL") === "Y";

    if (this.cmmCodeService.getParam("P_SMS_SEND_YN") === "Y") {
      this.isSms = true;
    }

  }
  reloadMap() {
    kakao.maps.load(function () {
      // v3가 모두 로드된 후, 이 콜백 함수가 실행됩니다.
    });
  }

  ngAfterViewInit() {
    const interval = setInterval(() => {
      console.log("callClickResetAfterViewInit: " + this.callClickResetAfterViewInit);
      if (this.callClickResetAfterViewInit) {
        this.click_Reset();
        clearInterval(interval); // 단 한 번 실행 후 중단
      }
    }, 100); // 100ms 간격으로 확인

    // setTimeout(() => {
    //   this.click_Reset();
    // });

    this.allListCount = setInterval(() => {
      this.cmmLoginService.checkLogin().subscribe((res) => {
        if (ObjectUtil.hasNoValue(res) || ObjectUtil.hasNoValue(res.loginVo)) {
          this.loginVo = new LoginVo();
        } else {
          this.loginVo = res.loginVo;
          this.loginUserInfoVo = res.loginUserInfoVo;
        }
        this.cmmLoginService.loginVo = this.loginVo;
        this.cmmLoginService.loginUserInfoVo = this.loginUserInfoVo;
        this.selectAllListCount();
      });
    }, 60000);

    this.focusableDiv1.nativeElement.addEventListener('keydown', (event: KeyboardEvent) => {
      if (event.key === 'Enter') {
        this.click_selectRcec(1);
      }
    });
    this.focusableDiv2.nativeElement.addEventListener('keydown', (event: KeyboardEvent) => {
      if (event.key === 'Enter') {
        this.click_selectRcec(2);
      }
    });
    this.focusableDiv3.nativeElement.addEventListener('keydown', (event: KeyboardEvent) => {
      if (event.key === 'Enter') {
        this.click_selectRcec(3);
      }
    });
    this.focusableDiv4.nativeElement.addEventListener('keydown', (event: KeyboardEvent) => {
      if (event.key === 'Enter') {
        this.click_selectRcec(4);
      }
    });
    this.focusableDiv5.nativeElement.addEventListener('keydown', (event: KeyboardEvent) => {
      if (event.key === 'Enter') {
        this.click_selectRcec(5);
      }
    });
    this.focusableDiv6.nativeElement.addEventListener('keydown', (event: KeyboardEvent) => {
      if (event.key === 'Enter') {
        this.click_selectRcec(7);
      }
    });
    this.focusableDiv7.nativeElement.addEventListener('keydown', (event: KeyboardEvent) => {
      if (event.key === 'Enter') {
        this.click_selectRcec(8);
      }
    });
    this.focusableDiv8.nativeElement.addEventListener('keydown', (event: KeyboardEvent) => {
      if (event.key === 'Enter') {
        this.click_selectRcec(9);
      }
    });
  }

  private renderMap(
    mapContainer: HTMLElement,
    coordinate: [number, number],
    level: number
  ) {
    const options = {
      mapContainer: HTMLElement,
      center: new kakao.maps.LatLng(coordinate[0], coordinate[1]), //(O)
      level: level,
    };

    const map = new kakao.maps.Map(mapContainer, options);
  }

  override ngOnDestroy(): void {
    clearInterval(this.allListCount);
  }

  public selectAllListCount() {
    this.dashVo.rentlOffCd = this.searchVo.rentlOffCd;
    this.dashVo.rentlTpCd = this.rentlTpCd;
    this.potRtmtReceService.selectAllListCount(this.dashVo).subscribe((res) => {
      this.PotRtmtReceAllVo.selectRcecList =
        res.resultList.selectRcecListReserv;
      this.PotRtmtReceAllVo.selectRcecListTodayOut =
        res.resultList.selectRcecListTodayOut;
      this.PotRtmtReceAllVo.selectRcecListTomorrowOut =
        res.resultList.selectRcecListTomorrowOut;
      this.PotRtmtReceAllVo.selectRcecListAfterTomorrowOut =
        res.resultList.selectRcecListAfterTomorrowOut;
      this.PotRtmtReceAllVo.selectRcecListShipping =
        res.resultList.selectRcecListShipping;
      this.PotRtmtReceAllVo.selectRcecListTodayIn =
        res.resultList.selectRcecListTodayIn;
      this.PotRtmtReceAllVo.selectRcecListYesterdayNonOut =
        res.resultList.selectRcecListYesterdayNonOut;
      this.PotRtmtReceAllVo.selectRcecListYesterdayNonIn =
        res.resultList.selectRcecListYesterdayNonIn;
    });
  }

  /**
   *그리드 초기화
   */
  public event_initGrid(flexGrid: WjFlexGrid) {
    // var s = 'trnStrYmd'.concat('trnEndYmd');
    // this.localeService.translate('L_ID')
    flexGrid.columnFooters.rows.push(new wjcGrid.GroupRow());
    let tooltip = new wjcCore.Tooltip();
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
        width: "*",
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
        width: "*",
        align: "center",
      },
      {
        header: this.localeService.translate("지번주소"),
        binding: "lotNoAddr",
        width: "3*",
        align: "left",
      },
      {
        header: this.localeService.translate("L_STRS_ADDR"),
        binding: "roadNoAddr",
        width: "3*",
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
        header: this.localeService.translate("농기계그룹"),
        binding: "mchnGrpNm",
        width: "2*",
        align: "left",
      },
      {
        header: this.localeService.translate("L_MCHN_DTL"),
        binding: "mchnDtlNm",
        width: "2*",
        align: "left",
      },
      {
        header: this.localeService.translate("L_RNTL_FEE"),
        binding: "rentlAmtTotal",
        width: 80,
        align: "right",
        aggregate: 'Sum',
      },
      {
        header: this.localeService.translate("결제일"),
        binding: "depoYmd",
        width: 80,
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
        width: "*",
        align: "center",
      },
      {
        header: this.localeService.translate("결제방법"),
        binding: "payMethCdDis",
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



    // flexGrid.itemFormatter = this.flexGrid_itemFormatter;
    flexGrid.formatItem.addHandler(
      (s: wjcGrid.FlexGrid, e: wjcGrid.FormatItemEventArgs) => {
        if (e.panel == s.cells) {
          e.cell.style.color = "#666";
          e.cell.style.fontWeight = "initial";
          let item = s.rows[e.row].dataItem,
            binding = s.columns[e.col].binding,
            note = item.userDesc ? item.userDesc : null;
          let note3 = item.userDesc2 ? item.userDesc2 : null;
          if (binding === "mbrNm") {
            let tooltipContent = "";
            // wjcCore.toggleClass(e.cell, "wj-has-notes", note != null );
            if (note != null) {
              tooltipContent += "<b>메모:</b><br/>" + note;
            }
            if (note3 != null) {
              tooltipContent += "<br/><b>메모_2:</b><br/>" + note3;
            }
            wjcCore.toggleClass(
              e.cell,
              "wj-has-notes",
              note != null || note3 != null
            );

            if (tooltipContent) {
              tooltip.setTooltip(e.cell, tooltipContent);
            } else {
              tooltip.setTooltip(e.cell, null);
            }
          }


          // let note3 = item.userDesc2 ? item.userDesc2 : null;
          // if (binding === "mbrNm") {
          //   wjcCore.toggleClass(e.cell, "wj-has-notes", note3 != null );
          //   if (note3 != null) {
          //     tooltip.setTooltip(e.cell, "<b>메모_2:</b><br/>" + note3);
          //   } else {
          //     tooltip.setTooltip(e.cell, null);
          //   }
          // }

          // console.log(item.odrStsCd, item.dlayRsnCd);
          let note2 =
            item.odrStsCd === "ODR005" && item.dlayRsnCd != "SD0000"
              ? item.dlayRsnCd
              : null;
          if (binding === "odrStsCdDis") {
            wjcCore.toggleClass(e.cell, "wj-has-notes", note2 != null);
            if (note2 != null) {
              note2 = this.cmmCodeService.getCode("COM_0090", note2);
              tooltip.setTooltip(e.cell, "<b>메모:</b><br/>" + note2);
            } else {
              tooltip.setTooltip(e.cell, null);
            }
            if (item.odrStsCd === "ODR005") {
              e.cell.style.color = "blue";
              e.cell.style.fontWeight = "bold";
            } else {
              e.cell.style.color = "#666";
              e.cell.style.fontWeight = "initial";
            }
          }


          if (binding === "rcptClsCdDis") {
            switch (this.city) {
              case "경상북도 청도군":
                switch (item.rcptClsCd) {
                  case "RT0003":
                    // 대민포털
                    e.cell.style.color = "blue";
                    e.cell.style.fontWeight = "bold";
                    break;
                  case "RT0004":
                    // APP
                    e.cell.style.color = "red";
                    e.cell.style.fontWeight = "bold";
                    break;
                  default:
                    e.cell.style.color = "#666";
                    e.cell.style.fontWeight = "initial";
                    break;
                }
                break;

              default:
                if (item.rcptClsCd !== "RT0001") {
                  e.cell.style.color = "blue";
                  e.cell.style.fontWeight = "bold";
                } else {
                  e.cell.style.color = "#666";
                  e.cell.style.fontWeight = "initial";
                }
                break;
            }
          }



          if (binding === "dlvryTypeDis") {
            switch (this.city) {
              case "경상북도 청도군":
                switch (item.dlvryType) {
                  case "DLI002":
                    e.cell.style.color = "orchid";
                    e.cell.style.fontWeight = "bold";
                    break;
                  case "DLI003":
                    e.cell.style.color = "red";
                    e.cell.style.fontWeight = "bold";
                    break;
                  case "DLI004":
                    e.cell.style.color = "blue";
                    e.cell.style.fontWeight = "bold";
                    break;

                  default:
                    e.cell.style.color = "#666";
                    e.cell.style.fontWeight = "initial";
                    break;
                }
                break;
              default:
                if (item.dlvryType !== "DLI001") {
                  e.cell.style.color = "blue";
                  e.cell.style.fontWeight = "bold";
                } else {
                  e.cell.style.color = "#666";
                  e.cell.style.fontWeight = "initial";
                }
                break;
            }
          }

          if (binding === "payMethCdDis") {
            if (item.payMethCd === "PAY002") {
              e.cell.style.color = "blue";
              e.cell.style.fontWeight = "bold";
            } else {
              e.cell.style.color = "#666";
              e.cell.style.fontWeight = "initial";
            }
          }

          if (binding === "odrStsCdDis") {
            if (item.odrStsCd === "ODR001") {
              e.cell.style.color = "#666";
              e.cell.style.fontWeight = "initial";
            } else {
              e.cell.style.color = "blue";
              e.cell.style.fontWeight = "bold";
            }
          }
        }
      }
    );

    flexGrid.selectionChanged.addHandler((_s, _e) => {
      // this.event_clickWorkGrid();
    });

    flexGrid.selectionChanged.addHandler((_s, e) => {
      if (e.col >= 0 && e.row >= 0) {
        this.isUser = true;
        console.log(this.flexGrid.selectedRows[0].dataItem.rentlTpCd)
        switch (this.flexGrid.selectedRows[0].dataItem.odrStsCd) {
          case "ODR005":
            if (this.flexGrid.selectedRows[0].dataItem.rentlTpCd === "RTM001") {
              this.isReceCan = false;
              this.isPay = true;;
              this.isPayCan = false;
              this.isReceOut = false;
              this.isReceOutCan = false;
              this.isReceIn = true;
              this.isReceInCan = true;
              this.isReceDelInCan = false;
              this.reserveButton = false;
              this.isGps = true;
              this.isMod = false;
              this.isContractPrint = true;
              this.isCheckPrint = true;
              this.isConPrint = true;
              this.isPersonalPrint = true;
              this.isOilPrint = ["OIL0001", "OIL0002"].includes(
                this.flexGrid.selectedRows[0].dataItem.dutyFreeFuel
              );
              this.isTransport = !["DLI001", "DLI003"].includes(
                this.flexGrid.selectedRows[0].dataItem.dlvryType
              );

              this.isGpsdisabled =
                this.flexGrid.selectedRows[0].dataItem.nongcallId === "";
            }
            else {
              this.isReceCan = false;
              this.isPay = true;;
              this.isPayCan = false;
              this.isReceOut = false;
              this.isReceOutCan = false;
              this.isReceIn = true;
              this.isReceInCan = true;
              this.isReceDelInCan = false;
              this.reserveButton = false;
              this.isGps = true;
              this.isMod = false;
              this.isContractPrint = true;
              this.isCheckPrint = true;
              this.isConPrint = true;
              this.isPersonalPrint = true;
              this.isOilPrint = ["OIL0001", "OIL0002"].includes(
                this.flexGrid.selectedRows[0].dataItem.dutyFreeFuel
              );
              this.isTransport = !["DLI001", "DLI003"].includes(
                this.flexGrid.selectedRows[0].dataItem.dlvryType
              );

              this.isGpsdisabled =
                this.flexGrid.selectedRows[0].dataItem.nongcallId === "";
            }
            break;
          case "ODR003":
            if (this.flexGrid.selectedRows[0].dataItem.rentlTpCd === "RTM001") {
              this.isReceCan = false;
              this.isPay = true;
              this.isPayCan = false;
              this.isReceOut = false;
              this.isReceOutCan = true;
              this.isReceIn = true;
              this.isReceInCan = false;
              this.isReceDelInCan = false;
              this.reserveButton = false;
              this.isGps = true;
              this.isMod = true;

              this.isContractPrint = true;
              this.isCheckPrint = true;
              this.isConPrint = true;
              this.isPersonalPrint = true;
              this.isOilPrint = ["OIL0001", "OIL0002"].includes(
                this.flexGrid.selectedRows[0].dataItem.dutyFreeFuel
              );
              this.isTransport = !["DLI001", "DLI003"].includes(
                this.flexGrid.selectedRows[0].dataItem.dlvryType
              );

              this.isGpsdisabled =
                this.flexGrid.selectedRows[0].dataItem.nongcallId === "";
            } else {
              this.isReceCan = false;
              this.isPay = true;
              this.isPayCan = false;
              this.isReceOut = false;
              this.isReceOutCan = true;
              this.isReceIn = true;
              this.isReceInCan = false;
              this.isReceDelInCan = false;
              this.reserveButton = false;
              this.isGps = true;
              this.isMod = true;

              this.isContractPrint = false;
              this.isCheckPrint = false;
              this.isConPrint = true;
              this.isPersonalPrint = true;
              this.isOilPrint = ["OIL0001", "OIL0002"].includes(
                this.flexGrid.selectedRows[0].dataItem.dutyFreeFuel
              );
              this.isTransport = !["DLI001", "DLI003"].includes(
                this.flexGrid.selectedRows[0].dataItem.dlvryType
              );

              this.isGpsdisabled =
                this.flexGrid.selectedRows[0].dataItem.nongcallId === "";
            }
            break;
          case "ODR002":
            this.isReceCan = false;
            this.isPay = false;
            this.isPayCan = false;
            this.isReceOut = false;
            this.isReceOutCan = false;
            this.isReceIn = false;
            this.isReceInCan = false;
            this.isReceDelInCan = false;
            this.reserveButton = false;

            this.isGps = false;
            this.isMod = false;

            this.isContractPrint = false;
            this.isCheckPrint = false;
            this.isConPrint = false;
            this.isOilPrint = false;
            this.isPersonalPrint = false;
            break;
          case "ODR001":
            if (this.reserveRentl && this.printDlvrydtYn && this.flexGrid.selectedRows[0].dataItem.rentlTpCd === "RTM001") {
              this.isReceCan = true;
              this.isReceOut = true;
              this.isReceOutCan = false;
              this.isReceIn = false;
              this.isReceInCan = false;
              this.isReceDelInCan = false;
              this.isGps = false;
              this.isMod = true;
              this.reserveButton = true;

              this.isContractPrint = true;
              this.isCheckPrint = true;
              this.isConPrint = true;
              this.isPersonalPrint = true;
              this.isOilPrint = ["OIL0001", "OIL0002"].includes(
                this.flexGrid.selectedRows[0].dataItem.dutyFreeFuel
              );
              this.isTransport = !["DLI001", "DLI003"].includes(
                this.flexGrid.selectedRows[0].dataItem.dlvryType
              );

              this.isPay = true;
              this.isPayCan = true;
              this.isPay = true;
            } else if (this.reserveRentl && this.flexGrid.selectedRows[0].dataItem.rentlTpCd === "RTM001") {
              this.isReceCan = true;
              this.isReceOut = true;
              this.isReceOutCan = false;
              this.isReceIn = false;
              this.isReceInCan = false;
              this.isReceDelInCan = false;
              this.isGps = false;
              this.isMod = true;
              this.reserveButton = false;

              this.isContractPrint = true;
              this.isCheckPrint = true;
              this.isConPrint = true;
              this.isPersonalPrint = true;
              this.isOilPrint = ["OIL0001", "OIL0002"].includes(
                this.flexGrid.selectedRows[0].dataItem.dutyFreeFuel
              );
              this.isTransport = !["DLI001", "DLI003"].includes(
                this.flexGrid.selectedRows[0].dataItem.dlvryType
              );

              this.isPay = true;
              this.isPayCan = true;
              this.isPay = true;
            } else {
              this.isReceCan = true;
              this.isReceOut = true;
              this.isReceOutCan = false;
              this.isReceIn = false;
              this.isReceInCan = false;
              this.isReceDelInCan = false;
              this.isGps = false;
              this.isMod = true;
              this.reserveButton = false;

              this.isContractPrint = false;
              this.isCheckPrint = false;
              this.isConPrint = false;
              this.isOilPrint = this.isOilPrint = ["OIL0001", "OIL0002"].includes(
                this.flexGrid.selectedRows[0].dataItem.dutyFreeFuel
              );
              this.isPersonalPrint = true;
              this.isTransport = !["DLI001", "DLI004"].includes(
                this.flexGrid.selectedRows[0].dataItem.dlvryType
              );

              this.isPayCan = true;
              this.isPay = true;
            }
            break;
          case "ODR006":
            this.isReceCan = false;
            this.isPay = true;
            this.isPayCan = false;
            this.isReceOut = false;
            this.isReceOutCan = true;
            this.isReceIn = true;
            this.isReceInCan = false;
            this.isReceDelInCan = false;
            this.isGps = true;
            this.isMod = true;
            this.reserveButton = false;

            this.isContractPrint = true;
            this.isCheckPrint = true;
            this.isConPrint = true;
            this.isPersonalPrint = true;
            this.isOilPrint = ["OIL0001", "OIL0002"].includes(
              this.flexGrid.selectedRows[0].dataItem.dutyFreeFuel
            );
            this.isTransport = !["DLI001", "DLI003"].includes(
              this.flexGrid.selectedRows[0].dataItem.dlvryType
            );

            this.isGpsdisabled =
              this.flexGrid.selectedRows[0].dataItem.nongcallId === "";
            break;
          case "ODR007":
            this.isReceCan = false;
            this.isPay = true;
            this.isPayCan = false;
            this.isReceOut = false;
            this.isReceOutCan = true;
            this.isReceIn = true;
            this.isReceInCan = false;
            this.isReceDelInCan = true;
            this.reserveButton = false;
            this.isGps = true;
            this.isMod = false;

            this.isContractPrint = true;
            this.isCheckPrint = true;
            this.isConPrint = true;
            this.isPersonalPrint = true;
            this.isOilPrint = ["OIL0001", "OIL0002"].includes(
              this.flexGrid.selectedRows[0].dataItem.dutyFreeFuel
            );
            this.isTransport = !["DLI001", "DLI003"].includes(
              this.flexGrid.selectedRows[0].dataItem.dlvryType
            );

            break;
          default:
            break;
        }
        // TODO: 응답값에 농콜 추가 필요
      } else {
        this.isUser = false;
        this.isReceCan = false;
        this.isPay = false;
        this.isPayCan = false;
        this.isReceOut = false;
        this.isReceOutCan = false;
        this.isReceIn = false;
        this.isReceInCan = false;
        this.reserveButton = false;
        this.isGps = false;
        this.isMod = false;
        this.isContractPrint = false;
        this.isOilPrint = false;
        this.isCheckPrint = false;
        this.isPersonalPrint = false;
      }
      this.cdr.detectChanges();
    });

    flexGrid.selectionChanged.addHandler((_s, e) => {
      if (e.col >= 0 && e.row >= 0) {
        switch (this.flexGrid.selectedRows[0].dataItem.dlvryType) {
          case "DLI001":
            this.isTranPrint = false;
            break;

          case "DLI002":
            this.isTranPrint = true;
            break;

          case "DLI003":
            this.isTranPrint = true;
            break;

          case "DLI004":
            this.isTranPrint = true;
            break;
          default:
            break;
        }
      }
    });

    flexGrid.itemFormatter = this.flexGrid_itemFormatter;
    if (this.flexGrid) {
      this.columnPicker.itemsSource = this.flexGrid.columns;
      this.columnPicker.checkedMemberPath = "visible";
      this.columnPicker.displayMemberPath = "header";
      this.columnPicker.lostFocus.addHandler(() => {
        hidePopup(this.columnPicker.hostElement);
      });
      this.columnPicker.formatItem.addHandler((_s, e) => {
        this._enableDragItem(e.item, this._isDragEnabled);
      });
    }

    if (this.flexGrid) {
      this.flexGrid.formatItem.addHandler(
        (s: FlexGrid, e: FormatItemEventArgs) => {
          if (e.panel == s.topLeftCells) {
            e.cell.innerHTML =
              '<span class="column-picker-icon fa fa-gear"></span>';
          }
        }
      );

      // show the column picker when the user clicks the top-left cell
      let ref = this.flexGrid.hostElement.querySelector(".wj-topleft");
      ref.addEventListener("mousedown", (e) => {
        if (hasClass(<Element>e.target, "column-picker-icon")) {
          let host = this.columnPicker.hostElement;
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
    }
  }

  private flexGrid_itemFormatter(
    p: wjcGrid.GridPanel,
    r: number,
    c: number,
    cell: HTMLElement
  ) {
    if (p.cellType === wjcGrid.CellType.Cell) {
      // regular cells
      const cellValue = p.getCellData(r, c, false);
      const binding = p.columns[c].binding;
      var formatValue = p.getCellData(r, c, true);
      const rowData = p.rows[r].dataItem;
      let html = "";

      switch (binding) {
        case "phoneNumber":
          formatValue =
            rowData.phNoFst + "-" + rowData.phNoMdl + "-" + rowData.phNoLst;
          if (formatValue === "--") formatValue = "";
          break;
        case "mobileNumber":
          formatValue =
            rowData.celPhFst + "-" + rowData.celPhMdl + "-" + rowData.celPhLst;
          if (formatValue === "--") formatValue = "";
          break;
        case "rcptDt":
          formatValue = PipeUtil.timestampMin(rowData.rcptDt);
          break;
        // case 'odrStsCd':
        //   formatValue = rowData.odrStsCd;
        //   if (rowData.odrStsCd == 'ODR005') {
        //     html = '<div style="color: blue">' + formatValue + '</div>';
        //   } else {
        //     html = '<div>' + formatValue + '</div>';
        //   }
        //   break;
        default:
          break;
      }

      html = "<div>" + formatValue + "</div>";
      if (cell.innerHTML !== html) {
        cell.innerHTML = html;
      }
    }
  }

  /**
   * 버튼 클릭시 수행
   */
  public click_linkButton(value: string) {
    this.toastr.success(`value : ${value}`, "[click_linkButton]");
  }

  public click_selectRcec(value: number) {
    this.gridFilter.clear();
    this.onSaveStateClick();
    switch (value) {
      case 1:
        this.title = "임대신청현황 - 예약중";
        this.selectRcecComListDash(0);
        break;
      case 2:
        this.title = "임대신청현황 - 오늘 출고예정";
        this.selectRcecListTodayOut(0);
        break;
      case 3:
        this.title = "임대신청현황 - 내일 출고예정";
        this.selectRcecListTomorrowOut(0);
        break;
      case 4:
        this.title = "임대신청현황 - 모레 출고예정";
        this.selectRcecListAfterTomorrowOut(0);
        break;
      case 5:
        this.title = "임대신청현황 - 출고중";
        this.selectRcecListShipping(0);
        break;
      case 6:
        this.title = "임대신청현황 - 오늘 입고예정";
        this.selectRcecListTodayIn(0);
        break;
      case 7:
        this.title = "임대신청현황 - 전체 미출고";
        this.selectRcecListYesterdayNonOut(0);
        break;
      case 8:
        this.title = "임대신청현황 - 전체 미입고";
        this.selectRcecListYesterdayNonIn(0);
        break;
      default:
        this.title = "임대신청현황";
        break;
    }
  }


  /**
   * 조회영역 초기화
   */
  public click_Reset() {
    if (
      this.isBack &&
      StringUtil.isNotEmpty(this.PlatformLocation.getState()["searchVo"])
    ) {
      this.searchVo = JSON.parse(this.PlatformLocation.getState()["searchVo"]);
      this.searchRange = [this.searchVo.searchKeywordFrom, this.searchVo.searchKeywordTo];
      this.dashVo.rentlOffCd = this.searchVo.rentlOffCd;
      this.searchVo.rentlTpCd = this.rentlTpCd;
      this.dashVo.rentlTpCd = this.rentlTpCd;
      this.isBack = false;
      this.gridList = new wjcCore.CollectionView<any>([]);
      this.selectAllListCount();
      switch (this.PlatformLocation.getState()["lastLoad"]) {
        case 0:
          this.click_Search(0);
          break;

        case 1:
          this.selectRcecComListDash(0);
          break;

        case 2:
          this.selectRcecListTodayOut(0);
          break;

        case 3:
          this.selectRcecListTomorrowOut(0);
          break;

        case 4:
          this.selectRcecListAfterTomorrowOut(0);
          break;

        case 5:
          this.selectRcecListShipping(0);
          break;

        case 6:
          this.selectRcecListTodayIn(0);
          break;

        case 7:
          this.selectRcecListYesterdayNonOut(0);
          break;

        case 8:
          this.selectRcecListYesterdayNonIn(0);
          break;
        default:
          break;
      }
    } else {
      this.searchVo = new PotRtmtReceVo();
      try {
        this.searchVo.rentlOffCd = this.cmmLoginService.loginVo.rentlOffCd;
        this.dashVo.rentlOffCd = this.cmmLoginService.loginVo.rentlOffCd;
        this.searchVo.rentlTpCd = this.rentlTpCd;
        this.dashVo.rentlTpCd = this.rentlTpCd;
        this.gridFilter.clear();
        this.gridList = new wjcCore.CollectionView<any>([]);
        this.route.params.subscribe((params) => {
          this.id = params["id"];
          if (this.id === "_new") {
            this.selectRcecComList(0);
          } else {
            switch (this.id) {
              case "0":
                this.click_Search(0);
                break;

              case "1":
                this.selectRcecComListDash(0);
                break;

              case "2":
                this.selectRcecListTodayOut(0);
                break;

              case "3":
                this.selectRcecListTomorrowOut(0);
                break;

              case "4":
                this.selectRcecListAfterTomorrowOut(0);
                break;

              case "5":
                this.selectRcecListShipping(0);
                break;

              case "6":
                this.selectRcecListTodayIn(0);
                break;

              case "7":
                this.selectRcecListYesterdayNonOut(0);
                break;

              case "8":
                this.selectRcecListYesterdayNonIn(0);
                break;
              default:
                break;
            }
          }
        });
      } catch (error) { }
    }
  }
  /**
   * 목록 조회
   */
  public click_Search(rnum: number) {
    this.title = "임대신청현황";
    this.lastLoad = 0;
    const validResult = this.formUtil.formValidMessage(
      this.searchForm,
      this.searchVo
    );
    if (validResult === "true") {
      this.selectRcecComList(rnum);
    } else {
      this.formUtil.modalMessage("warning", validResult, "T_CFRM_RSLT");
    }
  }

  public resetState() {
    let state = document.querySelectorAll("#state");
    for (let index = 0; index < state.length; index++) {
      const element = state[index];
      element.classList.remove("infoHeaderFocus");
    }
  }

  /**
   * 조회 리스트
   */
  public selectRcecComList(rnum: number) {
    this.resetState();
    this.selectAllListCount();
    this.lastLoad = 0;
    this.searchVoBefore = JSON.parse(JSON.stringify(this.searchVo));
    console.log("셀렉트 테스트", this.searchVo)
    console.log("셀렉트 테스트", this.searchVoBefore)
    this.potRtmtReceService.selectRcecList(this.searchVo).subscribe((res) => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        for (let index = 0; index < res.resultList.length; index++) {
          const element = res.resultList[index];
          this.selectedOff = this.searchVo.rentlOffCd;
          element.phoneNumber =
            element.phNoFst + "-" + element.phNoMdl + "-" + element.phNoLst;
          if (element.phoneNumber === "--") element.phoneNumber = "";
          element.mobileNumber =
            element.celPhFst + "-" + element.celPhMdl + "-" + element.celPhLst;
          if (element.mobileNumber === "--") element.mobileNumber = "";
          element.rcptDt = PipeUtil.timestamp(element.rcptDt);
          element.dlvryDtDis = PipeUtil.timestamp(element.dlvryDt);
          element.rcptClsCdDis = this.cmmCodeService.getCode("COM_0092", element.rcptClsCd);
          element.payMethCdDis = this.cmmCodeService.getCode("POT_0071", element.payMethCd);
          element.dlvryTypeDis = this.cmmCodeService.getCode("RTM_0002", element.dlvryType);
          element.odrStsCdDis = this.cmmCodeService.getCode("POT_0078", element.odrStsCd);
          element.rentlOffCdDis = this.cmmCodeService.getCode("POT_0070", element.rentlOffCd);
          element.rentlTpCdDis = this.cmmCodeService.getCode("COM_0101", element.rentlTpCd);
        }
        this.gridList = new wjcCore.CollectionView(res.resultList);
        this.paging.pagingInfo.totalRecordCount = res.resultList.length;
        if (
          this.isScroll &&
          StringUtil.isNotEmpty(this.PlatformLocation.getState()["rnum"])
        ) {
          setTimeout(() => {
            try {
              for (let index = 0; index < res.resultList.length; index++) {
                const element = res.resultList[index];
                if (
                  element.rcptSeq == this.PlatformLocation.getState()["rnum"]
                ) {
                  this.gridList.moveCurrentToPosition(index);
                }
              }
              setTimeout(() => {
                this.onRestoreClick();
              });
            } catch (error) { }
          }, 50);
          this.isScroll = false;
        } else if (rnum > 0) {
          setTimeout(() => {
            for (let index = 0; index < res.resultList.length; index++) {
              const element = res.resultList[index];
              if (element.rcptSeq == rnum) {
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
        // this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.gridList = new wjcCore.CollectionView<any>([]);
        this.paging.init();
      }
      this.gridList.currentPosition = -1; // 목록 select 해제
      this.detlVo = new PotRtmtReceVo(); // Detail 초기화
    });
  }

  /**
   * 조회 리스트 - 대시보드
   */
  public selectRcecComListDash(rnum: number) {
    this.resetState();
    let state = document.querySelectorAll("#state");
    state[0].classList.add("infoHeaderFocus");
    this.selectAllListCount();
    this.lastLoad = 1;
    this.potRtmtReceService
      .selectRcecListReserv(this.dashVo)
      .subscribe((res) => {
        if (ArrayUtil.isNotEmpty(res.resultList)) {
          for (let index = 0; index < res.resultList.length; index++) {
            const element = res.resultList[index];
            element.phoneNumber =
              element.phNoFst + "-" + element.phNoMdl + "-" + element.phNoLst;
            if (element.phoneNumber === "--") element.phoneNumber = "";
            element.mobileNumber =
              element.celPhFst +
              "-" +
              element.celPhMdl +
              "-" +
              element.celPhLst;
            if (element.mobileNumber === "--") element.mobileNumber = "";
            element.rcptDt = PipeUtil.timestamp(element.rcptDt);
            element.dlvryDtDis = PipeUtil.timestamp(element.dlvryDt);
            element.rcptClsCdDis = this.cmmCodeService.getCode("COM_0092", element.rcptClsCd);
            element.payMethCdDis = this.cmmCodeService.getCode("POT_0071", element.payMethCd);
            element.dlvryTypeDis = this.cmmCodeService.getCode("RTM_0002", element.dlvryType);
            element.odrStsCdDis = this.cmmCodeService.getCode("POT_0078", element.odrStsCd);
            element.rentlOffCdDis = this.cmmCodeService.getCode("POT_0070", element.rentlOffCd);
            element.rentlTpCdDis = this.cmmCodeService.getCode("COM_0101", element.rentlTpCd);
          }
          this.gridList = new wjcCore.CollectionView(res.resultList);
          this.paging.pagingInfo.totalRecordCount = res.resultList.length;
          if (
            this.isScroll &&
            StringUtil.isNotEmpty(this.PlatformLocation.getState()["rnum"])
          ) {
            setTimeout(() => {
              try {
                for (let index = 0; index < res.resultList.length; index++) {
                  const element = res.resultList[index];
                  if (
                    element.rcptSeq == this.PlatformLocation.getState()["rnum"]
                  ) {
                    this.gridList.moveCurrentToPosition(index);
                  }
                }
                setTimeout(() => {
                  this.onRestoreClick();
                });
              } catch (error) { }
            }, 50);
            this.isScroll = false;
          } else if (rnum > 0) {
            setTimeout(() => {
              for (let index = 0; index < res.resultList.length; index++) {
                const element = res.resultList[index];
                if (element.rcptSeq == rnum) {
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
          // this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
          this.gridList = new wjcCore.CollectionView<any>([]);
          this.paging.init();
        }
        this.gridList.currentPosition = -1; // 목록 select 해제
        this.detlVo = new PotRtmtReceVo(); // Detail 초기화
      });
  }

  public selectRcecListTodayOut(rnum: number) {
    this.resetState();
    let state = document.querySelectorAll("#state");
    state[1].classList.add("infoHeaderFocus");
    this.selectAllListCount();
    this.lastLoad = 2;

    this.potRtmtReceService
      .selectRcecListTodayOut(this.dashVo)
      .subscribe((res) => {
        if (ArrayUtil.isNotEmpty(res.resultList)) {
          for (let index = 0; index < res.resultList.length; index++) {
            const element = res.resultList[index];
            element.phoneNumber =
              element.phNoFst + "-" + element.phNoMdl + "-" + element.phNoLst;
            if (element.phoneNumber === "--") element.phoneNumber = "";
            element.mobileNumber =
              element.celPhFst +
              "-" +
              element.celPhMdl +
              "-" +
              element.celPhLst;
            if (element.mobileNumber === "--") element.mobileNumber = "";
            element.rcptDt = PipeUtil.timestamp(element.rcptDt);
            element.dlvryDtDis = PipeUtil.timestamp(element.dlvryDt);
            element.rcptClsCdDis = this.cmmCodeService.getCode("COM_0092", element.rcptClsCd);
            element.payMethCdDis = this.cmmCodeService.getCode("POT_0071", element.payMethCd);
            element.dlvryTypeDis = this.cmmCodeService.getCode("RTM_0002", element.dlvryType);
            element.odrStsCdDis = this.cmmCodeService.getCode("POT_0078", element.odrStsCd);
            element.rentlOffCdDis = this.cmmCodeService.getCode("POT_0070", element.rentlOffCd);
            element.rentlTpCdDis = this.cmmCodeService.getCode("COM_0101", element.rentlTpCd);
          }

          this.gridList = new wjcCore.CollectionView(res.resultList);
          // this.gridList.refresh();
          // console.log("dasda", this.gridList.refresh());
          this.paging.pagingInfo.totalRecordCount = res.resultList.length;
          if (
            this.isScroll &&
            StringUtil.isNotEmpty(this.PlatformLocation.getState()["rnum"])
          ) {
            setTimeout(() => {
              try {
                for (let index = 0; index < res.resultList.length; index++) {
                  const element = res.resultList[index];
                  if (
                    element.rcptSeq == this.PlatformLocation.getState()["rnum"]
                  ) {
                    this.gridList.moveCurrentToPosition(index);
                  }
                }
                setTimeout(() => {
                  this.onRestoreClick();
                });
              } catch (error) { }
            }, 50);
            this.isScroll = false;
          } else if (rnum > 0) {
            setTimeout(() => {
              for (let index = 0; index < res.resultList.length; index++) {
                const element = res.resultList[index];
                if (element.rcptSeq == rnum) {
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
          // this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
          this.gridList = new wjcCore.CollectionView<any>([]);
          this.paging.init();
        }
        this.gridList.currentPosition = -1; // 목록 select 해제
        this.detlVo = new PotRtmtReceVo(); // Detail 초기화
      });
  }

  public selectRcecListTomorrowOut(rnum: number) {
    this.resetState();
    let state = document.querySelectorAll("#state");
    state[2].classList.add("infoHeaderFocus");
    this.selectAllListCount();
    this.lastLoad = 3;
    this.potRtmtReceService
      .selectRcecListTomorrowOut(this.dashVo)
      .subscribe((res) => {
        if (ArrayUtil.isNotEmpty(res.resultList)) {
          for (let index = 0; index < res.resultList.length; index++) {
            const element = res.resultList[index];
            element.phoneNumber =
              element.phNoFst + "-" + element.phNoMdl + "-" + element.phNoLst;
            if (element.phoneNumber === "--") element.phoneNumber = "";
            element.mobileNumber =
              element.celPhFst +
              "-" +
              element.celPhMdl +
              "-" +
              element.celPhLst;
            if (element.mobileNumber === "--") element.mobileNumber = "";
            element.rcptDt = PipeUtil.timestamp(element.rcptDt);
            element.dlvryDtDis = PipeUtil.timestamp(element.dlvryDt);
            element.rcptClsCdDis = this.cmmCodeService.getCode("COM_0092", element.rcptClsCd);
            element.payMethCdDis = this.cmmCodeService.getCode("POT_0071", element.payMethCd);
            element.dlvryTypeDis = this.cmmCodeService.getCode("RTM_0002", element.dlvryType);
            element.odrStsCdDis = this.cmmCodeService.getCode("POT_0078", element.odrStsCd);
            element.rentlOffCdDis = this.cmmCodeService.getCode("POT_0070", element.rentlOffCd);
            element.rentlTpCdDis = this.cmmCodeService.getCode("COM_0101", element.rentlTpCd);
          }

          this.gridList = new wjcCore.CollectionView(res.resultList);
          this.paging.pagingInfo.totalRecordCount = res.resultList.length;
          if (
            this.isScroll &&
            StringUtil.isNotEmpty(this.PlatformLocation.getState()["rnum"])
          ) {
            setTimeout(() => {
              try {
                for (let index = 0; index < res.resultList.length; index++) {
                  const element = res.resultList[index];
                  if (
                    element.rcptSeq == this.PlatformLocation.getState()["rnum"]
                  ) {
                    this.gridList.moveCurrentToPosition(index);
                  }
                }
                setTimeout(() => {
                  this.onRestoreClick();
                });
              } catch (error) { }
            }, 50);
            this.isScroll = false;
          } else if (rnum > 0) {
            setTimeout(() => {
              for (let index = 0; index < res.resultList.length; index++) {
                const element = res.resultList[index];
                if (element.rcptSeq == rnum) {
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
          // } else {
          //   this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        } else {
          this.gridList = new wjcCore.CollectionView<any>([]);
          this.paging.init();
        }
        this.gridList.currentPosition = -1; // 목록 select 해제
        this.detlVo = new PotRtmtReceVo(); // Detail 초기화
      });
  }

  public selectRcecListAfterTomorrowOut(rnum: number) {
    this.resetState();
    let state = document.querySelectorAll("#state");
    state[3].classList.add("infoHeaderFocus");
    this.selectAllListCount();
    this.lastLoad = 4;
    this.potRtmtReceService
      .selectRcecListAfterTomorrowOut(this.dashVo)
      .subscribe((res) => {
        if (ArrayUtil.isNotEmpty(res.resultList)) {
          for (let index = 0; index < res.resultList.length; index++) {
            const element = res.resultList[index];
            element.phoneNumber =
              element.phNoFst + "-" + element.phNoMdl + "-" + element.phNoLst;
            if (element.phoneNumber === "--") element.phoneNumber = "";
            element.mobileNumber =
              element.celPhFst +
              "-" +
              element.celPhMdl +
              "-" +
              element.celPhLst;
            if (element.mobileNumber === "--") element.mobileNumber = "";
            element.rcptDt = PipeUtil.timestamp(element.rcptDt);
            element.dlvryDtDis = PipeUtil.timestamp(element.dlvryDt);
            element.rcptClsCdDis = this.cmmCodeService.getCode("COM_0092", element.rcptClsCd);
            element.payMethCdDis = this.cmmCodeService.getCode("POT_0071", element.payMethCd);
            element.dlvryTypeDis = this.cmmCodeService.getCode("RTM_0002", element.dlvryType);
            element.odrStsCdDis = this.cmmCodeService.getCode("POT_0078", element.odrStsCd);
            element.rentlOffCdDis = this.cmmCodeService.getCode("POT_0070", element.rentlOffCd);
            element.rentlTpCdDis = this.cmmCodeService.getCode("COM_0101", element.rentlTpCd);
          }
          this.gridList = new wjcCore.CollectionView(res.resultList);
          this.paging.pagingInfo.totalRecordCount = res.resultList.length;
          if (
            this.isScroll &&
            StringUtil.isNotEmpty(this.PlatformLocation.getState()["rnum"])
          ) {
            setTimeout(() => {
              try {
                for (let index = 0; index < res.resultList.length; index++) {
                  const element = res.resultList[index];
                  if (
                    element.rcptSeq == this.PlatformLocation.getState()["rnum"]
                  ) {
                    this.gridList.moveCurrentToPosition(index);
                  }
                }
                setTimeout(() => {
                  this.onRestoreClick();
                });
              } catch (error) { }
            }, 50);
            this.isScroll = false;
          } else if (rnum > 0) {
            setTimeout(() => {
              for (let index = 0; index < res.resultList.length; index++) {
                const element = res.resultList[index];
                if (element.rcptSeq == rnum) {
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
          // this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
          this.gridList = new wjcCore.CollectionView<any>([]);
          this.paging.init();
        }
        this.gridList.currentPosition = -1; // 목록 select 해제
        this.detlVo = new PotRtmtReceVo(); // Detail 초기화
      });
  }

  public selectRcecListShipping(rnum: number) {
    this.resetState();
    let state = document.querySelectorAll("#state");
    state[4].classList.add("infoHeaderFocus");
    this.selectAllListCount();
    this.lastLoad = 5;
    this.potRtmtReceService
      .selectRcecListShipping(this.dashVo)
      .subscribe((res) => {
        if (ArrayUtil.isNotEmpty(res.resultList)) {
          for (let index = 0; index < res.resultList.length; index++) {
            const element = res.resultList[index];
            element.phoneNumber =
              element.phNoFst + "-" + element.phNoMdl + "-" + element.phNoLst;
            if (element.phoneNumber === "--") element.phoneNumber = "";
            element.mobileNumber =
              element.celPhFst +
              "-" +
              element.celPhMdl +
              "-" +
              element.celPhLst;
            if (element.mobileNumber === "--") element.mobileNumber = "";
            element.rcptDt = PipeUtil.timestamp(element.rcptDt);
            element.dlvryDtDis = PipeUtil.timestamp(element.dlvryDt);
            element.rcptClsCdDis = this.cmmCodeService.getCode("COM_0092", element.rcptClsCd);
            element.payMethCdDis = this.cmmCodeService.getCode("POT_0071", element.payMethCd);
            element.dlvryTypeDis = this.cmmCodeService.getCode("RTM_0002", element.dlvryType);
            element.odrStsCdDis = this.cmmCodeService.getCode("POT_0078", element.odrStsCd);
            element.rentlOffCdDis = this.cmmCodeService.getCode("POT_0070", element.rentlOffCd);
            element.rentlTpCdDis = this.cmmCodeService.getCode("COM_0101", element.rentlTpCd);
          }
          this.gridList = new wjcCore.CollectionView(res.resultList);
          this.paging.pagingInfo.totalRecordCount = res.resultList.length;
          if (
            this.isScroll &&
            StringUtil.isNotEmpty(this.PlatformLocation.getState()["rnum"])
          ) {
            setTimeout(() => {
              try {
                for (let index = 0; index < res.resultList.length; index++) {
                  const element = res.resultList[index];
                  if (
                    element.rcptSeq == this.PlatformLocation.getState()["rnum"]
                  ) {
                    this.gridList.moveCurrentToPosition(index);
                  }
                }
                setTimeout(() => {
                  this.onRestoreClick();
                });
              } catch (error) { }
            }, 50);
            this.isScroll = false;
          } else if (rnum > 0) {
            setTimeout(() => {
              for (let index = 0; index < res.resultList.length; index++) {
                const element = res.resultList[index];
                if (element.rcptSeq == rnum) {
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
          // this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
          this.gridList = new wjcCore.CollectionView<any>([]);
          this.paging.init();
        }
        this.gridList.currentPosition = -1; // 목록 select 해제
        this.detlVo = new PotRtmtReceVo(); // Detail 초기화
      });
  }

  public selectRcecListTodayIn(rnum: number) {
    this.resetState();
    let state = document.querySelectorAll("#state");
    state[5].classList.add("infoHeaderFocus");
    this.selectAllListCount();
    this.lastLoad = 6;
    this.potRtmtReceService
      .selectRcecListTodayIn(this.dashVo)
      .subscribe((res) => {
        if (ArrayUtil.isNotEmpty(res.resultList)) {
          for (let index = 0; index < res.resultList.length; index++) {
            const element = res.resultList[index];
            element.phoneNumber =
              element.phNoFst + "-" + element.phNoMdl + "-" + element.phNoLst;
            if (element.phoneNumber === "--") element.phoneNumber = "";
            element.mobileNumber =
              element.celPhFst +
              "-" +
              element.celPhMdl +
              "-" +
              element.celPhLst;
            if (element.mobileNumber === "--") element.mobileNumber = "";
            element.rcptDt = PipeUtil.timestamp(element.rcptDt);
            element.dlvryDtDis = PipeUtil.timestamp(element.dlvryDt);
            element.rcptClsCdDis = this.cmmCodeService.getCode("COM_0092", element.rcptClsCd);
            element.payMethCdDis = this.cmmCodeService.getCode("POT_0071", element.payMethCd);
            element.dlvryTypeDis = this.cmmCodeService.getCode("RTM_0002", element.dlvryType);
            element.odrStsCdDis = this.cmmCodeService.getCode("POT_0078", element.odrStsCd);
            element.rentlOffCdDis = this.cmmCodeService.getCode("POT_0070", element.rentlOffCd);
            element.rentlTpCdDis = this.cmmCodeService.getCode("COM_0101", element.rentlTpCd);
          }
          this.gridList = new wjcCore.CollectionView(res.resultList);
          this.paging.pagingInfo.totalRecordCount = res.resultList.length;
          if (
            this.isScroll &&
            StringUtil.isNotEmpty(this.PlatformLocation.getState()["rnum"])
          ) {
            setTimeout(() => {
              try {
                for (let index = 0; index < res.resultList.length; index++) {
                  const element = res.resultList[index];
                  if (
                    element.rcptSeq == this.PlatformLocation.getState()["rnum"]
                  ) {
                    this.gridList.moveCurrentToPosition(index);
                  }
                }
                setTimeout(() => {
                  this.onRestoreClick();
                });
              } catch (error) { }
            }, 50);
            this.isScroll = false;
          } else if (rnum > 0) {
            setTimeout(() => {
              for (let index = 0; index < res.resultList.length; index++) {
                const element = res.resultList[index];
                if (element.rcptSeq == rnum) {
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
          // this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
          this.gridList = new wjcCore.CollectionView<any>([]);
          this.paging.init();
        }
        this.gridList.currentPosition = -1; // 목록 select 해제
        this.detlVo = new PotRtmtReceVo(); // Detail 초기화
      });
  }

  public selectRcecListYesterdayNonOut(rnum: number) {
    this.resetState();
    let state = document.querySelectorAll("#state");
    state[6].classList.add("infoHeaderFocus");
    this.selectAllListCount();
    this.lastLoad = 7;
    this.potRtmtReceService
      .selectRcecListYesterdayNonOut(this.dashVo)
      .subscribe((res) => {
        if (ArrayUtil.isNotEmpty(res.resultList)) {
          for (let index = 0; index < res.resultList.length; index++) {
            const element = res.resultList[index];
            element.phoneNumber =
              element.phNoFst + "-" + element.phNoMdl + "-" + element.phNoLst;
            if (element.phoneNumber === "--") element.phoneNumber = "";
            element.mobileNumber =
              element.celPhFst +
              "-" +
              element.celPhMdl +
              "-" +
              element.celPhLst;
            if (element.mobileNumber === "--") element.mobileNumber = "";
            element.rcptDt = PipeUtil.timestamp(element.rcptDt);
            element.dlvryDtDis = PipeUtil.timestamp(element.dlvryDt);
            element.rcptClsCdDis = this.cmmCodeService.getCode("COM_0092", element.rcptClsCd);
            element.payMethCdDis = this.cmmCodeService.getCode("POT_0071", element.payMethCd);
            element.dlvryTypeDis = this.cmmCodeService.getCode("RTM_0002", element.dlvryType);
            element.odrStsCdDis = this.cmmCodeService.getCode("POT_0078", element.odrStsCd);
            element.rentlOffCdDis = this.cmmCodeService.getCode("POT_0070", element.rentlOffCd);
            element.rentlTpCdDis = this.cmmCodeService.getCode("COM_0101", element.rentlTpCd);
          }
          this.gridList = new wjcCore.CollectionView(res.resultList);
          this.paging.pagingInfo.totalRecordCount = res.resultList.length;
          if (
            this.isScroll &&
            StringUtil.isNotEmpty(this.PlatformLocation.getState()["rnum"])
          ) {
            setTimeout(() => {
              try {
                for (let index = 0; index < res.resultList.length; index++) {
                  const element = res.resultList[index];
                  if (
                    element.rcptSeq == this.PlatformLocation.getState()["rnum"]
                  ) {
                    this.gridList.moveCurrentToPosition(index);
                  }
                }
                setTimeout(() => {
                  this.onRestoreClick();
                });
              } catch (error) { }
            }, 50);
            this.isScroll = false;
          } else if (rnum > 0) {
            setTimeout(() => {
              for (let index = 0; index < res.resultList.length; index++) {
                const element = res.resultList[index];
                if (element.rcptSeq == rnum) {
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
          // this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
          this.gridList = new wjcCore.CollectionView<any>([]);
          this.paging.init();
        }
        this.gridList.currentPosition = -1; // 목록 select 해제
        this.detlVo = new PotRtmtReceVo(); // Detail 초기화
      });
  }

  public selectRcecListYesterdayNonIn(rnum: number) {
    this.resetState();
    let state = document.querySelectorAll("#state");
    state[7].classList.add("infoHeaderFocus");
    this.selectAllListCount();
    this.lastLoad = 8;
    this.potRtmtReceService
      .selectRcecListYesterdayNonIn(this.dashVo)
      .subscribe((res) => {
        if (ArrayUtil.isNotEmpty(res.resultList)) {
          for (let index = 0; index < res.resultList.length; index++) {
            const element = res.resultList[index];
            element.phoneNumber =
              element.phNoFst + "-" + element.phNoMdl + "-" + element.phNoLst;
            if (element.phoneNumber === "--") element.phoneNumber = "";
            element.mobileNumber =
              element.celPhFst +
              "-" +
              element.celPhMdl +
              "-" +
              element.celPhLst;
            if (element.mobileNumber === "--") element.mobileNumber = "";
            element.rcptDt = PipeUtil.timestamp(element.rcptDt);
            element.dlvryDtDis = PipeUtil.timestamp(element.dlvryDt);
            element.rcptClsCdDis = this.cmmCodeService.getCode("COM_0092", element.rcptClsCd);
            element.payMethCdDis = this.cmmCodeService.getCode("POT_0071", element.payMethCd);
            element.dlvryTypeDis = this.cmmCodeService.getCode("RTM_0002", element.dlvryType);
            element.odrStsCdDis = this.cmmCodeService.getCode("POT_0078", element.odrStsCd);
            element.rentlOffCdDis = this.cmmCodeService.getCode("POT_0070", element.rentlOffCd);
            element.rentlTpCdDis = this.cmmCodeService.getCode("COM_0101", element.rentlTpCd);
          }
          this.gridList = new wjcCore.CollectionView(res.resultList);
          this.paging.pagingInfo.totalRecordCount = res.resultList.length;
          if (
            this.isScroll &&
            StringUtil.isNotEmpty(this.PlatformLocation.getState()["rnum"])
          ) {
            setTimeout(() => {
              try {
                for (let index = 0; index < res.resultList.length; index++) {
                  const element = res.resultList[index];
                  if (
                    element.rcptSeq == this.PlatformLocation.getState()["rnum"]
                  ) {
                    this.gridList.moveCurrentToPosition(index);
                  }
                }
                setTimeout(() => {
                  this.onRestoreClick();
                });
              } catch (error) { }
            }, 50);
            this.isScroll = false;
          } else if (rnum > 0) {
            setTimeout(() => {
              for (let index = 0; index < res.resultList.length; index++) {
                const element = res.resultList[index];
                if (element.rcptSeq == rnum) {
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
          // this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
          this.gridList = new wjcCore.CollectionView<any>([]);
          this.paging.init();
        }
        this.gridList.currentPosition = -1; // 목록 select 해제
        this.detlVo = new PotRtmtReceVo(); // Detail 초기화
      });
  }

  public reloadSerch(rnum: number) {
    switch (this.lastLoad) {
      case 0:
        this.click_Search(rnum);
        break;

      case 1:
        this.selectRcecComListDash(rnum);
        break;

      case 2:
        this.selectRcecListTodayOut(rnum);
        break;

      case 3:
        this.selectRcecListTomorrowOut(rnum);
        break;

      case 4:
        this.selectRcecListAfterTomorrowOut(rnum);
        break;

      case 5:
        this.selectRcecListShipping(rnum);
        break;

      case 6:
        this.selectRcecListTodayIn(rnum);
        break;

      case 7:
        this.selectRcecListYesterdayNonOut(rnum);
        break;

      case 8:
        this.selectRcecListYesterdayNonIn(rnum);
        break;
      default:
        break;
    }
  }
  /**
   * 신규 버튼
   */
  public click_New() {
    // this.PlatformLocation.replaceState({ searchVo: JSON.stringify(this.searchVoBefore), rnum: rnum, lastLoad: this.lastLoad }, null, null);
    this.PlatformLocation.replaceState(
      {
        searchVo: JSON.stringify(this.searchVoBefore),
        lastLoad: this.lastLoad,
      },
      null,
      null
    );
    // this.router.navigate(['../../rtmt-rece-mgr-d/d/_new'], { relativeTo: this.route });
    this.router.navigate(["../../../rtmt-rece-mgr-d/d/_new"], {
      relativeTo: this.route,
    });

    // this.PlatformLocation.replaceState({ searchVo: JSON.stringify(this.searchVoBefore) }, null, null);
    // this.router.navigate(['../rtmt-mkr-mgr-d/d/_new'], { relativeTo: this.route });
  }

  /**
   * 등록일자 조회
   */
  public event_changedRange(value: Array<string>) {
    this.searchVo.searchKeywordFrom = value[0];
    this.searchVo.searchKeywordTo = value[1];
  }

  /**
   * Excel 출력: 목록형태로 출력
   */
  public click_exportListGroupExcel(excelExport: CmmExcelExportComponent) {
    const excelLayout = [
      {
        header: "L_RSRV_NO",
        binding: "rcptSeq",
        width: 80,
        align: "center",
        allowDragging: false,
      }, // 예약번호
      { header: "L_ACAP_DT", binding: "rcptDt", width: 150, align: "center" }, // 신청일시
      { header: "L_RCPNT", binding: "rcptUsrId", width: 80, align: "center" }, // 접수자
      { header: "L_REPN_NM", binding: "mbrNm", width: 100, align: "center" }, // 신청자명
      {
        header: "L_BUP_PNUM",
        binding: "phoneNumber",
        width: 100,
        align: "center",
      }, // 전화번호
      {
        header: "L_MOBL_NO",
        binding: "mobileNumber",
        width: 100,
        align: "center",
      }, // 휴대전화번호
      { header: "L_WRKR", binding: "workerNm", width: 80, align: "center" }, // 작업자
      {
        header: "L_RSRV_DT",
        binding: "rentBgnYmd",
        width: 150,
        align: "center",
      }, // 임대시작일
      {
        header: "L_XPIR_DT_01",
        binding: "rentEndYmd",
        width: 150,
        align: "center",
      }, // 임대종료일
      {
        header: "L_FRM_MCHN_NM",
        binding: "mchnDtlNm",
        width: 250,
        align: "center",
      }, // 농기계명
      {
        header: "L_RNTL_FEE",
        binding: "rentlAmtTotal",
        width: 100,
        align: "center",
      }, // 임대금액
      { header: "L_OTSTD_AMT", binding: "payAmt", width: 100, align: "center" }, // 납부금액
      {
        header: "L_PRCS_STTS",
        binding: "odrStsCd",
        width: 80,
        align: "center",
        dataMap: WijmoUtil.buildDataMap("POT_0078"),
      }, // 오더상태
    ];

    excelExport.initialize(excelLayout); // 출력형식 지정
    excelExport.dataList = this.gridList;
    excelExport.fileName =
      this.localeService.translate("T_RENT_STAT") + ".xlsx";
    excelExport.download();
  }

  /**
   * GridList PDF 출력
   */

  public exportPDF_Grid(_flexGrid: WjFlexGrid) {
    const grid = new wjcGrid.FlexGrid("#grid"); // 헤더및 목록
    try {
      const columns = [
        // Detail 목록 설정
        {
          header: this.localeService.translate("L_RSRV_NO"),
          binding: "rcptSeq",
          width: 80,
          align: "center",
          allowDragging: false,
        }, // 예약번호
        {
          header: this.localeService.translate("L_ACAP_DT"),
          binding: "rcptDt",
          width: 150,
          align: "center",
        }, // 신청일시
        {
          header: this.localeService.translate("L_RCPNT"),
          binding: "rcptUsrId",
          width: 80,
          align: "center",
        }, // 접수자
        {
          header: this.localeService.translate("L_REPN_NM"),
          binding: "mbrNm",
          width: 100,
          align: "center",
        }, // 신청자명
        {
          header: this.localeService.translate("L_BUP_PNUM"),
          binding: "phoneNumber",
          width: 100,
          align: "center",
        }, // 전화번호
        {
          header: this.localeService.translate("L_MOBL_NO"),
          binding: "mobileNumber",
          width: 100,
          align: "center",
        }, // 휴대전화번호
        {
          header: this.localeService.translate("L_WRKR"),
          binding: "workerNm",
          width: 80,
          align: "center",
        }, // 작업자
        {
          header: this.localeService.translate("L_RSRV_DT"),
          binding: "rentBgnYmd",
          width: 150,
          align: "center",
        }, // 임대시작일
        {
          header: this.localeService.translate("L_XPIR_DT_01"),
          binding: "rentEndYmd",
          width: 150,
          align: "center",
        }, // 임대종료일
        {
          header: this.localeService.translate("L_FRM_MCHN_NM"),
          binding: "mchnDtlNm",
          width: 250,
          align: "center",
        }, // 농기계명
        {
          header: this.localeService.translate("L_RNTL_FEE"),
          binding: "rentlAmtTotal",
          width: 100,
          align: "right",
        }, // 임대금액
        {
          header: this.localeService.translate("L_OTSTD_AMT"),
          binding: "payAmt",
          width: 100,
          align: "right",
        }, // 납부금액
        {
          header: this.localeService.translate("L_PRCS_STTS"),
          binding: "odrStsCd",
          width: 80,
          align: "center",
          dataMap: WijmoUtil.buildDataMap("POT_0078"),
        }, // 오더상태
      ];
      // const gridTitle = this.localeService.translate('T_MBMT_LIST');

      grid.initialize({
        autoGenerateColumns: false,
        allowMerging: wjcGrid.AllowMerging.All,
        columns: columns,
        headersVisibility: wjcGrid.HeadersVisibility.Column,
        itemsSource: this.gridList, // 조회결과 세팅 및 출력
      });

      // const gridTitle = '[ FlexGrid Title ]';

      wjcGridPdf.FlexGridPdfConverter.export(
        grid,
        this.localeService.translate("T_RENT_STAT") + ".pdf",
        {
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
              sansSerif: true,
            },
          ],
          documentOptions: {
            pageSettings: {
              layout: wjcPdf.PdfPageOrientation.Landscape,
              size: wjcPdf.PdfPageSize.A4,
            },
            header: {
              declarative: {
                // text: gridTitle + '\t&[Page]\\&[Pages]'
                text: "\t&[Page]\\&[Pages]",
              },
            },
            footer: {
              declarative: {
                text: "\t&[Page]\\&[Pages]",
              },
            },
            info: {
              author: "C1",
              title: "PdfDocument sample",
              keywords: "PDF, C1, sample",
              subject: "PdfDocument",
            },
          },
          styles: {
            cellStyle: {
              backgroundColor: "#ffffff",
              borderColor: "#c6c6c6",
              font: {
                family: "malgun",
              },
            },
            altCellStyle: {
              backgroundColor: "#f9f9f9",
            },
            groupCellStyle: {
              backgroundColor: "#dddddd",
            },
            headerCellStyle: {
              backgroundColor: "#eaeaea",
            },
          },
        }
      );
    } finally {
      if (grid) {
        grid.dispose();
      }
    }
  }

  ////////////////////////////////// 그리드 레이아웃 저장 ///////////////////////////////////

  onResetStateClick() {
    window.localStorage.removeItem("rtmt-rece-mgr-gridState-20241021");
    history.go(0);
  }

  onSaveStateClick() {
    var state = {
      columns: this.flexGrid.columnLayout,
      filterDefinition: this.gridFilter.filterDefinition,
      sortDescriptions: this.flexGrid.collectionView.sortDescriptions.map(
        function (sortDesc) {
          return { property: sortDesc.property, ascending: sortDesc.ascending };
        }
      ),
    };

    var mapCols = [];
    this.flexGrid.columns.forEach((col) => {
      if (col.dataMap) {
        mapCols.push({
          binding: col.binding,
          valuePath: col.dataMap.selectedValuePath,
          displayPath: col.dataMap.displayMemberPath,
          mapData: col.dataMap.collectionView.items,
        });
      }
    });

    state["mapCols"] = mapCols;

    localStorage["rtmt-rece-mgr-gridState-20241021"] = JSON.stringify(state);
    // this.formUtil.toastrMessage('info', 'msg.03607', 'T_INFO');
  }

  onmulplStateClick() {
    var view = this.flexGrid.collectionView;
    var sortDescriptions = view.sortDescriptions.map((sortDesc) => {
      return {
        property: sortDesc.property,
        ascending: sortDesc.ascending,
      };
    });

    var state = {
      sortDescriptions: sortDescriptions,
      // 다른 상태 정보가 필요하면 추가
    };

    var mapCols = [];
    this.flexGrid.columns.forEach((col) => {
      if (col.dataMap) {
        mapCols.push({
          binding: col.binding,
          valuePath: col.dataMap.selectedValuePath,
          displayPath: col.dataMap.displayMemberPath,
          mapData: col.dataMap.collectionView.items,
        });
      }
    });

    state["mapCols"] = mapCols;

    localStorage["rtmt-rece-mgr-gridState-20241021"] = JSON.stringify(state);
  }

  ////////////////////////////////// 그리드 레이아웃 불러오기 ///////////////////////////////////

  onRestoreClick() {
    var json = localStorage["rtmt-rece-mgr-gridState-20241021"];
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
      state.mapCols.forEach((map) => {
        var col = this.flexGrid.columns.getColumn(map.binding);
        if (col) {
          col.dataMap = new wjcGrid.DataMap(
            map.mapData,
            map.valuePath,
            map.displayPath
          );
        }
      });

      // let col = this.flexGrid.columns.getColumn("odrStsCdDis");
      // this._updateColumnMap(col);
    }
  }

  // _updateColumnMap(col) {
  //   if (col.dataMap) {
  //     col.dataMap.getDisplayValues = this.getMapUpdateFunction(col.dataMap);
  //   }
  // }

  // getMapUpdateFunction(dMap) {
  //   let fun = (item) => {
  //     if (!item) {
  //       return dMap.collectionView.items.map(
  //         (item) => item[dMap.selectedValuePath]
  //       );
  //     }

  //     let curDisplay = dMap.collectionView.items
  //       .filter((cml) => {
  //         if (cml.key < item.id) {
  //           return true;
  //         }
  //         return false;
  //       })
  //       .map((pz) => pz.name);

  //     return curDisplay;
  //   };
  //   return fun;
  // }

  ////////////////////////////////// 그리드 레이아웃 프리셋에 저장 ///////////////////////////////////
  saveToPreset(presetNumber: number) {
    const state = {
      columns: this.flexGrid.columnLayout,
      filterDefinition: this.gridFilter.filterDefinition,
      sortDescriptions: this.flexGrid.collectionView.sortDescriptions.map(
        (sortDesc) => ({
          property: sortDesc.property,
          ascending: sortDesc.ascending,
        })
      ),
      mapCols: this.flexGrid.columns
        .filter((col) => col.dataMap)
        .map((col) => ({
          binding: col.binding,
          valuePath: col.dataMap.selectedValuePath,
          displayPath: col.dataMap.displayMemberPath,
          mapData: col.dataMap.collectionView.items,
        })),
    };

    localStorage.setItem(`rtmt-rece-mgr-preset-${presetNumber}`, JSON.stringify(state));
  }

  ////////////////////////////////// 프리셋에서 그리드 레이아웃 불러오기 ///////////////////////////////////

  loadFromPreset(presetNumber: number) {
    const json = localStorage.getItem(`rtmt-rece-mgr-preset-${presetNumber}`);
    if (json) {
      const state = JSON.parse(json);

      this.flexGrid.columnLayout = state.columns;
      this.gridFilter.filterDefinition = state.filterDefinition;

      const view = this.flexGrid.collectionView;
      if (view) {
        view.deferUpdate(() => {
          view.sortDescriptions.clear();
          state.sortDescriptions.forEach((sortDesc) => {
            view.sortDescriptions.push(
              new wjcCore.SortDescription(sortDesc.property, sortDesc.ascending)
            );
          });
        });
      }

      state.mapCols.forEach((map) => {
        const col = this.flexGrid.columns.getColumn(map.binding);
        if (col) {
          col.dataMap = new wjcGrid.DataMap(
            map.mapData,
            map.valuePath,
            map.displayPath
          );
        }
      });
    }
  }

  togglePresetEditMode() {
    this.isEditPresetMode = !this.isEditPresetMode;
    this.selectedPresetToSave = null;
  }

  onPresetButtonClick(presetNumber: number) {
    if (this.isEditPresetMode) {
      // 저장
      this.saveToPreset(presetNumber);
      this.isEditPresetMode = false;
      this.selectedPresetToSave = null;
      this.formUtil.toastrMessage("info", "프리셋을 수정하였습니다.", "T_INFO");
    } else {
      // 불러오기
      this.loadFromPreset(presetNumber);
      
      this.onSaveStateClick();
    }
  }

  ////////////////////////////////// 열 선택 시작 ///////////////////////////////////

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
   * 신청 취소 팝업
   */
  public click_cancelPopup() {
    this.selectId = this.flexGrid.selectedRows[0].dataItem.rcptSeq;
    const initParam = {
      dataItem: JSON.parse(
        JSON.stringify(this.flexGrid.selectedRows[0].dataItem)
      ),
    };
    let popupRef: BsModalRef = this.modalService.show(
      RtmtReceCancelPopupComponent,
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

  /**
   * 결제 취소
   */
  public click_payCalcelPopup() {
    this.selectId = this.flexGrid.selectedRows[0].dataItem.rcptSeq;
    this.conVo = JSON.parse(
      JSON.stringify(this.flexGrid.selectedRows[0].dataItem)
    );
    this.conVo.rcptDt = new Date(this.conVo.rcptDt);
    this.formUtil.confirmMessage(
      (confirmResult) => {
        if (confirmResult) {
          this.potRtmtReceService
            .cancelRcecPayCancel(this.conVo)
            .subscribe((res) => {
              if (ObjectUtil.isNotEmpty(res.resultVo)) {
                this.formUtil.toastrMessage("info", "msg.00085", "T_INFO");
              } else {
                this.formUtil.toastrMessage("warning", "msg.01424", "T_WARN");
              }
              this.reloadSerch(this.selectId);
            });
        }
      },
      "msg.03608",
      "T_WARN"
    );
  }

  /**
   * 출고 팝업
   */
  public click_outPopup() {
    this.selectId = this.flexGrid.selectedRows[0].dataItem.rcptSeq;
    const initParam = {
      dataItem: JSON.parse(
        JSON.stringify(this.flexGrid.selectedRows[0].dataItem)
      ),
      prePaid: this.cmmCodeService.getParam("P_PRE_PAID") === "Y",
    };
    let popupRef: BsModalRef = this.modalService.show(
      RtmtReceOutPopupComponent,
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

  /**
   * 운송출고 팝업
   */
  public click_outDelPopup() {
    this.selectId = this.flexGrid.selectedRows[0].dataItem.rcptSeq;
    const initParam = {
      dataItem: JSON.parse(
        JSON.stringify(this.flexGrid.selectedRows[0].dataItem)
      ),
      prePaid: this.cmmCodeService.getParam("P_PRE_PAID") === "Y",
    };
    let popupRef: BsModalRef = this.modalService.show(
      RtmtReceOutDelPopupComponent,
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

  /**
   * 출고 취소
   */
  public click_outCalcelPopup() {
    this.selectId = this.flexGrid.selectedRows[0].dataItem.rcptSeq;
    this.conVo = JSON.parse(
      JSON.stringify(this.flexGrid.selectedRows[0].dataItem)
    );
    this.conVo.rcptDt = new Date(this.conVo.rcptDt);

    this.potRtmtReceService.selectRcptSeq(this.conVo).subscribe((res) => {
      const itemCount = res.resultList.length;

      const processCancellation = (isAll: boolean) => {
        const cancelService = isAll
          ? this.potRtmtReceService.cancelRcecOutCancelAll(this.conVo)
          : this.potRtmtReceService.cancelRcecOutCancel(this.conVo);

        cancelService.subscribe((res) => {
          if (ObjectUtil.isNotEmpty(res.resultVo)) {
            this.formUtil.toastrMessage("info", "msg.00085", "T_INFO");
          } else {
            this.formUtil.toastrMessage("warning", "msg.01424", "T_WARN");
          }
          this.reloadSerch(this.selectId);
        });
      };

      const confirmIndividualCancel = () => {
        this.formUtil.confirmMessage(
          (confirmResult) => {
            if (confirmResult) {
              processCancellation(false);
            }
          },
          "msg.03609",
          "T_WARN"
        );
      };

      if (itemCount > 1) {
        this.formUtil.confirmMessage(
          (confirmResult) => {
            if (confirmResult) {
              processCancellation(true);
            } else {
              confirmIndividualCancel();
            }
          },
          `동일한 일자에 출고한 농기계가 ${itemCount}건 있습니다. 일괄출고취소 하겠습니까?`,
          "T_WARN"
        );
      } else {
        confirmIndividualCancel();
      }
    });
  }

  /**
   * 입고
   */
  public click_inPopup() {
    this.selectId = this.flexGrid.selectedRows[0].dataItem.rcptSeq;
    // cancelRcecIn
    const initParam = {
      dataItem: JSON.parse(
        JSON.stringify(this.flexGrid.selectedRows[0].dataItem)
      ),
    };
    let popupRef: BsModalRef = this.modalService.show(
      RtmtReceInPopupComponent,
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

  /**
   * 운송입고
   */
  public click_inDelPopup() {
    this.selectId = this.flexGrid.selectedRows[0].dataItem.rcptSeq;
    // cancelRcecIn
    const initParam = {
      dataItem: JSON.parse(
        JSON.stringify(this.flexGrid.selectedRows[0].dataItem)
      ),
    };
    let popupRef: BsModalRef = this.modalService.show(
      RtmtReceInDelPopupComponent,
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

  /**
   * 입고취소
   */
  public click_inCalcelPopup() {
    this.selectId = this.flexGrid.selectedRows[0].dataItem.rcptSeq;
    this.conVo = JSON.parse(
      JSON.stringify(this.flexGrid.selectedRows[0].dataItem)
    );
    this.conVo.rcptDt = new Date(this.conVo.rcptDt);

    this.potRtmtReceService.selectRcptSeq(this.conVo).subscribe((res) => {
      const itemCount = res.resultList.length;

      const processCancellation = (isAll: boolean) => {
        const cancelService = isAll
          ? this.potRtmtReceService.cancelRcecInCancelAll(this.conVo)
          : this.potRtmtReceService.cancelRcecInCancel(this.conVo);

        cancelService.subscribe((res) => {
          if (ObjectUtil.isNotEmpty(res.resultVo)) {
            this.formUtil.toastrMessage("info", "msg.00085", "T_INFO");
          } else {
            this.formUtil.toastrMessage("warning", "msg.01424", "T_WARN");
          }
          this.reloadSerch(this.selectId);
        });
      };

      const confirmIndividualCancel = () => {
        this.formUtil.confirmMessage(
          (confirmResult) => {
            if (confirmResult) {
              processCancellation(false);
            }
          },
          "msg.03610",
          "T_WARN"
        );
      };

      if (itemCount > 1) {
        this.formUtil.confirmMessage(
          (confirmResult) => {
            if (confirmResult) {
              processCancellation(true);
            } else {
              confirmIndividualCancel();
            }
          },
          `동일한 일자에 입고한 농기계가 ${itemCount}건 있습니다. 일괄입고취소 하겠습니까?`,
          "T_WARN"
        );
      } else {
        confirmIndividualCancel();
      }
    });
  }

  /**
   * GPS
   */
  public click_gpsPopup() {
    // 1. 현재페이지에 부를때
    // onclick = "location.href='링크 주소'"

    // 1 - 1. 새 창에 열때
    // onclick = "window.open('링크 주소')"

    // 2. 상위 프레임에 부를때
    // onclick = "parent.location.href='링크 주소'"

    // 3. 팝업
    // onclick = "OpenWin_variety('링크url','창이름',width,height,출력좌표X,출력위치Y)"
    // window.open('https://dev.nongcall.com/control/' + this.flexGrid.selectedRows[0].dataItem.nongcallId);
    const initParam = {
      dataItem: JSON.parse(
        JSON.stringify(this.flexGrid.selectedRows[0].dataItem)
      ),
    };
    this.popupRef = this.modalService.show(RtmtReceMapPopupComponent, {
      class: "modal-xlg",
      ignoreBackdropClick: true,
      initialState: initParam,
    });
    const subscription = this.modalService.onHidden.subscribe(
      (_reason: string) => {
        if (this.formUtil.checkClosePopup(this.popupRef)) {
          if (this.popupRef.content.confirm) {
            const outputParam: any = this.popupRef.content.outputParam;
            // this.reloadSerch(this.selectId);
          }
        }
      }
    );

    subscription.unsubscribe();
  }



  public click_maint() {
    const initParam = {
      dataItem: this.cmmLoginService.loginVo.rentlOffCd,
      rentlTpCd: "RTM001",
    };
    let popupRef: BsModalRef = this.modalService.show(
      RtmtReceMaintPopupComponent,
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
    subscription.unsubscribe();
  }

  /**
   * 메모 수정
   */
  public click_mmPopup() {
    this.selectId = this.flexGrid.selectedRows[0].dataItem.rcptSeq;
    const initParam = {
      dataItem: JSON.parse(
        JSON.stringify(this.flexGrid.selectedRows[0].dataItem)
      ),
    };
    let popupRef: BsModalRef = this.modalService.show(
      RtmtReceMmPopupComponent,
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

  /**
   * SMS 발송
   */
  public click_sendSms() {
    let mobileNumber;
    try {
      mobileNumber = this.flexGrid.selectedRows[0].dataItem.mobileNumber;
    } catch (error) {
      mobileNumber = '';
    }
    const initParam = {
      dataItem: mobileNumber,
      rcvrCn: ""
    };
    let popupRef: BsModalRef = this.modalService.show(
      SymtSmsMmPopupComponent,
      { class: "modal-xlg", ignoreBackdropClick: true, initialState: initParam }
    );
    const subscription = this.modalService.onHidden.subscribe(
      (reason: string) => {
        if (this.formUtil.checkClosePopup(this.popupRef)) {
          if (popupRef.content.confirm) {
            subscription.unsubscribe();
          }
        }
      }
    );
  }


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

  public async click_member() {
    this.selectId = this.flexGrid.selectedRows[0].dataItem.rcptSeq;
    const MbmtMemberMgrDComponent =
      await this.comCompImportService.importComponent(
        "MbmtMemberMgrDComponent"
      );
    // 비밀번호 확인 팝업

    // const outputParam: any = this.popupRef.content.outputParam;
    // if (outputParam === 'Y') {

    // }

    const initParam = {
      viewComponent: MbmtMemberMgrDComponent,
      title: "T_MBMVER_DTL",
      headerVisible: false,
      dataParam: {
        callTp: "pop",
        ycgNo: JSON.parse(
          JSON.stringify(this.flexGrid.selectedRows[0].dataItem.ycgNo)
        ),
      },
    };
    this.popupRef = this.modalService.show(CmmViewPopupComponent, {
      class: "modal-xlg",
      initialState: initParam,
    });
    const subscription2 = this.modalService.onHidden.subscribe(
      (_reason: string) => {
        if (this.formUtil.checkClosePopup(this.popupRef)) {
          this.reloadSerch(this.selectId);
          subscription2.unsubscribe();
        }
      }
    );

    // this.selectId = this.flexGrid.selectedRows[0].dataItem.rcptSeq;
    // // cancelRcecIn
    // const initParam = {
    //   dataItem: this.flexGrid.selectedRows[0].dataItem,
    // };
    // this.popupRef = this.modalService.show(MbmtMemberMgrDComponent, { class: 'modal-xlg', ignoreBackdropClick: true, initialState: initParam });
    // const subscription = this.modalService.onHidden.subscribe((reason: string) => {
    //   if (this.formUtil.checkClosePopup(this.popupRef)) {
    //     if (this.popupRef.content.confirm) {
    //       const outputParam: any = this.popupRef.content.outputParam;
    //     };
    //     this.reloadSerch(this.selectId);
    //   };
    //   subscription.unsubscribe();
    // });
  }

  public click_mod() {
    this.detlVo = ObjectUtil.copy(this.gridList.currentItem);
    let rnum = this.gridList.items[this.gridList._idx].rcptSeq;
    this.PlatformLocation.replaceState(
      {
        searchVo: JSON.stringify(this.searchVoBefore),
        rnum: rnum,
        lastLoad: this.lastLoad,
      },
      null,
      null
    );
    this.router.navigate(
      [
        "/pot/rtmt/rece/rtmt-rece-mgr-d/d",
        this.flexGrid.selectedRows[0].dataItem.rcptSeq,
      ],
      { relativeTo: this.route }
    );
  }

  public click_extension() {
    this.detlVo = ObjectUtil.copy(this.gridList.currentItem);
    let rnum = this.gridList.items[this.gridList._idx].rcptSeq;
    this.PlatformLocation.replaceState(
      {
        searchVo: JSON.stringify(this.searchVoBefore),
        rnum: rnum,
        lastLoad: this.lastLoad,
      },
      null,
      null
    );
    this.router.navigate(
      [
        "/pot/rtmt/rece/rtmt-rece-mgr-d/d",
        "ex" + this.flexGrid.selectedRows[0].dataItem.rcptSeq,
      ],
      { relativeTo: this.route }
    );
  }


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

  public click_printPersonalPopup() {
    const selectedRowData = this.flexGrid.selectedRows[0].dataItem;
    this.printService.processAndPrintPersonal(selectedRowData);
  }

  public click_reservePrint1() {
    this.selectId = this.flexGrid.selectedRows[0].dataItem.rcptSeq;
    const initParam = {
      dataItem: JSON.parse(
        JSON.stringify(this.flexGrid.selectedRows[0].dataItem)
      ),
      all: true,
      one: false,
    };
    let popupRef: BsModalRef = this.modalService.show(
      RtmtReceDlvryDtPopupComponent,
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

  public click_ReservePrintOne() {
    this.selectId = this.flexGrid.selectedRows[0].dataItem.rcptSeq;
    const initParam = {
      dataItem: JSON.parse(
        JSON.stringify(this.flexGrid.selectedRows[0].dataItem)
      ),
      all: true,
      one: true,
    };
    let popupRef: BsModalRef = this.modalService.show(
      RtmtReceDlvryDtPopupComponent,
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

  public click_reservePrint2() {
    this.selectId = this.flexGrid.selectedRows[0].dataItem.rcptSeq;
    const initParam = {
      dataItem: JSON.parse(
        JSON.stringify(this.flexGrid.selectedRows[0].dataItem)
      ),
      all: false,
    };
    let popupRef: BsModalRef = this.modalService.show(
      RtmtReceDlvryDtPopupComponent,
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





  public exportExcelTest(_flexGrid: CmmWjFlexGridComponent, _name: string) {

  }

  public exportExcel2(flexGrid: CmmWjFlexGridComponent, name: string) {
    wjcGridXlsx.FlexGridXlsxConverter.saveAsync(
      flexGrid,
      {
        includeColumnHeaders: true,
        includeStyles: true,
        // includeRowHeaders: true,
        formatItem: this._exportFormatItem
        // formatItem: true ? this._exportFormatItem || undefined : null
      },
      name + '.xlsx',
    );
  }

  printDoc() {
    const deltVo = new StatPrintHistoryVo();
    let now = new Date();
    let currentDate = now.toLocaleString();
    const Pname = localStorage.getItem('printuserNm');
    deltVo.printNm = this.title;
    deltVo.prvcYn = 'Y'
    deltVo.printTypeCd = "PRT003";
    deltVo.frstRgsrDttm = now.toISOString();
    this.statPrintHistoryService.insertPrintHis(deltVo).subscribe(res => {
      if (ObjectUtil.isNotEmpty(res.resultVo)) {
        let offName = '';
        const code = this.cmmCodeService.codeList.get("POT_0070");
        code.forEach(item => {
          if (item.item === this.selectedOff) {
            offName = item.itemNm;
          }
        });
        if (offName == "") {
          offName = "전체";
        }
        // create PrintDocument
        let doc = new wjcCore.PrintDocument({
          // title: 'PrintDocument Test',
          copyCss: false // prevent cross-origin issues in jsfiddle ,

        });
        // let printStyles = `
        // <style>
        //     @page {
        //         size: A4 landscape; /* A4 용지, 가로 모드 */
        //     }
        //     body {
        //         writing-mode: horizontal-tb;
        //     }
        // </style>
        // `;

        // // CSS 추가
        // doc.append(printStyles);

        // add CSS explicitly (since we can't use copyCss in jsfiddle)
        doc.append('<link href="https://maxcdn.bootstrapcdn.com/bootstrap/3.3.7/css/bootstrap.min.css" rel="stylesheet">');
        doc.append('<link href="https://cdn.mescius.com/wijmo/5.latest/styles/wijmo.min.css" rel="stylesheet">');
        doc.append('<h1 style="text-align: center; width: 100%;">' + this.title + '</h1>');
        doc.append('<h4 style="text-align: center; width: 100%;">' + offName + '</h4>');
        doc.append('<p>' + `출력일자 : ${currentDate} 출력자 : ${Pname}` + '</p>');
        // add some simple text
        // add a printer-friendly version of a FlexGrid to the document
        let tbl = this._renderTable(this.flexGrid);
        // doc.append(this.flexGrid.hostElement);
        doc.append(tbl);
        // print the document
        setTimeout(() => doc.print(), 200);
        // doc.print();
      }
    });
  }

  // renders grid as a table
  private _renderTable(flex: wjcGrid.FlexGrid) {
    // start table
    let tbl = '<table style="border: 1px solid black; border-collapse:collapse; font-size: small;">';
    // headers
    if (flex.headersVisibility & wjcGrid.HeadersVisibility.Column) {
      tbl += '<thead style="border: 1px solid black;">';
      for (let r = 0; r < flex.columnHeaders.rows.length; r++) {
        tbl += this._renderRow(flex.columnHeaders, r);
      }
      tbl += '</thead>';
    }
    // body
    tbl += '<tbody style="border: 1px solid black;">';
    for (let r = 0; r < flex.rows.length; r++) {
      tbl += this._renderRow(flex.cells, r);
    }
    tbl += '</tbody>';
    // done
    tbl += '</table>';
    return tbl;
  }

  private _renderRow(panel: wjcGrid.GridPanel, r: number) {
    let tr = '',
      row = panel.rows[r];
    if (row.renderSize > 0) {
      tr += '<tr style="border: 1px solid black;">';
      for (let c = 0; c < panel.columns.length; c++) {
        let col = panel.columns[c];
        if (col.renderSize > 0) {
          // get cell style, content
          let style = 'width:' + col.renderSize + 'px;' +
            'text-align:' + col.getAlignment() + ';' +
            'border: 1px solid black;' +
            'padding-right: 6px;';
          let content = panel.getCellData(r, c, true);
          if (!row.isContentHtml && !col.isContentHtml) {
            content = wjcCore.escapeHtml(content);
          }
          // add cell to row
          if (panel.cellType == wjcGrid.CellType.ColumnHeader) {
            // 중앙 정렬 스타일을 강제 적용
            style += 'text-align: center; font-weight: bold;';
            tr += '<th style="' + style + '">' + content + '</th>';
          } else {
            // show boolean values as checkboxes
            let raw = panel.getCellData(r, c, false);
            if (raw === true) {
              content = '&#9745;';
            } else if (raw === false) {
              content = '&#9744;';
            }
            tr += '<td style="' + style + '">' + content + '</td>';
          }
        }
      }
      tr += '</tr>';
    }
    return tr;
  }

  private _getData() {
    // create some random data
    let countries = 'US,Germany,UK,Japan,Italy,Greece'.split(','),
      data = [];
    for (let i = 0; i < 100; i++) {
      data.push({
        id: i,
        country: countries[i % countries.length],
        active: i % 5 != 0,
        downloads: Math.round(Math.random() * 20000),
        sales: Math.random() * 10000,
        expenses: Math.random() * 5000
      });
    }
    return data;
  }





}
