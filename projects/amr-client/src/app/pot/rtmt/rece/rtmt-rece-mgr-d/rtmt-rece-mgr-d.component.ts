import { ChangeDetectorRef, Component, ElementRef, HostListener, Injectable, OnInit, Renderer2, ViewChild } from '@angular/core';
import { Router, ActivatedRoute, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { ArrayUtil, CmmBase, CmmCheckynComponent, CmmCodeService, CmmDateinputComponent, CmmDetailCodeVo, CmmFileMultiUploadComponent, CmmFileService, CmmLangVo, CmmLocaleService, CmmModalSelectComponent, CmmPagingComponent, CmmSelectboxComponent, CmmSpinnerService, CmmTextinputComponent, CmmViewPopupComponent, CmmWjFlexGridComponent, ColumnProvider, DateUtil, FileVo, FormUtil, ItemInf, LocaleConstants, ObjectUtil, PageHeaderVo, PaginationInfoVo, PipeUtil, StringUtil, WijmoUtil } from 'cmm-lib';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';
import * as wjInput from '@grapecity/wijmo.input';
import * as wjGrid from '@grapecity/wijmo.grid';
import * as wijmo from '@grapecity/wijmo';
import * as input from '@grapecity/wijmo.input';

import { BrowserModule } from '@angular/platform-browser';
import { WjGridModule } from '@grapecity/wijmo.angular2.grid';
import { DateTime } from '@grapecity/wijmo';

import { CellMaker } from '@grapecity/wijmo.grid.cellmaker';
// import { CmmLoginService } from '../../../../cmm/services/cmm-login.service';
import { FormArray, FormGroup } from '@angular/forms';
// import { LoginUserInfoVo } from '../../../../cmm/model/login-user-info-vo';
import { PotRtmtReceVo } from '../model/pot-rtmt-rece-vo';
import { PotRtmtReceService } from '../service/pot-rtmt-rece.service';
import { ComCertVo } from '../../../symt/mbmt/model/com-cert-vo';
import { ComTrnVo } from '../../../symt/mbmt/model/com-trn-vo';
import { LoginUserInfoVo } from 'projects/amr-client/src/app/cmm/model/login-user-info-vo';
import { ComMchnGroupPopupComponent, ComUserPopupComponent, WijmoUserPopupComponent } from 'com-lib';
import { PotSymtMemberVo } from '../../../symt/mbmt/model/pot-symt-member-vo';
import { PotMbmtMemberService } from '../../mbmt/service/pot-mbmt-member.service';
import { PotRtmtTrngService } from '../../trng/service/pot-rtmt-trng.service';
import { PotPtmtMchnService } from '../../../ptmt/mchn/service/pot-ptmt-mchn.service';
import { PotPtmtMchnVo } from '../../../ptmt/mchn/model/pot-ptmt-mchn-vo';
import { async, lastValueFrom } from 'rxjs';
import { PotRtmtReceMaintDayVo } from '../model/pot-rtmt-rece-maint-date-vo';
import { LoginVo } from 'projects/amr-client/src/app/cmm/model/LoginVo';
import { s } from '@fullcalendar/core/internal-common';
import { PotRtmtReceComVo } from '../model/pot-rtmt-rece-com-vo';
import { PotRtmtReceComService } from '../service/pot-rtmt-rececom.service';
import { CmmLoginService } from '../../../../cmm/services/cmm-login.service';
import { PlatformLocation } from '@angular/common';
import { size } from 'lodash';
import { PotMbmtMemberVo } from '../../mbmt/model/pot-mbmt-member-vo';
import { PotMemberPopupComponent } from '../../mbmt/pot-member-popup/pot-member-popup.component';
import { TabDirective, TabsetComponent } from 'ngx-bootstrap/tabs';
import { ComCompImportService } from 'projects/amr-client/src/app/com/services/com-comp-import.service';
import { PotRtmtReceDeliveryVo } from '../model/pot-rtmt-rece-delivery-vo';
import { ShowPicturePopupComponent } from '../../mbmt/show-picture-popup/show-picture-popup.component';
import { isThisSecond } from 'date-fns';
import { ComSymtHolidayService } from '../../../symt/hoilday/service/com-symt-holiday-service.service';
import { ComSymtHoildayVo } from '../../../symt/hoilday/model/com-symt-holiday-vo';
import { trigger } from '@angular/animations';
import { SymtSmsMmPopupComponent } from '../../../symt/sms/symt-sms-mm-popup/symt-sms-mm-popup.component';
import { forkJoin } from 'rxjs';

@Injectable()
export class RtmtReceDResolveService {

  constructor(
    private comCodeService?: CmmCodeService
  ) { }
  // RTM_0001 교육상태
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return Promise.all([
      this.comCodeService.setComCodeList('COM_0088, POT_0065, POT_0071, COM_0027, POT_0070, POT_0072, POT_0079,COM_0102,COM_0082,COM_0016,POT_0068,POT_0081, RTM_0002, RTM_0004, POT_0079, COM_0101')
    ]);
  }
}
@Component({
  selector: './rtmt-rece-mgr-d',
  templateUrl: './rtmt-rece-mgr-d.component.html',
  styleUrls: ['./rtmt-rece-mgr-d.component.css']
})
export class RtmtReceMgrDComponent extends CmmBase implements OnInit {
  id: string;
  public detlVo: PotRtmtReceVo = new PotRtmtReceVo();
  public conVo: PotRtmtReceVo = new PotRtmtReceVo();
  private codeList: Map<string, any> = new Map<string, any>();
  //--
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  public loginUserInfoVo: LoginUserInfoVo;
  public detlForm: FormGroup;
  private formUtil: FormUtil;
  public searchIdSource = [];
  public tooltipContent;
  public isLadder = false;
  public isLadderInit = true;
  public insrCheck = this.cmmCodeService.getParam("P_INSR_CHECK");
  public beforeAmdNm = "";
  public beforeWorkNm = "";
  // public continuous = false;

  public searchVo: PotPtmtMchnVo = new PotPtmtMchnVo();
  public searchVo1: PotRtmtReceDeliveryVo = new PotRtmtReceDeliveryVo();
  public searchForm: FormGroup;
  public searchRange: Array<string>;
  public trngList: any;
  public downloader: Array<FileVo> = [];
  public transportAmtMap: Map<string, any[]> = new Map();
  public waiverTypeCdRateMap: Map<string, any[]> = new Map();
  public mchnVo: PotPtmtMchnVo = new PotPtmtMchnVo();


  /** 팝업 레퍼런스(메세지창) */
  public popupRef!: BsModalRef;

  public calendarInstances: Map<string, HTMLElement> = new Map();
  public currentTargetId: string | null = null;


  public isRegist = false; // 등록준비상태
  public isExtention = false;
  public detlEdit = false; // 상세영역 수정상태
  private isRentResetSkipped = false;
  public isOut = false;
  public init = false;
  public color = '';
  public isUser = false;
  public isChangeRange = false;
  public isDlvry = false;
  public selectId = 0;
  public maxPerd = 14;
  public picshow = false;
  public rentlTpCd = 'RTM001';
  public scmiVo: PotRtmtReceVo = new PotRtmtReceVo();
  public scmiForm: FormGroup;
  public pot0067DataMap;
  public pot0068DataMap;
  public pot0070DataMap;
  public insrEndYmd = new Date();
  public insrYN = true;
  public chageinput = true;
  public rentloffcdList: any;
  public transPortRentlOffCd = "";
  public isTab = true;
  public isTabSkip = false;
  public mchnDtlNmAll = "";
  public rentBgnYmd = "";
  public rentEndYmd = "";
  public rentlAmtTotalAll = 0;
  private defaultBgMaps = new Map<string, Map<string, string>>();

  public holidayList: any;
  public eventList: any;

  public insrList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public certList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public trnList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public mchnList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  public wijmoUserPopupComponent = WijmoUserPopupComponent;

  public loginVo: LoginVo = new LoginVo();
  public twoScmiVo: PotRtmtReceVo = new PotRtmtReceVo();
  public twoScmiForm: FormGroup;
  public twoScmiList: Array<PotRtmtReceVo>;


  public itemSource: Array<ItemInf> = [];
  public workItemSource: Array<ItemInf> = [];
  public itemSource2: Array<ItemInf> = [];
  public agentItemSource: Array<ItemInf> = [];
  public groupItemSource: Array<ItemInf> = [];
  public fileObj: any;
  public imgLoaded = false;
  public imgArr: Array<any> = [];
  public imgSrc: any;
  public imgUrl = '';
  public mimgSrc: any;
  public isImg = false;
  public wonders: any;
  public userRate = 1;
  public isModInit = false;
  public isSms = false;
  public city = '';

  data: any;
  grid;

  private _events: any[];
  private _tooltip: wjcCore.Tooltip;


  public firstDay: Date;
  public lastDay: Date;


  public isCellFocused = false;
  public isDown = false;
  public lastScrollTop = 0;

  public isExpired = true;
  public isRest = false;


  @ViewChild('flexGrid') private flexGrid: CmmWjFlexGridComponent;
  @ViewChild('fileUploader') uploader: CmmFileMultiUploadComponent;
  @ViewChild('paging') private paging: CmmPagingComponent;
  @ViewChild('tabSet') public tabSet!: TabsetComponent;
  @ViewChild('wkTypeSelf') private wkTypeSelf: CmmTextinputComponent;
  @ViewChild('fromDay') private fromDay: CmmDateinputComponent;
  @ViewChild('theCalendar', { static: true }) theCalendar: input.Calendar;
  @ViewChild('checkyn') public checkyn?: CmmCheckynComponent;


  private _holidays: { [key: string]: string };
  //    loginUserInfoVo: import("c:/eGovFrameDev-4.1.0-64bit/workspace/front-workspace/projects/amr-client/src/app/cmm/model/login-user-info-vo").LoginUserInfoVo;

  // templates
  tplImage = CellMaker.makeImage({

    // label: 'image for ${item.country}',
    // click: (e, ctx) => alert('Clicked image for ' + ctx.item.country)
  });



  constructor(
    private router: Router,
    private route: ActivatedRoute,
    // private potRtmtTrngService: PotRtmtTrngService,
    private potMbmtMemberService: PotMbmtMemberService,
    private potPtmtMchnService: PotPtmtMchnService,
    private potRtmtTrngService: PotRtmtTrngService,
    private cmmLoginService: CmmLoginService,
    private cmmFileService: CmmFileService,
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private comSymtHolidayService: ComSymtHolidayService,
    private modalService: BsModalService,
    private potRtmtReceService: PotRtmtReceService,
    private RtmtReceDResolveService: RtmtReceDResolveService,
    private potRtmtReceComService: PotRtmtReceComService,
    private cdr: ChangeDetectorRef,
    private spinner: CmmSpinnerService,
    private cmmCodeService: CmmCodeService,
    private PlatformLocation: PlatformLocation,
    private comCompImportService: ComCompImportService,
    public elRef: ElementRef,
    public renderer: Renderer2
  ) {
    super(elRef, router, route);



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

    this.loginUserInfoVo = this.cmmLoginService.loginUserInfoVo;
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  @HostListener('window:message', ['$event'])
  onMessage(event: MessageEvent): void {
    // 팝업 창에서 전송한 데이터 수신
    const result = event.data;
    this.detlVo.zipCode = result.zipNo;
    this.detlVo.dlvryPlace = result.roadAddrPart1 + result.roadAddrPart2;
    this.detlVo.dlvryLotPlace = result.jibunAddr;
    this.detlVo.dlvryDtlPlace = result.addrDetail;
  }


  ngOnInit(): void {
    this.itemSource = [];
    this.searchIdSource = JSON.parse(localStorage.getItem('rtmt-rece-mgr-d-searchId')) || [];
    this.maxPerd = Number(this.cmmCodeService.getParam("P_RENTL_MAX_PERD"));

    // 파라미터 모음
    this.isTabSkip = this.cmmCodeService.getParam("P_RECE_TAB_SKIP") === "Y";
    this.city = this.cmmCodeService.getParam("P_CIPR") + " " + this.cmmCodeService.getParam("P_CICO");

    this.codeList = this.cmmCodeService.codeList;
    this.detlVo.pndYn = "N";
    this.detlVo.maintYn = "Y";
    if (!Array.isArray(this.searchIdSource)) {
      this.searchIdSource = []; // 배열이 아니면 빈 배열로 초기화
    }




    const codeVo1 = new CmmDetailCodeVo();
    codeVo1.comnCd = 'POT_0070';

    const searchVo = new ComSymtHoildayVo();
    searchVo.searchKeywordFrom = DateUtil.getToday(-30);
    searchVo.searchKeywordTo = DateUtil.getToday(+90);

    const codeVo2 = new CmmDetailCodeVo();
    codeVo2.comnCd = 'COM_0107';

    forkJoin({
      rentlOffcdList: this.cmmCodeService.selectCodeList(codeVo1),
      holidayList: this.comSymtHolidayService.selectHolidayList(searchVo),
      eventList: this.cmmCodeService.selectCodeList(codeVo2)
    }).subscribe(({ rentlOffcdList, holidayList, eventList }) => {
      this.rentloffcdList = rentlOffcdList.resultList;
      this.holidayList = holidayList.resultList;
      this.eventList = eventList.resultList;

      // 필요한 후속 동작이 있다면 여기서 처리
    });


    this.selectTransPortAmt();
    this.selectWaiverTypeRate();
    this.route.params.subscribe(params => {
      this.pot0067DataMap = WijmoUtil.buildDataMap('POT_0067', 'CODELABEL', 'select');
      this.pot0068DataMap = WijmoUtil.buildDataMap('POT_0068', 'CODELABEL', 'select');
      this.id = params['id'];
      this.detlForm = this.formUtil.getFormGroup(this.detlVo, this.detlVo.inputValid);
      this.searchForm = this.formUtil.getFormGroup(this.searchVo, this.searchVo.inputValid);
      if (this.id === '_new') {
        this.pageHeader.title = 'T_RECE_NEW';

        let curr = new Date();
        this.firstDay = new Date(curr.setDate(curr.getDate() - curr.getDay()));
        this.lastDay = new Date(curr.setDate(curr.getDate() - curr.getDay() + 6));

        this.isRegist = true;
        this.detlVo = new PotRtmtReceVo(); // 입력폼 초기화

        this.detlVo.fromDay = DateUtil.getToday();

        this.detlVo.mbrId = '';
        this.detlVo.dlvryType = 'DLI001';
        this.detlVo.waiverTypeCd = 'WVR001';
        this.detlVo.rentlTpCd = 'RTM001';

        this.detlVo.dlvryDate = '09:00';

        this.firstDay = new Date(this.detlVo.fromDay);
        this.lastDay = DateUtil.addMonths(new Date(this.detlVo.fromDay), 1);

        this.detlVo.usgTpCd = 'RUS001';
        this.detlVo.rentWorkVolCd = 'RTU001';
        switch (this.city) {
          case "경상북도 예천군":
            this.detlVo.payMethCd = 'PAY001';
            break;
          case "경상북도 칠곡군":
            this.detlVo.payMethCd = 'PAY005';
            break;
          default:
            this.detlVo.payMethCd = 'PAY002';
            break;
        }
        this.detlVo.discCode = 'ML0009';
        this.detlVo.wkLoadUnitCd = 'RLU002';

      } else if (this.id.startsWith("ex")) {
        this.pageHeader.title = '연장임대';
        this.isRegist = true;
        this.isExtention = true;
        this.route.params.subscribe(params => {
          this.pot0067DataMap = WijmoUtil.buildDataMap('POT_0067', 'CODELABEL', 'select');
          this.pot0068DataMap = WijmoUtil.buildDataMap('POT_0068', 'CODELABEL', 'select');
          this.id = params['id']
          this.detlForm = this.formUtil.getFormGroup(this.detlVo, this.detlVo.inputValid);

          this.detlVo.rcptSeq = this.id;
          // this.IdVo.rcptSeq = this.id;
          this.detlForm = this.formUtil.getFormGroup(this.detlVo, this.detlVo.inputValid);
        });
      } else {
        this.pageHeader.title = 'T_RECE_MOE';
        this.route.params.subscribe(params => {
          this.pot0067DataMap = WijmoUtil.buildDataMap('POT_0067', 'CODELABEL', 'select');
          this.pot0068DataMap = WijmoUtil.buildDataMap('POT_0068', 'CODELABEL', 'select');
          this.id = params['id'];
          this.detlForm = this.formUtil.getFormGroup(this.detlVo, this.detlVo.inputValid);

          this.detlVo.rcptSeq = this.id;
          // this.IdVo.rcptSeq = this.id;
          this.detlForm = this.formUtil.getFormGroup(this.detlVo, this.detlVo.inputValid);
        });
      }
    });



  }

  onMouseLeave(event: MouseEvent) {
    const target = event.target as HTMLElement;
    this.renderer.removeAttribute(target, 'title');
    this.renderer.removeClass(target, 'wj-has-notes');
  }



  click_searchAddr() {
    window.open("/amr/jsp/jusoPopup", "jusoPop", "scrollbars=yes,width=600,height=400");
  }

  ngAfterViewInit() {
    this.backToTop();
    this.detlVo.includeAmt = this.cmmCodeService.getParam("P_INCLUDE_AMT");
    setTimeout(async () => {
      this.potPrtmtBupaService_selectBupaList();
      // const loginVo: LoginVo = this.cmmLoginService.loginVo;
      // const loginResult: any = await lastValueFrom(this.cmmLoginService.changeLogin(loginVo));
      // this.cmmLoginService.loginVo = loginResult.loginVo;
      this.detlVo.rentlOffCd = this.cmmLoginService.loginVo.rentlOffCd;
      this.detlVo.rcptUsrId = this.cmmLoginService.loginVo.name;
      if (this.id === '_new') {
        this.searchTotal();
      } else if (this.id.startsWith("ex")) {
        this.id = this.id.substring(2);
        this.selectDetailex()
      } else {
        this.isModInit = true;
        this.selectDetail();
      }

    });
  }

  public changed_rentlOffCd(e: any) {
    this.searchTotal();
  }

  public gridList: wjcCore.CollectionView;



  public potPrtmtBupaService_selectBupaList() {
    let itemSource = [];
    this.potRtmtReceService.selectDeliService(this.searchVo1).subscribe(resWkType => {
      if (StringUtil.isNotEmpty(resWkType.resultList)) {
        let elementWkType = resWkType.resultList;
        for (let index = 0; index < size(elementWkType); index++) {
          // elementWkType[index].wkType
          if (StringUtil.isNotBlank(elementWkType[index].daId)) {
            itemSource.push({ item: elementWkType[index].daId, itemNm: elementWkType[index].daNm });
          }
          // this.itemSource.push({ item: '직접입력', itemNm: '직접입력' });
        }
      }
      // itemSource.push({ item: '기타', itemNm: '기타' });
      // itemSource.push({ item: '직접입력', itemNm: '직접입력' });
      this.itemSource2 = itemSource;
    });
  }

  /**
   * 세부정보 불러오기
   */
  private selectDetail(): void {
    this.detlVo = new PotRtmtReceVo(); // 입력폼 초기화
    this.detlVo.rcptSeq = this.id;
    this.potRtmtReceComService.selectRcecCom2(this.detlVo).subscribe(res => {
      if (ObjectUtil.isNotEmpty(res.resultVo)) {
        let memberVo = new PotMbmtMemberVo();
        memberVo.ycgNo = res.resultVo.ycgNo;
        this.potMbmtMemberService.searchMember(memberVo).subscribe(res => {
          if (ArrayUtil.isNotEmpty(res.resultList)) {
            this.detlVo.dlvryCount = res.resultList[0].dlvryCount;
          }
        });
        let initRentBgnYmd = res.resultVo.rentBgnYmd;
        let initRentEndYmd = res.resultVo.rentEndYmd;


        this.detlVo = res.resultVo;
        this.detlVo.maintYn = "Y";
        this.beforeAmdNm = this.detlVo.amdNm;
        this.beforeWorkNm = this.detlVo.workNm;
        this.isChangeRange = true;
        this.detlVo.dlvryDt = PipeUtil.timestamp(this.detlVo.dlvryDt);
        this.detlVo.storDt = PipeUtil.timestamp(this.detlVo.storDt);
        this.detlVo.rentlPerd = DateUtil.diffDays(DateUtil.stringToDate(this.detlVo.rentBgnYmd), DateUtil.stringToDate(this.detlVo.rentEndYmd)) + 1;
        this.detlVo.includeAmt = this.cmmCodeService.getParam("P_INCLUDE_AMT");
        // this.detlVo.fromDay = res.resultVo.rentBgnYmd;
        // this.detlVo.examTrm = 
        this.detlVo.fromDay = DateUtil.getToday();
        this.detlVo.phoneNumber = this.phoneFormatter(res.resultVo);
        this.detlVo.mobileNumber = this.mobileFormatter(res.resultVo);
        if (this.detlVo.userDesc2 != '') {
          this.color = 'red';
        } else {
          this.color = 'Black';
        }


        let fromDay = this.detlVo.fromDay.substring(5, 10);
        let rentBgnYmd = this.detlVo.rentBgnYmd.substring(5, 10);
        if (fromDay > rentBgnYmd) {
          this.detlVo.fromDay = initRentBgnYmd;
        }

        if (this.detlVo.dlvryType == 'DLI001') {
          this.isDlvry = false;
          this.detlVo.dlvryDate = '09:00';
        } else {
          this.isDlvry = true;
        }
        this.selectInsrsList(this.detlVo.ycgNo);
        this.selectCertList(this.detlVo.ycgNo);
        this.selectTrnList(this.detlVo.ycgNo);

        const codeVo = new CmmDetailCodeVo();
        codeVo.comnCd = 'POT_0065';
        this.cmmCodeService.selectCodeList(codeVo).subscribe(res1 => {
          for (let index = 0; index < res1.resultList.length; index++) {
            const element1 = res1.resultList[index];
            if (element1.cdVdval == this.detlVo.mbrLvlCd) {
              this.userRate = element1.userDefnVdval1;
            }
          }
        });
        this.detlVo.searchTotal = '';
        this.detlVo.brthYmd2 = this.detlVo.brthYmd;
        if (this.detlVo.odrStsCd == 'ODR003') {
          this.isOut = true;
        } else {
          this.isOut = false;
        }

        // this.detlVo.searchTotal = this.detlVo.mchnDtlNm;
        this.searchTotal();
        // this.selectMchnMgrListModPopup(0);
      } else {
        this.formUtil.modalMessage('warning', 'msg.01867', 'T_CFRM_RSLT');
        this.detlVo = new PotRtmtReceVo();
      }

    });
  }

  private selectDetailex(): void {
    this.detlVo = new PotRtmtReceVo(); // 입력폼 초기화
    this.detlVo.rcptSeq = this.id;
    this.potRtmtReceComService.selectRcecCom2(this.detlVo).subscribe(res => {
      if (ObjectUtil.isNotEmpty(res.resultVo)) {
        let memberVo = new PotMbmtMemberVo();
        memberVo.ycgNo = res.resultVo.ycgNo;
        this.potMbmtMemberService.searchMember(memberVo).subscribe(res => {
          if (ArrayUtil.isNotEmpty(res.resultList)) {
            this.detlVo.dlvryCount = res.resultList[0].dlvryCount;
          }
        });
        let initRentBgnYmd = res.resultVo.rentBgnYmd;
        let initRentEndYmd = res.resultVo.rentEndYmd;

        this.detlVo = res.resultVo;
        this.detlVo.maintYn = "Y";
        this.detlVo.dlvryType = 'DLI001';
        this.changed_dlvryAgent();
        this.detlVo.dlvryAmt = 0;
        this.detlVo.rcptSeq = undefined;
        this.detlVo.storDt = undefined;
        this.detlVo.rcptMm = "임대연장"
        this.detlVo.payAmt = 0;
        this.detlVo.depoYmd = "";
        this.detlVo.depoNm = "";
        if (this.city === "경상북도 영양군" || this.city === "경상북도 의성군") {
          if (this.detlVo.odrStsCd === "ODR003") {
            this.detlVo.dlvryDt = new Date();
          }
        }
        this.beforeAmdNm = this.detlVo.amdNm;
        this.beforeWorkNm = this.detlVo.workNm;
        const date = new Date(this.detlVo.rentEndYmd);
        date.setDate(date.getDate() + 1);
        this.detlVo.rentBgnYmd = date.toISOString().split("T")[0];
        this.detlVo.rentEndYmd = date.toISOString().split("T")[0];
        this.selectInsrsList(this.detlVo.ycgNo);
        this.selectCertList(this.detlVo.ycgNo);
        this.selectTrnList(this.detlVo.ycgNo);

        this.isChangeRange = true;
        this.detlVo.rentlPerd = 1;
        this.detlVo.includeAmt = this.cmmCodeService.getParam("P_INCLUDE_AMT");
        // this.detlVo.fromDay = res.resultVo.rentBgnYmd;
        // this.detlVo.examTrm = 
        this.detlVo.fromDay = DateUtil.getToday();
        this.detlVo.phoneNumber = this.phoneFormatter(res.resultVo);
        this.detlVo.mobileNumber = this.mobileFormatter(res.resultVo);

        if (this.detlVo.userDesc2 != '') {
          this.color = 'red';
        } else {
          this.color = 'Black';
        }


        let fromDay = this.detlVo.fromDay.substring(5, 10);
        let rentBgnYmd = this.detlVo.rentBgnYmd.substring(5, 10);
        this.detlVo.fromDay = initRentBgnYmd;

        if (this.detlVo.dlvryType == 'DLI001') {
          this.isDlvry = false;
          this.detlVo.dlvryDate = '09:00';
        } else {
          this.isDlvry = true;
        }

        const codeVo = new CmmDetailCodeVo();
        codeVo.comnCd = 'POT_0065';
        this.cmmCodeService.selectCodeList(codeVo).subscribe(res1 => {
          for (let index = 0; index < res1.resultList.length; index++) {
            const element1 = res1.resultList[index];
            if (element1.cdVdval == this.detlVo.mbrLvlCd) {
              this.userRate = element1.userDefnVdval1;
            }
          }

          this.setAmt();
        });
        this.detlVo.searchTotal = '';
        this.detlVo.brthYmd2 = this.detlVo.brthYmd;

        // this.detlVo.searchTotal = this.detlVo.mchnDtlNm;
        this.searchTotal();
        // this.selectMchnMgrListModPopup(0);
      } else {
        this.formUtil.modalMessage('warning', 'msg.01867', 'T_CFRM_RSLT');
        this.detlVo = new PotRtmtReceVo();
      }

    });
  }

  public changed_wkType(e: any) {
    if (e == "직접입력") {
      this.wkTypeSelf.readOnly = false;
    } else {
      this.wkTypeSelf.value = '';
      this.wkTypeSelf.readOnly = true;
    }
  }

  public changed_dlvryAgent() {
    if (this.detlVo.dlvryType == 'DLI001') {
      this.isDlvry = false;
      this.detlVo.dlvryDate = '09:00';
    } else {
      this.isDlvry = true;
      this.detlVo.dlvryDate = this.detlVo.dlvryDate;
      if (this.city == "경상북도 예천군") {
        if (this.detlVo.dlvryCount > 3) {
          this.formUtil.modalMessage('warning', `운송횟수가 ${this.detlVo.dlvryCount}회인 회원입니다.`, 'T_CFRM_RSLT');
        }
      }
    }
    if (this.transportAmtMap.has(this.detlVo.dlvryType)) {
      const value = this.transportAmtMap.get(this.detlVo.dlvryType);
      this.detlVo.dlvryAmt = isNaN(Number(value)) ? 0 : Number(value);
    }
    this.setAmt();
  }

  public changed_waiverTypeCd(e: any) {
    this.setAmt();
  }

  public click_searchTotal(e: any) {
    // if (StringUtil.isBlank(this.detlVo.searchTotal)) {
    //   this.formUtil.modalMessage('warning', 'msg.03605', 'T_WARN');
    //   return;
    // }
    this.searchTotal();
  }

  public searchTotal() {
    let totalVo = new PotPtmtMchnVo();
    totalVo.searchTotal = this.detlVo.searchTotal;
    totalVo.rentlOffCd = this.detlVo.rentlOffCd;
    totalVo.rentlTpCd = this.detlVo.rentlTpCd;
    if (this.detlVo.pndYn) {
      totalVo.pndYn = this.detlVo.pndYn;
    } else {
      totalVo.pndYn = "N"
    }
    this.workItemSource = [];
    this.groupItemSource = [];
    let workItemSource = [];
    this.potPtmtMchnService.selectMchnWorkListPopup(totalVo).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        for (let index = 0; index < res.resultList.length; index++) {
          const element = res.resultList[index];
          if (element.amdNm == element.workNm) {
            workItemSource.push({ item: element.amdCd + '-' + element.workCd, itemNm: element.workNm });
          } else {
            workItemSource.push({ item: element.amdCd + '-' + element.workCd, itemNm: element.workNm + '(' + element.amdNm + ')' });
          }
        }
        this.workItemSource = workItemSource;
        if (StringUtil.isEmpty(this.detlVo.amdNm) || StringUtil.isEmpty(this.detlVo.workNm)) {
          this.detlVo.searchWork = res.resultList[0].amdCd + '-' + res.resultList[0].workCd;
        } else {
          const matchItem = res.resultList.find(
            item => item.amdNm === this.detlVo.amdNm && item.workNm === this.detlVo.workNm
          );

          if (matchItem) {
            this.detlVo.searchWork = matchItem.amdCd + '-' + matchItem.workCd;
          } else {
            // 조건에 맞는 항목이 없을 경우 기본값 처리 (선택사항)
            this.detlVo.searchWork = res.resultList[0].amdCd + '-' + res.resultList[0].workCd;
          }
        }
        this.changed_searchWork(this.detlVo.searchWork);
      } else {
        this.mchnList = new wjcCore.CollectionView();
      }
    });
  }

  public changed_searchWork(e: any) {
    var codes = e.split('-');
    let totalVo = new PotPtmtMchnVo();
    totalVo.amdCd = codes[0];
    totalVo.workCd = codes[1];
    totalVo.rentlOffCd = this.detlVo.rentlOffCd;
    totalVo.searchTotal = this.detlVo.searchTotal;
    totalVo.rentlTpCd = this.detlVo.rentlTpCd;
    // ✅ rent 날짜 초기화 조건
    if (this.isRentResetSkipped) {
      this.detlVo.rentBgnYmd = "";
      this.detlVo.rentEndYmd = "";
    }
    if (this.detlVo.pndYn) {
      totalVo.pndYn = this.detlVo.pndYn;
    } else {
      totalVo.pndYn = "N"
    }
    let groupItemSource = [];
    this.potPtmtMchnService.selectMchnGroupListPopup(totalVo).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        this.detlVo.amdNm = res.resultList[0].amdNm
        this.detlVo.workNm = res.resultList[0].workNm
        for (let index = 0; index < res.resultList.length; index++) {
          const element = res.resultList[index];
          groupItemSource.push({ item: element.mchnGrpNm, itemNm: element.mchnGrpNm });
        }
        this.groupItemSource = groupItemSource;
        if (!this.detlVo.mchnId) {
          this.detlVo.mchnId = res.resultList[0].mchnId;
        }
        if (StringUtil.isEmpty(this.detlVo.mchnGrpNm)) {
          this.detlVo.searchGroup = res.resultList[0].mchnGrpNm;
        } else {
          const matchItem = res.resultList.find(
            item => item.mchnGrpNm === this.detlVo.mchnGrpNm
          );

          if (matchItem) {
            this.detlVo.searchGroup = matchItem.mchnGrpNm;
          } else {
            // 조건에 맞는 항목이 없을 경우 기본값 처리 (선택사항)
            this.detlVo.searchGroup = res.resultList[0].mchnGrpNm;
          }
        }
        this.changed_searchGroup(this.detlVo.searchGroup);
      }

    });
  }

  public changed_searchGroup(e: any) {
    var codes = this.detlVo.searchWork.split('-');

    this.searchVo.amdCd = codes[0];
    this.searchVo.workCd = codes[1];
    this.searchVo.mchnGrpNm = this.detlVo.searchGroup;
    this.searchVo.rentlOffCd = this.detlVo.rentlOffCd;
    this.searchVo.rentlTpCd = this.detlVo.rentlTpCd;
    // ✅ rent 날짜 초기화 조건
    if (this.isRentResetSkipped) {
      this.detlVo.rentBgnYmd = "";
      this.detlVo.rentEndYmd = "";
    }

    // ✅ 첫 번째 호출이라면 플래그 설정 (다음 호출부터는 항상 초기화됨)
    if (!this.isRentResetSkipped) {
      this.isRentResetSkipped = true;
    }
    if (this.detlVo.pndYn) {
      this.searchVo.pndYn = this.detlVo.pndYn;
    } else {
      this.searchVo.pndYn = "N"
    }
    this.init = true;
    this.selectMchnMgrListPopup();
    this.flexGrid.itemFormatter = this.flexGrid_itemFormatter;
  }

  public click_searchId(e: any) {
    this.mimgSrc = "";
    this.isRest = false;
    if (StringUtil.isBlank(this.detlVo.searchId)) {
      this.formUtil.modalMessage('warning', 'msg.03605', 'T_WARN');
      return;
    }

    this.addData(this.detlVo.searchId);

    let memberVo = new PotMbmtMemberVo();
    memberVo.searchId = btoa(unescape(encodeURIComponent(this.detlVo.searchId)));
    this.potMbmtMemberService.searchMember(memberVo).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        if (res.resultList.length > 1) {
          let param = res.resultList;

          const initParam = {
            inputParam: param
          };
          this.popupRef = this.modalService.show(PotMemberPopupComponent, { class: 'modal-xlg', ignoreBackdropClick: true, initialState: initParam });
          const subscription = this.modalService.onHidden.subscribe((reason: string) => {
            if (this.formUtil.checkClosePopup(this.popupRef)) {
              if (this.popupRef.content.confirm) {
                const outputParam: any = this.popupRef.content.outputParam;
                if (outputParam.restEndYmd) {
                  const today = new Date();
                  const restDay = new Date(outputParam.restEndYmd);
                  if (restDay > today) {
                    this.formUtil.modalMessage('warning', '사용이 제한된 회원입니다.' + '[제한사유 : ' + outputParam.restDtlNm + ' / 제한일자 : ' + outputParam.restStrYmd + " ~ " + outputParam.restEndYmd + ']', 'T_WARN');
                    this.isRest = true;
                    subscription.unsubscribe();
                  }
                }
                // cmp.valueNm = outputParam.partsNm; // 코드명 세팅
                this.detlVo.ycgNo = outputParam.ycgNo; // 코드 세팅
                this.selectId = outputParam.ycgNo;

                this.detlVo.userId = outputParam.userId;
                this.detlVo.userNm = outputParam.userNm;
                this.detlVo.brthYmd = outputParam.brthYmd;
                this.detlVo.brthYmd2 = this.detlVo.brthYmd;
                this.detlVo.phNoMdl = outputParam.phNoMdl;
                this.detlVo.celPhMdl = outputParam.celPhMdl;

                this.detlVo.userDesc2 = outputParam.userDesc2;


                this.detlVo.phoneNumber = this.phoneFormatter(outputParam);
                this.detlVo.mobileNumber = this.mobileFormatter(outputParam);
                this.detlVo.gndrCd = outputParam.gndrCd;
                this.detlVo.rentlOffCdArp = outputParam.rentlOffCdArp;
                this.detlVo.zipCode = outputParam.zipCode;
                this.detlVo.lotNoAddr = outputParam.lotNoAddr;
                this.detlVo.roadNoAddr = outputParam.roadNoAddr;
                this.detlVo.dtlAddr = outputParam.dtlAddr;
                this.detlVo.dlvryPlace = outputParam.frmLndAddr;

                this.detlVo.mbrLvlCd = outputParam.mbrLvlCd;
                this.detlVo.userDesc = outputParam.userDesc;


                this.detlVo.workerNm = outputParam.userNm;
                this.detlVo.discCode = outputParam.mbrLvlCd;


                this.detlVo.mbrNm = outputParam.userNm;
                this.detlVo.mbrId = outputParam.userId;
                this.detlVo.ycgMbrNo = outputParam.ycgNo;
                this.detlVo.dlvryCount = outputParam.dlvryCount;

                this.selectInsrsList(this.detlVo.ycgNo);
                this.selectCertList(this.detlVo.ycgNo);
                this.selectTrnList(this.detlVo.ycgNo);
                this.isUser = true;

                let searchVo = new PotMbmtMemberVo();
                searchVo.ycgNo = this.detlVo.ycgNo;
                this.potMbmtMemberService.selectMember(searchVo).subscribe(res => {
                  this.detlVo.picFilepath = res.resultVo.picFilepath;
                  this.mimgSrc = this.detlVo.picFilepath;
                  if (this.detlVo.picFilepath != "") {
                    this.isImg = true;
                  } else {
                    this.isImg = false;
                  }
                });

              }
              subscription.unsubscribe();
            }
            const codeVo = new CmmDetailCodeVo();
            codeVo.comnCd = 'POT_0065';
            this.cmmCodeService.selectCodeList(codeVo).subscribe(res1 => {
              for (let index = 0; index < res1.resultList.length; index++) {
                const element1 = res1.resultList[index];
                if (element1.cdVdval == this.detlVo.mbrLvlCd) {
                  this.userRate = element1.userDefnVdval1;
                }
              }

              this.setAmt();
            });
          });
        } else {
          let param = res.resultList[0];

          if (param.restEndYmd) {
            const today = new Date();
            const restDay = new Date(param.restEndYmd);

            if (restDay > today) {

              this.formUtil.modalMessage('warning', '사용이 제한된 회원입니다.' + '[제한사유 : ' + param.restDtlNm + ' / 제한일자 : ' + param.restStrYmd + " ~ " + param.restEndYmd + ']', 'T_WARN');
              this.isRest = true;
            }
          }
          this.detlVo.ycgNo = param.ycgNo; // 코드 세팅
          this.selectId = param.ycgNo;

          this.detlVo.userId = param.userId;
          this.detlVo.userNm = param.userNm;
          this.detlVo.brthYmd = param.brthYmd;
          this.detlVo.brthYmd2 = this.detlVo.brthYmd;
          this.detlVo.phNoMdl = param.phNoMdl;
          this.detlVo.celPhMdl = param.celPhMdl;

          this.detlVo.phoneNumber = this.phoneFormatter(param);
          this.detlVo.mobileNumber = this.mobileFormatter(param);
          this.detlVo.gndrCd = param.gndrCd;
          this.detlVo.rentlOffCdArp = param.rentlOffCdArp;
          this.detlVo.zipCode = param.zipCode;
          this.detlVo.lotNoAddr = param.lotNoAddr;
          this.detlVo.roadNoAddr = param.roadNoAddr;
          this.detlVo.dtlAddr = param.dtlAddr;
          this.detlVo.dlvryPlace = param.frmLndAddr;

          this.detlVo.mbrLvlCd = param.mbrLvlCd;
          this.detlVo.userDesc = param.userDesc;
          this.detlVo.userDesc2 = param.userDesc2;
          this.detlVo.workerNm = param.userNm;
          this.detlVo.discCode = param.mbrLvlCd;
          this.detlVo.userSttsCd = param.userSttsCd;


          this.detlVo.mbrNm = param.userNm;
          this.detlVo.mbrId = param.userId;
          this.detlVo.ycgMbrNo = param.ycgNo;
          this.detlVo.dlvryCount = param.dlvryCount;

          this.selectInsrsList(this.detlVo.ycgNo);
          this.selectCertList(this.detlVo.ycgNo);
          this.selectTrnList(this.detlVo.ycgNo);
          this.isUser = true;

          let searchVo = new PotMbmtMemberVo();
          searchVo.ycgNo = this.detlVo.ycgNo;
          this.potMbmtMemberService.selectMember(searchVo).subscribe(res => {
            this.detlVo.picFilepath = res.resultVo.picFilepath;
            this.mimgSrc = this.detlVo.picFilepath;
            if (this.detlVo.picFilepath != "") {
              this.isImg = true;
            } else {
              this.isImg = false;
            }
          });

          const codeVo = new CmmDetailCodeVo();
          codeVo.comnCd = 'POT_0065';
          this.cmmCodeService.selectCodeList(codeVo).subscribe(res1 => {
            for (let index = 0; index < res1.resultList.length; index++) {
              const element1 = res1.resultList[index];
              if (element1.cdVdval == this.detlVo.mbrLvlCd) {
                this.userRate = element1.userDefnVdval1;
              }
            }

            this.setAmt();
          });
        }
      } else {
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');

        this.detlVo.ycgNo = '';
        this.detlVo.userId = '';
        this.detlVo.userNm = '';
        this.detlVo.brthYmd = '';
        this.detlVo.brthYmd2 = this.detlVo.brthYmd;
        this.detlVo.phNoMdl = '';
        this.detlVo.celPhMdl = '';

        this.detlVo.phoneNumber = '';
        this.detlVo.mobileNumber = '';
        this.detlVo.gndrCd = '';
        this.detlVo.rentlOffCdArp = '';
        this.detlVo.zipCode = '';
        this.detlVo.lotNoAddr = '';
        this.detlVo.roadNoAddr = '';
        this.detlVo.dtlAddr = '';
        this.detlVo.dlvryPlace = '';
        this.detlVo.mbrLvlCd = '';
        this.detlVo.userDesc = '';
        this.detlVo.userDesc2 = '';

        this.detlVo.workerNm = '';
        this.detlVo.discCode = '';
        this.detlVo.userSttsCd = '';


        this.detlVo.mbrNm = '';
        this.detlVo.mbrId = '';
        this.detlVo.ycgMbrNo = 0;
        this.detlVo.dlvryCount = 0;
        this.detlVo.picFilepath = '';
        this.mimgSrc = "/amr/angular/assets/img/no-image.gif";

        this.insrList = new wjcCore.CollectionView();
        this.certList = new wjcCore.CollectionView();
        this.trnList = new wjcCore.CollectionView();
        this.isUser = false;
        this.isImg = false;
      }
      if (this.detlVo.userDesc2 != '') {
        this.color = 'red';
      } else {
        this.color = 'Black';
      }
    });
  }

  private mobileFormatter(outputParam: any): string {
    var formatValue = '';

    formatValue = outputParam.celPhFst + '-' + outputParam.celPhMdl + '-' + outputParam.celPhLst;
    if (formatValue === '--') formatValue = '';
    return formatValue;
  }

  private phoneFormatter(outputParam: any): string {
    var formatValue = '';

    formatValue = outputParam.phNoFst + '-' + outputParam.phNoMdl + '-' + outputParam.phNoLst;
    if (formatValue === '--') formatValue = '';
    return formatValue;
  }

  public selectMchnMgrListPopup() {
    this.calendarInstances.clear();
    this.potPtmtMchnService.selectMchnMgrListPopup(this.searchVo).subscribe((res) => {
      this.mchnList = new wjcCore.CollectionView();
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        const matchIndex = res.resultList.findIndex(item => String(item.mchnId) === String(this.detlVo.mchnId));

        if (matchIndex > -1) {
          const [matchedItem] = res.resultList.splice(matchIndex, 1);
          res.resultList.unshift(matchedItem);
        }
        this.isChangeRange = false;
        this.paging.pagingInfo.totalRecordCount = res.resultList.length;
        for (let index = 0; index < res.resultList.length; index++) {
          const element = res.resultList[index];
          const id = `calendar_${element.mchnId}`;
          this.trngList = element;

          try {
            element.picFilepath = element.picFilepath || '/amr/angular/assets/img/no-image.gif';
          } catch (error) { }

          const commonDetails =
            `<span style="font-size: 23px;">상세기종: ${element.mchnDtlNm.replace(/\r?\n/g, '')}</span>\n` +
            `<span>농기계그룹 : ${element.mchnGrpNm.replace(/\r?\n/g, '')}</span>\n` +
            `<span>형식           : ${element.formNm.replace(/\r?\n/g, '')}</span>\n` +
            `<span>규격           : ${element.amdType.replace(/\r?\n/g, '')}</span>\n` +
            `<span>일 임대료  : ${PipeUtil.number(element.rentlAmt)}</span>\n` +
            `<span>간략설명   : ${element.briefNm.replace(/\r?\n/g, '')}</span>`;

          if (element.oprtTpCd !== 'OP0001') {
            element.dtlMm =
              `${commonDetails}\n` +
              `<span>임작업 단위: ${this.cmmCodeService.getCode("POT_0079", element.wrkUnit)}</span>`;
          } else {
            element.dtlMm = commonDetails;
          }

          this.mchnList = new wjcCore.CollectionView(res.resultList);

          let calVo = JSON.parse(JSON.stringify(this.detlVo));
          calVo.mchnId = (element.mchnId).toString();
          calVo.mobileNumber = "";

          this.potRtmtReceService.calSelectMainDate(calVo).subscribe({
            next: (resMaint) => {
              try {
                this.firstDay = new Date(this.detlVo.fromDay);
                this.lastDay = DateUtil.addMonths(new Date(this.detlVo.fromDay), 2);

                let events: any[] = [];
                for (let i = 0; i < resMaint.resultList.length; i++) {
                  const maint = resMaint.resultList[i];
                  const dt = new Date(maint.dt);
                  const ymd = PipeUtil.timestampYYYYMMDD(dt);

                  const existing = events.find(e => e.date === ymd && e.type === maint.type);
                  if (existing) {
                    existing.msg += '|' + maint.comments;
                    existing.ship += '|' + maint.ship;
                    continue;
                  }

                  events.push({
                    date: ymd,
                    type: maint.type,
                    msg: maint.comments,
                    ship: maint.ship
                  });
                }

                this._events = events;
                const startDate = new Date(this.detlVo.fromDay);
                const period = this.maxPerd;
                const customCalendar = this.generateCustomCalendarHTML(startDate, period, events, id);

                setTimeout(() => {
                  const maxRetry = 100;
                  let retryCount = 0;

                  const tryInsertCalendar = () => {
                    const calendarElement = document.querySelector(`#${id}`);
                    if (calendarElement) {
                      calendarElement.replaceChildren(customCalendar);
                      this.calendarInstances.set(id, customCalendar);
                      console.log(`✅ ${id} 캘린더 생성 완료`, retryCount);

                      if (this.detlVo.rentBgnYmd && this.detlVo.rentEndYmd && Number(this.detlVo.mchnId) === Number(element.mchnId)) {
                        this.currentTargetId = id;
                        const ymdList: string[] = [];
                        const bgnDate = new Date(this.detlVo.rentBgnYmd);
                        const endDate = new Date(this.detlVo.rentEndYmd);
                        let cur = new Date(bgnDate);
                        while (cur <= endDate) {
                          ymdList.push(PipeUtil.timestampYYYYMMDD(cur));
                          cur.setDate(cur.getDate() + 1);
                        }
                        this.retryUntilTdRendered(id, ymdList);
                      }
                    } else {
                      retryCount++;
                      if (retryCount <= maxRetry) {
                        setTimeout(tryInsertCalendar, 50);
                      } else {
                        console.warn(`❗ ${id} 캘린더 생성 실패 - 최대 재시도 초과`);
                        this.formUtil.toastrMessage('error', '달력 렌더링에 실패했습니다. 새로고침하거나 관리자에게 문의해주세요.', 'T_ERROR');
                      }
                    }
                  };

                  tryInsertCalendar();
                }, 0);
              } catch (e) {
                console.error(`❗ ${id} 캘린더 처리 중 오류`, e);
                this.formUtil.toastrMessage('error', '달력 데이터 처리 중 오류가 발생했습니다.', 'T_ERROR');
              }
            },
            error: (err) => {
              console.error(`❗ ${id} 캘린더 데이터 로드 실패`, err);
              this.formUtil.toastrMessage('error', '달력 데이터를 불러오는 데 실패했습니다. 네트워크 상태를 확인해주세요.', 'T_ERROR');
            }
          });
        }
      } else {
        this.paging.init();
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.mchnList = new wjcCore.CollectionView();
      }

      this.data = res.resultList;
      this.detlEdit = false;
      this.mchnList = new wjcCore.CollectionView(res.resultList);

      setTimeout(() => {
        const cell = this.flexGrid.cells.getCellElement(0, 11);
        if (cell) {
          cell.classList.add("wj-state-active");
        }
      }, 100);

      this.flexGrid.hostElement.blur();
    });
  }


  public event_clickGrid(e: MouseEvent) {
    const ht: wjcGrid.HitTestInfo = this.flexGrid.hitTest(e);
  }

  public event_changedPagingInfo(pagingInfo: PaginationInfoVo) {
    this.formUtil.pagingToVo(this.searchVo, pagingInfo);
    if (pagingInfo.totalRecordCount > 0) {
      this.selectMchnMgrListPopup();
    }
  }
  /**
   * 등록
   */
  public async click_Regist() {
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if (validResult !== 'true') {
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
      return;
    }

    // 기본 세팅
    this.conVo = JSON.parse(JSON.stringify(this.detlVo));

    const rentlOffNm = this.cmmCodeService.getCode('POT_0070', this.conVo.rentlOffCd);
    const mchnDtlNmAll = this.cutFromDash(this.conVo.mchnDtlNm) + this.mchnDtlNmAll;
    const rentlAmtTotalAll = PipeUtil.number(this.conVo.rentlAmtTotal + this.rentlAmtTotalAll);
    const phone = await this.getPhoneFromCode(this.conVo.rentlOffCd);
    const rcvrCn = `임대신청완료되었습니다.\n농기계: ${mchnDtlNmAll}\n사업소: ${rentlOffNm}\n임대 시작일: ${this.getRentBgnEndYmd()}\n임대료: ${rentlAmtTotalAll}\n문의전화: ${phone}\n예약일 하루전 3시 이후 출고\n출고 전날이 공휴일의 경우 당일 오전 9시 이후 출고`;

    if (this.conVo.wkType === "직접입력" && !this.conVo.wkTypeSelf) {
      this.formUtil.modalMessage('warning', "작업종류 직접입력부분을 입력해주세요", 'T_WARN');
      return;
    }
    if (this.conVo.wkType === "직접입력") {
      this.conVo.wkType = this.conVo.wkTypeSelf;
    }

    // 유효성 경고문구
    const warningMessage = this.getExpiredWarning();

    // SMS 발송여부 확인
    const isSms = this.cmmCodeService.getParam("P_SMS_SEND_YN") === "Y";

    if (StringUtil.isNotEmpty(warningMessage)) {
      this.formUtil.confirmMessage(confirm => {
        if (confirm) {
          this.insertWithRetry(this.conVo, rcvrCn, isSms);
        }
      }, warningMessage, 'T_WARN');
    } else {
      this.insertWithRetry(this.conVo, rcvrCn, isSms);
    }
  }

  /**
   * 추가등록
   */
  public async click_RegistAdd() {
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);

    if (validResult !== 'true') {
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
      return;
    }
    console.log("detlvo.maintYn", this.detlVo.maintYn);
    this.conVo = JSON.parse(JSON.stringify(this.detlVo));
    this.mchnDtlNmAll = ", " + this.cutFromDash(this.conVo.mchnDtlNm) + this.mchnDtlNmAll;
    this.rentlAmtTotalAll = this.conVo.rentlAmtTotal + this.rentlAmtTotalAll;
    if (StringUtil.isEmpty(this.rentBgnYmd)) {
      this.rentBgnYmd = this.conVo.rentBgnYmd;
      this.rentEndYmd = this.conVo.rentEndYmd;
    }

    if (this.conVo.wkType == "직접입력") {
      if (this.conVo.wkTypeSelf) {
        this.conVo.wkType = this.conVo.wkTypeSelf;

      } else {
        this.formUtil.modalMessage('warning', "직접입력을 입력해주세요", 'T_WARN');
        return;
      }
    }
    const warningMessage = this.getExpiredWarning();
    if (StringUtil.isNotEmpty(warningMessage)) {
      this.formUtil.confirmMessage(confirm => {
        if (confirm) {
          this.insertWithRetry2(this.conVo);
        }
      }, warningMessage, 'T_WARN');
    } else {
      this.insertWithRetry2(this.conVo);
    }

  }

  /**
 * 임대연장
 */
  public async click_Extension() {
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if (validResult !== 'true') {
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
      return;
    }

    this.conVo = JSON.parse(JSON.stringify(this.detlVo));

    const rentlOffNm = this.cmmCodeService.getCode('POT_0070', this.conVo.rentlOffCd);
    const mchnDtlNmAll = this.cutFromDash(this.conVo.mchnDtlNm) + this.mchnDtlNmAll;
    const rentlAmtTotalAll = PipeUtil.number(this.conVo.rentlAmtTotal + this.rentlAmtTotalAll);
    const phone = await this.getPhoneFromCode(this.conVo.rentlOffCd);
    const rcvrCn = `연장신청이 완료되었습니다.\n농기계: ${mchnDtlNmAll}\n사업소: ${rentlOffNm}\n임대 시작일: ${this.getRentBgnEndYmd()}\n임대료: ${rentlAmtTotalAll}\n문의전화: ${phone}`;

    if (this.conVo.wkType === "직접입력" && !this.conVo.wkTypeSelf) {
      this.formUtil.modalMessage('warning', "작업종류 직접입력부분을 입력해주세요", 'T_WARN');
      return;
    }
    if (this.conVo.wkType === "직접입력") {
      this.conVo.wkType = this.conVo.wkTypeSelf;
    }
    this.conVo.skip = "";

    const warningMessage = this.getExpiredWarning();

    const isSms = this.cmmCodeService.getParam("P_SMS_SEND_YN") === "Y";

    if (StringUtil.isNotEmpty(warningMessage)) {
      this.formUtil.confirmMessage(confirm => {
        if (confirm) {
          this.extensionWithSms(this.conVo, rcvrCn, isSms);
        }
      }, warningMessage, 'T_WARN');
    } else {
      this.extensionWithSms(this.conVo, rcvrCn, isSms);
    }
  }

  /**
 * 수정
 */
  public async click_Update() {
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if (validResult !== 'true') {
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
      return;
    }

    if (this.detlVo.payAmt > this.detlVo.rentlAmtTotal) {
      this.detlVo.payAmt = this.detlVo.rentlAmtTotal;
    }

    this.conVo = JSON.parse(JSON.stringify(this.detlVo));

    // 문자 내용 준비
    const rentlOffNm = this.cmmCodeService.getCode('POT_0070', this.conVo.rentlOffCd);
    const mchnDtlNmAll = this.cutFromDash(this.conVo.mchnDtlNm) + this.mchnDtlNmAll;
    const rentlAmtTotalAll = PipeUtil.number(this.conVo.rentlAmtTotal + this.rentlAmtTotalAll);
    const phone = await this.getPhoneFromCode(this.conVo.rentlOffCd);
    const rcvrCn = `임대수정이 완료되었습니다.\n농기계: ${mchnDtlNmAll}\n사업소: ${rentlOffNm}\n임대 시작일: ${this.getRentBgnEndYmd()}\n임대 종료일: ${this.rentEndYmd}\n임대료: ${rentlAmtTotalAll}\n문의전화: ${phone}\n예약일 하루전 3시 이후 출고\n출고 전날이 공휴일의 경우 당일 오전 9시 이후 출고`;

    // 직접입력 확인
    if (this.conVo.wkType === "직접입력" && !this.conVo.wkTypeSelf) {
      this.formUtil.modalMessage('warning', "작업종류 직접입력부분을 입력해주세요", 'T_WARN');
      return;
    }
    if (this.conVo.wkType === "직접입력") {
      this.conVo.wkType = this.conVo.wkTypeSelf;
    }

    // 날짜 형식 맞춰서 변환
    this.conVo.storDt = new Date(this.conVo.storDt);
    this.conVo.dlvryDt = new Date(this.conVo.dlvryDt);
    this.conVo.skip = "";

    const warningMessage = this.getExpiredWarning();

    const isSms = this.cmmCodeService.getParam("P_SMS_SEND_YN") === "Y";

    if (StringUtil.isNotEmpty(warningMessage)) {
      this.formUtil.confirmMessage(confirm => {
        if (confirm) {
          this.updateWithSms(this.conVo, rcvrCn, isSms);
        }
      }, warningMessage, 'T_WARN');
    } else {
      this.updateWithSms(this.conVo, rcvrCn, isSms);
    }
  }

  // ================= 공통 메소드들 ======================

  private async getPhoneFromCode(rentlOffCd: string): Promise<string> {
    const codeVo = new CmmDetailCodeVo();
    codeVo.comnCd = 'POT_0070';
    const res = await lastValueFrom(this.cmmCodeService.selectCodeList(codeVo));
    const item = res.resultList.find(e => e.cdVdval === rentlOffCd);
    return item?.userDefnVdval3 || '';
  }

  private getRentBgnEndYmd(): string {
    if (StringUtil.isEmpty(this.rentBgnYmd)) {
      this.rentBgnYmd = this.conVo.rentBgnYmd;
      this.rentEndYmd = this.conVo.rentEndYmd;
    }
    return `${this.rentBgnYmd}\n임대 종료일: ${this.rentEndYmd}`;
  }

  private getExpiredWarning(): string {
    const isCertExpired = this.detlVo.certiNm && !this.certList?.items?.some(
      item => item.certiCd === this.detlVo.certiNm && new Date(item.valdEndYmd) >= new Date()
    );

    const isTrnExpired = this.detlVo.trnCrsNm && !this.trnList?.items?.some(
      item => item.trnCrsCd === this.detlVo.trnCrsNm && new Date(item.effEndYmd) >= new Date() && item.trnComStat === "Y"
    );

    if (isCertExpired && isTrnExpired) return "자격증명과 교육실적이 만료된 회원입니다. 임대신청을 하시겠습니까?";
    if (isCertExpired) return "자격증명이 만료된 회원입니다. 임대신청을 하시겠습니까?";
    if (isTrnExpired) return "교육실적이 만료된 회원입니다. 임대신청을 하시겠습니까?";
    return "";
  }

  private insertWithRetry(conVo, rcvrCn, isSms: boolean) {
    this.potRtmtReceService.insertRece(conVo).subscribe(res => {
      if (StringUtil.isNotEmpty(res.resultVo.errorMessage)) {
        this.formUtil.confirmMessage(confirm => {
          if (confirm) {
            conVo.skip = "skip";
            this.potRtmtReceService.insertRece(conVo).subscribe(() => {
              conVo.skip = "";
              if (isSms) this.sendSms(rcvrCn, conVo.mobileNumber);
              else this.finalizeSuccess();
            });
          } else {
            conVo.skip = "";
            this.tabSet.tabs[0].active = true;
            this.isCellFocused = false;
            window.scrollTo({
              top: 0,
              left: 0,
              behavior: 'smooth'
            });
            this.detlVo.dlvryType = "DLI001";
            this.changed_dlvryAgent();
            this.ngAfterViewInit();
          }
        }, res.resultVo.errorMessage, "T_WARN");
      } else {
        if (isSms) this.sendSms(rcvrCn, conVo.mobileNumber);
        else this.finalizeSuccess();
      }
    });
  }

  private insertWithRetry2(conVo) {
    this.potRtmtReceService.insertRece(conVo).subscribe(res => {
      if (StringUtil.isNotEmpty(res.resultVo.errorMessage)) {
        this.formUtil.confirmMessage(confirm => {
          if (confirm) {
            conVo.skip = "skip";
            this.potRtmtReceService.insertRece(conVo).subscribe(() => {
              conVo.skip = "";
              this.formUtil.toastrMessage('info', 'msg.00084', 'T_INFO');
              this.tabSet.tabs[0].active = true;
              this.isCellFocused = false;
              window.scrollTo({
                top: 0,
                left: 0,
                behavior: 'smooth'
              });
              this.detlVo.dlvryType = "DLI001";
              this.changed_dlvryAgent();
              this.ngAfterViewInit();
            });
          } else {
            conVo.skip = "";
            this.tabSet.tabs[0].active = true;
            this.isCellFocused = false;
            window.scrollTo({
              top: 0,
              left: 0,
              behavior: 'smooth'
            });
            this.detlVo.dlvryType = "DLI001";
            this.changed_dlvryAgent();
            this.ngAfterViewInit();
          }
        }, res.resultVo.errorMessage, "T_WARN");
      } else {
        this.formUtil.toastrMessage('info', 'msg.00084', 'T_INFO');
        this.tabSet.tabs[0].active = true;
        this.isCellFocused = false;
        window.scrollTo({
          top: 0,
          left: 0,
          behavior: 'smooth'
        });
        this.detlVo.dlvryType = "DLI001";
        this.changed_dlvryAgent();
        this.ngAfterViewInit();
      }
    });
  }

  private extensionWithSms(conVo, rcvrCn, isSms: boolean) {
    this.potRtmtReceService.extensionRece(conVo).subscribe((res) => {
      if (StringUtil.isNotEmpty(res.resultVo.errorMessage)) {
        this.formUtil.confirmMessage(confirm => {
          if (confirm) {
            conVo.skip = "skip";
            this.potRtmtReceService.extensionRece(conVo).subscribe(() => {
              conVo.skip = "";
              if (isSms) this.sendSms(rcvrCn, conVo.mobileNumber);
              else this.finalizeSuccess();
            });
          } else {
            this.id = "ex" + this.id;
            conVo.skip = "";
            this.tabSet.tabs[0].active = true;
            this.isCellFocused = false;
            window.scrollTo({
              top: 0,
              left: 0,
              behavior: 'smooth'
            });
            this.detlVo.dlvryType = "DLI001";
            this.changed_dlvryAgent();
            this.ngAfterViewInit();
          }
        }, res.resultVo.errorMessage, "T_WARN");
      } else {
        if (isSms) this.sendSms(rcvrCn, conVo.mobileNumber);
        else this.finalizeSuccess();
      }
    });
  }

  private updateWithSms(conVo, rcvrCn, isSms: boolean) {
    this.potRtmtReceService.updateRece(conVo).subscribe((res) => {
      if (StringUtil.isNotEmpty(res.resultVo.errorMessage)) {
        this.formUtil.confirmMessage(confirm => {
          if (confirm) {
            conVo.skip = "skip";
            this.potRtmtReceService.updateRece(conVo).subscribe(() => {
              conVo.skip = "";
              if (isSms) this.sendSms(rcvrCn, conVo.mobileNumber);
              else this.finalizeSuccess();
            });
          } else {
            conVo.skip = "";
            this.tabSet.tabs[0].active = true;
            this.isCellFocused = false;
            window.scrollTo({
              top: 0,
              left: 0,
              behavior: 'smooth'
            });
            this.detlVo.dlvryType = "DLI001";
            this.changed_dlvryAgent();
            this.ngAfterViewInit();
          }
        }, res.resultVo.errorMessage, "T_WARN");
      } else {
        if (isSms) this.sendSms(rcvrCn, conVo.mobileNumber);
        else this.finalizeSuccess();
      }
    });
  }

  private sendSms(rcvrCn, mobileNumber) {
    const initParam = { dataItem: mobileNumber, rcvrCn };
    let popupRef: BsModalRef = this.modalService.show(SymtSmsMmPopupComponent, {
      class: "modal-xlg", ignoreBackdropClick: true, initialState: initParam
    });
    const subscription = this.modalService.onHidden.subscribe(() => {
      if (this.formUtil.checkClosePopup(this.popupRef) && popupRef.content.snsConfirmPopup) {
        subscription.unsubscribe();
        this.finalizeSuccess();
      }
    });
  }

  private finalizeSuccess() {
    this.formUtil.toastrMessage("info", "msg.00084", "T_INFO");
    this._click_List();
  }

  public async click_member() {
    // this.selectId = this.flexGrid.selectedRows[0].dataItem.rcptSeq;
    const MbmtMemberMgrDComponent = await this.comCompImportService.importComponent('MbmtMemberMgrDComponent');
    // 비밀번호 확인 팝업

    // const outputParam: any = this.popupRef.content.outputParam;
    // if (outputParam === 'Y') {

    // }

    const initParam = {
      viewComponent: MbmtMemberMgrDComponent,
      title: 'T_MBMVER_DTL',
      headerVisible: false,
      dataParam: { 'callTp': 'pop', 'ycgNo': this.selectId }
    };
    this.popupRef = this.modalService.show(CmmViewPopupComponent, { class: 'modal-xlg', initialState: initParam });
    const subscription2 = this.modalService.onHidden.subscribe((reason: string) => {
      if (this.formUtil.checkClosePopup(this.popupRef)) {
        let memberVo = new PotMbmtMemberVo();
        memberVo.ycgNo = this.selectId + '';
        // memberVo.searchId = btoa(unescape(encodeURIComponent(this.detlVo.searchId)));
        this.potMbmtMemberService.searchMember(memberVo).subscribe(res => {
          if (ArrayUtil.isNotEmpty(res.resultList)) {
            let param = res.resultList[0];
            this.detlVo.ycgNo = param.ycgNo; // 코드 세팅
            this.selectId = param.ycgNo;

            this.detlVo.userId = param.userId;
            this.detlVo.userNm = param.userNm;
            this.detlVo.brthYmd = param.brthYmd;
            this.detlVo.brthYmd2 = this.detlVo.brthYmd;
            this.detlVo.phNoMdl = param.phNoMdl;
            this.detlVo.celPhMdl = param.celPhMdl;

            this.detlVo.phoneNumber = this.phoneFormatter(param);
            this.detlVo.mobileNumber = this.mobileFormatter(param);
            this.detlVo.gndrCd = param.gndrCd;
            this.detlVo.rentlOffCdArp = param.rentlOffCdArp;
            this.detlVo.zipCode = param.zipCode;
            this.detlVo.lotNoAddr = param.lotNoAddr;
            this.detlVo.roadNoAddr = param.roadNoAddr;
            this.detlVo.dtlAddr = param.dtlAddr;
            this.detlVo.mbrLvlCd = param.mbrLvlCd;
            this.detlVo.userDesc = param.userDesc;


            this.detlVo.workerNm = param.userNm;
            this.detlVo.discCode = param.mbrLvlCd;
            this.detlVo.userSttsCd = param.userSttsCd;
            this.detlVo.picFilepath = param.picFilepath;
            this.mimgSrc = this.detlVo.picFilepath;


            this.detlVo.mbrNm = param.userNm;
            this.detlVo.mbrId = param.userId;
            this.detlVo.ycgMbrNo = param.ycgNo;

            this.selectInsrsList(this.detlVo.ycgNo);
            this.selectCertList(this.detlVo.ycgNo);
            this.selectTrnList(this.detlVo.ycgNo);
            this.isUser = true;
            if (this.detlVo.picFilepath != "") {
              this.isImg = true;
            }
          } else {
            this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
            this.detlVo.ycgNo = '';
            this.detlVo.userId = '';
            this.detlVo.userNm = '';
            this.detlVo.brthYmd = '';
            this.detlVo.brthYmd2 = this.detlVo.brthYmd;
            this.detlVo.phNoMdl = '';
            this.detlVo.celPhMdl = '';

            this.detlVo.phoneNumber = '';
            this.detlVo.mobileNumber = '';
            this.detlVo.gndrCd = '';
            this.detlVo.rentlOffCdArp = '';
            this.detlVo.zipCode = '';
            this.detlVo.lotNoAddr = '';
            this.detlVo.roadNoAddr = '';
            this.detlVo.dtlAddr = '';
            this.detlVo.mbrLvlCd = '';
            this.detlVo.userDesc = '';


            this.detlVo.workerNm = '';
            this.detlVo.discCode = '';
            this.detlVo.userSttsCd = '';


            this.detlVo.mbrNm = '';
            this.detlVo.mbrId = '';
            this.detlVo.ycgMbrNo = 0;

            this.insrList = new wjcCore.CollectionView();
            this.certList = new wjcCore.CollectionView();
            this.trnList = new wjcCore.CollectionView();

            this.isUser = false;
            this.isImg = false;
          }
        });
        subscription2.unsubscribe();
      } else { }
    });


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

  /**
   * 이력정보 표시
   */
  public click_History() {
    this.formUtil.showHistory(this.detlVo);
  }

  public event_selectTab(tabIndex: number, event: any) {
    if (!event.hasOwnProperty('tabset')) {
      return;
    }
  }

  public event_initGrid1(flexGrid: WjFlexGrid) {
    // var s = 'trnStrYmd'.concat('trnEndYmd');
    const gridLayout = [
      { header: 'L_INSR_NM', binding: 'insrCd', width: '*', align: 'center', dataMap: WijmoUtil.buildDataMap('COM_0088', 'LABEL') },
      { header: 'L_VALD_STRT_DT', binding: 'valdStrYmd', width: 100, align: 'center' },
      { header: 'L_VALD_END_DT', binding: 'valdEndYmd', width: 100, align: 'center', format: 'n0' },
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
    // this.selectHistoryList(this.detlVo.ycgNo);
    // flexGrid.
  }

  public event_initGrid2(flexGrid: WjFlexGrid) {
    // var s = 'trnStrYmd'.concat('trnEndYmd');
    const gridLayout = [
      { header: 'L_CRTFITE_NM', binding: 'certiCd', width: '*', align: 'center', dataMap: WijmoUtil.buildDataMap('POT_0068', 'LABEL') },
      { header: 'L_VALD_STRT_DT', binding: 'valdStrYmd', width: 100, align: 'center' },
      { header: 'L_VALD_END_DT', binding: 'valdEndYmd', width: 100, align: 'center', format: 'n0' },
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
    // this.selectHistoryList(this.detlVo.ycgNo);
  }

  public event_initGrid3(flexGrid: WjFlexGrid) {
    // var s = 'trnStrYmd'.concat('trnEndYmd');
    const gridLayout = [
      // { header: 'L_TRNG_ID', binding: 'trnCrsId', width: 100, align: 'center' },
      // { header: 'L_TRNG_COUR', binding: 'trnCrsCd', width: '*', align: 'center', dataMap: WijmoUtil.buildDataMap('COM_0105', 'LABEL') },
      // { header: 'L_TRNG_YEAR', binding: 'trnTrsYr', width: '*', align: 'center' },
      // { header: 'L_TRNG_COUNT', binding: 'trnCrsTm', width: '*', align: 'center' },
      { header: 'L_TRNG_TITLE', binding: 'trnTitleNm', width: '*', align: 'center' },
      { header: 'L_TRNG_COM', binding: 'trnComStat', width: 60, align: 'center', dataMap: WijmoUtil.buildDataMap('POT_0072', 'LABEL') },
      // { header: 'L_TRNG_STR_YMD', binding: 'trnStrYmd', width: '*', align: 'center' },
      // { header: 'L_TRNG_END_YMD', binding: 'trnEndYmd', width: '*', align: 'center' },
      { header: 'L_TRNG_EFF_STR_DATE', binding: 'effStrYmd', width: 100, align: 'center' },
      { header: 'L_TRNG_EFF_END_DATE', binding: 'effEndYmd', width: 100, align: 'center' },
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
    // this.selectHistoryList(this.detlVo.ycgNo);
  }

  public selectInsrsList(ycgNo: string) {
    this.potMbmtMemberService.selectInsrList(ycgNo).subscribe(res => {
      for (let index = 0; index < res.resultList.length; index++) {
        const element = res.resultList[index];
        if (element.insrCd == 'IN9999') {
          element.insrCd = element.insrDtlNm;
        }
        if (this.insrEndYmd <= new Date(res.resultList[index].valdEndYmd)) {
          this.insrYN = false;
        }
      }
      this.insrList = new wjcCore.CollectionView(ArrayUtil.fill(res.resultList, 'chkSel', false)); // 조회결과 Grid세팅
      if (this.insrYN && this.insrCheck == "Y") {
        this.formUtil.modalMessage('warning', 'msg.03623', 'T_WARN');
      }
      console.debug('res=' + res);
    });
  }

  private selectCertList(ycgNo: string) {
    this.potMbmtMemberService.selectCertList(ycgNo).subscribe(res => {
      this.certList = new wjcCore.CollectionView(ArrayUtil.fill(res.resultList, 'chkSel', false)); // 조회결과 Grid세팅
      console.debug('res=' + res);
    });
  }

  private selectTrnList(ycgNo: string) {
    this.potRtmtTrngService.selectMemberTrngListAll(parseInt(ycgNo)).subscribe(res => {
      for (let index = 0; index < res.resultList.length; index++) {
        const element = res.resultList[index];
        if (element.trnTitleNm == '') {
          element.trnTitleNm = element.trnDtlNm;
        }
      }
      this.trnList = new wjcCore.CollectionView(ArrayUtil.fill(res.resultList, 'chkSel', false)); // 조회결과 Grid세팅
      console.debug('res=' + res);
    });
  }

  public event_initGrid(flexGrid: WjFlexGrid) {
    flexGrid.columns[0].visible = false;
    flexGrid.columns[1].visible = false;
    flexGrid.columns[2].visible = false;
    flexGrid.columns[3].visible = false;
    flexGrid.columns[4].visible = false;
    flexGrid.columns[5].visible = false;
    flexGrid.columns[6].visible = false;
    flexGrid.columns[7].visible = false;
    flexGrid.columns[8].visible = false;
    flexGrid.columns[9].visible = false;
    flexGrid.columns[10].visible = false;


    flexGrid.selectionChanged.addHandler((s, e) => {
      setTimeout(() => {
        try {
          this.chageinput = this.flexGrid.selectedRows[0].dataItem.oprtTpCd == 'OP0001';
          if (!this.chageinput) {
            this.detlVo.rentlPerd = 1;
          }
          const calendarId = 'calendar_' + this.flexGrid.selectedRows[0].index;
          this.updateCalendarSelection(calendarId);
          this.detlVo.mchnId = this.flexGrid.selectedRows[0].dataItem.mchnId;
          this.detlVo.amdNm = this.flexGrid.selectedRows[0].dataItem.amdNm;
          this.detlVo.workNm = this.flexGrid.selectedRows[0].dataItem.workNm;
          this.detlVo.mchnGrpNm = this.flexGrid.selectedRows[0].dataItem.mchnGrpNm;
          this.detlVo.mchnDtlNm = this.flexGrid.selectedRows[0].dataItem.mchnDtlNm;
          this.detlVo.examTrm = this.flexGrid.selectedRows[0].dataItem.examTrm;
          this.detlVo.trnCrsNm = this.flexGrid.selectedRows[0].dataItem.trnCrsNm;
          this.detlVo.certiNm = this.flexGrid.selectedRows[0].dataItem.certiNm;
          this.transPortRentlOffCd = this.search_rentloffcd(this.flexGrid.selectedRows[0].dataItem.rentlOffCd);
          this.setAmt();

        } catch (error) {
          this.detlVo.mchnId = undefined;
          this.detlVo.amdNm = "";
          this.detlVo.workNm = "";
          this.detlVo.mchnGrpNm = "";
          this.detlVo.mchnDtlNm = "";
          this.detlVo.examTrm = 0;
          this.detlVo.trnCrsNm = "";
          this.detlVo.certiNm = "";
          this.transPortRentlOffCd = "";
        }
        try {
          let itemSource = [];
          let wkVo: PotRtmtReceVo = new PotRtmtReceVo();
          wkVo.amdNm = this.flexGrid.selectedRows[0].dataItem.amdNm;
          wkVo.workNm = this.flexGrid.selectedRows[0].dataItem.workNm;
          this.potRtmtReceService.selectWkType(wkVo).subscribe(resWkType => {
            if (StringUtil.isNotEmpty(resWkType.resultList)) {
              let elementWkType = resWkType.resultList;
              for (let index = 0; index < size(elementWkType); index++) {
                // elementWkType[index].wkType
                if (StringUtil.isNotBlank(elementWkType[index].wkType)) {
                  itemSource.push({ item: elementWkType[index].wkType, itemNm: elementWkType[index].wkType });
                }
                // this.itemSource.push({ item: '직접입력', itemNm: '직접입력' });
              }
            }
            itemSource.push({ item: '기타', itemNm: '기타' });
            itemSource.push({ item: '직접입력', itemNm: '직접입력' });
            this.itemSource = itemSource;
            if (
              (this.beforeAmdNm?.trim() || '') !== (this.detlVo.amdNm?.trim() || '') ||
              (this.beforeWorkNm?.trim() || '') !== (this.detlVo.workNm?.trim() || '')
            ) {
              if (this.itemSource.length > 2) {
                this.detlVo.wkType = itemSource[0].item;
              } else {
                this.detlVo.wkType = '기타';
              }
              this.beforeAmdNm = this.detlVo.amdNm;
              this.beforeWorkNm = this.detlVo.workNm;
            }
          });
        } catch (error) {

        }

      });
    });


    flexGrid.gotFocus.addHandler((s, e) => {
      setTimeout(() => {
        try {
          this.chageinput = this.flexGrid.selectedRows[0].dataItem.oprtTpCd == 'OP0001';
          if (!this.chageinput) {
            this.detlVo.rentlPerd = 1;
          }
          const calendarId = 'calendar_' + this.flexGrid.selectedRows[0].index;
          this.updateCalendarSelection(calendarId);
          this.detlVo.mchnId = this.flexGrid.selectedRows[0].dataItem.mchnId;
          this.detlVo.amdNm = this.flexGrid.selectedRows[0].dataItem.amdNm;
          this.detlVo.workNm = this.flexGrid.selectedRows[0].dataItem.workNm;
          this.detlVo.mchnGrpNm = this.flexGrid.selectedRows[0].dataItem.mchnGrpNm;
          this.detlVo.mchnDtlNm = this.flexGrid.selectedRows[0].dataItem.mchnDtlNm;
          this.detlVo.examTrm = this.flexGrid.selectedRows[0].dataItem.examTrm;
          this.detlVo.trnCrsNm = this.flexGrid.selectedRows[0].dataItem.trnCrsNm;
          this.detlVo.certiNm = this.flexGrid.selectedRows[0].dataItem.certiNm;
          this.transPortRentlOffCd = this.search_rentloffcd(this.flexGrid.selectedRows[0].dataItem.rentlOffCd);
          this.setAmt();

        } catch (error) {
          this.detlVo.mchnId = undefined;
          this.detlVo.amdNm = "";
          this.detlVo.workNm = "";
          this.detlVo.mchnGrpNm = "";
          this.detlVo.mchnDtlNm = "";
          this.detlVo.examTrm = 0;
          this.detlVo.trnCrsNm = "";
          this.detlVo.certiNm = "";
          this.transPortRentlOffCd = "";
        }
        try {
          let itemSource = [];
          let wkVo: PotRtmtReceVo = new PotRtmtReceVo();
          wkVo.amdNm = this.flexGrid.selectedRows[0].dataItem.amdNm;
          wkVo.workNm = this.flexGrid.selectedRows[0].dataItem.workNm;
          this.potRtmtReceService.selectWkType(wkVo).subscribe(resWkType => {
            if (StringUtil.isNotEmpty(resWkType.resultList)) {
              let elementWkType = resWkType.resultList;
              for (let index = 0; index < size(elementWkType); index++) {
                // elementWkType[index].wkType
                if (StringUtil.isNotBlank(elementWkType[index].wkType)) {
                  itemSource.push({ item: elementWkType[index].wkType, itemNm: elementWkType[index].wkType });
                }
                // this.itemSource.push({ item: '직접입력', itemNm: '직접입력' });
              }
            }
            itemSource.push({ item: '기타', itemNm: '기타' });
            itemSource.push({ item: '직접입력', itemNm: '직접입력' });
            this.itemSource = itemSource;
            if (
              (this.beforeAmdNm?.trim() || '') !== (this.detlVo.amdNm?.trim() || '') ||
              (this.beforeWorkNm?.trim() || '') !== (this.detlVo.workNm?.trim() || '')
            ) {
              if (this.itemSource.length > 2) {
                this.detlVo.wkType = itemSource[0].item;
              } else {
                this.detlVo.wkType = '기타';
              }
              this.beforeAmdNm = this.detlVo.amdNm;
              this.beforeWorkNm = this.detlVo.workNm;
            }
          });
        } catch (error) {

        }


      });
    });


    // flexGrid.columns[5].visible = false;
    // var s = 'trnStrYmd'.concat('trnEndYmd');
    // const gridLayout = [
    //   { header: 'L_CRTFITE_NM', binding: 'comnCd', width: '*', align: 'left' },
    //   { header: 'L_VALD_STRT_DT', binding: 'comnCdNm', width: 100, align: 'center' },
    //   { header: 'L_VALD_END_DT', binding: 'pageSize', width: 100, align: 'center', format: 'n0' },
    // ];
    // const grid = new ColumnProvider(flexGrid, gridLayout);
    // this.selectHistoryList(this.detlVo.ycgNo);
    let colCnt = flexGrid.rowHeaders.columns.length;
    // flexGrid.rowHeaders.columns.removeAt(colCnt - 1);

    flexGrid.isReadOnly = true;

    let scrollArea = document.querySelectorAll('[wj-part="root"]')[6];
    window.addEventListener(
      'scroll',
      (e) => {
        if (this.isCellFocused) {
          this.isCellFocused = false;
          document.documentElement.scrollTop = this.lastScrollTop;
        }
      },
      true
    );

    try {
      scrollArea.addEventListener(
        'mousedown',
        (e) => {
          this.isDown = true;
          this.isCellFocused = true;
          this.lastScrollTop = document.documentElement.scrollTop;
        },
        true
      );

      scrollArea.addEventListener(
        'mousemove',
        (e) => {
          if (this.isDown) {
            this.isCellFocused = true;
            this.lastScrollTop = document.documentElement.scrollTop;
            // isCellFocused = true;
            // lastScrollTop = document.documentElement.scrollTop;
          }
          // isCellFocused = true;
          // lastScrollTop = document.documentElement.scrollTop;
        },
        true
      );

      scrollArea.addEventListener(
        'mouseup',
        (e) => {
          this.isDown = false;
          this.isCellFocused = true;
          this.lastScrollTop = document.documentElement.scrollTop;
        },
        true
      );
    } catch (error) {

    }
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
        case 'calendar':
          formatValue = '<div class="container-fluid">' +
            '<wj-calendar [showHeader]="false" [min] = "firstDay"[max] = "lastDay" >' +
            '</wj-calendar>' +
            '</div>';
          html = '<div>' + formatValue + '</div>';
          cell.innerHTML = html;
          break;
      }
    }
  }




  public imageLoad() {
    try {
      this.fileObj = this.uploader.downloader[0];
      if (this.fileObj.atchFileId) { // 첨부파일 조회의 경우
        this.fileLoad(this.fileObj.atchFileId, this.fileObj.atchFileSrno);
      } else { // 임시파일 조회의 경우
        this.imgSrc = `/cmm/tempImgView.do?tempAtchFileId=${this.fileObj.tempAtchFileId}`;
        this.imgArr.push(LocaleConstants.contextRoot + this.imgSrc);
        // this.imgLoaded = true;
      }
    } catch (error) {

    }
  }

  public fileLoad(atchFileId: string, atchFileSrno: string) {
    this.cmmFileService.imgView(atchFileId, atchFileSrno).subscribe((resp: any) => {
      const file: File = resp;
      const mimeType = file.type;
      if (mimeType.match(/image\/*/) == null) {
        return;
      }
      const reader = new FileReader();
      reader.readAsDataURL(file);

      reader.onload = (event) => {
        this.imgSrc = reader.result;
        this.imgArr.push(this.imgSrc);
        // this.imgLoaded = true;
      }
    });
  }

  public event_cellEditEnded(editGrid: WjFlexGrid, event: wjcGrid.CellRangeEventArgs) {
  }

  updateValue(s: wjInput.Calendar, cell: any) {
    setTimeout(() => {
      // console.log(s);
      // cell.item.date = s.value;
    });
  }

  public changed_fromDay(e: any) {
    if (this.init) {
      this.selectMchnMgrListPopup();
    }
  }

  public change_rentlPerd() {
    console.log(this.currentTargetId);
    if (this.detlVo.rentBgnYmd && this.currentTargetId) {
      const calendarEl = document.querySelector(`#${this.currentTargetId}`);
      if (!calendarEl) return;

      const table = calendarEl.querySelector('table');
      if (!table) return;

      const bgMap = this.defaultBgMaps.get(this.currentTargetId);
      const prevCells = this.allSelectedCalendarCellsMap.get(this.currentTargetId) || [];

      // 기존 셀 배경 복원
      prevCells.forEach(c => {
        const restoreYmd = c.dataset['date'];
        if (restoreYmd && bgMap?.has(restoreYmd)) {
          c.style.backgroundColor = bgMap.get(restoreYmd)!;
        } else {
          c.style.backgroundColor = 'white';
        }
      });

      const selectedCells: HTMLTableCellElement[] = [];
      const startDate = new Date(this.detlVo.rentBgnYmd);
      const perd = this.detlVo.rentlPerd;
      let validCount = 0;
      let curDate = new Date(startDate);
      let actualEndDate = new Date(startDate);

      while (validCount < perd) {
        const curYmd = PipeUtil.timestampYYYYMMDD(curDate);
        const td = table.querySelector(`td[data-date="${curYmd}"]`) as HTMLTableCellElement | null;

        if (td) {
          td.style.backgroundColor = '#a8e6a2';
          selectedCells.push(td);
        }

        // ✅ 시각적 표시 여부와 관계없이 날짜는 증가
        validCount++;
        actualEndDate = new Date(curDate);
        curDate.setDate(curDate.getDate() + 1);
      }

      this.allSelectedCalendarCellsMap.set(this.currentTargetId, selectedCells);
      this.detlVo.rentEndYmd = PipeUtil.timestampYYYYMMDD(actualEndDate);
      this.setAmt();
    }
  }




  /**
   * 임대료 산출
   */
  public setAmt() {
    console.log("요금계산");
    if (this.flexGrid.selectedRows.length == 0 && this.id === '_new') {
      this.detlVo.rentlAmt = 0;
      return;
    }
    let reeRate = 1;
    let realrentlPerd = 0;
    if (this.flexGrid.selectedRows[0]?.dataItem?.amdNm === "농기계용사다리") {
      // 사다리일 경우 임대료 계산시 임대일 배율 1일로 고정
      this.isLadder = true;
      realrentlPerd = 1;
      if (this.flexGrid.selectedRows[0].dataItem.rentlAmt == 0 && this.isLadderInit) {
        this.isLadderInit = false;
        this.detlVo.continuous = 'Y';
      }
    } else {
      this.isLadder = false;
      this.detlVo.continuous = 'N';
      realrentlPerd = this.detlVo.rentlPerd;
    }
    let rentlAmt = this.flexGrid.selectedRows[0]?.dataItem?.rentlAmt
    if (this.flexGrid.selectedRows[0]?.dataItem?.oprtTpCd != 'OP0001') {
      rentlAmt = this.flexGrid.selectedRows[0]?.dataItem?.wrkAgntAmt * this.detlVo.amntWorkLoad;
    }
    if (this.detlVo.waiverTypeCd != 'WVR001' && this.waiverTypeCdRateMap.has(this.detlVo.waiverTypeCd)) {
      const value = this.waiverTypeCdRateMap.get(this.detlVo.waiverTypeCd);
      const waiverRate = isNaN(Number(value)) ? 0 : Number(value);
      if (this.city == "경상북도 영양군") {
        this.detlVo.rentlAmtTotal = rentlAmt * realrentlPerd * waiverRate;
      }
      else {
        this.detlVo.rentlAmtTotal = this.floorToHundreds(rentlAmt * realrentlPerd * waiverRate);
      }
      this.detlVo.rentlAmt = rentlAmt * waiverRate;
      this.detlVo.reductionRate = (1.0 - waiverRate);
      this.detlVo.reductionRateDis = this.detlVo.reductionRate * 100;
      if (this.detlVo.includeAmt == 'Y') {
        this.detlVo.rentlAmtTotal = this.detlVo.rentlAmtTotal + this.detlVo.dlvryAmt;
      }
    } else if (this.eventList.length > 0) {
      // 감면 이벤트 존재
      reeRate = parseFloat(this.eventList[0].userDefnVdval1);

      switch (this.eventList[0].cdVdval) {
        case "REE001":

          break;
        case "REE002":

          break;
        case "REE003":

          break;
        case "REE004":
          let userAmt = rentlAmt * realrentlPerd * this.userRate;
          let eventAmt = rentlAmt * realrentlPerd * reeRate;
          let userAmtDay = rentlAmt * this.userRate;
          let eventAmtDay = rentlAmt * reeRate;
          if (userAmt > eventAmt) {
            if (this.city == "경상북도 영양군") {
              this.detlVo.rentlAmtTotal = eventAmt;
            }
            else {
              this.detlVo.rentlAmtTotal = this.floorToHundreds(eventAmt);
            }
            if (this.detlVo.includeAmt == 'Y') {
              this.detlVo.rentlAmtTotal = this.detlVo.rentlAmtTotal + this.detlVo.dlvryAmt;
            }
            this.detlVo.rentlAmt = eventAmtDay;
            this.detlVo.reductionRate = (1.0 - reeRate);
            this.detlVo.reductionRateDis = this.detlVo.reductionRate * 100;
          } else {
            if (this.city == "경상북도 영양군") {
              this.detlVo.rentlAmtTotal = userAmt;
            }
            else {
              this.detlVo.rentlAmtTotal = this.floorToHundreds(userAmt);
            }
            if (this.detlVo.includeAmt == 'Y') {
              this.detlVo.rentlAmtTotal = this.detlVo.rentlAmtTotal + this.detlVo.dlvryAmt;
            }
            this.detlVo.rentlAmt = userAmtDay;
            this.detlVo.reductionRate = (1.0 - this.userRate);
            this.detlVo.reductionRateDis = this.detlVo.reductionRate * 100;
          }
          break;
        case "REE005":

          break;
        case "REE006":

          break;
        case "REE007":

          break;
        case "REE008":

          break;
        default:

          break;
      }
    } else {
      // 감면 이벤트 미존재
      if (this.city == "경상북도 영양군") {
        this.detlVo.rentlAmtTotal = rentlAmt * realrentlPerd * this.userRate;
      }
      else {
        this.detlVo.rentlAmtTotal = this.floorToHundreds(rentlAmt * realrentlPerd * this.userRate);
      }
      this.detlVo.rentlAmt = rentlAmt * this.userRate;
      this.detlVo.reductionRate = (1.0 - this.userRate);
      this.detlVo.reductionRateDis = this.detlVo.reductionRate * 100;
      if (this.detlVo.includeAmt == 'Y') {
        this.detlVo.rentlAmtTotal = this.detlVo.rentlAmtTotal + this.detlVo.dlvryAmt;
      }
    }
    this.detlVo.basicRentlAmt = rentlAmt;

    if (this.detlVo.continuous == 'Y') {
      this.detlVo.rentlAmtTotal = 0;
      this.detlVo.rentlAmt = 0;
      // this.detlVo.basicRentlAmt = 0;
    }
    // console.log("(this.city", this.city)
    if (this.city == "경상북도 의성군" && this.detlVo.reductionRate == 1) {
      this.detlVo.payMethCd = "PAY006";
    } else if (this.city == "경상북도 예천군") {
      this.detlVo.payMethCd = "PAY001";
    } else if (this.city == "경상북도 칠곡군") {
      this.detlVo.payMethCd = "PAY005";
    }
    else {
      this.detlVo.payMethCd = "PAY002";
    }
  }

  floorToHundreds(value: number): number {
    return Math.floor(value / 100) * 100;
  }

  goBack(): void {
    this.PlatformLocation.back();
  }

  public backToTop() {
    // Scroll | button show/hide
    window.addEventListener('scroll', () => {
      try {
        if (document.querySelector('html').scrollTop > 250) {
          document.getElementById('go-top').style.display = "block";
        } else {
          document.getElementById('go-top').style.display = "none";
        }
      } catch (error) {

      }
    });
    // back to top
    document.getElementById('go-top').addEventListener('click', () => {
      this.isCellFocused = false;
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'smooth'
      });
    })
  };

  show_picture() {
    this.picshow = true;
  }

  nshow_picture() {
    this.picshow = false;
  }

  public event_autoBlured(event: any) {
  }

  addData(newData: any) {
    if (newData === null || newData === undefined) {
      return; // null 또는 undefined는 무시
    }

    // 기존 값 제거
    const existingIndex = this.searchIdSource.indexOf(newData);
    if (existingIndex !== -1) {
      this.searchIdSource.splice(existingIndex, 1); // 중복 값 제거
    }

    // 새로운 값 추가
    this.searchIdSource.unshift(newData);

    while (this.searchIdSource.length > 10) {
      this.searchIdSource.pop();
    }

    localStorage.setItem('rtmt-rece-mgr-d-searchId', JSON.stringify(this.searchIdSource));

  }

  selectTransPortAmt() {
    const codeVo = new CmmDetailCodeVo();
    codeVo.comnCd = 'RTM_0002';
    this.cmmCodeService.selectCodeList(codeVo).subscribe(res => {
      for (let index = 0; index < res.resultList.length; index++) {
        const element = res.resultList[index];
        this.transportAmtMap.set(element.cdVdval, element.userDefnVdval1)
      }
    });
  }

  selectWaiverTypeRate() {
    const codeVo = new CmmDetailCodeVo();
    codeVo.comnCd = 'RTM_0004';
    this.cmmCodeService.selectCodeList(codeVo).subscribe(res => {
      for (let index = 0; index < res.resultList.length; index++) {
        const element = res.resultList[index];
        this.waiverTypeCdRateMap.set(element.cdVdval, element.userDefnVdval1)
      }
    });
  }

  click_searchRoad() {
    // console.log(this.transPortRentlOffCd);
    const url = `https://map.kakao.com/?sName=${encodeURIComponent(this.transPortRentlOffCd)}&eName=${encodeURIComponent(this.detlVo.dlvryPlace)}`;
    window.open(url, '_blank');
  }

  search_rentloffcd(rentlOffCd: string) {
    // console.log(rentlOffCd);
    for (let index = 0; index < this.rentloffcdList.length; index++) {
      const element = this.rentloffcdList[index];
      if (element.cdVdval == rentlOffCd) {
        // console.log(element.userDefnVdval2);
        return element.userDefnVdval2;
      }
    }
  }

  /*
    탭변경 코드
  */

  click_tabChange() {
    this.tabSet.tabs[1].active = true;
    this.onTabChange(1);
  }

  onTabChange(index: number) {
    switch (index) {
      case 0:
        this.isTab = true;
        break;
      case 1:
        this.isTab = false;
        break;
      case 2:
        this.isTab = false;
        break;
      default:
        break;
    }
  }

  /*
    서브스트링 코드
  */

  cutFromDash(input: string): string {
    const dashIndex = input.indexOf('-');

    if (dashIndex === -1) {
      // -가 없으면 원본 반환
      return input;
    }

    // - 이전 부분만 잘라서 반환
    return input.substring(0, dashIndex);
  }

  private allSelectedCalendarCellsMap = new Map<string, HTMLTableCellElement[]>();

  public generateCustomCalendarHTML(
    startDate: Date,
    period: number,
    events: { date: string; type: string; msg: string; ship?: string }[],
    calendarId: string,
  ): HTMLElement {
    const table = document.createElement('table');
    table.style.width = '100%';
    table.style.borderCollapse = 'collapse';
    table.style.fontSize = '16px';
    table.style.tableLayout = 'fixed';

    table.innerHTML = `
    <thead style="background-color: white; color: black;">
      <tr>
        ${['일', '월', '화', '수', '목', '금', '토'].map((d, i) => {
      const color = i === 0 ? 'red' : i === 6 ? 'blue' : 'black';
      return `<th style="border: 1px solid #ccc; padding: 2px; text-align: center; height: 20px; background-color: white; color: ${color};">${d}</th>`;
    }).join('')}
      </tr>
    </thead>
    <tbody></tbody>
  `;

    const tbody = table.querySelector('tbody')!;
    const today = new Date(this.detlVo.fromDay);
    today.setHours(0, 0, 0, 0);

    const visibleStart = new Date(startDate);
    const visibleEnd = new Date(startDate);
    visibleEnd.setDate(visibleStart.getDate() + this.maxPerd);

    const clickableStart = new Date(today);
    const clickableEnd = new Date(today);
    clickableEnd.setDate(today.getDate() + this.maxPerd + 1);

    const priorityMap = { Outage: 1, Maintenance: 2, Incident: 3 };
    let temp = new Date(visibleStart);
    let row = document.createElement('tr');
    const defaultBgMap = new Map<string, string>();

    if (!this._tooltip) {
      this._tooltip = new wjcCore.Tooltip();
    }

    // 👉 첫째주 앞부분 빈칸 만들 때도 흰색 배경 추가
    for (let i = 0; i < temp.getDay(); i++) {
      const emptyTd = document.createElement('td');
      emptyTd.style.border = '1px solid #ccc';
      emptyTd.style.width = '14.2%';
      emptyTd.style.height = '20px';
      emptyTd.style.backgroundColor = 'white';
      row.appendChild(emptyTd);
    }

    while (temp <= visibleEnd) {
      const cell = document.createElement('td');
      const ymd = PipeUtil.timestampYYYYMMDD(temp);
      const day = temp.getDay();
      const isOutOfRange = temp < clickableStart || temp > clickableEnd;
      const isHoliday = this.holidayList?.some(h => PipeUtil.timestampYYYYMMDD(new Date(h.holiYmd)) === ymd);

      const dayEvents = events.filter(e => e.date === ymd);
      const event = dayEvents.sort((a, b) => (priorityMap[a.type] || 99) - (priorityMap[b.type] || 99))[0];

      cell.style.border = '1px solid #ccc';
      cell.style.textAlign = 'center';
      cell.style.padding = '2px';
      cell.style.width = '14.2%';
      cell.style.height = '30px';
      cell.style.color = isHoliday ? 'red' : day === 0 ? 'red' : day === 6 ? 'blue' : 'black';
      cell.style.cursor = isOutOfRange ? 'default' : 'pointer';

      let bgColor = isOutOfRange ? 'darkgray' : 'white';
      if (!isOutOfRange && event?.type) {
        switch (event.type) {
          case 'Outage': bgColor = '#ffcccc'; break;
          case 'Maintenance': bgColor = '#cceeff'; break;
          case 'Incident': bgColor = '#fff9cc'; break;
        }
      }
      cell.style.backgroundColor = bgColor;
      defaultBgMap.set(ymd, bgColor);

      if (event?.type === 'Outage') {
        const msg = event.msg.split('|');
        const ship = event.ship?.split('|') || [];
        cell.innerHTML = `
        <div style="display: flex; align-items: center; justify-content: center;">
          <div>${temp.getDate()}&nbsp;</div>
          <span style="color: red;">[${msg[0]}${msg.length > 1 ? ` 외 ${msg.length - 1}` : ''}]</span>
          <img class="event-icon" src="/amr/angular/assets/img/${ship[0] === 'DLI001' ? 'TableOutage' : 'TableShip'}.png" style="height: 16px; margin-left: 4px;" />
        </div>
      `;
      } else if (event?.type) {
        cell.innerHTML = `
        <div style="display: inline-flex; align-items: center;">
          <span>${temp.getDate()}</span>
          <img class="event-icon" src="/amr/angular/assets/img/Table${event.type}.png" style="height: 16px; margin-left: 4px;" />
        </div>
      `;
      } else {
        cell.innerHTML = `
        <div style="display: inline-flex; align-items: center;">
          <span>${temp.getDate()}</span>
        </div>
      `;
      }

      if (event) {
        const tipHtml = `
        <div class="event-tip">
          <div>${ymd}</div>
          <div class="event">${event.msg}</div>
          <div>${this.cmmCodeService.getCode('RTM_0002', event.ship || '')}</div>
        </div>
      `;
        this._tooltip.setTooltip(cell, tipHtml);
      }

      if (!isOutOfRange) {
        cell.dataset['date'] = ymd;
        cell.onclick = () => {
          this.allSelectedCalendarCellsMap.forEach((cells, calId) => {
            const bgMap = this.defaultBgMaps.get(calId);
            cells.forEach(c => {
              const restoreYmd = c.dataset['date'];
              if (restoreYmd && bgMap?.has(restoreYmd)) {
                c.style.backgroundColor = bgMap.get(restoreYmd)!;
              } else {
                c.style.backgroundColor = 'white';
              }
            });
            this.allSelectedCalendarCellsMap.set(calId, []);
          });

          this.currentTargetId = calendarId;
          const selectedCells: HTMLTableCellElement[] = [];

          const dateStr = cell.dataset['date']!;
          const clickedDate = new Date(dateStr);
          this.detlVo.rentBgnYmd = dateStr;

          const perd = this.detlVo.rentlPerd;
          const endDate = new Date(clickedDate);
          endDate.setDate(endDate.getDate() + perd - 1);
          this.detlVo.rentEndYmd = PipeUtil.timestampYYYYMMDD(endDate);

          let curDate = new Date(clickedDate);
          while (true) {
            const curYmd = PipeUtil.timestampYYYYMMDD(curDate);
            const td = table.querySelector(`td[data-date="${curYmd}"]`) as HTMLTableCellElement | null;

            if (!td) break;

            const bgMap = this.defaultBgMaps.get(calendarId);
            const baseColor = bgMap?.get(curYmd);
            if (baseColor === 'darkgray') break;

            td.style.backgroundColor = '#a8e6a2';
            selectedCells.push(td);

            curDate.setDate(curDate.getDate() + 1);
            if (selectedCells.length >= perd) break;
          }

          this.allSelectedCalendarCellsMap.set(calendarId, selectedCells);
          let warningMessage = '';

          const isCertExpired = this.detlVo.certiNm && !this.certList?.items?.some(
            item => item.certiCd === this.detlVo.certiNm && new Date(item.valdEndYmd) >= new Date()
          );

          const isTrnExpired = this.detlVo.trnCrsNm && !this.trnList?.items?.some(
            item => item.trnCrsCd === this.detlVo.trnCrsNm && new Date(item.effEndYmd) >= new Date() && item.trnComStat === "Y"
          );

          if (isCertExpired) {
            warningMessage = "자격증명이 만료된 회원입니다.";
          }
          if (isTrnExpired) {
            warningMessage = "교육실적이 만료된 회원입니다.";
          }
          if (isCertExpired && isTrnExpired) {
            warningMessage = "자격증명과 교육실적이 만료된 회원입니다.";
          }

          if (StringUtil.isNotEmpty(warningMessage)) {
            this.formUtil.toastrMessage('error', warningMessage, 'T_ERROR');
          }
          this.setAmt();
        };
      }

      row.appendChild(cell);

      if (day === 6) {
        tbody.appendChild(row);
        row = document.createElement('tr');
      }

      temp.setDate(temp.getDate() + 1);
    }

    // 👉 마지막 주 부족한 칸 보정: 항상 토요일까지 채우기
    if (row.children.length > 0) {
      for (let i = row.children.length; i < 7; i++) {
        const emptyTd = document.createElement('td');
        emptyTd.style.border = '1px solid #ccc';
        emptyTd.style.width = '14.2%';
        emptyTd.style.height = '20px';
        emptyTd.style.backgroundColor = 'white';
        row.appendChild(emptyTd);
      }
      tbody.appendChild(row);
    }

    this.defaultBgMaps.set(calendarId, defaultBgMap);
    return table;
  }

  public updateCalendarSelection(calendarId: string) {

    this.allSelectedCalendarCellsMap.forEach((cells) => {
      cells.forEach(c => {
        const restoreYmd = c.dataset['date'];
        const bgMap = this.defaultBgMaps.values().next().value;
        if (restoreYmd && bgMap?.has(restoreYmd)) {
          c.style.backgroundColor = bgMap.get(restoreYmd)!;
        }
      });
    });

    const selectedCells: HTMLTableCellElement[] = [];

    const bgnDate = new Date(this.detlVo.rentBgnYmd);
    const endDate = new Date(this.detlVo.rentEndYmd);
    let cur = new Date(bgnDate);

    while (cur <= endDate) {
      const ymd = PipeUtil.timestampYYYYMMDD(cur);
      const td = document.querySelector(`div[id="${calendarId}"] td[data-date="${ymd}"]`) as HTMLTableCellElement;
      if (td) {
        td.style.backgroundColor = '#a8e6a2';
        selectedCells.push(td);
      }
      cur.setDate(cur.getDate() + 1);
    }

    this.allSelectedCalendarCellsMap.set(calendarId, selectedCells);
  }

  retryUntilTdRendered(calendarId: string, ymdList: string[], attempt = 0) {
    if (attempt > 20) {
      console.warn("달력 셀 렌더링 재시도 종료");
      return;
    }

    let allFound = true;
    const selectedCells: HTMLTableCellElement[] = [];

    for (const ymd of ymdList) {
      const td = document.querySelector(`div[id="${calendarId}"] td[data-date="${ymd}"]`) as HTMLTableCellElement;
      if (td) {
        const bgMap = this.defaultBgMaps.get(calendarId);
        const baseColor = bgMap?.get(ymd);
        if (baseColor !== 'darkgray') {
          td.style.backgroundColor = '#a8e6a2';
          selectedCells.push(td);
        }
      } else {
        allFound = false;
        break;
      }
    }

    if (allFound) {
      this.allSelectedCalendarCellsMap.set(calendarId, selectedCells);
      console.log("✅ 모든 셀 렌더링 완료됨");
    } else {
      setTimeout(() => {
        this.retryUntilTdRendered(calendarId, ymdList, attempt + 1);
      }, 100); // 100ms 간격으로 최대 20회 재시도
    }
  }

}