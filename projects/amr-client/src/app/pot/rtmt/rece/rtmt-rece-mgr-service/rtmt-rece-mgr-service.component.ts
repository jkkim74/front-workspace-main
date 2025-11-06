import { PlatformLocation } from '@angular/common';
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
import { ArrayUtil, CmmBase, CmmCodeService, CmmExcelExportComponent, CmmFileService, CmmLocaleService, CmmPagingComponent, CmmPrintBtnComponent, CmmWjFlexGridComponent, ColumnProvider, DateUtil, FormUtil, ObjectUtil, PageHeaderVo, PipeUtil, StringUtil, WijmoUtil } from 'cmm-lib';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';
import { RtClri0103013s01Component } from 'projects/sample/com/print/rt-clri-0103-013s01/rt-clri-0103-013s01.component';
import { RtPotg0201004s01Component } from 'projects/sample/com/print/rt-potg-0201-004s01/rt-potg-0201-004s01.component';
import { RtPoti0401004q01Component } from 'projects/sample/com/print/rt-poti-0401-004q01/rt-poti-0401-004q01.component';
import { LoginUserInfoVo } from '../../../../cmm/model/login-user-info-vo';
import { CmmLoginService } from '../../../../cmm/services/cmm-login.service';
import { PotRtmtReceAllVo } from '../model/pot-rtmt-rece-all-vo';
import { PotRtmtReceVo } from '../model/pot-rtmt-rece-vo';
import { RtmtReceCancelPopupComponent } from '../rtmt-rece-cancel-popup/rtmt-rece-cancel-popup.component';
import { RtmtReceInPopupComponent } from '../rtmt-rece-in-popup/rtmt-rece-in-popup.component';
import { RtmtReceOutPopupComponent } from '../rtmt-rece-out-popup/rtmt-rece-out-popup.component';
import { RtmtRecePayPopupComponent } from '../rtmt-rece-pay-popup/rtmt-rece-pay-popup.component';
import { PotRtmtReceService } from '../service/pot-rtmt-rece.service';
import { RtmtReceMapPopupComponent } from '../rtmt-rece-map-popup/rtmt-rece-map-popup.component';
import { LoginVo } from 'projects/amr-client/src/app/cmm/model/LoginVo';
import { RtmtReceMmPopupComponent } from '../rtmt-rece-mm-popup/rtmt-rece-mm-popup.component';
import { MbmtMemberMgrDComponent } from '../../mbmt/mbmt-member-mgr-d/mbmt-member-mgr-d.component';
import { CmmViewPopupComponent } from 'cmm-lib';
import { ComCompImportService } from 'projects/amr-client/src/app/com/services/com-comp-import.service';
import { RtmtReceMaintPopupComponent } from '../rtmt-rece-maint-popup/rtmt-rece-maint-popup.component';

// import './rtmt-rece-mgr.component.css';

@Injectable()
export class RtmtReceMgrServiceResolveService {

  constructor(
    private comCodeService?: CmmCodeService
  ) { }
  // RTM_0001 교육상태
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return Promise.all([
      this.comCodeService.setComCodeList('POT_0078, POT_0070, COM_0107, POT_0065, COM_0090, POT_0071, COM_0027,COM_0016,POT_0065,COM_0088,POT_0068,COM_0082,COM_0083, POT_0070, COM_0088, POT_0078, RTM_0001, COM_0105, POT_0072, COM_0082, POT_0081')
    ]);
  }
}

// declare var kakao: any;
@Component({
  selector: 'rtmt-rece-mgr-service',
  templateUrl: './rtmt-rece-mgr-service.component.html',
  styleUrls: ['./rtmt-rece-mgr-service.component.css']
})
export class RtmtReceMgrServiceComponent extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;
  id: string;


  public RtPoti0401004q01Component = RtPoti0401004q01Component;
  public RtPotg0201004s01Component = RtPotg0201004s01Component;
  public RtClri0103013s01Component = RtClri0103013s01Component;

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
  public gridList2: wjcCore.CollectionView;
  public gridLayout;


  public loginUserInfoVo: LoginUserInfoVo;
  public isRegist = false; // 등록준비상태
  public detlEdit = false; // 상세영역 수정상태
  public init = true;
  public isPrint = false;

  public isReceCan = false;
  public isPay = false;
  public isPayCan = false;
  public isReceOut = false;
  public isReceOutCan = false;
  public isReceIn = false;
  public isReceInCan = false;
  public isGps = false;
  public isGpsdisabled = false;
  public isMod = false;
  public isUser = false;
  public lastLoad = 0;
  public printParam: any;
  public stateArray = [];t
  public isBack = true;
  public isScroll = true;
  public selectId = 0;
  public snum = 0;
  public popupRef: BsModalRef;
  public allListCount: any;
  public selectdeRcptSeq = '';
  public selectDlvryServiceCount = 0;
  public selectStorServiceCount = 0;
  public selectDlvryServiceId = 0;
  public selectStorServiceId = 0;

  @ViewChild('flexGrid') private flexGrid: CmmWjFlexGridComponent;
  @ViewChild('flexGrid2') private flexGrid2: CmmWjFlexGridComponent;
  @ViewChild('paging') private paging: CmmPagingComponent;
  @ViewChild('columnPicker', { static: true }) columnPicker: ListBox;
  @ViewChild('map') mapEl: ElementRef;

  /** GroupGrid List */
  public groupList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public groupList2: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  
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
    private potRtmtReceService: PotRtmtReceService,
    private PlatformLocation: PlatformLocation,
    private router: Router,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef,
    public elRef: ElementRef,
    private comCompImportService: ComCompImportService,
  ) {
    super(elRef);

    this.cmmLoginService.checkLogin().subscribe(res => {
      if (ObjectUtil.hasNoValue(res) || ObjectUtil.hasNoValue(res.loginVo)) {
        this.loginVo = new LoginVo();
      } else {
        this.loginVo = res.loginVo;
        this.loginUserInfoVo = res.loginUserInfoVo;
      }

      this.cmmLoginService.loginVo = this.loginVo;
      this.cmmLoginService.loginUserInfoVo = this.loginUserInfoVo;

    });

    this.formUtil = new FormUtil(toastr, localeService, modalService);
    // this.PlatformLocation.onPopState(() => {
    //   this.isBack = true;
    //   this.searchVo = JSON.parse(this.PlatformLocation.getState()["searchVo"]);
    // });
  }
  
  
  ngOnInit() {
    this.pageHeader.title = '임대신청현황_정비소';
    this.pageHeader.scrnId = this.scrnId;
    this.searchForm = this.formUtil.getFormGroup(this.searchVo, this.searchVo.searchValid);
  }
  reloadMap() {
    kakao.maps.load(function () {
      // v3가 모두 로드된 후, 이 콜백 함수가 실행됩니다.
    });
  }


  ngAfterViewInit() {
  // this.reloadMap();
  //   this.renderMap(
  //     this.mapEl.nativeElement,
  //     [37.50802, 127.062835],
  //     3
  //   )

    setTimeout(() => {
      this.click_Reset();

    });
    // TODO: 주석 해제 필요
    this.allListCount = setInterval(() => {
      this.click_Reset()
    }, 10000)
  }

  private renderMap(
    mapContainer: HTMLElement,
    coordinate: [number, number],
    level: number
  ) {
    const options = {
      mapContainer: HTMLElement,
      center: new kakao.maps.LatLng(coordinate[0], coordinate[1]), //(O)
      level: level
    }

    const map = new kakao.maps.Map(mapContainer, options)
  }

  override ngOnDestroy(): void {
    clearInterval(this.allListCount);
  }

  public selectAllListCount() {
    this.dashVo.rentlOffCd = this.cmmLoginService.loginVo.rentlOffCd;
    this.potRtmtReceService.selectAllListCount(this.dashVo).subscribe(res => {
      this.PotRtmtReceAllVo.selectRcecList = res.resultList.selectRcecListReserv;
      this.PotRtmtReceAllVo.selectRcecListTodayOut = res.resultList.selectRcecListTodayOut;
      this.PotRtmtReceAllVo.selectRcecListTomorrowOut = res.resultList.selectRcecListTomorrowOut;
      this.PotRtmtReceAllVo.selectRcecListAfterTomorrowOut = res.resultList.selectRcecListAfterTomorrowOut;
      this.PotRtmtReceAllVo.selectRcecListShipping = res.resultList.selectRcecListShipping;
      this.PotRtmtReceAllVo.selectRcecListTodayIn = res.resultList.selectRcecListTodayIn;
      this.PotRtmtReceAllVo.selectRcecListYesterdayNonOut = res.resultList.selectRcecListYesterdayNonOut;
      this.PotRtmtReceAllVo.selectRcecListYesterdayNonIn = res.resultList.selectRcecListYesterdayNonIn;
    });
  }


  /**
   *그리드 초기화
   */
  public event_initGrid(flexGrid: WjFlexGrid) {
    // var s = 'trnStrYmd'.concat('trnEndYmd');
    // this.localeService.translate('L_ID')
    let tooltip = new wjcCore.Tooltip();
    const gridLayout = [
      // { header: this.localeService.translate('L_RSRV_NO'), binding: 'rcptSeq', width: 80, align: 'center', allowDragging: false, },
      // { header: this.localeService.translate('L_ACAP_DT'), binding: 'rcptDt', width: 150, align: 'center' },
      // { header: this.localeService.translate('L_RCPNT'), binding: 'rcptUsrId', width: 70, align: 'center' },
      { header: this.localeService.translate('L_REPN_NM'), binding: 'mbrNm', width: '*', align: 'center' },
      // { header: this.localeService.translate('L_BUP_PNUM'), binding: 'phoneNumber', width: 110, align: 'center' },
      // { header: this.localeService.translate('L_MOBL_NO'), binding: 'mobileNumber', width: 110, align: 'center' },
      // { header: this.localeService.translate('L_WRKR'), binding: 'workerNm', width: '*', align: 'center' },
      // { header: this.localeService.translate('L_STRS_ADDR'), binding: 'roadNoAddr', width: '3*', align: 'left' },
      // { header: this.localeService.translate('L_RSRV_DT'), binding: 'rentBgnYmd', width: 90, align: 'center' },
      // { header: this.localeService.translate('L_XPIR_DT_01'), binding: 'rentEndYmd', width: 90, align: 'center' },
      // { header: this.localeService.translate('임대기간'), binding: 'rentlPerd', width: 80, align: 'center' },
      { header: this.localeService.translate('L_MCHN_DTL'), binding: 'mchnDtlNm', width: '3*', align: 'left' },
      // { header: this.localeService.translate('L_RNTL_FEE'), binding: 'rentlAmtTotal', width: 80, align: 'right' },
      // { header: this.localeService.translate('L_OTSTD_AMT'), binding: 'payAmt', width: 80, align: 'right' },
      { header: this.localeService.translate('메모'), binding: 'rcptMm', width: '2*', align: 'left' },
      // { header: this.localeService.translate('L_PRCS_STTS'), binding: 'odrStsCd', width: 80, align: 'center', dataMap: WijmoUtil.buildDataMap('POT_0078') },
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
    flexGrid.rows.defaultSize = 80;
    this.gridLayout = gridLayout;
    // this.gridFilter = new wjGridFilter.FlexGridFilter(this.flexGrid);

    // flexGrid.itemFormatter = this.flexGrid_itemFormatter;
    flexGrid.formatItem.addHandler((s: wjcGrid.FlexGrid, e: wjcGrid.FormatItemEventArgs) => {
      if (e.panel == s.cells) {
        let item = s.rows[e.row].dataItem,
          binding = s.columns[e.col].binding,
          note = item.userDesc ? item.userDesc : null;
        if (binding === 'mbrNm') {
          wjcCore.toggleClass(e.cell, 'wj-has-notes', note != null);
          if (note != null) {
            tooltip.setTooltip(e.cell, '<b>메모:</b><br/>' + note);
          } else {
            tooltip.setTooltip(e.cell, null);
          }
        }

        // console.log(item.odrStsCd, item.dlayRsnCd);
        let note2 = (item.odrStsCd === 'ODR005' && item.dlayRsnCd != 'SD0000') ? item.dlayRsnCd : null;
        if (binding === 'odrStsCd') {
          wjcCore.toggleClass(e.cell, 'wj-has-notes', note2 != null);
          if (note2 != null) {
            note2 = this.cmmCodeService.getCode('COM_0090', note2);
            tooltip.setTooltip(e.cell, '<b>메모:</b><br/>' + note2);
          } else {
            tooltip.setTooltip(e.cell, null);
          }
          if (item.odrStsCd === 'ODR005') {
            e.cell.style.color = 'blue';
            e.cell.style.fontWeight = 'bold';
          } else {
            e.cell.style.color = '#666';
            e.cell.style.fontWeight = 'initial';
          }

        }
        

        
      }
    });

    flexGrid.selectionChanged.addHandler((s, e) => {
      // this.event_clickWorkGrid();
    });


  }

  public event_initGrid2(flexGrid: WjFlexGrid) {
    // var s = 'trnStrYmd'.concat('trnEndYmd');
    // this.localeService.translate('L_ID')
    let tooltip = new wjcCore.Tooltip();
    const gridLayout = [
      // { header: this.localeService.translate('L_RSRV_NO'), binding: 'rcptSeq', width: 80, align: 'center', allowDragging: false, },
      // { header: this.localeService.translate('L_ACAP_DT'), binding: 'rcptDt', width: 150, align: 'center' },
      // { header: this.localeService.translate('L_RCPNT'), binding: 'rcptUsrId', width: 70, align: 'center' },
      { header: this.localeService.translate('L_REPN_NM'), binding: 'mbrNm', width: '*', align: 'center' },
      // { header: this.localeService.translate('L_BUP_PNUM'), binding: 'phoneNumber', width: 110, align: 'center' },
      // { header: this.localeService.translate('L_MOBL_NO'), binding: 'mobileNumber', width: 110, align: 'center' },
      // { header: this.localeService.translate('L_WRKR'), binding: 'workerNm', width: '*', align: 'center' },
      // { header: this.localeService.translate('L_STRS_ADDR'), binding: 'roadNoAddr', width: '3*', align: 'left' },
      // { header: this.localeService.translate('L_RSRV_DT'), binding: 'rentBgnYmd', width: 90, align: 'center' },
      // { header: this.localeService.translate('L_XPIR_DT_01'), binding: 'rentEndYmd', width: 90, align: 'center' },
      // { header: this.localeService.translate('임대기간'), binding: 'rentlPerd', width: 80, align: 'center' },
      { header: this.localeService.translate('L_MCHN_DTL'), binding: 'mchnDtlNm', width: '3*', align: 'left' },
      // { header: this.localeService.translate('L_RNTL_FEE'), binding: 'rentlAmtTotal', width: 80, align: 'right' },
      // { header: this.localeService.translate('L_OTSTD_AMT'), binding: 'payAmt', width: 80, align: 'right' },
      { header: this.localeService.translate('메모'), binding: 'rcptMm', width: '2*', align: 'left' },
      // { header: this.localeService.translate('L_PRCS_STTS'), binding: 'odrStsCd', width: 80, align: 'center', dataMap: WijmoUtil.buildDataMap('POT_0078') },
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
    flexGrid.rows.defaultSize = 80;
    this.gridLayout = gridLayout;
    // this.gridFilter = new wjGridFilter.FlexGridFilter(this.flexGrid);

    flexGrid.selectionChanged.addHandler((s, e) => {
      // this.event_clickWorkGrid();
    });


  }

  private flexGrid_itemFormatter(p: wjcGrid.GridPanel, r: number, c: number, cell: HTMLElement) {
    if (p.cellType === wjcGrid.CellType.Cell) { // regular cells
      const cellValue = p.getCellData(r, c, false);
      const binding = p.columns[c].binding;
      var formatValue = p.getCellData(r, c, true);
      const rowData = p.rows[r].dataItem;
      let html = '';

      

      switch (binding) {
        case 'phoneNumber':
          formatValue = rowData.phNoFst + '-' + rowData.phNoMdl + '-' + rowData.phNoLst;
          if (formatValue === '--') formatValue = '';
          break;
        case 'mobileNumber':
          formatValue = rowData.celPhFst + '-' + rowData.celPhMdl + '-' + rowData.celPhLst;
          if (formatValue === '--') formatValue = '';
          break;
        case 'rcptDt':
          formatValue = PipeUtil.timestamp(rowData.rcptDt);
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
    console.log(this.PlatformLocation.getState());
    this.selectDlvryService();
    this.selectStorService();



  }

  public selectDlvryService() {
    this.resetState();
    this.selectAllListCount();
    this.lastLoad = 0;
    this.searchVoBefore = JSON.parse(JSON.stringify(this.searchVo));
    this.potRtmtReceService.selectDlvryService(this.searchVo).subscribe(res => {
      console.log(res.resultList);
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        this.selectDlvryServiceCount = res.resultList.length;
        for (let index = 0; index < res.resultList.length; index++) {
          const element = res.resultList[index];
          element.phoneNumber = element.phNoFst + '-' + element.phNoMdl + '-' + element.phNoLst;
          if (element.phoneNumber === '--') element.phoneNumber = '';
          element.mobileNumber = element.celPhFst + '-' + element.celPhMdl + '-' + element.celPhLst;
          if (element.mobileNumber === '--') element.mobileNumber = '';
          element.rcptDt = PipeUtil.timestamp(element.rcptDt);
        }

        this.gridList = new wjcCore.CollectionView(res.resultList);



        setTimeout(() => {
          try {
              for (let index = 0; index < res.resultList.length; index++) {
                const element = res.resultList[index];
                if (element.rcptSeq == this.selectDlvryServiceId) {
                  this.gridList.moveCurrentToPosition(index);
                }
              }
            } catch (error) {
            this.gridList.moveCurrentToPosition(0);
          }
        }, 30);


      } else {
        // this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.selectDlvryServiceCount = 0;
        this.gridList = new wjcCore.CollectionView<any>([]);
      }
      this.detlVo = new PotRtmtReceVo(); // Detail 초기화
    });
  }

  public selectStorService() {
    this.resetState();
    this.selectAllListCount();
    this.lastLoad = 0;
    this.searchVoBefore = JSON.parse(JSON.stringify(this.searchVo));
    this.potRtmtReceService.selectStorService(this.searchVo).subscribe(res => {
      console.log(res.resultList);
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        this.selectStorServiceCount = res.resultList.length;
        for (let index = 0; index < res.resultList.length; index++) {
          const element = res.resultList[index];
          element.phoneNumber = element.phNoFst + '-' + element.phNoMdl + '-' + element.phNoLst;
          if (element.phoneNumber === '--') element.phoneNumber = '';
          element.mobileNumber = element.celPhFst + '-' + element.celPhMdl + '-' + element.celPhLst;
          if (element.mobileNumber === '--') element.mobileNumber = '';
          element.rcptDt = PipeUtil.timestamp(element.rcptDt);
        }

        this.gridList2 = new wjcCore.CollectionView(res.resultList);
        setTimeout(() => {
          try {
            for (let index = 0; index < res.resultList.length; index++) {
              const element = res.resultList[index];
              if (element.rcptSeq == this.selectStorServiceId) {
                this.gridList2.moveCurrentToPosition(index);
              }
            }
          } catch (error) {
            this.gridList2.moveCurrentToPosition(0);
          }
        }, 30);

      } else {
        // this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.selectStorServiceCount = 0;
        this.gridList2 = new wjcCore.CollectionView<any>([]);
      }
      this.detlVo = new PotRtmtReceVo(); // Detail 초기화
    });
  }



  public selectDlvryServicePop() {
    this.selectDlvryServiceId = this.flexGrid.selectedRows[0].dataItem.rcptSeq;
    console.log(this.selectDlvryServiceId);
  }


  public selectStorServicePop() {
    this.selectStorServiceId = this.flexGrid2.selectedRows[0].dataItem.rcptSeq;
  }

  public click_selectDlvryServicePop() {
    // this.selectDlvryServiceId = this.flexGrid.selectedRows[0].dataItem.rcptSeq;
    this.conVo = new PotRtmtReceVo();
    this.conVo.rcptSeq = this.flexGrid.selectedRows[0].dataItem.rcptSeq;
    this.potRtmtReceService.updateDlvryService(this.conVo).subscribe(res => {
      this.formUtil.toastrMessage('info', '출고완료되었습니다.', 'T_INFO');
      this.click_Reset();
    });
  }

  public click_selectStorServicePop() {
    // this.selectDlvryServiceId = this.flexGrid2.selectedRows[0].dataItem.rcptSeq;
    this.conVo = new PotRtmtReceVo();
    this.conVo.rcptSeq = this.flexGrid2.selectedRows[0].dataItem.rcptSeq;
    this.potRtmtReceService.updateStorService(this.conVo).subscribe(res => {
      this.formUtil.toastrMessage('info', '입고완료되었습니다.', 'T_INFO');
      this.click_Reset();
    });
  }


  /**
   * 목록 조회
   */
  public click_Search(rnum: number) {
    this.lastLoad = 0;
    const validResult = this.formUtil.formValidMessage(this.searchForm, this.searchVo);
    if (validResult === 'true') {
      this.selectRcecComList(rnum);
    } else {
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  public resetState() {
    let state = document.querySelectorAll('#state');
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
    console.log("selectRcecComList");
    this.lastLoad = 0;
    this.searchVoBefore = JSON.parse(JSON.stringify(this.searchVo));
    this.potRtmtReceService.selectRcecList(this.searchVo).subscribe(res => {
      console.log(res.resultList);
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        for (let index = 0; index < res.resultList.length; index++) {
          const element = res.resultList[index];
          element.phoneNumber = element.phNoFst + '-' + element.phNoMdl + '-' + element.phNoLst;
          if (element.phoneNumber === '--') element.phoneNumber = '';
          element.mobileNumber = element.celPhFst + '-' + element.celPhMdl + '-' + element.celPhLst;
          if (element.mobileNumber === '--') element.mobileNumber = '';
          element.rcptDt = PipeUtil.timestamp(element.rcptDt);
        }

        this.gridList = new wjcCore.CollectionView(res.resultList);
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
    let state = document.querySelectorAll('#state');
    state[0].classList.add('infoHeaderFocus');
    this.selectAllListCount();
    this.lastLoad = 1;
    this.potRtmtReceService.selectRcecListReserv(this.dashVo).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        this.selectStorServiceCount = res.resultList.length;
        for (let index = 0; index < res.resultList.length; index++) {
          const element = res.resultList[index];
          element.phoneNumber = element.phNoFst + '-' + element.phNoMdl + '-' + element.phNoLst;
          if (element.phoneNumber === '--') element.phoneNumber = '';
          element.mobileNumber = element.celPhFst + '-' + element.celPhMdl + '-' + element.celPhLst;
          if (element.mobileNumber === '--') element.mobileNumber = '';
          element.rcptDt = PipeUtil.timestamp(element.rcptDt);
        }

        this.gridList = new wjcCore.CollectionView(res.resultList);
        this.paging.pagingInfo.totalRecordCount = res.resultList.length;
        if (this.isScroll && StringUtil.isNotEmpty(this.PlatformLocation.getState()["rnum"])) {
          setTimeout(() => {
            try {
              for (let index = 0; index < res.resultList.length; index++) {
                const element = res.resultList[index];
                if (element.rcptSeq == this.PlatformLocation.getState()["rnum"]) {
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
    let state = document.querySelectorAll('#state');
    state[1].classList.add('infoHeaderFocus');
    this.selectAllListCount();
    this.lastLoad = 2;
    this.potRtmtReceService.selectRcecListTodayOut(this.dashVo).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        for (let index = 0; index < res.resultList.length; index++) {
          const element = res.resultList[index];
          element.phoneNumber = element.phNoFst + '-' + element.phNoMdl + '-' + element.phNoLst;
          if (element.phoneNumber === '--') element.phoneNumber = '';
          element.mobileNumber = element.celPhFst + '-' + element.celPhMdl + '-' + element.celPhLst;
          if (element.mobileNumber === '--') element.mobileNumber = '';
          element.rcptDt = PipeUtil.timestamp(element.rcptDt);
        }
        this.gridList = new wjcCore.CollectionView(res.resultList);
        this.paging.pagingInfo.totalRecordCount = res.resultList.length;
        if (this.isScroll && StringUtil.isNotEmpty(this.PlatformLocation.getState()["rnum"])) {
          setTimeout(() => {
            try {
              for (let index = 0; index < res.resultList.length; index++) {
                const element = res.resultList[index];
                if (element.rcptSeq == this.PlatformLocation.getState()["rnum"]) {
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
    let state = document.querySelectorAll('#state');
    state[2].classList.add('infoHeaderFocus');
    this.selectAllListCount();
    this.lastLoad = 3;
    this.potRtmtReceService.selectRcecListTomorrowOut(this.dashVo).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        for (let index = 0; index < res.resultList.length; index++) {
          const element = res.resultList[index];
          element.phoneNumber = element.phNoFst + '-' + element.phNoMdl + '-' + element.phNoLst;
          if (element.phoneNumber === '--') element.phoneNumber = '';
          element.mobileNumber = element.celPhFst + '-' + element.celPhMdl + '-' + element.celPhLst;
          if (element.mobileNumber === '--') element.mobileNumber = '';
          element.rcptDt = PipeUtil.timestamp(element.rcptDt);
        }
        this.gridList = new wjcCore.CollectionView(res.resultList);
        this.paging.pagingInfo.totalRecordCount = res.resultList.length;
        if (this.isScroll && StringUtil.isNotEmpty(this.PlatformLocation.getState()["rnum"])) {
          setTimeout(() => {
            try {
              for (let index = 0; index < res.resultList.length; index++) {
                const element = res.resultList[index];
                if (element.rcptSeq == this.PlatformLocation.getState()["rnum"]) {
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
    let state = document.querySelectorAll('#state');
    state[3].classList.add('infoHeaderFocus');
    this.selectAllListCount();
    this.lastLoad = 4;
    this.potRtmtReceService.selectRcecListAfterTomorrowOut(this.dashVo).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        for (let index = 0; index < res.resultList.length; index++) {
          const element = res.resultList[index];
          element.phoneNumber = element.phNoFst + '-' + element.phNoMdl + '-' + element.phNoLst;
          if (element.phoneNumber === '--') element.phoneNumber = '';
          element.mobileNumber = element.celPhFst + '-' + element.celPhMdl + '-' + element.celPhLst;
          if (element.mobileNumber === '--') element.mobileNumber = '';
          element.rcptDt = PipeUtil.timestamp(element.rcptDt);
        }
        this.gridList = new wjcCore.CollectionView(res.resultList);
        this.paging.pagingInfo.totalRecordCount = res.resultList.length;
        if (this.isScroll && StringUtil.isNotEmpty(this.PlatformLocation.getState()["rnum"])) {
          setTimeout(() => {
            try {
              for (let index = 0; index < res.resultList.length; index++) {
                const element = res.resultList[index];
                if (element.rcptSeq == this.PlatformLocation.getState()["rnum"]) {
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
    let state = document.querySelectorAll('#state');
    state[4].classList.add('infoHeaderFocus');
    this.selectAllListCount();
    this.lastLoad = 5;
    this.potRtmtReceService.selectRcecListShipping(this.dashVo).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        for (let index = 0; index < res.resultList.length; index++) {
          const element = res.resultList[index];
          element.phoneNumber = element.phNoFst + '-' + element.phNoMdl + '-' + element.phNoLst;
          if (element.phoneNumber === '--') element.phoneNumber = '';
          element.mobileNumber = element.celPhFst + '-' + element.celPhMdl + '-' + element.celPhLst;
          if (element.mobileNumber === '--') element.mobileNumber = '';
          element.rcptDt = PipeUtil.timestamp(element.rcptDt);
        }
        this.gridList = new wjcCore.CollectionView(res.resultList);
        this.paging.pagingInfo.totalRecordCount = res.resultList.length;
        if (this.isScroll && StringUtil.isNotEmpty(this.PlatformLocation.getState()["rnum"])) {
          setTimeout(() => {
            try {
              for (let index = 0; index < res.resultList.length; index++) {
                const element = res.resultList[index];
                if (element.rcptSeq == this.PlatformLocation.getState()["rnum"]) {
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
    let state = document.querySelectorAll('#state');
    state[5].classList.add('infoHeaderFocus');
    this.selectAllListCount();
    this.lastLoad = 6;
    this.potRtmtReceService.selectRcecListTodayIn(this.dashVo).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        for (let index = 0; index < res.resultList.length; index++) {
          const element = res.resultList[index];
          element.phoneNumber = element.phNoFst + '-' + element.phNoMdl + '-' + element.phNoLst;
          if (element.phoneNumber === '--') element.phoneNumber = '';
          element.mobileNumber = element.celPhFst + '-' + element.celPhMdl + '-' + element.celPhLst;
          if (element.mobileNumber === '--') element.mobileNumber = '';
          element.rcptDt = PipeUtil.timestamp(element.rcptDt);
        }
        this.gridList = new wjcCore.CollectionView(res.resultList);
        this.paging.pagingInfo.totalRecordCount = res.resultList.length;
        if (this.isScroll && StringUtil.isNotEmpty(this.PlatformLocation.getState()["rnum"])) {
          setTimeout(() => {
            try {
              for (let index = 0; index < res.resultList.length; index++) {
                const element = res.resultList[index];
                if (element.rcptSeq == this.PlatformLocation.getState()["rnum"]) {
                  this.gridList.moveCurrentToPosition(index);
                }
              }
              setTimeout(() => {
                this.onRestoreClick();
              })
            } catch (error) {

            }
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
    let state = document.querySelectorAll('#state');
    state[6].classList.add('infoHeaderFocus');
    this.selectAllListCount();
    this.lastLoad = 7;
    this.potRtmtReceService.selectRcecListYesterdayNonOut(this.dashVo).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        for (let index = 0; index < res.resultList.length; index++) {
          const element = res.resultList[index];
          element.phoneNumber = element.phNoFst + '-' + element.phNoMdl + '-' + element.phNoLst;
          if (element.phoneNumber === '--') element.phoneNumber = '';
          element.mobileNumber = element.celPhFst + '-' + element.celPhMdl + '-' + element.celPhLst;
          if (element.mobileNumber === '--') element.mobileNumber = '';
          element.rcptDt = PipeUtil.timestamp(element.rcptDt);
        }
        this.gridList = new wjcCore.CollectionView(res.resultList);
        this.paging.pagingInfo.totalRecordCount = res.resultList.length;
        if (this.isScroll && StringUtil.isNotEmpty(this.PlatformLocation.getState()["rnum"])) {
          setTimeout(() => {
            try {
              for (let index = 0; index < res.resultList.length; index++) {
                const element = res.resultList[index];
                if (element.rcptSeq == this.PlatformLocation.getState()["rnum"]) {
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
    let state = document.querySelectorAll('#state');
    state[7].classList.add('infoHeaderFocus');
    this.selectAllListCount();
    this.lastLoad = 8;
    this.potRtmtReceService.selectRcecListYesterdayNonIn(this.dashVo).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        for (let index = 0; index < res.resultList.length; index++) {
          const element = res.resultList[index];
          element.phoneNumber = element.phNoFst + '-' + element.phNoMdl + '-' + element.phNoLst;
          if (element.phoneNumber === '--') element.phoneNumber = '';
          element.mobileNumber = element.celPhFst + '-' + element.celPhMdl + '-' + element.celPhLst;
          if (element.mobileNumber === '--') element.mobileNumber = '';
          element.rcptDt = PipeUtil.timestamp(element.rcptDt);
        }
        this.gridList = new wjcCore.CollectionView(res.resultList);
        this.paging.pagingInfo.totalRecordCount = res.resultList.length;
        if (this.isScroll && StringUtil.isNotEmpty(this.PlatformLocation.getState()["rnum"])) {
          setTimeout(() => {
            try {
              for (let index = 0; index < res.resultList.length; index++) {
                const element = res.resultList[index];
                if (element.rcptSeq == this.PlatformLocation.getState()["rnum"]) {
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
    console.log("reloadSerch", rnum);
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
    this.PlatformLocation.replaceState({ searchVo: JSON.stringify(this.searchVoBefore), lastLoad: this.lastLoad }, null, null);
    // this.router.navigate(['../../rtmt-rece-mgr-d/d/_new'], { relativeTo: this.route });
    this.router.navigate(['../../../rtmt-rece-mgr-d/d/_new'], { relativeTo: this.route });
    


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
      { header: 'L_RSRV_NO', binding: 'rcptSeq', width: 80, align: 'center', allowDragging: false, }, // 예약번호
      { header: 'L_ACAP_DT', binding: 'rcptDt', width: 150, align: 'center' }, // 신청일시
      { header: 'L_RCPNT', binding: 'rcptUsrId', width: 80, align: 'center' }, // 접수자
      { header: 'L_REPN_NM', binding: 'mbrNm', width: 100, align: 'center' }, // 신청자명
      { header: 'L_BUP_PNUM', binding: 'phoneNumber', width: 100, align: 'center' }, // 전화번호
      { header: 'L_MOBL_NO', binding: 'mobileNumber', width: 100, align: 'center' }, // 휴대전화번호
      { header: 'L_WRKR', binding: 'workerNm', width: 80, align: 'center' }, // 작업자
      { header: 'L_RSRV_DT', binding: 'rentBgnYmd', width: 150, align: 'center' }, // 임대시작일
      { header: 'L_XPIR_DT_01', binding: 'rentEndYmd', width: 150, align: 'center' }, // 임대종료일
      { header: 'L_FRM_MCHN_NM', binding: 'mchnDtlNm', width: 250, align: 'center' }, // 농기계명
      { header: 'L_RNTL_FEE', binding: 'rentlAmtTotal', width: 100, align: 'center' }, // 임대금액
      { header: 'L_OTSTD_AMT', binding: 'payAmt', width: 100, align: 'center' }, // 납부금액
      { header: 'L_PRCS_STTS', binding: 'odrStsCd', width: 80, align: 'center', dataMap: WijmoUtil.buildDataMap('POT_0078') }, // 오더상태
    ];
    // const excelLayout = this.gridLayout;
    excelExport.initialize(excelLayout); // 출력형식 지정
    excelExport.dataList = this.gridList; // 조회결과 세팅 및 출력

    excelExport.fileName = this.localeService.translate('T_RENT_STAT') + '.xlsx';
    excelExport.download();
  }

    /**
 * GridList PDF 출력
 */

  public exportPDF_Grid(flexGrid: WjFlexGrid) {
    const grid = new wjcGrid.FlexGrid('#grid'); // 헤더및 목록
    try {
      const columns = [ // Detail 목록 설정
        { header: this.localeService.translate('L_RSRV_NO'), binding: 'rcptSeq', width: 80, align: 'center', allowDragging: false, }, // 예약번호
        { header: this.localeService.translate('L_ACAP_DT'), binding: 'rcptDt', width: 150, align: 'center' }, // 신청일시
        { header: this.localeService.translate('L_RCPNT'), binding: 'rcptUsrId', width: 80, align: 'center' }, // 접수자
        { header: this.localeService.translate('L_REPN_NM'), binding: 'mbrNm', width: 100, align: 'center' }, // 신청자명
        { header: this.localeService.translate('L_BUP_PNUM'), binding: 'phoneNumber', width: 100, align: 'center' }, // 전화번호
        { header: this.localeService.translate('L_MOBL_NO'), binding: 'mobileNumber', width: 100, align: 'center' }, // 휴대전화번호
        { header: this.localeService.translate('L_WRKR'), binding: 'workerNm', width: 80, align: 'center' }, // 작업자
        { header: this.localeService.translate('L_RSRV_DT'), binding: 'rentBgnYmd', width: 150, align: 'center' }, // 임대시작일
        { header: this.localeService.translate('L_XPIR_DT_01'), binding: 'rentEndYmd', width: 150, align: 'center' }, // 임대종료일
        { header: this.localeService.translate('L_FRM_MCHN_NM'), binding: 'mchnDtlNm', width: 250, align: 'center' }, // 농기계명
        { header: this.localeService.translate('L_RNTL_FEE'), binding: 'rentlAmtTotal', width: 100, align: 'right' }, // 임대금액
        { header: this.localeService.translate('L_OTSTD_AMT'), binding: 'payAmt', width: 100, align: 'right' }, // 납부금액
        { header: this.localeService.translate('L_PRCS_STTS'), binding: 'odrStsCd', width: 80, align: 'center', dataMap: WijmoUtil.buildDataMap('POT_0078') }, // 오더상태
      ];
    // const gridTitle = this.localeService.translate('T_MBMT_LIST');

      grid.initialize({
        autoGenerateColumns: false,
        allowMerging: wjcGrid.AllowMerging.All,
        columns: columns,
        headersVisibility: wjcGrid.HeadersVisibility.Column,
        itemsSource: this.gridList // 조회결과 세팅 및 출력
      });

    // const gridTitle = '[ FlexGrid Title ]';

    wjcGridPdf.FlexGridPdfConverter.export(grid, this.localeService.translate('T_RENT_STAT') + '.pdf', {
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
          sansSerif: true
        }
      ],
      documentOptions: {
        pageSettings: {
          layout: wjcPdf.PdfPageOrientation.Landscape,
          size: wjcPdf.PdfPageSize.A4,
        },
        header: {

          declarative: {
            // text: gridTitle + '\t&[Page]\\&[Pages]'
            text: '\t&[Page]\\&[Pages]',

          }
        },
        footer: {
          declarative: {
            text: '\t&[Page]\\&[Pages]'
          }
        },
        info: {
          author: 'C1',
          title: 'PdfDocument sample',
          keywords: 'PDF, C1, sample',
          subject: 'PdfDocument'
        }
      },
      styles: {
        cellStyle: {
          backgroundColor: '#ffffff',
          borderColor: '#c6c6c6',
          font: {
            family: "malgun"
          }
        },
        altCellStyle: {
          backgroundColor: '#f9f9f9'
        },
        groupCellStyle: {
          backgroundColor: '#dddddd'
        },
        headerCellStyle: {
          backgroundColor: '#eaeaea'
        }
      }
    });
    } finally {
      if (grid) {
        grid.dispose();
      }
    }
  }

  ////////////////////////////////// 그리드 레이아웃 저장 ///////////////////////////////////

  onResetStateClick() {
    window.localStorage.removeItem('rtmt-rece-mgr-gridState');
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

    localStorage['rtmt-rece-mgr-gridState'] = JSON.stringify(state);
    // this.formUtil.toastrMessage('info', 'msg.03607', 'T_INFO');
  }


  ////////////////////////////////// 그리드 레이아웃 불러오기 ///////////////////////////////////

  onRestoreClick() {
    var json = localStorage['rtmt-rece-mgr-gridState'];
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

      let col = this.flexGrid.columns.getColumn('odrStsCd');
      this._updateColumnMap(col);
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






  /**
   * 신청 취소 팝업
   */
  public click_cancelPopup() {
    this.selectId = this.flexGrid.selectedRows[0].dataItem.rcptSeq;
    const initParam = {
      dataItem: JSON.parse(JSON.stringify(this.flexGrid.selectedRows[0].dataItem)),
    };
    let popupRef: BsModalRef = this.modalService.show(RtmtReceCancelPopupComponent, { class: 'modal-xlg', ignoreBackdropClick: true, initialState: initParam });
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if (this.formUtil.checkClosePopup(this.popupRef)) {
        if (popupRef.content.confirm) {
          this.reloadSerch(this.selectId);
          subscription.unsubscribe();
        };
      }
    });
  };

  /**
   * 결제 팝업
   */
  public click_payPopup() {
    this.selectId = this.flexGrid.selectedRows[0].dataItem.rcptSeq;
    const initParam = {
      dataItem: JSON.parse(JSON.stringify(this.flexGrid.selectedRows[0].dataItem)),
    };
    let popupRef: BsModalRef = this.modalService.show(RtmtRecePayPopupComponent, { class: 'modal-xlg', ignoreBackdropClick: true, initialState: initParam });
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if (this.formUtil.checkClosePopup(this.popupRef)) {
        if (popupRef.content.confirm) {
          this.reloadSerch(this.selectId);
          subscription.unsubscribe();
        };
      }
    });

    subscription.unsubscribe();
  }

  /**
   * 결제 취소
   */
  public click_payCalcelPopup() {
    this.selectId = this.flexGrid.selectedRows[0].dataItem.rcptSeq;
    this.conVo = JSON.parse(JSON.stringify(this.flexGrid.selectedRows[0].dataItem));
    this.conVo.rcptDt = new Date(this.conVo.rcptDt);
    this.formUtil.confirmMessage((confirmResult) => {
      if (confirmResult) {
        this.potRtmtReceService.cancelRcecPayCancel(this.conVo).subscribe(res => {
          if (ObjectUtil.isNotEmpty(res.resultVo)) {
            this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
          } else {
            this.formUtil.toastrMessage('warning', 'msg.01424', 'T_WARN');
          }
          this.reloadSerch(this.selectId);
        });
      }
    }, 'msg.03608', 'T_WARN');
  }

  /**
   * 출고 팝업
   */
  public click_outPopup() {
    this.selectId = this.flexGrid.selectedRows[0].dataItem.rcptSeq;
    const initParam = {
      dataItem: JSON.parse(JSON.stringify(this.flexGrid.selectedRows[0].dataItem)),
    };
    let popupRef: BsModalRef = this.modalService.show(RtmtReceOutPopupComponent, { class: 'modal-xlg', ignoreBackdropClick: true, initialState: initParam });
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if (this.formUtil.checkClosePopup(this.popupRef)) {
        if (popupRef.content.confirm) {
          this.reloadSerch(this.selectId);
          subscription.unsubscribe();
        };
      }
    });
  };

  /**
   * 출고 취소
   */
  public click_outCalcelPopup() {
    this.selectId = this.flexGrid.selectedRows[0].dataItem.rcptSeq;
    this.conVo = JSON.parse(JSON.stringify(this.flexGrid.selectedRows[0].dataItem));
    this.conVo.rcptDt = new Date(this.conVo.rcptDt);
    this.formUtil.confirmMessage((confirmResult) => {
      if (confirmResult) {
        this.potRtmtReceService.cancelRcecOutCancel(this.conVo).subscribe(res => {
          if (ObjectUtil.isNotEmpty(res.resultVo)) {
            this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
          } else {
            this.formUtil.toastrMessage('warning', 'msg.01424', 'T_WARN');
          }
          this.reloadSerch(this.selectId);
        });
      }
    }, 'msg.03609', 'T_WARN');

  }

  /**
   * 입고
   */
  public click_inPopup() {
    this.selectId = this.flexGrid.selectedRows[0].dataItem.rcptSeq;
    // cancelRcecIn
    const initParam = {
      dataItem: JSON.parse(JSON.stringify(this.flexGrid.selectedRows[0].dataItem)),
    };
    let popupRef: BsModalRef = this.modalService.show(RtmtReceInPopupComponent, { class: 'modal-xlg', ignoreBackdropClick: true, initialState: initParam });
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if (this.formUtil.checkClosePopup(this.popupRef)) {
        if (popupRef.content.confirm) {
          this.reloadSerch(this.selectId);
          subscription.unsubscribe();
        };
      }
    });
  }

  /**
   * 입고취소
   */
  public click_inCalcelPopup() {
    this.selectId = this.flexGrid.selectedRows[0].dataItem.rcptSeq;
    // cancelRcecInCancel
    this.conVo = JSON.parse(JSON.stringify(this.flexGrid.selectedRows[0].dataItem));
    this.conVo.rcptDt = new Date(this.conVo.rcptDt);
    this.formUtil.confirmMessage((confirmResult) => {
      if (confirmResult) {
        this.potRtmtReceService.cancelRcecInCancel(this.conVo).subscribe(res => {
          if (ObjectUtil.isNotEmpty(res.resultVo)) {
            this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
          } else {
            this.formUtil.toastrMessage('warning', 'msg.01424', 'T_WARN');
          }
          this.reloadSerch(this.selectId);
        });
      }
    }, 'msg.03610', 'T_WARN');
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
      dataItem: JSON.parse(JSON.stringify(this.flexGrid.selectedRows[0].dataItem)),
    };
    this.popupRef = this.modalService.show(RtmtReceMapPopupComponent, { class: 'modal-xlg', ignoreBackdropClick: true, initialState: initParam });
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if (this.formUtil.checkClosePopup(this.popupRef)) {
        if (this.popupRef.content.confirm) {
          const outputParam: any = this.popupRef.content.outputParam;
          // this.reloadSerch(this.selectId);
        };
      };
    });

    subscription.unsubscribe();

  }

  public click_maint() {
    const initParam = {
      dataItem: this.cmmLoginService.loginVo.rentlOffCd,
    };
    let popupRef: BsModalRef = this.modalService.show(RtmtReceMaintPopupComponent, { class: 'modal-xlg', ignoreBackdropClick: true, initialState: initParam });
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if (this.formUtil.checkClosePopup(this.popupRef)) {
        if (popupRef.content.confirm) {
          this.reloadSerch(this.selectId);
          subscription.unsubscribe();
        };
      }
    });
    subscription.unsubscribe();
  }

  /**
   * 메모 수정
   */
  public click_mmPopup() {
    this.selectId = this.flexGrid.selectedRows[0].dataItem.rcptSeq;
    const initParam = {
      dataItem: JSON.parse(JSON.stringify(this.flexGrid.selectedRows[0].dataItem)),
    };
    let popupRef: BsModalRef = this.modalService.show(RtmtReceMmPopupComponent, { class: 'modal-xlg', ignoreBackdropClick: true, initialState: initParam });
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if (this.formUtil.checkClosePopup(this.popupRef)) {
        if (popupRef.content.confirm) {
          this.reloadSerch(this.selectId);
          subscription.unsubscribe();
        };
      }
    });

    // subscription.unsubscribe();
  }

  public event_clickGrid(e: MouseEvent) {
    const ht: wjcGrid.HitTestInfo = this.flexGrid.hitTest(e);
    // console.log('ht=' + ht);
    // console.log('wjcGrid.CellType[ht.cellType]=' + wjcGrid.CellType[ht.cellType]);
    if (wjcGrid.CellType.Cell === ht.cellType) {
      try {
        console.log(this.flexGrid.hitTest(e).col);
        this.click_mmPopup();
        // let item = this.flexGrid.selected;
      } catch (error) {

      }
    }
  }
  public event_clickGrid2(e: MouseEvent) {
    const ht: wjcGrid.HitTestInfo = this.flexGrid.hitTest(e);
    // console.log('ht=' + ht);
    // console.log('wjcGrid.CellType[ht.cellType]=' + wjcGrid.CellType[ht.cellType]);
    if (wjcGrid.CellType.Cell === ht.cellType) {
      try {
        console.log(this.flexGrid.hitTest(e).col);
        this.click_mmPopup();
        // let item = this.flexGrid.selected;
      } catch (error) {

      }
    }
  }
}

