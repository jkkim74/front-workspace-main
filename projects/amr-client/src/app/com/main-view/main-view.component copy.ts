import { Component, OnInit, AfterViewInit, ViewChild, Injectable, ViewContainerRef, Injector } from '@angular/core';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';
import { TabsetComponent } from 'ngx-bootstrap/tabs';

// FlexGrid
import * as wjcCore from '@grapecity/wijmo';
import * as wjcChart from '@grapecity/wijmo.chart';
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
import { ComCompImportService } from '../services/com-comp-import.service';
import { OgaAprvPrcsVo } from '../model/oga-aprv-prcs-vo';
import { PotMytodoVo } from '../../pot/mypt/mypage/model/pot-mytodo-vo';
import { PotMytodoService } from '../../pot/mypt/mypage/service/pot-mytodo.service';

@Injectable({
  providedIn: 'root'
})
export class MainViewResolverService {
  constructor(
    private cmmCodeService: CmmCodeService
  ){}
  /*
  POT_0004: 공지구분
  COM_9302: 결재처리상태코드
  COM_9305: 결재결과코드
  COM_0005: 결재업무구분
  COM_0016: 여부
  COM_0022: 업무분류코드
  COM_0015: 할일업무구분코드
  COM_0013: 할일상태코드
  */
  public codeSet = 'POT_0004, COM_0016, COM_0033' // 공지사항
                  + ', COM_0016, COM_0005, COM_9302, COM_9305' // 결재
                  + ', COM_0013, COM_0015, COM_0022'; // 나의할일

  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot){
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
  public ntcVo:ComNtcMtrVo = new ComNtcMtrVo();

  public aprvSearchVo: OgaAprvPrcsVo = new OgaAprvPrcsVo();
  public aprvList: wjcCore.CollectionView = new wjcCore.CollectionView();
  public aprvPrgsList: wjcCore.CollectionView = new wjcCore.CollectionView();
  public aprvRqstList: wjcCore.CollectionView = new wjcCore.CollectionView();

  public todoSearchVo: PotMytodoVo = new PotMytodoVo();
  public todoList: wjcCore.CollectionView = new wjcCore.CollectionView();

  public ntcDetail = false;
  public aprvDetail = false;
  public todoDetail = false;
  public expChartObj = {enable: true, amtMax: 10000, cntMax: 1000};
  public impChartObj = {enable: true, amtMax: 10000, cntMax: 1000};
  public colChartObj = {enable: true, amtMax: 10000, cntMax: 1000};
  public tooltipContent = '<b>{seriesName}</b><br/> {y}';
  public mainCnt: ComMainCntVo = new ComMainCntVo();

  public chartList: wjcCore.CollectionView;
  public chartStyle_sat = {
      sat_blue: {'fill': '#6594b2', 'stroke': '#ffffff'},
      sat_green: {'fill': '#4eb09c', 'stroke': '#ffffff'},
      sat_red: {'fill': '#d85c5e', 'stroke': '#ffffff'},
      sat_purple: {'fill': '#8480c2', 'stroke': '#ffffff'},
      sat_yellow: {'fill': '#8480c2', 'stroke': '#ffffff'},
      sat_orange: {'fill': '#8480c2', 'stroke': '#ffffff'},
      sat_black: {'fill': '#8480c2', 'stroke': '#ffffff'}
  };

  public chartStyle_alp = {
      alp_blue: {'fill': '#86bee2', 'stroke': '#ffffff'},
      alp_green: {'fill': '#75d8c4', 'stroke': '#ffffff'},
      alp_red: {'fill': '#f49798', 'stroke': '#ffffff'},
      alp_purple: {'fill': '#b5b3da', 'stroke': '#ffffff'},
      alp_yellow: {'fill': '#fde373', 'stroke': '#ffffff'},
      alp_orange: {'fill': '#f9b067', 'stroke': '#ffffff'},
      alp_black: {'fill': '#d4d8e3', 'stroke': '#ffffff'}
  };

  public chartStyle_nor = {
      nor_blue: {'fill': '#3693ce', 'stroke': '#ffffff'},
      nor_green: {'fill': '#19be9d', 'stroke': '#ffffff'},
      nor_red: {'fill': '#ed5153', 'stroke': '#ffffff'},
      nor_purple: {'fill': '#8480c2', 'stroke': '#ffffff'},
      nor_yellow: {'fill': '#fcd116', 'stroke': '#ffffff'},
      nor_orange: {'fill': '#f57c01', 'stroke': '#ffffff'},
      nor_black: {'fill': '#515b75', 'stroke': '#ffffff'}
  };

  /** Grid List */
  public expGridList: wjcCore.CollectionView;
  public impGridList: wjcCore.CollectionView;
  public colGridList: wjcCore.CollectionView;

  public emrgMtrList: Array<ComNtcMtrVo> = new Array<ComNtcMtrVo>();
  public cookieList: Array<ComNtcMtrVo> = new Array<ComNtcMtrVo>();

  /** 외부 컴포넌트를 로딩 하기 위한 변수 선언 */
  private component: any;
  /** 외부 컴포넌트 참조를 위한 변수 선언 */
  public componentRef: any;
  public todoRef: any;

  public chartHeight = 26*13+2;

  @ViewChild('tabSet') tabSet: TabsetComponent;
  @ViewChild('ntcAllGrid') private ntcAllGrid: WjFlexGrid;
  @ViewChild('ntcIttGrid') private ntcIttGrid: WjFlexGrid;
  @ViewChild('aprvGrid') private aprvGrid: WjFlexGrid;
  @ViewChild('aprvPrgsGrid') private aprvPrgsGrid: WjFlexGrid;
  @ViewChild('aprvRqstGrid') private aprvRqstGrid: WjFlexGrid;
  @ViewChild('todoGrid') private todoGrid: WjFlexGrid;

  @ViewChild('aprvPaging') private aprvPaging: CmmPagingComponent;
  @ViewChild('aprvPrgsPaging') private aprvPrgsPaging: CmmPagingComponent;
  @ViewChild('aprvRqstPaging') private aprvRqstPaging: CmmPagingComponent;
  @ViewChild('todoPaging') private todoPaging: CmmPagingComponent;

  @ViewChild('aprvLoader', {read: ViewContainerRef}) aprvLoader: ViewContainerRef;
  @ViewChild('todoLoader', {read: ViewContainerRef}) todoLoader: ViewContainerRef;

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
    public  cmmFileService: CmmFileService,
    private comNtcMtrService: ComNtcMtrService,
    private potMytodoService: PotMytodoService,
    private comCompImportService: ComCompImportService,
    private mainViewService: MainViewService,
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
    if(this.cmmLoginService.isLogin){
      this.comNtcMtrService_selectListNtcAll();
    }

    // resize chartHeight
    this.chartHeight = this.getChartHeight(560);
    this.cmmShareService.cmmWinSize.subscribe((winSize: any)=>{
      this.chartHeight = this.getChartHeight(560);
    });

    if(this.cmmLoginService.isLogin){
      import('../com-pot.module').then(m => m.ComPotModule);
    }
  }

  /**
   * calculate chartHeight
   */
  public getChartHeight(minusHeight: number): number{
    let rowCnt = Math.ceil((window.innerHeight - minusHeight) / 26);
    if(rowCnt < 7){
      rowCnt = 7;
    }else if(rowCnt > 13){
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

    if(this.cmmLoginService.isLogin){
      this.initMainInfoCnt();
      this.mainViewService_selectMainStatsSum();
      if (!/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile|mobile|CriOS/i.test(ua)){
        this.comNtcMtrService_selectListNtcEmrgPopup();
      }
    }else{
      const subscription = this.cmmShareService.chgSession.subscribe((session:LoginUserInfoVo) => {
        if(this.cmmLoginService.isLogin){
          this.initMainInfoCnt();
          this.mainViewService_selectMainStatsSum();
          if (!/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile|mobile|CriOS/i.test(ua)){
            this.comNtcMtrService_selectListNtcEmrgPopup();
          }
          subscription.unsubscribe();
        }
      });
    }
  }

  /**
   * Main 카운트
   */
  private initMainInfoCnt(){
    if(this.cmmLoginService.isLogin){
      this.loginUserInfoVo = this.cmmLoginService.loginUserInfoVo;
      // Première vue de l'onglet !==첫번째 탭 조회==!
      this.comNtcMtrService_selectListNtcAll();
      // main count interval
      const mainCntVo: ComMainCntVo = new ComMainCntVo();
      mainCntVo.searchKeywordFrom = DateUtil.getToday();
      this.comNtcMtrService.selectMainCnt(mainCntVo).subscribe((res)=>{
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
  public event_selectTab(tabIndex:number, event: any){
    if(!event.hasOwnProperty('tabset')){
      return;
    }
    // 상세영역 숨기기
    this.ntcDetail = false;
    this.aprvDetail = false;
    this.todoDetail = false;
    if(tabIndex === 0){
      this.ntcAllGrid.invalidate();
      this.comNtcMtrService_selectListNtcAll();
    }else if(tabIndex === 1){
      this.ntcIttGrid.invalidate();
      this.comNtcMtrService_selectListNtcItt();
    }else{ // tanIndex === 5
      this.todoGrid.invalidate();
      this.potMytodoService_selectTodoList(0);
    }
  }

  /**
   * 공지사항 목록
   * grid Initialize : 그리드 초기화 
   * 헤더 및 컬럼의 레이아웃을 정의한다.
   */
  public event_initNtcGrid(ntcGrid: WjFlexGrid) {
    const gridHeader = [
      {header: 'L_NO',        binding: 'ntcMtrSrno',    width: 60,    minWidth: 30,   align: 'center'}, // 번호
      {header: 'L_NTCN_TP',   binding: 'ntcTpCd',       width: '*',   minWidth: 100,  align: 'center', dataMap: WijmoUtil.buildDataMap('POT_0004')}, // 공지사항구분
      {header: 'L_TTLE',      binding: 'ntcTtle',       width: '2*',  minWidth: 100,  align: 'left'  }, // 제목
      {header: 'L_MDPN',      binding: 'mdpnNm',        width: '*',   minWidth: 100,  align: 'left'  }, // 작성자
      {header: 'L_MAKE_DTTM', binding: 'makeDttm',      width: 140,   minWidth: 80,  align: 'center'}, // 작성일시
      {header: 'L_INQT_CNT',  binding: 'inqtCnt',       width: 80,    minWidth: 30,  align: 'center'} // 조회건수
    ];
    const grid = new ColumnProvider(ntcGrid, gridHeader);
    ntcGrid.itemFormatter = this.ntcGrid_itemFormatter;
  }

  /**
   * 공지사항 그리드 데이터 포멧 변환
   */
  private ntcGrid_itemFormatter(p: wjcGrid.GridPanel, r: number, c: number, cell: HTMLElement) {
    if(p.cellType === wjcGrid.CellType.Cell){ // regular cells
      const cellValue = p.getCellData(r, c, false);
      const formatValue = p.getCellData(r, c, true);
      const rowValue = p.rows[r].dataItem;
      const colValue = p.columns[c].binding;
      
      switch (colValue){
        case 'makeDttm' :
          cell.textContent = PipeUtil.timestamp(cellValue);
          break;
        default :
          break;
      }

      if( rowValue.emrgNtcYn === 'Y' ){
          cell.style.color = 'red';
      }
    }
  }

  /**
   * 결재대기 grid Initialize : 그리드 초기화
   * 헤더 및 컬럼의 레이아웃을 정의한다.
   */
  public event_initAprvGrid(aprvGrid: WjFlexGrid){
    const gridHeader = [
      {header: 'L_NO',                binding: 'rnum',              width: 50,                    align: 'center'}, // 순번
      {header: 'L_APRV_BSOP_TP',      binding: 'aprvBsopTpCd',      width: '*',   minWidth: 100,  align: 'center', dataMap: WijmoUtil.buildDataMap('COM_0005')},  // 결재업무구분
      {header: 'L_APRV_RELA_DCLR_NO', binding: 'aprvReffNo',        width: '*',   minWidth: 100,  align: 'center'}, // 결재관련신고번호
      {header: 'L_REQT_CN',           binding: 'aprvRqstCn',        width: '2*',  minWidth: 100,  align: 'left'}, // 결재요청내용
      {header: 'L_REPN',              binding: 'aprvRqstEmpUserNm', width: '*',   minWidth: 100,  align: 'center'},  // 결재요청자
      {header: 'L_REQT_DTTM',         binding: 'aprvRqstDttm',      width: '*',   minWidth: 100,  align: 'center'},  // 결재요청일시
      {header: 'L_MY_APRV_STTS',      binding: 'aprvRsltCd',        width: '*',   minWidth: 100,  align: 'center', dataMap: WijmoUtil.buildDataMap('COM_9305')},  //  내결재상태
      {header: 'L_APRV_PRGS_STTS',    binding: 'aprvPrcsSttsCd',    width: '*',   minWidth: 100,  align: 'center', dataMap: WijmoUtil.buildDataMap('COM_9302')},  //  결재진행상태
      {header: 'L_EMRG_YN',           binding: 'emrgAprvRqstYn',    width: '*',   minWidth: 100,  align: 'center', dataMap: WijmoUtil.buildDataMap('COM_0016')} // 긴급여부
    ];
    const grid = new ColumnProvider(aprvGrid, gridHeader);
    // aprvGrid.columnHeaders.rows.defaultSize = 43;
    aprvGrid.itemFormatter = this.initAprvGrid_itemFormatter;
  }

  /**
   * 결재진행중 grid Initialize : 그리드 초기화
   * 헤더 및 컬럼의 레이아웃을 정의한다.
   */
  public event_initAprvPrgsGrid(aprvPrgsGrid: WjFlexGrid){
    const gridHeader = [
      {header: 'L_NO',                binding: 'rnum',              width: 50,                    align: 'center'}, // 순번
      {header: 'L_APRV_BSOP_TP',      binding: 'aprvBsopTpCd',      width: '*',   minWidth: 100,  align: 'center', dataMap: WijmoUtil.buildDataMap('COM_0005')},  // 결재업무구분
      {header: 'L_APRV_RELA_DCLR_NO', binding: 'aprvReffNo',        width: '*',   minWidth: 100,  align: 'center'}, //결재관련신고번호
      {header: 'L_REQT_CN',           binding: 'aprvRqstCn',        width: '2*',  minWidth: 100,  align: 'left'}, // 결재요청내용
      {header: 'L_REPN',              binding: 'aprvRqstEmpUserNm', width: '*',   minWidth: 100,  align: 'center'},  // 결재요청자
      {header: 'L_REQT_DTTM',         binding: 'aprvRqstDttm',      width: '*',   minWidth: 100,  align: 'center'},  // 결재요청일시
      {header: 'L_MY_APRV_STTS',      binding: 'aprvRsltCd',        width: '*',   minWidth: 100,  align: 'center', dataMap: WijmoUtil.buildDataMap('COM_9305')},  // 내결재상태
      {header: 'L_APRV_PRGS_STTS',    binding: 'aprvPrcsSttsCd',    width: '*',   minWidth: 100,  align: 'center', dataMap: WijmoUtil.buildDataMap('COM_9302')},  // 결재진행상태
      {header: 'L_EMRG_YN',           binding: 'emrgAprvRqstYn',    width: '*',   minWidth: 100,  align: 'center', dataMap: WijmoUtil.buildDataMap('COM_0016')} // 긴급여부
    ];
    const grid = new ColumnProvider(aprvPrgsGrid, gridHeader);
    this.aprvPrgsGrid.itemFormatter = this.flexGrid_itemFormatter;
   // aprvPrgsGrid.columnHeaders.rows.defaultSize = 43;
  }

  /**
   * 결재요청 grid Initialize : 그리드 초기화
   * 헤더 및 컬럼의 레이아웃을 정의한다.
   */
  public event_initAprvRqstGrid(aprvRqstGrid: WjFlexGrid){
    const gridHeader = [
      {header: 'L_NO',                binding: 'rnum',              width: 50,                    align: 'center'}, // 순번
      {header: 'L_APRV_BSOP_TP',      binding: 'aprvBsopTpCd',      width: '*',   minWidth: 100,  align: 'center', dataMap: WijmoUtil.buildDataMap('COM_0005')},  // 결재업무구분
      {header: 'L_APRV_RELA_DCLR_NO', binding: 'aprvReffNo',        width: '*',   minWidth: 100,  align: 'center'}, // 결재관련신고번호
      {header: 'L_REQT_CN',           binding: 'aprvRqstCn',        width: '2*',  minWidth: 100,  align: 'left'}, // 결재요청내용
      {header: 'L_REPN',              binding: 'aprvRqstEmpUserNm', width: '*',   minWidth: 100,  align: 'center'},  // 결재요청자
      {header: 'L_REQT_DTTM',         binding: 'aprvRqstDttm',      width: '*',   minWidth: 100,  align: 'center'},  //결재요청일시
      {header: 'L_APRV_PRCS_STTS',    binding: 'aprvPrcsSttsCd',    width: '*',   minWidth: 100,  align: 'center', dataMap: WijmoUtil.buildDataMap('COM_9302')},  // =결재처리상태
      {header: 'L_EMRG_YN',           binding: 'emrgAprvRqstYn',    width: '*',   minWidth: 100,  align: 'center', dataMap: WijmoUtil.buildDataMap('COM_0016')} // 긴급여부
    ];
    const grid = new ColumnProvider(aprvRqstGrid, gridHeader);
    this.aprvRqstGrid.itemFormatter = this.flexGrid_itemFormatter;
    // aprvRqstGrid.columnHeaders.rows.defaultSize = 43;
  }

  /**
   * 나의할일 grid Initialize : 그리드 초기화
   */
  public event_initTodoGrid(todoGrid: WjFlexGrid) {
    const gridColumns = [
      {header: 'L_NO',            binding: 'rnum',          width: 50,                     align: 'center'}, // 번호
      {header: 'L_BSOP_CLSF_CD',  binding: 'bsopClsfCd',    width: '2*',   minWidth: 100,  align: 'center',  dataMap: WijmoUtil.buildDataMap('COM_0022')}, // 업무분류코드
      {header: 'L_TODO_BSOP_TP',       binding: 'todoBsopTpCd',  width: '2*',   minWidth: 100,  align: 'center',  dataMap: WijmoUtil.buildDataMap('COM_0015')}, // 할일업무구분코드
      {header: 'L_REFF_NO',       binding: 'todoReffNo',    width: '*',    minWidth: 100,  align: 'center'}, //  참조번호
      {header: 'L_STTS',          binding: 'todoSttsCd',    width: '*',    minWidth: 100,  align: 'center',  dataMap: WijmoUtil.buildDataMap('COM_0013')}, // 할일상태코드
      {header: 'L_RGSR_DTTM',     binding: 'rgsrDttm',      width: '2*',   minWidth: 100,  align: 'center'}  // 등록일시
    ];
    const grid = new ColumnProvider(todoGrid, gridColumns);
    this.todoGrid.itemFormatter = this.flexGrid_itemFormatter;
    // WijmoUtil.setTooltip(todoGrid, [2, 4, 6]);
  }

  /**
   * Format d'articles de grille
   * !==그리드 항목 포멧==!
   */
  private initAprvGrid_itemFormatter(p: wjcGrid.GridPanel, r: number, c: number, cell: HTMLElement) {
    if(p.cellType === wjcGrid.CellType.Cell){
      
      // timmstamp 형식 변환
      const cellValue = p.getCellData(r, c, false);
      const colValue = p.columns[c].binding;
      
      switch (colValue){
        case 'aprvRqstDttm' :
          cell.textContent = PipeUtil.timestamp(cellValue);
          break;
        default :
          break;
      }

      const rowData = p.rows[r].dataItem; // rowData 추출
      
      if(rowData.emrgAprvRqstYn === 'Y'){
        switch (p.columns[c].binding){ // 컬럼위치
          case 'rnum' :
            cell.style.color = '#FF0000';
            break;
          case 'aprvBsopTpCd' :
            cell.style.color = '#FF0000';
            break;
          case 'aprvReffNo' :
            cell.style.color = '#FF0000';
            break;
          case 'aprvRqstCn' :
            cell.style.color = '#FF0000';
            break;
          case 'aprvRqstEmpUserNm' :
            cell.style.color = '#FF0000';
            break;
          case 'aprvRqstDttm' :
            cell.style.color = '#FF0000';
            break;
          case 'aprvRsltCd' :
            cell.style.color = '#FF0000';
            break;
          case 'aprvPrcsSttsCd' :
            cell.style.color = '#FF0000';
            break;
          case 'emrgAprvRqstYn' :
            cell.style.color = '#FF0000';
            break;
          default :
            break;
        }
      }else{
        switch (p.columns[c].binding){ // 컬럼위치
          case 'rnum' :
            cell.style.color = '#666';
            break;
          case 'aprvBsopTpCd' :
            cell.style.color = '#666';
            break;
          case 'aprvReffNo' :
            cell.style.color = '#666';
            break;
          case 'aprvRqstCn' :
            cell.style.color = '#666';
            break;
          case 'aprvRqstEmpUserNm' :
            cell.style.color = '#666';
            break;
          case 'aprvRqstDttm' :
            cell.style.color = '#666';
            break;
          case 'aprvRsltCd' :
            cell.style.color = '#666';
            break;
          case 'aprvPrcsSttsCd' :
            cell.style.color = '#666';
            break;
          case 'emrgAprvRqstYn' :
            cell.style.color = '#666';
            break;
          default :
            break;
        }
      }
    }
  }

  /**
   * Grid Timestamp 형변환
   */
   private flexGrid_itemFormatter(p: wjcGrid.GridPanel, r:number, c: number, cell: HTMLElement){
    if(p.cellType === wjcGrid.CellType.Cell){
      // timmstamp 형식 변환
      const cellValue = p.getCellData(r, c, false);
      const colValue = p.columns[c].binding;
      
      switch (colValue){
        case 'aprvRqstDttm' :
          cell.textContent = PipeUtil.timestamp(cellValue);
          break;
        case 'rgsrDttm' :
          cell.textContent = PipeUtil.timestamp(cellValue);
          break;
        default :
          break;
      }
    }
  }

  /**
   * 전체 공지 조회
   */
  public comNtcMtrService_selectListNtcAll(){
    const searchVo = new ComNtcMtrVo();
    searchVo.indivYn = 'N'; // 개별여부
    
    this.comNtcMtrService.selectNtcMtrList(searchVo).subscribe(res => {
      if(res.resultList.length > 0){
        this.ntcAllList = new wjcCore.CollectionView(res.resultList);
        this.ntcAllList.currentPosition = -1;
      }else{
        this.ntcAllList = new wjcCore.CollectionView<any>([]);
      }
    });
  }

  /**
   * 개별 공지 조회
   */
  public comNtcMtrService_selectListNtcItt(){
    const searchVo = new ComNtcMtrVo();
    searchVo.indivYn = 'Y'; // 개별여부
    
    this.comNtcMtrService.selectNtcMtrList(searchVo).subscribe(res => {
      if(res.resultList.length > 0){
        this.ntcIttList = new wjcCore.CollectionView(res.resultList);
        this.ntcIttList.currentPosition = -1;
      }else{
        this.ntcIttList = new wjcCore.CollectionView<any>([]);
      }
    });
  }

  /**
   * 그리드 선택(전체공지)
   */
  public event_selectNtcAll(event: any){
    if(event.row >= 0){
      this.ntcDetail = true; // 상세영역 보이기
      this.ntcVo = this.ntcAllList.currentItem;
      this.comNtcMtrService.selectNtcMtr(this.ntcVo).subscribe(res => {
        if(StringUtil.isNotEmpty(res.resultVo)){
          this.ntcVo = res.resultVo;
          this.selectFileInfo();
        }

      })
    }
  }

  /**
   * 그리드 선택(개별공지)
   */
  public event_selectNtcItt(event: any){
    if(event.row >= 0){
      this.ntcDetail = true; // 상세영역 보이기
      this.ntcVo = this.ntcIttList.currentItem;
      this.comNtcMtrService.selectNtcMtr(this.ntcVo).subscribe(res => {
        if(StringUtil.isNotEmpty(res.resultVo)){
          this.ntcVo = res.resultVo;
          this.selectFileInfo();
        }

      })
    }
  }

  /**
   * to-do list 조회
   */
  public potMytodoService_selectTodoList(pageIndex: number){
    this.todoSearchVo.pageIndex = pageIndex;
    this.todoSearchVo.chpnId = this.loginUserInfoVo.userId;
    this.todoSearchVo.todoSttsCd = 'A';

    this.potMytodoService.selectTodoList(this.todoSearchVo).subscribe(res => {
      if(res.resultList.length > 0){
        this.todoList = new wjcCore.CollectionView(res.resultList); // 조회결과 Grid세팅
        this.todoPaging.pagingInfo = res.paginationInfo; // 페이징정보 세팅
        this.todoList.currentPosition = -1;
      }else{
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO'); // Aucune donnée trouvée. !==조회된 데이터가 없습니다.==!
        this.todoList = new wjcCore.CollectionView<any>([]);
        this.todoPaging.pagingInfo = new PaginationInfoVo();
      }
      this.todoDetail = false;
    });
  }

  /**
   * to-do PagingInfo Change Event
   */
  public event_changeTodoPaging(pagingInfo: PaginationInfoVo){
    this.formUtil.pagingToVo(this.todoSearchVo, pagingInfo); // 페이지정보 SearchVo에 세팅
    this.potMytodoService_selectTodoList(this.todoSearchVo.pageIndex);
  }

  /**
   * to-do Detail Grid Select Event
   */
  public event_selectTodoGrid(value: any){
    if(value.row >= 0){
      this.todoDetail = true; // 상세영역 보이기
      const paramVo: PotMytodoVo = this.todoList.currentItem;
      this.even_onSelectTodoGridCtrl(paramVo);
    }
  }

  /**
   * Grid 선택된 행에 대한 control
   */
  public even_onSelectTodoGridCtrl(paramVo: PotMytodoVo){
    this.todo_loadReady(paramVo);
  }

  /**
   * 목록에서 선택한 문서 load
   */
  public async todo_loadReady(paramVo:PotMytodoVo){
    const callerNm = 'PotMypt0101001Component';
    let paramNm = '';

    const component = await this.comCompImportService.importTodoComponent(paramVo.todoBsopTpCd);
    if(component !== null){
      paramNm = component.name;
      this.todo_loadComponent(component, callerNm, paramNm, paramVo);
    }else{
      this.todoDetail = false;
      this.formUtil.modalMessage('warning', 'msg.00308', 'VALIDATION RESULT'); //  !==세부내용 컴포넌트가 등록되지 않았습니다.==!
    }
  }

  /**
   * to-do 화면컴포넌트 로딩
   */
  public todo_loadComponent(component, callerNm, paramNm, paramVo:PotMytodoVo) {
    this.todoLoader.clear();
    this.todoRef = this.todoLoader.createComponent(component).instance;
    this.todoRef.paramVo = paramVo;
    (<CmmBase>this.todoRef).headerVisible = false;
    (<CmmBase>this.todoRef).fieldReadOnly = true;
    (<CmmBase>this.todoRef).dataParameter = {caller: callerNm, param: paramNm};
    this.todoDetail = true;
    this.todoRef.selectTodoCall();
    // 자식 컴포넌트에서 보내는 이벤트 처리
    this.todoRef.componentCallBack.subscribe((e: any) => {
      console.log('parent component callback return!!');
      this.tabSet.tabs[5].active = true;
      // main count interval
      this.mainNavCntCall();
      this.potMytodoService_selectTodoList(0);
    });

    this.todoGrid.invalidate();
  }

  /**
   * main count interval
   */
  public mainNavCntCall(){
    const mainCntVo: ComMainCntVo = new ComMainCntVo();
    mainCntVo.searchKeywordFrom = DateUtil.getToday();
    this.comNtcMtrService.selectMainCnt(mainCntVo).subscribe((res2)=>{
      const resultVo = res2.resultVo as ComMainCntVo;
      this.mainCnt = resultVo;
      this.cmmShareService.mainCntSubj.next(resultVo);
    });
  }

  /**
   * Statistics Graph
   */

  /**
   * Export Grid initialize
   */
  public event_initExpGrid(expGrid: WjFlexGrid){

    const gridHeader = [
      {header: 'L_YY',    binding: 'baseYy',   width: '*', minWidth: 40, align: 'center'}, // 년도
      {header: 'L_MM',   binding: 'baseMm',    width: '*', minWidth: 40, align: 'center'}, // 월
      {header: 'L_TCNT',   binding: 'tcnt',    width: '*', minWidth: 40, align: 'right', format: 'N0'}, // 총건수
      {header: 'L_TAMT',   binding: 'tamt',    width: '*', minWidth: 40, align: 'right', format: 'N0'} // 총금액
    ];
    const grid = new ColumnProvider(expGrid, gridHeader);
  }

  /**
   * Import Grid initialize
   */
  public event_initImpGrid(impGrid: WjFlexGrid){

    const gridHeader = [
      {header: 'L_YY',    binding: 'baseYy',   width: '*', minWidth: 40, align: 'center'}, // 년도
      {header: 'L_MM',   binding: 'baseMm',    width: '*', minWidth: 40, align: 'center'}, // 월
      {header: 'L_TCNT',   binding: 'tcnt',    width: '*', minWidth: 40, align: 'right', format: 'N0'}, // 총건수
      {header: 'L_TAMT',   binding: 'tamt',    width: '*', minWidth: 40, align: 'right', format: 'N0'} // 총금액
    ];
    const grid = new ColumnProvider(impGrid, gridHeader);
  }

  /**
   * Collect Grid initialize
   */
  public event_initColGrid(colGrid: WjFlexGrid){

    const gridHeader = [
      {header: 'L_YY',    binding: 'baseYy',   width: '*', minWidth: 40, align: 'center'}, // 년도
      {header: 'L_MM',   binding: 'baseMm',    width: '*', minWidth: 40, align: 'center'}, // 월
      {header: 'L_TCNT',   binding: 'tcnt',    width: '*', minWidth: 40, align: 'right', format: 'N0'}, // 총건수
      {header: 'L_TAMT',   binding: 'tamt',    width: '*', minWidth: 40, align: 'right', format: 'N0'} // 총금액
    ];
    const grid = new ColumnProvider(colGrid, gridHeader);
  }

  /**
   * mainViewService.selectMainStatsSum
   */
  public mainViewService_selectMainStatsSum(){
    this.mainViewService.selectMainStatsSum().subscribe(res => {
      // collect list
      const colList = res.colStatsList;
      for(let i = 0; i<colList.length; i++){
        colList[i].adjAmt = Math.floor(colList[i].tamt / 1000);
        if(this.colChartObj.amtMax < colList[i].adjAmt){
          this.colChartObj.amtMax = colList[i].adjAmt + 1000;
        }
        if(this.colChartObj.cntMax < colList[i].tcnt){
          this.colChartObj.cntMax = colList[i].tcnt;
        }
        if(colList[i].baseMm === '01'){
          colList[i].xAxis = colList[i].baseMm;
        }else{
          colList[i].xAxis = colList[i].baseMm;
        }
      }
      for(let i = 0; i<colList.length; i++){
        colList[i].adjCnt = colList[i].tcnt; // * adjValue;
      }
      this.colGridList = new wjcCore.CollectionView(colList);

      // import list
      const impList = res.impStatsList;
      for(let i = 0; i<impList.length; i++){
        impList[i].adjAmt = Math.floor(impList[i].tamt / 1000);
        if(this.impChartObj.amtMax < impList[i].adjAmt){
          this.impChartObj.amtMax = impList[i].adjAmt + 1000;
        }
        if(this.impChartObj.cntMax < impList[i].tcnt){
          this.impChartObj.cntMax = impList[i].tcnt;
        }
        if(impList[i].baseMm === '01'){
          impList[i].xAxis = impList[i].baseMm;
        }else{
          impList[i].xAxis = impList[i].baseMm;
        }
      }
      for(let i = 0; i<impList.length; i++){
        impList[i].adjCnt = impList[i].tcnt; // * adjValue;
      }
      this.impGridList = new wjcCore.CollectionView(impList);

      // export list
      const expList = res.expStatsList;
      for(let i = 0; i<expList.length; i++){
        expList[i].adjAmt = Math.floor(expList[i].tamt / 1000); // 금액표시 조정
        if(this.expChartObj.amtMax < expList[i].adjAmt){ // 금액이 최대값을 초과하는 경우 최대값 조정
          this.expChartObj.amtMax = expList[i].adjAmt + 1000;
        }
        if(this.expChartObj.cntMax < expList[i].tcnt){ // 건수가 최대값을 초과하는 경우 최대값 조정
          this.expChartObj.cntMax = expList[i].tcnt;
        }
        if(expList[i].baseMm === '01'){ // 년도가 바뀔때 년도 표시
          expList[i].xAxis = expList[i].baseMm; //  + '/' + expList[i].baseYy;
        }else{
          expList[i].xAxis = expList[i].baseMm;
        }
      }
      // const adjValue = Math.floor(this.expChartObj.amtMax / this.expChartObj.cntMax);
      // 금액대비 건수 비율 조정 : 필요 없을듯함
      for(let i = 0; i<expList.length; i++){
        expList[i].adjCnt = expList[i].tcnt; // * adjValue;
      }
      this.expGridList = new wjcCore.CollectionView(expList);
    });
  }

  /**
   * chart's more button click event
   */
  public click_moreBtn(chartNm:string, chart: wjcChart.FlexChart, grid: WjFlexGrid, enable: boolean){
    if(chartNm === 'exp'){
      this.expChartObj.enable = !enable;
    }else if(chartNm === 'imp'){
      this.impChartObj.enable = !enable;
    }else{ // chartNm === 'col'
    this.colChartObj.enable = !enable;
    }
    setTimeout(()=>{
      if(!enable){
        chart.invalidate();
      }else{
        grid.invalidate();
      }
    }, 500);
  }

  /**
   * 첨부파일 조회
   */
  private selectFileInfo(){
    const fileList = [];
    if ( this.ntcVo.atchFileId !== null && this.ntcVo.atchFileId !== ''){
        this.cmmFileService.selectFiles(this.ntcVo.atchFileId).subscribe(res => {
        const resItems = res.result;
        for (const item of resItems) {
          const fileVo = <FileVo>item;
          fileList.push(fileVo);
        }
        this.fileUploader.setDownloader(fileList);
      });
    }else {
      this.fileUploader.setDownloader(fileList);
    }
  }

  /**
   * select Emergency Notice Popup
   */
  public comNtcMtrService_selectListNtcEmrgPopup(){
    const searchVo = new ComNtcMtrVo();
    this.comNtcMtrService.selectListNtcEmrgPopup(searchVo).subscribe(res => {
      if(res.resultList.length > 0){
        this.cookieList = res.resultList;
        for(let i = 0; i < this.cookieList.length; i++){
          if(this.getCookie(this.cookieList[i].ntcMtrSrno) !== 'Y'){
            this.emrgMtrList.push(this.cookieList[i]);
            this.emrgMtrPopup.push(ComEmrgMtrQpopupComponent);
          }
        }
      }
    });
  }

  public closeWithMtrId(mtrId: string){
    const expireDate = new Date();
    expireDate.setDate(expireDate.getDate() + 1);
    document.cookie = mtrId.substring(6) + '=' + 'Y' + '; path=/; expires=' + expireDate.toUTCString() + ';';
  }

  private getCookie(name: any){
    const value = document.cookie.match('(^|;) ?' + name + '=([^;]*)(;|$)');
    return value? value[2] : null;
  }
}


