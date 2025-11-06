import { Component, OnInit, AfterViewInit, ViewChild, Injectable, ViewContainerRef, Injector } from '@angular/core';
import { ActivatedRoute, ActivatedRouteSnapshot, Router, RouterStateSnapshot } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';
import { TabsetComponent } from 'ngx-bootstrap/tabs';

// FlexGrid
import * as wjcCore from '@grapecity/wijmo';
import * as wjcChart from '@grapecity/wijmo.chart';
import * as wijmo from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';

import { FormUtil, StringUtil } from 'cmm-lib';
import { ObjectUtil } from 'cmm-lib';
import { ArrayUtil } from 'cmm-lib';
import { DateUtil } from 'cmm-lib';
import { WijmoUtil } from 'cmm-lib';
import { PipeUtil } from 'cmm-lib';

import { CmmShareService } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { MainViewService } from './service/main-view.service';
import { ColumnProvider } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
import { CmmLoginService } from '../../cmm/services/cmm-login.service';
import { CmmPagingComponent } from 'cmm-lib';

import { ItemInf } from 'cmm-lib';
import { LoginUserInfoVo } from '../../cmm/model/login-user-info-vo';
import { PaginationInfoVo } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { ComMainCntVo } from '../model/com-main-cnt-vo';
import { CmmFileService } from 'cmm-lib';
import { FileVo } from 'cmm-lib';
import { CmmFileMultiUploadComponent } from 'cmm-lib';

// 공지사항 Vo, Service
import { ComNtcMtrVo } from '../model/com-ntc-mtr-vo';
import { ComNtcMtrService } from '../services/com-ntc-mtr.service';

// 결재 및 나의할일 Vo, Service
import { ComEmrgMtrQpopupComponent } from 'com-lib';
import { OgaAprvPrcsVo } from '../model/oga-aprv-prcs-vo';
import { PotRtmtNtcMgrVo } from '../../arp/model/pot-rtmt-ntcmgr-vo';
import { PotRtmtNtcMgrService } from '../../arp/service/pot-rtmt-ntcmgr.service';
import { PotPtmtMchnService } from '../../arp/service/pot-ptmt-mchn.service';
import { PotPtmtMchnVo } from '../../arp/model/pot-ptmt-mchn-vo';
import { size } from 'lodash';

@Injectable({
  providedIn: 'root'
})
export class MainViewResolverService {
  constructor(
    private cmmCodeService: CmmCodeService
  ) { }
  /*
  POT_0004: 공지구분
  COM_0016: 여부
  */
  public codeSet = 'POT_0004, COM_0016, COM_0033'; // 공지사항

  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return Promise.all([
      this.cmmCodeService.setComCodeList(this.codeSet)
    ]);
  }
}

@Component({
  selector: 'com-main-view',
  templateUrl: './main-view.component.html',
  styleUrls: ['./main-view.component.css']
})
export class MainViewComponent implements OnInit, AfterViewInit {
  public emrgMtrPopup: Array<any> = new Array<any>();
  public loginUserInfoVo: LoginUserInfoVo;
  public formUtil: FormUtil;

  public ntcAllList: wjcCore.CollectionView = new wjcCore.CollectionView(); // 전체 공지사항
  public ntcIttList: wjcCore.CollectionView = new wjcCore.CollectionView(); // 개별 공지사항
  public ntcVo: ComNtcMtrVo = new ComNtcMtrVo();

  public aprvSearchVo: OgaAprvPrcsVo = new OgaAprvPrcsVo();
  public aprvList: wjcCore.CollectionView = new wjcCore.CollectionView();
  public aprvPrgsList: wjcCore.CollectionView = new wjcCore.CollectionView();
  public aprvRqstList: wjcCore.CollectionView = new wjcCore.CollectionView();

  public ntcDetail = false;
  public aprvDetail = false;
  public todoDetail = false;
  public expChartObj = { enable: true, amtMax: 10000, cntMax: 1000 };
  public impChartObj = { enable: true, amtMax: 10000, cntMax: 1000 };
  public colChartObj = { enable: true, amtMax: 10000, cntMax: 1000 };
  public tooltipContent = '<b>{seriesName}</b><br/> {y}';
  public mainCnt: ComMainCntVo = new ComMainCntVo();

  public chartList: wjcCore.CollectionView;
  public chartStyle_sat = {
    sat_blue: { 'fill': '#6594b2', 'stroke': '#ffffff' },
    sat_green: { 'fill': '#4eb09c', 'stroke': '#ffffff' },
    sat_red: { 'fill': '#d85c5e', 'stroke': '#ffffff' },
    sat_purple: { 'fill': '#8480c2', 'stroke': '#ffffff' },
    sat_yellow: { 'fill': '#8480c2', 'stroke': '#ffffff' },
    sat_orange: { 'fill': '#8480c2', 'stroke': '#ffffff' },
    sat_black: { 'fill': '#8480c2', 'stroke': '#ffffff' }
  };

  public chartStyle_alp = {
    alp_blue: { 'fill': '#86bee2', 'stroke': '#ffffff' },
    alp_green: { 'fill': '#75d8c4', 'stroke': '#ffffff' },
    alp_red: { 'fill': '#f49798', 'stroke': '#ffffff' },
    alp_purple: { 'fill': '#b5b3da', 'stroke': '#ffffff' },
    alp_yellow: { 'fill': '#fde373', 'stroke': '#ffffff' },
    alp_orange: { 'fill': '#f9b067', 'stroke': '#ffffff' },
    alp_black: { 'fill': '#d4d8e3', 'stroke': '#ffffff' }
  };

  public chartStyle_nor = {
    nor_blue: { 'fill': '#3693ce', 'stroke': '#ffffff' },
    nor_green: { 'fill': '#19be9d', 'stroke': '#ffffff' },
    nor_red: { 'fill': '#ed5153', 'stroke': '#ffffff' },
    nor_purple: { 'fill': '#8480c2', 'stroke': '#ffffff' },
    nor_yellow: { 'fill': '#fcd116', 'stroke': '#ffffff' },
    nor_orange: { 'fill': '#f57c01', 'stroke': '#ffffff' },
    nor_black: { 'fill': '#515b75', 'stroke': '#ffffff' }
  };

  public emrgMtrList: Array<ComNtcMtrVo> = new Array<ComNtcMtrVo>();
  public cookieList: Array<ComNtcMtrVo> = new Array<ComNtcMtrVo>();
  public searchVo: PotRtmtNtcMgrVo = new PotRtmtNtcMgrVo();

  /** 외부 컴포넌트를 로딩 하기 위한 변수 선언 */
  private component: any;
  /** 외부 컴포넌트 참조를 위한 변수 선언 */
  public componentRef: any;
  public todoRef: any;

  public chartHeight = 26 * 13 + 2;

  public noticeId_1 = 0;
  public noticeTitle_1 = "";
  public noticeBody_1 = "";
  public noticeTime_1 = "";
  public noticeNew_1 = "";
  public noticeId_2 = 0;
  public noticeTible_2 = "";
  public noticeBody_2 = "";
  public noticeTime_2 = "";
  public noticeNew_2 = "";
  public detlVo: PotPtmtMchnVo = new PotPtmtMchnVo();

  public all = 0;
  public group = 0;

  @ViewChild('tabSet') tabSet: TabsetComponent;
  @ViewChild('ntcAllGrid') private ntcAllGrid: WjFlexGrid;
  @ViewChild('ntcIttGrid') private ntcIttGrid: WjFlexGrid;

  // @ViewChild('expChart') expChart: wjcChart.FlexChart;
  @ViewChild('fileuploader') fileUploader: CmmFileMultiUploadComponent;

  // @Output() componentCallBack: EventEmitter<any> = new EventEmitter();

  /**
   * 서비스는 생성자에서 선언한다.(singletone)
   */
  constructor(
    private toastr: ToastrService, // Simple Message
    private localeService: CmmLocaleService, // 다국어 처리
    private modalService: BsModalService, // 모달 메세지
    private injector: Injector,
    private cmmShareService: CmmShareService,
    private cmmCodeService: CmmCodeService,
    private cmmLoginService: CmmLoginService,
    private potRtmtNtcMgrService: PotRtmtNtcMgrService,
    public cmmFileService: CmmFileService,
    private comNtcMtrService: ComNtcMtrService,
    private router: Router,
    private route: ActivatedRoute,
    private mainViewService: MainViewService,
    private potPtmtMchnService: PotPtmtMchnService,
  ) {
    this.loginUserInfoVo = this.cmmLoginService.loginUserInfoVo;
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  /**
   * 초기값 설정
   */
  ngOnInit() {

    this.ntcDetail = false; // 공지상세
    this.aprvDetail = false; // 결재상세
    this.todoDetail = false; // ToDo상세

    // 첫번째 탭 조회
    // if(this.cmmLoginService.isLogin){
    //   this.comNtcMtrService_selectListNtcAll();
    // }

    // resize chartHeight
    this.chartHeight = this.getChartHeight(560);
    this.cmmShareService.cmmWinSize.subscribe((winSize: any) => {
      this.chartHeight = this.getChartHeight(560);
    });

    this.selectHistoryList(0);
    this.selectNtcMgrPopupListEx();
  }

  /**
   * calculate chartHeight
   */
  public getChartHeight(minusHeight: number): number {
    let rowCnt = Math.ceil((window.innerHeight - minusHeight) / 26);
    if (rowCnt < 7) {
      rowCnt = 7;
    } else if (rowCnt > 13) {
      rowCnt = 13;
    }
    return 26 * rowCnt + 2;
  }

  /**
   * View생성 후 초기데이터 설정
   */
  ngAfterViewInit() {
    // 로그인 F5
    // 로그인 Main 클릭
    const ua = navigator.userAgent;
    this.selectCostEx();
    // if(this.cmmLoginService.isLogin){
    //   this.initMainInfoCnt();
    //   if (!/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile|mobile|CriOS/i.test(ua)){
    //     this.comNtcMtrService_selectListNtcEmrgPopup();
    //   }
    // }else{
    //   const subscription = this.cmmShareService.chgSession.subscribe((session:LoginUserInfoVo) => {
    //     if(this.cmmLoginService.isLogin){
    //       this.initMainInfoCnt();
    //       if (!/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile|mobile|CriOS/i.test(ua)){
    //         this.comNtcMtrService_selectListNtcEmrgPopup();
    //       }
    //       subscription.unsubscribe();
    //     }
    //   });
    // }
    /*
        setTimeout( ()=> {
          this.initial_after_view_event( this.component );
        }, 1000);
        */
  }

  private selectCostEx() {
    // this.paging.init();
    this.potPtmtMchnService.selectMchnCountArpEx(this.detlVo).subscribe(res => {
      if (StringUtil.isNotEmpty(res.resultVo)) {
        this.all = res.resultVo.mchnCount;
        this.group = res.resultVo.mchnGroupCount;
      }
    });
  }


  /**
   * Main 카운트
   */
  private initMainInfoCnt() {
    if (this.cmmLoginService.isLogin) {
      this.loginUserInfoVo = this.cmmLoginService.loginUserInfoVo;
      // Première vue de l'onglet !==첫번째 탭 조회==!
      this.comNtcMtrService_selectListNtcAll();
      // main count interval
      const mainCntVo: ComMainCntVo = new ComMainCntVo();
      mainCntVo.searchKeywordFrom = DateUtil.getToday();
      this.comNtcMtrService.selectMainCnt(mainCntVo).subscribe((res) => {
        const resultVo = res.resultVo as ComMainCntVo;
        this.mainCnt = resultVo;
        this.cmmShareService.mainCntSubj.next(resultVo);
      });
    }
  }

  /**
   * Tab 선택시 이벤트
   * Tab 이동시 wijmo grid를 초기화시켜야 함
   */
  public event_selectTab(tabIndex: number, event: any) {
    if (!event.hasOwnProperty('tabset')) {
      return;
    }
    // 상세영역 숨기기
    this.ntcDetail = false;
    this.aprvDetail = false;
    this.todoDetail = false;
    if (tabIndex === 0) {
      this.ntcAllGrid.invalidate();
      this.comNtcMtrService_selectListNtcAll();
    } else if (tabIndex === 1) {
      this.ntcIttGrid.invalidate();
      this.comNtcMtrService_selectListNtcItt();
    }
  }

  /**
   * 공지사항 목록
   * grid Initialize : 그리드 초기화 
   * 헤더 및 컬럼의 레이아웃을 정의한다.
   */
  public event_initNtcGrid(ntcGrid: WjFlexGrid) {
    const gridHeader = [
      { header: 'L_NO', binding: 'ntcMtrSrno', width: 60, minWidth: 30, align: 'center' }, // 번호
      { header: 'L_NTCN_TP', binding: 'ntcTpCd', width: '*', minWidth: 100, align: 'center', dataMap: WijmoUtil.buildDataMap('POT_0004') }, // 공지사항구분
      { header: 'L_TTLE', binding: 'ntcTtle', width: '2*', minWidth: 100, align: 'left' }, // 제목
      { header: 'L_MDPN', binding: 'mdpnNm', width: '*', minWidth: 100, align: 'left' }, // 작성자
      { header: 'L_MAKE_DTTM', binding: 'makeDttm', width: 140, minWidth: 80, align: 'center' }, // 작성일시
      { header: 'L_INQT_CNT', binding: 'inqtCnt', width: 80, minWidth: 30, align: 'center' } // 조회건수
    ];
    const grid = new ColumnProvider(ntcGrid, gridHeader);
    ntcGrid.itemFormatter = this.ntcGrid_itemFormatter;
  }

  /**
   * 공지사항 그리드 데이터 포멧 변환
   */
  private ntcGrid_itemFormatter(p: wjcGrid.GridPanel, r: number, c: number, cell: HTMLElement) {
    if (p.cellType === wjcGrid.CellType.Cell) { // regular cells
      const cellValue = p.getCellData(r, c, false);
      const formatValue = p.getCellData(r, c, true);
      const rowValue = p.rows[r].dataItem;
      const colValue = p.columns[c].binding;

      switch (colValue) {
        case 'makeDttm':
          cell.textContent = PipeUtil.timestamp(cellValue);
          break;
        default:
          break;
      }

      if (rowValue.emrgNtcYn === 'Y') {
        cell.style.color = 'red';
      }
    }
  }


  /**
   * Grid Timestamp 형변환
   */
  private flexGrid_itemFormatter(p: wjcGrid.GridPanel, r: number, c: number, cell: HTMLElement) {
    if (p.cellType === wjcGrid.CellType.Cell) {
      // timmstamp 형식 변환
      const cellValue = p.getCellData(r, c, false);
      const colValue = p.columns[c].binding;

      switch (colValue) {
        case 'aprvRqstDttm':
          cell.textContent = PipeUtil.timestamp(cellValue);
          break;
        case 'rgsrDttm':
          cell.textContent = PipeUtil.timestamp(cellValue);
          break;
        default:
          break;
      }
    }
  }

  /**
   * 전체 공지 조회
   */
  public comNtcMtrService_selectListNtcAll() {
    const searchVo = new ComNtcMtrVo();
    searchVo.indivYn = 'N'; // 개별여부

    this.comNtcMtrService.selectNtcMtrList(searchVo).subscribe(res => {
      if (res.resultList.length > 0) {
        this.ntcAllList = new wjcCore.CollectionView(res.resultList);
        this.ntcAllList.currentPosition = -1;
      } else {
        this.ntcAllList = new wjcCore.CollectionView<any>([]);
      }
    });
  }

  /**
   * 개별 공지 조회
   */
  public comNtcMtrService_selectListNtcItt() {
    const searchVo = new ComNtcMtrVo();
    searchVo.indivYn = 'Y'; // 개별여부

    this.comNtcMtrService.selectNtcMtrList(searchVo).subscribe(res => {
      if (res.resultList.length > 0) {
        this.ntcIttList = new wjcCore.CollectionView(res.resultList);
        this.ntcIttList.currentPosition = -1;
      } else {
        this.ntcIttList = new wjcCore.CollectionView<any>([]);
      }
    });
  }

  /**
   * 그리드 선택(전체공지)
   */
  public event_selectNtcAll(event: any) {
    if (event.row >= 0) {
      this.ntcDetail = true; // 상세영역 보이기
      this.ntcVo = this.ntcAllList.currentItem;
      this.comNtcMtrService.selectNtcMtr(this.ntcVo).subscribe(res => {
        if (StringUtil.isNotEmpty(res.resultVo)) {
          this.ntcVo = res.resultVo;
          this.selectFileInfo();
        }

      })
    }
  }

  /**
   * 그리드 선택(개별공지)
   */
  public event_selectNtcItt(event: any) {
    if (event.row >= 0) {
      this.ntcDetail = true; // 상세영역 보이기
      this.ntcVo = this.ntcIttList.currentItem;
      this.comNtcMtrService.selectNtcMtr(this.ntcVo).subscribe(res => {
        if (StringUtil.isNotEmpty(res.resultVo)) {
          this.ntcVo = res.resultVo;
          this.selectFileInfo();
        }

      })
    }
  }


  /**
   * main count interval
   */
  public mainNavCntCall() {
    const mainCntVo: ComMainCntVo = new ComMainCntVo();
    mainCntVo.searchKeywordFrom = DateUtil.getToday();
    this.comNtcMtrService.selectMainCnt(mainCntVo).subscribe((res2) => {
      const resultVo = res2.resultVo as ComMainCntVo;
      this.mainCnt = resultVo;
      this.cmmShareService.mainCntSubj.next(resultVo);
    });
  }

  /**
   * chart's more button click event
   */
  public click_moreBtn(chartNm: string, chart: wjcChart.FlexChart, grid: WjFlexGrid, enable: boolean) {
    if (chartNm === 'exp') {
      this.expChartObj.enable = !enable;
    } else if (chartNm === 'imp') {
      this.impChartObj.enable = !enable;
    } else { // chartNm === 'col'
      this.colChartObj.enable = !enable;
    }
    setTimeout(() => {
      if (!enable) {
        chart.invalidate();
      } else {
        grid.invalidate();
      }
    }, 500);
  }

  /**
   * 첨부파일 조회
   */
  private selectFileInfo() {
    const fileList = [];
    if (this.ntcVo.atchFileId !== null && this.ntcVo.atchFileId !== '') {
      this.cmmFileService.selectFiles(this.ntcVo.atchFileId).subscribe(res => {
        const resItems = res.result;
        for (const item of resItems) {
          const fileVo = <FileVo>item;
          fileList.push(fileVo);
        }
        this.fileUploader.setDownloader(fileList);
      });
    } else {
      this.fileUploader.setDownloader(fileList);
    }
  }

  /**
   * select Emergency Notice Popup
   */
  public comNtcMtrService_selectListNtcEmrgPopup() {
    const searchVo = new ComNtcMtrVo();
    this.comNtcMtrService.selectListNtcEmrgPopup(searchVo).subscribe(res => {
      if (res.resultList.length > 0) {
        this.cookieList = res.resultList;
        for (let i = 0; i < this.cookieList.length; i++) {
          if (this.getCookie(this.cookieList[i].ntcMtrSrno) !== 'Y') {
            this.emrgMtrList.push(this.cookieList[i]);
            this.emrgMtrPopup.push(ComEmrgMtrQpopupComponent);
          }
        }
      }
    });
  }

  public closeWithMtrId(mtrId: string) {
    const expireDate = new Date();
    expireDate.setDate(expireDate.getDate() + 1);
    document.cookie = mtrId.substring(6) + '=' + 'Y' + '; path=/; expires=' + expireDate.toUTCString() + ';';
  }

  private getCookie(name: any) {
    const value = document.cookie.match('(^|;) ?' + name + '=([^;]*)(;|$)');
    return value ? value[2] : null;
  }

  private PopupHide() { //팝업창 지우기
    console.log(123);
    $('#popupWrap').hide();
    this.PopupBgDisplay();
  }

  private selectNtcMgrPopupListEx() {
    this.potRtmtNtcMgrService.selectNtcMgrPopupListEx(this.searchVo).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        let cookiedata = document.cookie;
        for (let index = 0; index < res.resultList.length; index++) {
          const element = res.resultList[index];
          let num = element.ntcMtrSrno;
          if (element.atchFileId != "") {
            element.atchFileId = 'data:image/png;base64,' + element.atchFileId;

            if (cookiedata.indexOf("popupWrap_" + num + "=done") < 0) { //쿠키 변경 여부 불러오기

              var nWidth = '850';
              var nHeight = '550';
              var nLeft = 80 + index * 30;
              var nTop = 80 + index * 30;
              console.log(element.atchFileId);
              let html = wijmo.createElement(
                '<aside class="popup" id="popupWrap_' + num + '" style = "height: 200px; display:block; width: 200px; top: ' + nTop + 'px ; left: ' + nLeft + 'px">' +
                '<div class="inner" id = "popup_' + num + '" style="width: min-content; height: min-content; min-width:0px">' +
                '<div class="area" style="width: min-content; height: min-content; background: white; border-style: double;">' +
                '<img class="pop_img" id="img_' + num + '" src="' + element.atchFileId + '" alt = "배너이미지1">' +
                '<button type = "button" id="PopupNoDisplay_' + num + '" style="padding-left: 10px;"> <span>하루동안 보지않기 </span></button>' +
                '<button type="button" id="PopupHide_' + num + '" style="float: right; padding-right: 10px;"> [닫기] </button>' +
                '</div>' +
                '</div>' +
                '<div class="popupbg"  style = "background:gray;"> </div>' +
                '</aside>');

              let app = document.querySelectorAll('#app');
              app[0].appendChild(html);

              const PopupNoDisplay = document.getElementById('PopupNoDisplay_' + num);
              PopupNoDisplay.addEventListener('click', function () {
                let cookie_name = "popupWrap_" + num,
                  value = "done",
                  days = 1;
                var exdate = new Date();
                exdate.setDate(exdate.getDate() + days);
                // 설정 일수만큼 현재시간에 만료값으로 지정

                var cookie_value = escape(value) + ((days == null) ? '' : '; expires=' + exdate.toUTCString());
                document.cookie = cookie_name + '=' + cookie_value;
                $('#popupWrap_' + num).hide();
              })

              const PopupHide = document.getElementById('PopupHide_' + num);
              PopupHide.addEventListener('click', function () {
                $('#popupWrap_' + num).hide();
              })

              $('#popupWrap').show();


              const img = document.getElementById('img_' + num);
              let router = this.router;
              img.addEventListener('click', function () {
                let routerLink = '/arp/notice/d/' + num;
                router.navigate([routerLink]);
              });



            }
            else {
            }



          } else {
            element.atchFileId = '';
          }
        }
      }
    });
  }

  private PopupNoDisplay_1() {
    this.setCookie("popupWrap", "done", 1); //쿠키값 변경
    this.PopupHide();
  }



  private PopupBgDisplay() {	//팝업창이 없어진 경우 배경(popupbg) 지우기
    let cookiedata1 = document.cookie;
    if (cookiedata1.indexOf("popupWrap=done") > 0) {
      $("#popupWrap").hide();
    }
  }

  public setCookie(cookie_name, value, days) {
    var exdate = new Date();
    exdate.setDate(exdate.getDate() + days);
    // 설정 일수만큼 현재시간에 만료값으로 지정

    var cookie_value = escape(value) + ((days == null) ? '' : '; expires=' + exdate.toUTCString());
    document.cookie = cookie_name + '=' + cookie_value;
  }


  private getPopOptions = function (width, height) {
    var rtnVal;
    var nWidth = width;
    var nHeight = height;
    var curX = window.screenLeft;
    var curY = window.screenTop;
    var curWidth = document.body.clientWidth;
    var curHeight = document.body.clientHeight;

    if (curY < 0) curY = 0;

    var nLeft = curX + (curWidth / 2) - (nWidth / 2);
    var nTop = curY + (curHeight / 2) - (nHeight / 2);

    var strOption = '';
    strOption += 'left=' + nLeft + ',';
    strOption += 'top=' + nTop + ',';
    strOption += 'width=' + nWidth + ',';
    strOption += 'height=' + nHeight + ',';
    strOption += 'toolbar=no, status=no, menubar=no, resizable=yes, location=no scrollbars=yes';

    rtnVal = strOption;
    return rtnVal;
  }

  private getPopOptions2(width, height, num) {

    var rtnVal;

    var nWidth = width;
    var nHeight = height;
    var nLeft = num * 30;
    var nTop = num * 30;

    var strOption = '';
    strOption += 'left=' + nLeft + ',';
    strOption += 'top=' + nTop + ',';
    strOption += 'width=' + nWidth + ',';
    strOption += 'height=' + nHeight + ',';
    strOption += 'toolbar=no, status=no, menubar=no, resizable=yes, location=no scrollbars=yes';

    rtnVal = strOption;
    return rtnVal;
  }

  private selectHistoryList(pageIndex: number) {
    this.searchVo.recordCountPerPage = 2;
    this.searchVo.pageIndex = pageIndex;
    this.potRtmtNtcMgrService.selectNtcmtrListEx(this.searchVo).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        let element = res.resultList;
        if (size(element) == 2) {
          this.noticeId_1 = element[0].ntcMtrSrno;
          this.noticeId_2 = element[1].ntcMtrSrno;

          this.noticeTitle_1 = element[0].ntcTtle;
          this.noticeBody_1 = element[0].ntcCn.replace(/(<([^>]+)>)/ig, "");
          this.noticeBody_1 = this.noticeBody_1.replace('&nbsp;', " ");
          if (this.noticeBody_1.length > 180) {
            this.noticeBody_1 = this.noticeBody_1.substring(0, 170) + "..."
          }
          this.noticeTime_1 = PipeUtil.timestampYYYYMMDD(element[0].frstRgsrDttm);
          if (DateUtil.diffDays(DateUtil.stringToDate(this.noticeTime_1), DateUtil.stringToDate(DateUtil.getToday())) < 7) {
            this.noticeNew_1 = "[NEW]";
          } else {
            this.noticeNew_1 = "";
          }
          this.noticeTible_2 = element[1].ntcTtle;
          this.noticeBody_2 = element[1].ntcCn.replace(/(<([^>]+)>)/ig, "");
          this.noticeBody_2 = this.noticeBody_2.replace('&nbsp;', " ");
          if (this.noticeBody_2.length > 180) {
            this.noticeBody_2 = this.noticeBody_2.substring(0, 170) + "..."
          }
          this.noticeTime_2 = PipeUtil.timestampYYYYMMDD(element[1].frstRgsrDttm);
          if (DateUtil.diffDays(DateUtil.stringToDate(this.noticeTime_2), DateUtil.stringToDate(DateUtil.getToday())) < 7) {
            this.noticeNew_2 = "[NEW]";
          } else {
            this.noticeNew_2 = "";
          }
        } else if (size(element) == 1) {
          this.noticeId_1 = element[0].ntcMtrSrno;

          this.noticeTitle_1 = element[0].ntcTtle;
          this.noticeBody_1 = element[0].ntcCn.replace(/(<([^>]+)>)/ig, "");
          this.noticeBody_1 = this.noticeBody_1.replace('&nbsp;', "");
          if (this.noticeBody_1.length > 180) {
            this.noticeBody_1 = this.noticeBody_1.substring(0, 170) + "..."
          }
          this.noticeTime_1 = PipeUtil.timestampYYYYMMDD(element[0].frstRgsrDttm);
          if (DateUtil.diffDays(DateUtil.stringToDate(this.noticeTime_1), DateUtil.stringToDate(DateUtil.getToday())) < 7) {
            this.noticeNew_1 = "[NEW]";
          } else {
            this.noticeNew_1 = "";
          }
        } else {

        }

      } else {

      }
    });
  }


  public event_select1() {
      this.router.navigate(['/arp/notice/d', this.noticeId_1], { relativeTo: this.route });
  }

  public event_select2() {
      this.router.navigate(['/arp/notice/d', this.noticeId_2], { relativeTo: this.route });
  }

  public enter(url : string){
      this.router.navigate([url], { relativeTo: this.route });
  }

}







