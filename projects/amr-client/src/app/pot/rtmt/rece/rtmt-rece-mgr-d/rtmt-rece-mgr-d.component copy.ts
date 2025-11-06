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

@Injectable()
export class RtmtReceDResolveService {

  constructor(
    private comCodeService?: CmmCodeService
  ) { }
  // RTM_0001 교육상태
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return Promise.all([
      this.comCodeService.setComCodeList('COM_0088, POT_0065, POT_0071, COM_0027, POT_0070, POT_0072, POT_0079,COM_0102,COM_0082,COM_0016,POT_0068,POT_0081, RTM_0002, RTM_0004, POT_0079')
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
  public dateVo: PotRtmtReceMaintDayVo = new PotRtmtReceMaintDayVo();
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

  public calendarInstances = new Map<string, wjInput.Calendar>();
  public currentTargetId: string | null = null;


  public isRegist = false; // 등록준비상태
  public isExtention = false;
  public detlEdit = false; // 상세영역 수정상태
  public isOut = false;
  public init = false;
  public color = '';
  public isUser = false;
  public isChangeRange = false;
  public isMod = false;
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

  public holidayList: any;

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
    if (!Array.isArray(this.searchIdSource)) {
      this.searchIdSource = []; // 배열이 아니면 빈 배열로 초기화
    }




    const codeVo = new CmmDetailCodeVo();
    codeVo.comnCd = 'POT_0070';
    this.cmmCodeService.selectCodeList(codeVo).subscribe(res => {
      this.rentloffcdList = res.resultList;
    });

    const searchVo = new ComSymtHoildayVo();
    searchVo.searchKeywordFrom = DateUtil.getToday(-30);
    searchVo.searchKeywordTo = DateUtil.getToday(+90);
    this.comSymtHolidayService.selectHolidayList(searchVo).subscribe(res => {
      this.holidayList = res.resultList;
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

        this.detlVo.dlvryDate = '09:00';

        this.firstDay = new Date(this.detlVo.fromDay);
        this.lastDay = DateUtil.addMonths(new Date(this.detlVo.fromDay), 1);

        this.detlVo.usgTpCd = 'RUS001';
        this.detlVo.rentWorkVolCd = 'RTU001';
        // console.log(this.city);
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

        // for (let i = 0; i < com0107.length; i++) {
        //   if (com0107[i] === '"REE004"') {

        //   }
        //   const langTempVo = new CmmLangVo();
        //   langTempVo.langCd = com0057[i].item;
        //   langTempVo.langCn = '';
        //   control.push(this.initCmmLangVo(langTempVo));
        // }

      } else if (this.id.startsWith("ex")) {
        this.pageHeader.title = '연장임대';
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

  // onMouseOver(event: MouseEvent){
  //   const note3 = this.detlVo.userDesc2;
  //   this.tooltipContent ="";

  //   if(note3 != ''){
  //     this.tooltipContent += note3;
  //   }
  //   const target = event.target as HTMLElement;
  //   if (this.tooltipContent) {
  //     this.renderer.setAttribute(target, 'title', this.tooltipContent);
  //     this.renderer.addClass(target, 'wj-has-notes');
  //   }else {
  //     this.renderer.removeAttribute(target, 'title');
  //   this.renderer.removeClass(target, 'wj-has-notes');
  //   } 


  // }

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
        this.isMod = true;
        this.init = true;
        let initRentBgnYmd = res.resultVo.rentBgnYmd;
        let initRentEndYmd = res.resultVo.rentEndYmd;


        this.detlVo = res.resultVo;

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

          this.setAmt();
        });
        this.detlVo.searchTotal = '';
        this.detlVo.brthYmd2 = this.detlVo.brthYmd;
        // this.detlVo.basicRentlAmtDis = this.detlVo.rentlAmt / this.detlVo.rentlPerd;

        // this.selectInsrsList(this.detlVo.ycgNo);
        // this.selectCertList(this.detlVo.ycgNo);
        // this.selectTrnList(this.detlVo.ycgNo);
        // PipeUtil.timestamp(historyVo.frstRgsrDttm);
        if (this.detlVo.odrStsCd == 'ODR003') {
          this.isOut = true;
        } else {
          this.isOut = false;
        }

        this.detlVo.searchTotal = this.detlVo.mchnDtlNm;
        // this.searchTotal();
        this.selectMchnMgrListModPopup(0);

        this.detlVo.wkType = res.resultVo.wkType;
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
        this.isMod = true;
        this.init = true;
        let initRentBgnYmd = res.resultVo.rentBgnYmd;
        let initRentEndYmd = res.resultVo.rentEndYmd;

        this.detlVo = res.resultVo;
        this.detlVo.dlvryType = 'DLI001';
        this.changed_dlvryAgent();
        this.detlVo.dlvryAmt = 0;
        this.detlVo.rcptSeq = undefined;
        this.detlVo.storDt = undefined;
        this.detlVo.rcptMm = "임대연장"
        this.detlVo.payAmt = 0;
        this.detlVo.depoYmd = "";
        this.detlVo.depoNm = "";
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
        // this.detlVo.basicRentlAmtDis = this.detlVo.rentlAmt / this.detlVo.rentlPerd;

        // this.selectInsrsList(this.detlVo.ycgNo);
        // this.selectCertList(this.detlVo.ycgNo);
        // this.selectTrnList(this.detlVo.ycgNo);
        // PipeUtil.timestamp(historyVo.frstRgsrDttm);

        this.detlVo.searchTotal = this.detlVo.mchnDtlNm;
        // this.searchTotal();
        this.selectMchnMgrListModPopup(0);

        this.detlVo.wkType = res.resultVo.wkType;
      } else {
        this.formUtil.modalMessage('warning', 'msg.01867', 'T_CFRM_RSLT');
        this.detlVo = new PotRtmtReceVo();
      }

    });
  }

  public click_mchnMasterPopup() {
    const initParam = {
      inputParam: this.cmmLoginService.loginVo.rentlOffCd,
    };
    this.popupRef = this.modalService.show(ComMchnGroupPopupComponent, { class: 'modal-xg', ignoreBackdropClick: true, initialState: initParam });
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if (this.formUtil.checkClosePopup(this.popupRef)) {
        if (this.popupRef.content.confirm) {
          const outputParam: any = this.popupRef.content.outputParam;

          // 해당 농기계그룹의 리스트 조회
          // this.searchVo.mchnGrpNm = "잔가지파쇄";
          this.searchVo.amdNm = outputParam.amdNm;
          this.searchVo.workNm = outputParam.workNm;
          this.searchVo.formNm = outputParam.formNm;
          this.searchVo.amdType = outputParam.amdType;
          this.searchVo.mchnGrpNm = outputParam.mchnGrpNm;
          this.searchVo.rentlOffCd = outputParam.rentlOffCd;
          this.searchVo.rentlTpCd = "RTM001"
          this.init = true;
          this.selectMchnMgrListPopup(0);


          this.flexGrid.itemFormatter = this.flexGrid_itemFormatter;

          // cmp.valueNm = outputParam.partsNm; // 코드명 세팅
          // this.detlVo.workNm = outputParam.workNm;
          // this.detlVo.amdNm = outputParam.amdNm;
          // this.detlVo.formNm = outputParam.formNm;
          // this.detlVo.companyNm = outputParam.companyNm;
          // this.detlVo.amdType = outputParam.amdType;
          // this.detlVo.mchnGrpNm = outputParam.mchnGrpNm;
          // this.detlVo.mchnDtlNm = outputParam.mchnDtlNm;

          let itemSource = [];

          let wkVo: PotRtmtReceVo = new PotRtmtReceVo();
          wkVo.mchnId = outputParam.mchnId;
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
            if (this.itemSource.length > 2) {
              this.detlVo.wkType = itemSource[0].item;
            } else {
              this.detlVo.wkType = '기타';
            }
          });

        }
        subscription.unsubscribe();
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
    this.isMod = false;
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
    totalVo.rentlTpCd = "RTM001";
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
        this.detlVo.searchWork = res.resultList[0].amdCd + '-' + res.resultList[0].workCd;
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
    totalVo.rentlTpCd = "RTM001"
    if (this.detlVo.pndYn) {
      totalVo.pndYn = this.detlVo.pndYn;
    } else {
      totalVo.pndYn = "N"
    }
    let groupItemSource = [];
    this.potPtmtMchnService.selectMchnGroupListPopup(totalVo).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        for (let index = 0; index < res.resultList.length; index++) {
          const element = res.resultList[index];
          groupItemSource.push({ item: element.mchnGrpNm, itemNm: element.mchnGrpNm });
        }
        this.groupItemSource = groupItemSource;
        this.detlVo.mchnId = res.resultList[0].mchnId;
        this.detlVo.searchGroup = res.resultList[0].mchnGrpNm;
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
    this.searchVo.rentlTpCd = "RTM001"
    if (this.detlVo.pndYn) {
      this.searchVo.pndYn = this.detlVo.pndYn;
    } else {
      this.searchVo.pndYn = "N"
    }
    this.init = true;
    this.selectMchnMgrListPopup(0);
    this.flexGrid.itemFormatter = this.flexGrid_itemFormatter;
  }



  public searchTotalMod() {
    let totalVo = new PotPtmtMchnVo();
    totalVo.searchTotal = this.detlVo.searchTotal;
    totalVo.rentlOffCd = this.detlVo.rentlOffCd;
    totalVo.rentlTpCd = "RTM001"
    this.workItemSource = [];
    this.groupItemSource = [];
    let workItemSource = [];
    if (this.detlVo.pndYn) {
      totalVo.pndYn = this.detlVo.pndYn;
    } else {
      totalVo.pndYn = "N";
    }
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
        this.detlVo.searchWork = res.resultList[0].amdCd + '-' + res.resultList[0].workCd;
        this.changed_searchWorkMod(this.detlVo.searchWork);
      } else {
        this.mchnList = new wjcCore.CollectionView();
      }
    });
  }

  public changed_searchWorkMod(e: any) {
    var codes = e.split('-');
    let totalVo = new PotPtmtMchnVo();
    totalVo.amdCd = codes[0];
    totalVo.workCd = codes[1];
    totalVo.rentlOffCd = this.detlVo.rentlOffCd;
    totalVo.searchTotal = this.detlVo.searchTotal;
    if (this.detlVo.pndYn) {
      totalVo.pndYn = this.detlVo.pndYn;
    } else {
      totalVo.pndYn = "N";
    }
    totalVo.rentlTpCd = "RTM001"
    let groupItemSource = [];
    this.potPtmtMchnService.selectMchnGroupListPopup(totalVo).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        for (let index = 0; index < res.resultList.length; index++) {
          const element = res.resultList[index];
          groupItemSource.push({ item: element.mchnGrpNm, itemNm: element.mchnGrpNm });
        }
        this.groupItemSource = groupItemSource;
        this.detlVo.mchnId = res.resultList[0].mchnId;
        this.detlVo.searchGroup = res.resultList[0].mchnGrpNm;
        this.changed_searchGroupMod(this.detlVo.searchGroup);
      }

    });
  }

  public changed_searchGroupMod(e: any) {
    var codes = this.detlVo.searchWork.split('-');

    this.searchVo.amdCd = codes[0];
    this.searchVo.workCd = codes[1];
    this.searchVo.mchnGrpNm = this.detlVo.searchGroup;
    this.searchVo.rentlOffCd = this.detlVo.rentlOffCd;
    this.searchVo.rentlTpCd = "RTM001"
    if (this.detlVo.pndYn) {
      this.searchVo.pndYn = this.detlVo.pndYn;
    } else {
      this.searchVo.pndYn = "N";
    }
    this.init = true;
    this.selectMchnMgrListPopup(0);
    this.flexGrid.itemFormatter = this.flexGrid_itemFormatter;
  }

  public click_searchId(e: any) {
    this.mimgSrc = "";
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
                const today = new Date();
                const todayString = today.toISOString().slice(0, 10).replace(/-/g, '');
                const outputParam: any = this.popupRef.content.outputParam;
                if (outputParam.restEndYmd > todayString) {
                  this.formUtil.modalMessage('warning', 'msg.03621', 'T_WARN');
                  subscription.unsubscribe();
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
          const today = new Date();
          const todayString = today.toISOString().slice(0, 10).replace(/-/g, '');
          if (param.restEndYmd > todayString && param.restEndYmd) {
            this.formUtil.modalMessage('warning', 'msg.03621', 'T_WARN');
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

  /**
   * 다중 폼 유효성 검사를 위한 폼 데이터 배열
   */
  //   get formData(): FormArray {
  //   const formArr: FormArray = <FormArray>this.detlForm.get('scmiList');
  //   return formArr;
  // }

  /**
   * 다중폼 컨트롤 초기화
   */
  private resetFormArray() {
    //   const control = <FormArray>this.detlForm.controls['scmiList'];
    //   if (control.length > 0) {
    //     const len = control.length;
    //     for (let i = 0; i < len; i++) {
    //       control.removeAt(0);
    //     }
    //   }
  }

  public click_insertEditRow(editList: wjcCore.CollectionView, type: string) {
    let addItem;
    // switch (type){
    //   case 'insr' :
    //     addItem = new ComInsrVo();
    //     break;
    //   case 'cert':
    //     addItem = new ComCertVo();
    //     break;
    //   case 'trn':
    //     addItem = new ComTrnVo();
    //     break;
    //   case '신청내역':
    //     break;
    // }
    // editList.beginUpdate();
    // editList.addNew(addItem, true);
    // editList.endUpdate(); // 변경된 itemList를 그리드에 반영
  }

  public click_applyAll(editList: wjcCore.CollectionView, type: string) {
    // if(editList.items.length==0){
    //   this.potSymtMemberService.applyDeleteAll(this.detlVo.userId, type).subscribe(res => {
    //     if(res.result === 'success'){
    //       this.formUtil.modalMessage('info', 'msg.01940', 'T_INFO');
    //     }
    //   });
    // }else{
    //   ArrayUtil.fill(editList.items, 'userId', this.detlVo.userId);
    //   this.potSymtMemberService.applyAll(editList.items, type).subscribe(res => {
    //     if(res.result === 'success'){
    //       this.formUtil.modalMessage('info', 'msg.01940', 'T_INFO');
    //     }
    //   });
    // }
  }

  public click_deleteEditRow(editList: wjcCore.CollectionView, type: string) {
    // editList.beginUpdate();
    // switch (type){
    //   case 'insr' :
    //     for(let i = editList.items.length-1; i>=0; i--){
    //       const item: ComInsrVo = editList.items[i];
    //       if(item.chkSel) editList.remove(item);
    //     }
    //     break;
    //   case 'cert':
    //     for(let i = editList.items.length-1; i>=0; i--){
    //       const item: ComCertVo = editList.items[i];
    //       if(item.chkSel) editList.remove(item);
    //     }
    //     break;
    //   case 'trn':
    //     for(let i = editList.items.length-1; i>=0; i--){
    //       const item: ComTrnVo = editList.items[i];
    //       if(item.chkSel) editList.remove(item);
    //     }
    //     break;
    //   case '신청내역':
    //     break;
    // }

    // editList.endUpdate(); // 변경된 itemList를 그리드에 반영
  }

  public click_popupCodeDetlPopup(cmp: CmmModalSelectComponent) {
    const initParam = {
      // inputParam: 'COM_0018'
    };
    this.popupRef = this.modalService.show(ComUserPopupComponent, { class: 'modal-xlg', ignoreBackdropClick: true, initialState: initParam });
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if (this.formUtil.checkClosePopup(this.popupRef)) {
        if (this.popupRef.content.confirm) {
          const outputParam: any = this.popupRef.content.outputParam;
          cmp.value = outputParam.ycgNo + ''; // 코드 세팅

          // cmp.valueNm = outputParam.partsNm; // 코드명 세팅
          this.detlVo.ycgNo = outputParam.ycgNo; // 코드 세팅
          this.detlVo.userId = outputParam.userId;
          this.detlVo.userNm = outputParam.userNm;
          this.detlVo.brthYmd = outputParam.brthYmd;
          this.detlVo.brthYmd2 = this.detlVo.brthYmd;
          this.detlVo.phNoMdl = outputParam.phNoMdl;
          this.detlVo.celPhMdl = outputParam.celPhMdl;

          this.detlVo.phoneNumber = this.phoneFormatter(outputParam);
          this.detlVo.mobileNumber = this.mobileFormatter(outputParam);
          this.detlVo.gndrCd = outputParam.gndrCd;
          this.detlVo.rentlOffCdArp = outputParam.rentlOffCdArp;
          this.detlVo.zipCode = outputParam.zipCode;
          this.detlVo.lotNoAddr = outputParam.lotNoAddr;
          this.detlVo.roadNoAddr = outputParam.roadNoAddr;
          this.detlVo.dtlAddr = outputParam.dtlAddr;
          this.detlVo.mbrLvlCd = outputParam.mbrLvlCd;
          this.detlVo.userDesc = outputParam.userDesc;


          this.detlVo.workerNm = outputParam.userNm;
          this.detlVo.discCode = outputParam.mbrLvlCd;


          this.detlVo.mbrNm = outputParam.userNm;
          this.detlVo.mbrId = outputParam.userId;
          this.detlVo.ycgMbrNo = outputParam.ycgNo;

          this.selectInsrsList(this.detlVo.ycgNo);
          this.selectCertList(this.detlVo.ycgNo);
          this.selectTrnList(this.detlVo.ycgNo);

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


  public selectMchnMgrListPopup(pageIndex: number) {
    this.calendarInstances.clear();
    // this.spinner.start();
    this.searchVo.pageSize = 5;
    this.searchVo.recordCountPerPage = 5;
    this.searchVo.pageIndex = pageIndex;
    this.potPtmtMchnService.selectMchnMgrListPopup(this.searchVo).subscribe((res) => {
      this.mchnList = new wjcCore.CollectionView();
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        this.isChangeRange = false;
        this.paging.pagingInfo = res.paginationInfo;
        // 목록 이미지 호출

        // this.searchVo.mchnId = this.detlVo.mchnId;

        // if (this.isModInit == true) {
        //   this.isModInit = false;
        //   let tmp: any;
        //   let tmpCount = 0;
        //   for (let index = 0; index < res.resultList.length; index++) {
        //     const element = res.resultList[index];
        //     if (element.mchnId == this.detlVo.mchnId) {
        //       tmp = element;
        //       tmpCount = index;
        //     }
        //   }
        //   res.resultList[tmpCount] = res.resultList[0];
        //   res.resultList[0] = tmp;
        // }


        for (let index = 0; index < res.resultList.length; index++) {
          // const dataVo = this.dateVo;
          const id = `month_${index}`;
          const len = res.resultList.length;
          const element = res.resultList[index];
          this.trngList = element;
          try {
            if (element.picFilepath != "") {
              element.picFilepath = element.picFilepath;
            } else {
              element.picFilepath = '/amr/angular/assets/img/no-image.gif';
            }
          } catch (error) {
            // element.picFilepath = '/amr/angular/assets/img/no-image.gif';
          }

          element.dtlMm =
            `<span></span>\n` +
            `<span style="font-size: 23px;">상세기종: ${element.mchnDtlNm.replace(/[\r\n]+/g, '')}</span>\n` +
            `<span>농기계그룹 : ${element.mchnGrpNm.replace(/[\r\n]+/g, '')}</span>\n` +
            `<span>형식           : ${element.formNm.replace(/[\r\n]+/g, '')} </span>\n` +
            `<span>규격           : ${element.amdType.replace(/[\r\n]+/g, '')} </span>\n` +
            `<span>일 임대료  : ${PipeUtil.number(element.rentlAmt)} </span>\n` +
            `<span>간략설명   : ${element.briefNm.replace(/[\r\n]+/g, '')} </span>`;

          if (element.oprtTpCd != 'OP0001') {
            element.dtlMm =
              `<span></span>\n` +
              `<span style="font-size: 23px;">상세기종: ${element.mchnDtlNm.replace(/[\r\n]+/g, '')}</span>\n` +
              `<span>농기계그룹 : ${element.mchnGrpNm.replace(/[\r\n]+/g, '')}</span>\n` +
              `<span>형식           : ${element.formNm.replace(/[\r\n]+/g, '')} </span>\n` +
              `<span>규격           : ${element.amdType.replace(/[\r\n]+/g, '')} </span>\n` +
              `<span>일 임대료  : ${PipeUtil.number(element.rentlAmt)} </span>\n` +
              `<span>임작업 단위: ${this.cmmCodeService.getCode("POT_0079", element.wrkUnit)} </span>\n` +
              `<span>간략설명   : ${element.briefNm.replace(/[\r\n]+/g, '')} </span>`;
          }

          this.detlVo.mchnId = (element.mchnId).toString();
          // console.log(this.detlVo.mchnId);
          // this.dateVo.fromDay = '2024-02-01';



          this.mchnList = new wjcCore.CollectionView(res.resultList);
          let calVo = JSON.parse(JSON.stringify(this.detlVo));
          calVo.mobileNumber = "";
          this.potRtmtReceService.calSelectMainDate(calVo).subscribe(resMaint => {

            // this.spinner.start();
            // document.getElementById("month").style.visibility = 'hidden';
            // console.log(document.querySelectorAll('#calendar'));
            // try {
            //   document.getElementById("month").style.visibility = 'hidden';
            //   calendars[index].removeChild(document.getElementById("month"));
            // } catch (error) {
            // }
            this.firstDay = new Date(this.detlVo.fromDay);
            this.lastDay = DateUtil.addMonths(new Date(this.detlVo.fromDay), 2);

            // this._events = this.getEvents();
            // 임대가능일 display
            let arr: any[] = [], types = ['Maintenance', 'Incident', 'Notice', 'Outage'], messages = [
              'Connectivity Issues',
              'ISP Reported Problem',
              'Message Server Overflow',
              'Security Alert',
              'Email Failure',
              'Power Instability',
              'Power Outage',
            ];
            //
            // for (let i = 0; i < resMaint.resultList.length; i++) {
            //   const elementMaint = resMaint.resultList[i];
            //   let dt = new Date(elementMaint.dt);
            //   arr.push({
            //     id: i,
            //     date: dt,
            //     type: elementMaint.type,
            //     msg: elementMaint.comments,
            //     ship: elementMaint.ship,
            //   });
            // }
            for (let i = 0; i < resMaint.resultList.length; i++) {
              const elementMaint = resMaint.resultList[i];
              let dt = new Date(elementMaint.dt);

              if (elementMaint.type === "Outage") {
                const existing = arr.find(item =>
                  item.type === "Outage" && item.date.getTime() === dt.getTime()
                );

                if (existing) {
                  // msg와 ship 값을 | 로 붙이기
                  existing.msg += '|' + elementMaint.comments;
                  existing.ship += '|' + elementMaint.ship;
                  continue; // 기존 값 업데이트 했으므로 새로 push 안 함
                }
              }

              // 새 항목 push
              arr.push({
                id: i,
                date: dt,
                type: elementMaint.type,
                msg: elementMaint.comments,
                ship: elementMaint.ship,
              });
            }
            console.log(arr);
            this._events = arr;
            this._tooltip = new wjcCore.Tooltip();
            // $.extend(tformatItem, this._formatDayCell.bind(this));

            // array로 바꿔서 focus 처리 필요
            let month = wijmo.createElement('<div #theCalendar class="month" id="month_ ' + index + '" style="width: 100%; border-style: double;"></div>');
            let cal = new input.Calendar(month, {
              // showHeader: true,
              // selectionMode: 'None', 
              handleWheel: false,
              min: DateUtil.addDays(new Date(this.detlVo.fromDay), -1),
              max: DateUtil.addDays(new Date(this.detlVo.fromDay), this.maxPerd),
              value: new Date(this.detlVo.fromDay),
              // formatItem: tformatItem,
            });

            cal.refresh();
            cal.invalidate();

            cal.refresh();
            // JSON.parse(JSON.stringify(this.insrList));
            setTimeout(() => {
              try {
                let calendars = document.querySelectorAll('#calendar');
                calendars[index].replaceChildren(month);
              } catch (error) {
                // console.log(error);
              }
            }, 50);

            const calendarElement = document.querySelector(`#${id}`);
            cal.formatItem.addHandler((sender: wjInput.Calendar, e: wjInput.FormatItemEventArgs) => {
              // apply styles to weekends and holidays

              let weekday = e.data.getDay();
              wijmo.toggleClass(e.item, 'date-sunday', weekday == 0);
              wijmo.toggleClass(e.item, 'date-saturday', weekday == 6);


              for (const holiday of this.holidayList) {
                holiday.holiYmd = new Date(holiday.holiYmd);
                if (PipeUtil.timestampYYYYMMDD(holiday.holiYmd) === PipeUtil.timestampYYYYMMDD(e.data)) {
                  e.item.style.color = 'red'; // 빨간색 텍스트
                }
              }
              let currentDate = e.data;
              let startDate = new Date(this.detlVo.rentBgnYmd);
              let endDate = DateUtil.addDays(startDate, Number(this.detlVo.rentlPerd) - 1);
              if (currentDate >= startDate && currentDate <= endDate) {
                wijmo.toggleClass(e.item, 'selected-range', true); // 스타일 추가
              } else {
                wijmo.toggleClass(e.item, 'selected-range', false); // 스타일 제거
              }

              wijmo.toggleClass(e.item, 'wj-state-invalid', (e.data < cal.min || cal.max < e.data));
              wijmo.removeClass(e.item, 'wj-day-othermonth')

              let event: any;
              for (let i = 0; i < arr.length; i++) {
                if (wjcCore.DateTime.sameDate(arr[i].date, e.data)) {
                  event = arr[i];
                  let html = '';
                  if (event.type == 'Outage') {
                    if (event.msg.includes('|')) {
                      const msg = event.msg.split('|');
                      const ship = event.ship.split('|');

                      html = `<div">${e.data.getDate()}<span style="color: red;">[` + msg[0] + ` 외 ` + (msg.length - 1) + `]</span></div>`;
                      if (ship[0] == 'DLI001') {
                        html += `<img style="margin:0px;" src="/amr/angular/assets/img/TableOutage.png"/>`;
                      } else {
                        html += `<img style="margin:0px;" src="/amr/angular/assets/img/TableShip.png"/>`;
                      }
                    } else {
                      html = `<div">${e.data.getDate()}<span style="color: red;">[` + event.msg + `]</span></div>`;
                      if (event.ship == 'DLI001') {
                        html += `<img style="margin:0px;" src="/amr/angular/assets/img/TableOutage.png"/>`;
                      } else {
                        html += `<img style="margin:0px;" src="/amr/angular/assets/img/TableShip.png"/>`;
                      }
                    }
                  } else {
                    html = `<div>${e.data.getDate()}</div>`;
                    html += `<img src="/amr/angular/assets/img/Table${event.type}.png"/>`;
                  }
                  if (event && (e.data >= cal.min)) {
                    wijmo.toggleClass(e.item, 'date-Maintenance', event.type == 'Maintenance');
                    wijmo.toggleClass(e.item, 'date-Incident', event.type == 'Incident');
                    wijmo.toggleClass(e.item, 'date-Notice', event.type == 'Notice');
                    wijmo.toggleClass(e.item, 'date-Outage', event.type == 'Outage');


                    // format cell content
                    e.item.innerHTML = html;

                    // add tooltip to cell
                    // let tip = wjcCore.format(
                    //   '<div class="event-tip event-type-{eventType}">' +
                    //   '<div>{date:yyyy-MM-dd}</div>' +
                    //   '<div class="event">{eventMessage}</div>' +
                    //   '<div class="">{eventship}</div>' +
                    //   '</div>',
                    //   {
                    //     date: e.data,
                    //     eventMessage: event
                    //       ? event.msg
                    //       : '',
                    //     eventType: event ? event.type.toLocaleLowerCase() : 'none',
                    //     eventship: this.cmmCodeService.getCode('RTM_0002', event.ship),
                    //   }
                    // );

                    let tipMessage = '';
                    if (event && event.msg && event.msg.includes('|')) {
                      const msgParts = event.msg.split('|');
                      const shipParts = event.ship?.split('|') || [];

                      for (let i = 0; i < msgParts.length; i++) {
                        tipMessage +=
                          `<div class="event">${msgParts[i].trim()}</div>` +
                          `<div class="">${this.cmmCodeService.getCode('RTM_0002', shipParts[i]?.trim() || '')}</div>`;
                      }
                    } else {
                      tipMessage =
                        `<div class="event">${event?.msg || ''}</div>` +
                        `<div class="">${this.cmmCodeService.getCode('RTM_0002', event?.ship || '')}</div>`;
                    }

                    let tip = wjcCore.format(
                      '<div class="event-tip event-type-{eventType}">' +
                      '<div>{date:yyyy-MM-dd}</div>' +
                      '{tipMessage}' +
                      '</div>',
                      {
                        date: e.data,
                        eventType: event ? event.type.toLocaleLowerCase() : 'none',
                        tipMessage: tipMessage,
                      }
                    );
                    this._tooltip.setTooltip(e.item, tip);
                  } else {
                    html += '<img/>';
                  }



                } else {
                  event = null;
                }
              }


            });

            cal.valueChanged.addHandler((s, e) => {
              // 선택된 날짜 가져오기
              this.detlVo.rentBgnYmd = PipeUtil.timestampYYYYMMDD(s.value);

              if (this.detlVo.rentBgnYmd == '') {
                this.detlVo.rentEndYmd = '';
              } else {
                // 종료 날짜 계산
                let startDate = new Date(this.detlVo.rentBgnYmd);
                let endDate = DateUtil.addDays(startDate, Number(this.detlVo.rentlPerd) - 1);
                this.detlVo.rentEndYmd = PipeUtil.timestampYYYYMMDD(endDate);

                // 선택된 범위 스타일 업데이트
                cal.formatItem.addHandler((sender, e) => {
                  let currentDate = e.data;

                  // 선택된 날짜 범위인지 확인
                  if (currentDate >= startDate && currentDate <= endDate) {
                    wijmo.toggleClass(e.item, 'selected-range', true); // 스타일 추가
                  } else {
                    wijmo.toggleClass(e.item, 'selected-range', false); // 스타일 제거
                  }
                });
              }

              // 캘린더 다시 렌더링
              cal.invalidate();

              // 금액 계산
              this.setAmt();
            });

            cal.value = null;

            cal.lostFocus.addHandler((s, e) => {
              // console.log("lost");
              // cal.value = null;
            });

            cal.gotFocus.addHandler((s, e) => {
              this.currentTargetId = id;
              setTimeout(() => {
                cal.valueChanged.raise(cal, new wjcCore.EventArgs());
              }, 50);
            });

            cal.refresh();
            cal.invalidate();
            this.calendarInstances.set(id, cal);
          });


        };
      } else {
        this.paging.init();
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.mchnList = new wjcCore.CollectionView();
      }
      this.data = res.resultList;
      this.detlEdit = false;
      this.mchnList = new wjcCore.CollectionView(res.resultList);
      setTimeout(() => {
        let cell = this.flexGrid.cells.getCellElement(0, 11);
        if (cell) {
          cell.classList.add("wj-state-active");
        }
      }, 100);
    });
    // this.spinner.start();
    // setTimeout(async () => {
    //   this.spinner.stop();
    // }, 3000);

    this.flexGrid.hostElement.blur();
  }


  public selectMchnMgrListModPopup(pageIndex: number) {
    this.calendarInstances.clear();
    this.mchnList = new wjcCore.CollectionView();
    // this.spinner.start();
    this.searchVo.pageSize = 5;
    this.searchVo.recordCountPerPage = 5;
    this.searchVo.pageIndex = pageIndex;
    this.searchVo.mchnId = this.detlVo.mchnId;
    this.potPtmtMchnService.selectMchnMgrListModPopup(this.searchVo).subscribe((res) => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        this.isChangeRange = false;
        const pot0070 = this.cmmCodeService.codeList.get('POT_0070');
        this.paging.pagingInfo = res.paginationInfo;
        // 목록 이미지 호출

        for (let index = 0; index < res.resultList.length; index++) {
          // const dataVo = this.dateVo;
          const id = `month_${index}`;
          if (res.resultList[index].mchnId == this.detlVo.mchnId) {
            this.currentTargetId = id;
          }
          const len = res.resultList.length;
          const element = res.resultList[index];
          this.trngList = element;

          if (element.picFilepath != "") {
            element.picFilepath = element.picFilepath;
          } else {
            element.picFilepath = '/amr/angular/assets/img/no-image.gif';
          }

          element.dtlMm =
            `<span></span>\n` +
            `<span style="font-size: 23px;">상세기종: ${element.mchnDtlNm.replace(/[\r\n]+/g, '')}</span>\n` +
            `<span>농기계그룹 : ${element.mchnGrpNm.replace(/[\r\n]+/g, '')}</span>\n` +
            `<span>형식           : ${element.formNm.replace(/[\r\n]+/g, '')} </span>\n` +
            `<span>규격           : ${element.amdType.replace(/[\r\n]+/g, '')} </span>\n` +
            `<span>일 임대료  : ${PipeUtil.number(element.rentlAmt)} </span>\n` +
            `<span>간략설명   : ${element.briefNm.replace(/[\r\n]+/g, '')} </span>`;

          if (element.oprtTpCd != 'OP0001') {
            element.dtlMm =
              `<span></span>\n` +
              `<span style="font-size: 23px;">상세기종: ${element.mchnDtlNm.replace(/[\r\n]+/g, '')}</span>\n` +
              `<span>농기계그룹 : ${element.mchnGrpNm.replace(/[\r\n]+/g, '')}</span>\n` +
              `<span>형식           : ${element.formNm.replace(/[\r\n]+/g, '')} </span>\n` +
              `<span>규격           : ${element.amdType.replace(/[\r\n]+/g, '')} </span>\n` +
              `<span>일 임대료  : ${PipeUtil.number(element.rentlAmt)} </span>\n` +
              `<span>임작업 단위: ${this.cmmCodeService.getCode("POT_0079", element.wrkUnit)} </span>\n` +
              `<span>간략설명   : ${element.briefNm.replace(/[\r\n]+/g, '')} </span>`;
          }

          this.detlVo.mchnId = (element.mchnId).toString();
          this.detlVo.examTrm = element.examTrm;

          this.mchnList = new wjcCore.CollectionView(res.resultList);
          this.potRtmtReceService.calSelectMainDate(this.detlVo).subscribe(resMaint => {

            // this.spinner.start();
            // document.getElementById("month").style.visibility = 'hidden';
            let calendars = document.querySelectorAll('#calendar');
            this.firstDay = new Date(this.detlVo.fromDay);
            this.lastDay = DateUtil.addDays(new Date(this.detlVo.fromDay), 15);

            // this._events = this.getEvents();
            // 임대가능일 display
            let arr: any[] = [], types = ['Maintenance', 'Incident', 'Notice', 'Outage'], messages = [
              'Connectivity Issues',
              'ISP Reported Problem',
              'Message Server Overflow',
              'Security Alert',
              'Email Failure',
              'Power Instability',
              'Power Outage',
            ];



            // for (let i = 0; i < resMaint.resultList.length; i++) {
            //   const elementMaint = resMaint.resultList[i];
            //   let dt = new Date(elementMaint.dt);
            //   arr.push({
            //     id: i,
            //     date: dt,
            //     type: elementMaint.type,
            //     msg: elementMaint.comments,
            //     ship: elementMaint.ship,
            //   });
            // }
            for (let i = 0; i < resMaint.resultList.length; i++) {
              const elementMaint = resMaint.resultList[i];
              let dt = new Date(elementMaint.dt);

              if (elementMaint.type === "Outage") {
                const existing = arr.find(item =>
                  item.type === "Outage" && item.date.getTime() === dt.getTime()
                );

                if (existing) {
                  // msg와 ship 값을 | 로 붙이기
                  existing.msg += '|' + elementMaint.comments;
                  existing.ship += '|' + elementMaint.ship;
                  continue; // 기존 값 업데이트 했으므로 새로 push 안 함
                }
              }

              // 새 항목 push
              arr.push({
                id: i,
                date: dt,
                type: elementMaint.type,
                msg: elementMaint.comments,
                ship: elementMaint.ship,
              });
            }
            this._events = arr;
            this._tooltip = new wjcCore.Tooltip();

            // array로 바꿔서 focus 처리 필요
            let month = wijmo.createElement('<div #theCalendar class="month" id="month_ ' + index + '" style="width: 100%; border-style: double;"></div>');
            let cal = new input.Calendar(month, {
              // showHeader: true,
              // selectionMode: 'None',
              handleWheel: false,
              min: DateUtil.addDays(new Date(this.detlVo.fromDay), -1),
              max: DateUtil.addDays(new Date(this.detlVo.fromDay), this.maxPerd),
              value: new Date(this.detlVo.fromDay),
              // formatItem: tformatItem,
            });

            cal.refresh();
            cal.invalidate();

            cal.refresh();
            // JSON.parse(JSON.stringify(this.insrList));
            try {
              calendars[index].replaceChildren(month);
            } catch (error) {
              // calendars[index].appendChild(month);
            }
            cal.formatItem.addHandler((sender: wjInput.Calendar, e: wjInput.FormatItemEventArgs) => {
              // apply styles to weekends and holidays

              let weekday = e.data.getDay();
              wijmo.toggleClass(e.item, 'date-sunday', weekday == 0);
              wijmo.toggleClass(e.item, 'date-saturday', weekday == 6);

              let currentDate = e.data;
              let startDate = new Date(this.detlVo.rentBgnYmd);
              let endDate = DateUtil.addDays(startDate, Number(this.detlVo.rentlPerd) - 1);
              if (currentDate >= startDate && currentDate <= endDate) {
                wijmo.toggleClass(e.item, 'selected-range', true); // 스타일 추가
              } else {
                wijmo.toggleClass(e.item, 'selected-range', false); // 스타일 제거
              }


              wijmo.toggleClass(e.item, 'wj-state-invalid', (e.data < cal.min || cal.max < e.data));
              wijmo.removeClass(e.item, 'wj-day-othermonth')
              for (const holiday of this.holidayList) {
                holiday.holiYmd = new Date(holiday.holiYmd);
                if (PipeUtil.timestampYYYYMMDD(holiday.holiYmd) === PipeUtil.timestampYYYYMMDD(e.data)) {
                  e.item.style.color = 'red'; // 빨간색 텍스트
                }
              }

              let event: any;
              for (let i = 0; i < arr.length; i++) {
                if (wjcCore.DateTime.sameDate(arr[i].date, e.data)) {
                  event = arr[i];
                  let html = '';
                  if (event.type == 'Outage') {
                    if (event.msg.includes('|')) {
                      const msg = event.msg.split('|');
                      const ship = event.ship.split('|');

                      html = `<div">${e.data.getDate()}<span style="color: red;">[` + msg[0] + ` 외 ` + (msg.length - 1) + `]</span></div>`;
                      if (ship[0] == 'DLI001') {
                        html += `<img style="margin:0px;" src="/amr/angular/assets/img/TableOutage.png"/>`;
                      } else {
                        html += `<img style="margin:0px;" src="/amr/angular/assets/img/TableShip.png"/>`;
                      }
                    } else {
                      html = `<div">${e.data.getDate()}<span style="color: red;">[` + event.msg + `]</span></div>`;
                      if (event.ship == 'DLI001') {
                        html += `<img style="margin:0px;" src="/amr/angular/assets/img/TableOutage.png"/>`;
                      } else {
                        html += `<img style="margin:0px;" src="/amr/angular/assets/img/TableShip.png"/>`;
                      }
                    }
                  } else {
                    html = `<div>${e.data.getDate()}</div>`;
                    html += `<img src="/amr/angular/assets/img/Table${event.type}.png"/>`;
                  }
                  if (event && (e.data >= cal.min)) {
                    wijmo.toggleClass(e.item, 'date-Maintenance', event.type == 'Maintenance');
                    wijmo.toggleClass(e.item, 'date-Incident', event.type == 'Incident');
                    wijmo.toggleClass(e.item, 'date-Notice', event.type == 'Notice');
                    wijmo.toggleClass(e.item, 'date-Outage', event.type == 'Outage');


                    // format cell content
                    e.item.innerHTML = html;

                    // add tooltip to cell
                    // let tip = wjcCore.format(
                    //   '<div class="event-tip event-type-{eventType}">' +
                    //   '<div>{date:yyyy-MM-dd}</div>' +
                    //   '<div class="event">{eventMessage}</div>' +
                    //   '<div class="">{eventship}</div>' +
                    //   '</div>',
                    //   {
                    //     date: e.data,
                    //     eventMessage: event
                    //       ? event.msg
                    //       : '',
                    //     eventType: event ? event.type.toLocaleLowerCase() : 'none',
                    //     eventship: this.cmmCodeService.getCode('RTM_0002', event.ship),
                    //   }
                    // );
                    let tipMessage = '';
                    if (event && event.msg && event.msg.includes('|')) {
                      const msgParts = event.msg.split('|');
                      const shipParts = event.ship?.split('|') || [];

                      for (let i = 0; i < msgParts.length; i++) {
                        tipMessage +=
                          `<div class="event">${msgParts[i].trim()}</div>` +
                          `<div class="">${this.cmmCodeService.getCode('RTM_0002', shipParts[i]?.trim() || '')}</div>`;
                      }
                    } else {
                      tipMessage =
                        `<div class="event">${event?.msg || ''}</div>` +
                        `<div class="">${this.cmmCodeService.getCode('RTM_0002', event?.ship || '')}</div>`;
                    }

                    let tip = wjcCore.format(
                      '<div class="event-tip event-type-{eventType}">' +
                      '<div>{date:yyyy-MM-dd}</div>' +
                      '{tipMessage}' +
                      '</div>',
                      {
                        date: e.data,
                        eventType: event ? event.type.toLocaleLowerCase() : 'none',
                        tipMessage: tipMessage,
                      }
                    );
                    this._tooltip.setTooltip(e.item, tip);
                  } else {
                    html += '<img/>';
                  }



                } else {
                  event = null;
                }
              }


            });

            cal.valueChanged.addHandler((s, e) => {
              // 선택된 날짜 가져오기
              this.detlVo.rentBgnYmd = PipeUtil.timestampYYYYMMDD(s.value);

              if (this.detlVo.rentBgnYmd == '') {
                this.detlVo.rentEndYmd = '';
              } else {
                // 종료 날짜 계산
                let startDate = new Date(this.detlVo.rentBgnYmd);
                let endDate = DateUtil.addDays(startDate, Number(this.detlVo.rentlPerd) - 1);
                this.detlVo.rentEndYmd = PipeUtil.timestampYYYYMMDD(endDate);

                // 선택된 범위 스타일 업데이트
                cal.formatItem.addHandler((sender, e) => {

                  for (const holiday of this.holidayList) {
                    holiday.holiYmd = new Date(holiday.holiYmd);
                    if (PipeUtil.timestampYYYYMMDD(holiday.holiYmd) === PipeUtil.timestampYYYYMMDD(e.data)) {
                      e.item.style.color = 'red'; // 빨간색 텍스트
                    }
                  }
                  let currentDate = e.data;

                  // 선택된 날짜 범위인지 확인
                  if (currentDate >= startDate && currentDate <= endDate) {
                    wijmo.toggleClass(e.item, 'selected-range', true); // 스타일 추가
                  } else {
                    wijmo.toggleClass(e.item, 'selected-range', false); // 스타일 제거
                  }
                });
              }
              // 캘린더 다시 렌더링
              cal.invalidate();
              // 금액 계산
              this.setAmt();
            });

            cal.value = new Date(this.detlVo.rentBgnYmd);

            cal.lostFocus.addHandler((s, e) => {
            });

            cal.gotFocus.addHandler((s, e) => {
              this.currentTargetId = id;
              setTimeout(() => {
                cal.valueChanged.raise(cal, new wjcCore.EventArgs());
              }, 50);
            });

            cal.refresh();
            cal.invalidate();
            this.calendarInstances.set(id, cal);
          });


        };
      } else {
        this.paging.init();
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.mchnList = new wjcCore.CollectionView<any>([]);
      }
      this.data = res.resultList;
      this.detlEdit = false;
      this.mchnList = new wjcCore.CollectionView(res.resultList);
      setTimeout(() => {
        let cell = this.flexGrid.cells.getCellElement(0, 11);
        if (cell) {
          cell.classList.add("wj-state-active");
        }
      }, 100);
    });


    // this.spinner.start();

    // setTimeout(async () => {
    //   this.spinner.stop();
    // }, 3000);
    this.flexGrid.hostElement.blur();
  }

  public event_clickGrid(e: MouseEvent) {
    const ht: wjcGrid.HitTestInfo = this.flexGrid.hitTest(e);
    // console.log('ht=' + ht);
    // console.log('wjcGrid.CellType[ht.cellType]=' + wjcGrid.CellType[ht.cellType]);
    // if (wjcGrid.CellType.ColumnHeader !== ht.cellType) {
    //   this.detlVo = ObjectUtil.copy(this.gridList.currentItem);
    //   this.router.navigate(['./d', this.detlVo.agncyId], { relativeTo: this.route });
    // }
  }

  public event_changedPagingInfo(pagingInfo: PaginationInfoVo) {
    this.formUtil.pagingToVo(this.searchVo, pagingInfo);
    if (pagingInfo.totalRecordCount > 0) {
      this.selectMchnMgrListPopup(this.searchVo.pageIndex);
    }
  }
  /**
   * 등록
   */
  public async click_Regist() {

    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);

    if (validResult === 'true') {
      this.conVo = JSON.parse(JSON.stringify(this.detlVo));
      this.conVo.rentlTpCd = "RTM001";

      //문자정보
      const rentlOffNm = this.cmmCodeService.getCode('POT_0070', this.conVo.rentlOffCd);
      const mchnDtlNmAll = this.cutFromDash(this.conVo.mchnDtlNm) + this.mchnDtlNmAll;
      const rentlAmtTotalAll = PipeUtil.number(this.conVo.rentlAmtTotal + this.rentlAmtTotalAll);
      let phone;
      const codeVo = new CmmDetailCodeVo();
      codeVo.comnCd = 'POT_0070';
      const res = await lastValueFrom(this.cmmCodeService.selectCodeList(codeVo));
      res.resultList.forEach(element => {
        // console.log(element.cdVdval, this.conVo.rentlOffCd);
        if (element.cdVdval === this.conVo.rentlOffCd) {
          phone = element.userDefnVdval3;
        }
      });
      if (StringUtil.isEmpty(this.rentBgnYmd)) {
        this.rentBgnYmd = this.conVo.rentBgnYmd;
        this.rentEndYmd = this.conVo.rentEndYmd;
      }
      const rcvrCn = `임대신청완료되었습니다.\n농기계: ${mchnDtlNmAll}\n사업소: ${rentlOffNm}\n임대 시작일: ${this.rentBgnYmd}\n임대 종료일: ${this.rentEndYmd}\n임대료:${rentlAmtTotalAll}\n문의전화:${phone}\n예약일 하루전 3시 이후 출고\n출고 전날이 공휴일의 경우 당일 오전 9시 이후 출고`

      if (this.conVo.wkType == "직접입력") {
        if (this.conVo.wkTypeSelf) {
          this.conVo.wkType = this.conVo.wkTypeSelf;

        } else {
          this.formUtil.modalMessage('warning', "작업종류 직접입력부분을 입력해주세요", 'T_WARN');
          return;
        }
      }
      const isCertExpired =
        this.detlVo.certiNm !== "" &&
        !this.certList?.items?.some(
          (item: { certiCd: string; valdEndYmd: string }) =>
            item.certiCd === this.detlVo.certiNm && new Date(item.valdEndYmd) >= new Date()
        );

      const isTrnExpired =
        this.detlVo.trnCrsNm !== "" &&
        !this.trnList?.items?.some(
          (item: { trnCrsCd: string; effEndYmd: string; trnComStat: string }) =>
            item.trnCrsCd === this.detlVo.trnCrsNm && new Date(item.effEndYmd) >= new Date() && item.trnComStat == "Y"
        );

      let warningMessage = "";

      if (isCertExpired && isTrnExpired) {
        warningMessage = "자격증명과 교육실적이 만료된 회원입니다. 임대신청을 하시겠습니까?";
      } else if (isCertExpired) {
        warningMessage = "자격증명이 만료된 회원입니다. 임대신청을 하시겠습니까?";
        if (StringUtil.isNotEmpty(this.detlVo.trnCrsNm) && !isTrnExpired) {
          warningMessage = "";
        }
      } else if (isTrnExpired) {
        warningMessage = "교육실적이 만료된 회원입니다. 임대신청을 하시겠습니까?";
        if (StringUtil.isNotEmpty(this.detlVo.certiNm) && !isCertExpired) {
          warningMessage = "";
        }
      }

      if (this.cmmCodeService.getParam("P_SMS_SEND_YN") === "Y") {
        if (StringUtil.isNotEmpty(warningMessage)) {
          this.formUtil.confirmMessage(
            (confirmResult) => {
              if (confirmResult) {
                this.potRtmtReceService.insertRece(this.conVo).subscribe((res) => {
                  const initParam = {
                    dataItem: this.conVo.mobileNumber,
                    rcvrCn: rcvrCn
                  };
                  let popupRef: BsModalRef = this.modalService.show(
                    SymtSmsMmPopupComponent,
                    { class: "modal-xlg", ignoreBackdropClick: true, initialState: initParam }
                  );
                  const subscription = this.modalService.onHidden.subscribe(
                    (reason: string) => {
                      if (this.formUtil.checkClosePopup(this.popupRef)) {
                        if (popupRef.content.snsConfirmPopup) {
                          subscription.unsubscribe();
                          this.formUtil.toastrMessage("info", "msg.00084", "T_INFO");
                          this._click_List();
                        }
                      }
                    }
                  );
                });
              }
            },
            warningMessage,
            "T_WARN"
          );
        } else {
          this.potRtmtReceService.insertRece(this.conVo).subscribe((res) => {
            const initParam = {
              dataItem: this.conVo.mobileNumber,
              rcvrCn: rcvrCn
            };
            let popupRef: BsModalRef = this.modalService.show(
              SymtSmsMmPopupComponent,
              { class: "modal-xlg", ignoreBackdropClick: true, initialState: initParam }
            );
            const subscription = this.modalService.onHidden.subscribe(
              (reason: string) => {
                if (this.formUtil.checkClosePopup(this.popupRef)) {
                  if (popupRef.content.snsConfirmPopup) {
                    subscription.unsubscribe();
                    this.formUtil.toastrMessage("info", "msg.00084", "T_INFO");
                    this._click_List();
                  }
                }
              }
            );
          });
        }
      } else {
        if (StringUtil.isNotEmpty(warningMessage)) {
          this.formUtil.confirmMessage(
            (confirmResult) => {
              if (confirmResult) {
                this.potRtmtReceService.insertRece(this.conVo).subscribe((res) => {
                  this.formUtil.toastrMessage("info", "msg.00084", "T_INFO");
                  this._click_List();
                });
              }
            },
            warningMessage,
            "T_WARN"
          );
        } else {
          this.potRtmtReceService.insertRece(this.conVo).subscribe((res) => {
            this.formUtil.toastrMessage("info", "msg.00084", "T_INFO");
            this._click_List();
          });
        }
      }
    } else {
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  public async click_RegistAdd() {
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);

    if (validResult === 'true') {
      this.conVo = JSON.parse(JSON.stringify(this.detlVo));
      this.conVo.rentlTpCd = "RTM001";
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
      const isCertExpired =
        this.detlVo.certiNm !== "" &&
        !this.certList?.items?.some(
          (item: { certiCd: string; valdEndYmd: string }) =>
            item.certiCd === this.detlVo.certiNm && new Date(item.valdEndYmd) >= new Date()
        );

      const isTrnExpired =
        this.detlVo.trnCrsNm !== "" &&
        !this.trnList?.items?.some(
          (item: { trnCrsCd: string; effEndYmd: string }) =>
            item.trnCrsCd === this.detlVo.trnCrsNm && new Date(item.effEndYmd) >= new Date()
        );

      let warningMessage = "";

      if (isCertExpired && isTrnExpired) {
        warningMessage = "자격증명과 교육실적이 만료된 회원입니다. 임대신청을 하시겠습니까?";
      } else if (isCertExpired) {
        warningMessage = "자격증명이 만료된 회원입니다. 임대신청을 하시겠습니까?";
        if (StringUtil.isNotEmpty(this.detlVo.trnCrsNm) && !isTrnExpired) {
          warningMessage = "";
        }
      } else if (isTrnExpired) {
        warningMessage = "교육실적이 만료된 회원입니다. 임대신청을 하시겠습니까?";
        if (StringUtil.isNotEmpty(this.detlVo.certiNm) && !isCertExpired) {
          warningMessage = "";
        }
      }

      if (warningMessage) {
        this.formUtil.confirmMessage(
          (confirmResult) => {
            if (confirmResult) {
              this.potRtmtReceService.insertRece(this.conVo).subscribe(res => {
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
            }
          },
          warningMessage,
          "T_WARN"
        );
      } else {
        this.potRtmtReceService.insertRece(this.conVo).subscribe(res => {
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
      }
    } else {
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  public async click_Extension() {

    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);

    if (validResult === 'true') {
      this.conVo = JSON.parse(JSON.stringify(this.detlVo));
      this.conVo.rentlTpCd = "RTM001";

      //문자정보
      const rentlOffNm = this.cmmCodeService.getCode('POT_0070', this.conVo.rentlOffCd);
      const mchnDtlNmAll = this.cutFromDash(this.conVo.mchnDtlNm) + this.mchnDtlNmAll;
      const rentlAmtTotalAll = PipeUtil.number(this.conVo.rentlAmtTotal + this.rentlAmtTotalAll);
      let phone;
      const codeVo = new CmmDetailCodeVo();
      codeVo.comnCd = 'POT_0070';
      const res = await lastValueFrom(this.cmmCodeService.selectCodeList(codeVo));
      res.resultList.forEach(element => {
        // console.log(element.cdVdval, this.conVo.rentlOffCd);
        if (element.cdVdval === this.conVo.rentlOffCd) {
          phone = element.userDefnVdval3;
        }
      });
      if (StringUtil.isEmpty(this.rentBgnYmd)) {
        this.rentBgnYmd = this.conVo.rentBgnYmd;
        this.rentEndYmd = this.conVo.rentEndYmd;
      }
      const rcvrCn = `연장신청이 완료되었습니다.\n농기계: ${mchnDtlNmAll}\n사업소: ${rentlOffNm}\n임대 시작일: ${this.rentBgnYmd}\n임대 종료일: ${this.rentEndYmd}\n임대료:${rentlAmtTotalAll}\n문의전화:${phone}`
      if (this.conVo.wkType == "직접입력") {
        if (this.conVo.wkTypeSelf) {
          this.conVo.wkType = this.conVo.wkTypeSelf;

        } else {
          this.formUtil.modalMessage('warning', "작업종류 직접입력부분을 입력해주세요", 'T_WARN');
          return;
        }
      }
      const isCertExpired =
        this.detlVo.certiNm !== "" &&
        !this.certList?.items?.some(
          (item: { certiCd: string; valdEndYmd: string }) =>
            item.certiCd === this.detlVo.certiNm && new Date(item.valdEndYmd) >= new Date()
        );

      const isTrnExpired =
        this.detlVo.trnCrsNm !== "" &&
        !this.trnList?.items?.some(
          (item: { trnCrsCd: string; effEndYmd: string; trnComStat: string }) =>
            item.trnCrsCd === this.detlVo.trnCrsNm && new Date(item.effEndYmd) >= new Date() && item.trnComStat == "Y"
        );

      let warningMessage = "";

      if (isCertExpired && isTrnExpired) {
        warningMessage = "자격증명과 교육실적이 만료된 회원입니다. 임대신청을 하시겠습니까?";
      } else if (isCertExpired) {
        warningMessage = "자격증명이 만료된 회원입니다. 임대신청을 하시겠습니까?";
        if (StringUtil.isNotEmpty(this.detlVo.trnCrsNm) && !isTrnExpired) {
          warningMessage = "";
        }
      } else if (isTrnExpired) {
        warningMessage = "교육실적이 만료된 회원입니다. 임대신청을 하시겠습니까?";
        if (StringUtil.isNotEmpty(this.detlVo.certiNm) && !isCertExpired) {
          warningMessage = "";
        }
      }

      if (this.cmmCodeService.getParam("P_SMS_SEND_YN") === "Y") {
        if (StringUtil.isNotEmpty(warningMessage)) {
          this.formUtil.confirmMessage(
            (confirmResult) => {
              if (confirmResult) {
                this.potRtmtReceService.extensionRece(this.conVo).subscribe((res) => {
                  const initParam = {
                    dataItem: this.conVo.mobileNumber,
                    rcvrCn: rcvrCn
                  };
                  let popupRef: BsModalRef = this.modalService.show(
                    SymtSmsMmPopupComponent,
                    { class: "modal-xlg", ignoreBackdropClick: true, initialState: initParam }
                  );
                  const subscription = this.modalService.onHidden.subscribe(
                    (reason: string) => {
                      if (this.formUtil.checkClosePopup(this.popupRef)) {
                        if (popupRef.content.snsConfirmPopup) {
                          subscription.unsubscribe();
                          this.formUtil.toastrMessage("info", "msg.00084", "T_INFO");
                          this._click_List();
                        }
                      }
                    }
                  );
                });
              }
            },
            warningMessage,
            "T_WARN"
          );
        } else {
          this.potRtmtReceService.extensionRece(this.conVo).subscribe((res) => {
            const initParam = {
              dataItem: this.conVo.mobileNumber,
              rcvrCn: rcvrCn
            };
            let popupRef: BsModalRef = this.modalService.show(
              SymtSmsMmPopupComponent,
              { class: "modal-xlg", ignoreBackdropClick: true, initialState: initParam }
            );
            const subscription = this.modalService.onHidden.subscribe(
              (reason: string) => {
                if (this.formUtil.checkClosePopup(this.popupRef)) {
                  if (popupRef.content.snsConfirmPopup) {
                    subscription.unsubscribe();
                    this.formUtil.toastrMessage("info", "msg.00084", "T_INFO");
                    this._click_List();
                  }
                }
              }
            );
          });
        }
      } else {
        if (StringUtil.isNotEmpty(warningMessage)) {
          this.formUtil.confirmMessage(
            (confirmResult) => {
              if (confirmResult) {
                this.potRtmtReceService.extensionRece(this.conVo).subscribe((res) => {
                  this.formUtil.toastrMessage("info", "msg.00084", "T_INFO");
                  this._click_List();
                });
              }
            },
            warningMessage,
            "T_WARN"
          );
        } else {
          this.potRtmtReceService.extensionRece(this.conVo).subscribe((res) => {
            this.formUtil.toastrMessage("info", "msg.00084", "T_INFO");
            this._click_List();
          });
        }
      }
    } else {
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * 수정
   */
  public async click_Update() {
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);

    if (validResult === 'true') {
      if (this.detlVo.payAmt > this.detlVo.rentlAmtTotal) {
        // this.formUtil.modalMessage('warning', 'msg.03613', 'T_WARN');
        // return;
        this.detlVo.payAmt = this.detlVo.rentlAmtTotal;
      }
      this.conVo = JSON.parse(JSON.stringify(this.detlVo));
      //문자정보
      const rentlOffNm = this.cmmCodeService.getCode('POT_0070', this.conVo.rentlOffCd);
      const mchnDtlNmAll = this.cutFromDash(this.conVo.mchnDtlNm) + this.mchnDtlNmAll;
      const rentlAmtTotalAll = PipeUtil.number(this.conVo.rentlAmtTotal + this.rentlAmtTotalAll);
      let phone;
      const codeVo = new CmmDetailCodeVo();
      codeVo.comnCd = 'POT_0070';
      const res = await lastValueFrom(this.cmmCodeService.selectCodeList(codeVo));
      res.resultList.forEach(element => {
        console.log(element.cdVdval, this.conVo.rentlOffCd);
        if (element.cdVdval === this.conVo.rentlOffCd) {
          phone = element.userDefnVdval3;
        }
      });
      if (StringUtil.isEmpty(this.rentBgnYmd)) {
        this.rentBgnYmd = this.conVo.rentBgnYmd;
        this.rentEndYmd = this.conVo.rentEndYmd;
      }
      const rcvrCn = `임대수정이 완료되었습니다.\n농기계: ${mchnDtlNmAll}\n사업소: ${rentlOffNm}\n임대 시작일: ${this.rentBgnYmd}\n임대 종료일: ${this.rentEndYmd}\n임대료:${rentlAmtTotalAll}\n문의전화:${phone}\n예약일 하루전 3시 이후 출고\n출고 전날이 공휴일의 경우 당일 오전 9시 이후 출고`
      this.conVo.storDt = new Date(this.conVo.storDt); if (this.conVo.wkType == "직접입력") {
        this.conVo.wkType == this.conVo.wkTypeSelf;
      }
      this.conVo.dlvryDt = new Date(this.conVo.dlvryDt);

      if (this.conVo.wkType == "직접입력") {
        if (this.conVo.wkTypeSelf) {
          this.conVo.wkType = this.conVo.wkTypeSelf;

        } else {
          this.formUtil.modalMessage('warning', "작업종류 직접입력부분을 입력해주세요", 'T_WARN');
          return;
        }
      }

      const isCertExpired =
        this.detlVo.certiNm !== "" &&
        !this.certList?.items?.some(
          (item: { certiCd: string; valdEndYmd: string }) =>
            item.certiCd === this.detlVo.certiNm && new Date(item.valdEndYmd) >= new Date()
        );

      const isTrnExpired =
        this.detlVo.trnCrsNm !== "" &&
        !this.trnList?.items?.some(
          (item: { trnCrsCd: string; effEndYmd: string; trnComStat: string }) =>
            item.trnCrsCd === this.detlVo.trnCrsNm && new Date(item.effEndYmd) >= new Date() && item.trnComStat == "Y"
        );

      let warningMessage = "";

      if (isCertExpired && isTrnExpired) {
        warningMessage = "자격증명과 교육실적이 만료된 회원입니다. 임대신청을 하시겠습니까?";
      } else if (isCertExpired) {
        warningMessage = "자격증명이 만료된 회원입니다. 임대신청을 하시겠습니까?";
        if (StringUtil.isNotEmpty(this.detlVo.trnCrsNm) && !isTrnExpired) {
          warningMessage = "";
        }
      } else if (isTrnExpired) {
        warningMessage = "교육실적이 만료된 회원입니다. 임대신청을 하시겠습니까?";
        if (StringUtil.isNotEmpty(this.detlVo.certiNm) && !isCertExpired) {
          warningMessage = "";
        }
      }

      if (this.cmmCodeService.getParam("P_SMS_SEND_YN") === "Y") {
        if (StringUtil.isNotEmpty(warningMessage)) {
          this.formUtil.confirmMessage(
            (confirmResult) => {
              if (confirmResult) {
                this.potRtmtReceService.updateRece(this.conVo).subscribe((res) => {
                  const initParam = {
                    dataItem: this.conVo.mobileNumber,
                    rcvrCn: rcvrCn
                  };
                  let popupRef: BsModalRef = this.modalService.show(
                    SymtSmsMmPopupComponent,
                    { class: "modal-xlg", ignoreBackdropClick: true, initialState: initParam }
                  );
                  const subscription = this.modalService.onHidden.subscribe(
                    (reason: string) => {
                      if (this.formUtil.checkClosePopup(this.popupRef)) {
                        if (popupRef.content.snsConfirmPopup) {
                          subscription.unsubscribe();
                          this.formUtil.toastrMessage("info", "msg.00084", "T_INFO");
                          this._click_List();
                        }
                      }
                    }
                  );
                });
              }
            },
            warningMessage,
            "T_WARN"
          );
        } else {
          this.potRtmtReceService.updateRece(this.conVo).subscribe((res) => {
            const initParam = {
              dataItem: this.conVo.mobileNumber,
              rcvrCn: rcvrCn
            };
            let popupRef: BsModalRef = this.modalService.show(
              SymtSmsMmPopupComponent,
              { class: "modal-xlg", ignoreBackdropClick: true, initialState: initParam }
            );
            const subscription = this.modalService.onHidden.subscribe(
              (reason: string) => {
                if (this.formUtil.checkClosePopup(this.popupRef)) {
                  if (popupRef.content.snsConfirmPopup) {
                    subscription.unsubscribe();
                    this.formUtil.toastrMessage("info", "msg.00084", "T_INFO");
                    this._click_List();
                  }
                }
              }
            );
          });
        }
      } else {
        if (StringUtil.isNotEmpty(warningMessage)) {
          this.formUtil.confirmMessage(
            (confirmResult) => {
              if (confirmResult) {
                this.potRtmtReceService.updateRece(this.conVo).subscribe((res) => {
                  this.formUtil.toastrMessage("info", "msg.00084", "T_INFO");
                  this._click_List();
                });
              }
            },
            warningMessage,
            "T_WARN"
          );
        } else {
          this.potRtmtReceService.updateRece(this.conVo).subscribe((res) => {
            this.formUtil.toastrMessage("info", "msg.00084", "T_INFO");
            this._click_List();
          });
        }
      }
    } else {
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * 삭제
   */
  public click_Delete() {
    // const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    // if (validResult === 'true') {
    //   this.formUtil.confirmMessage((confirmResult) => {
    //     if (confirmResult) {
    //       this.potPtmtRepaService.deleteTrng(this.detlVo).subscribe(res => {
    //         this.formUtil.modalMessage('info', 'msg.00086', 'T_INFO');
    //         this._click_List();
    //       });
    //     }
    //   }, 'msg.00004', 'L_CFRM');
    // } else {
    //   this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    // }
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


    flexGrid.selectionChanged.addHandler((s, e) => {
      setTimeout(() => {
        try {
          let itemSource = [];
          let wkVo: PotRtmtReceVo = new PotRtmtReceVo();
          wkVo.mchnId = this.flexGrid.selectedRows[0].dataItem.mchnId;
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
            if (this.itemSource.length > 2) {
              this.detlVo.wkType = itemSource[0].item;
            } else {
              this.detlVo.wkType = '기타';
            }
          });
        } catch (error) {

        }


        try {
          this.chageinput = this.flexGrid.selectedRows[0].dataItem.oprtTpCd == 'OP0001';
          if (!this.chageinput) {
            this.detlVo.rentlPerd = 1;
          }
          this.detlVo.mchnId = this.flexGrid.selectedRows[0].dataItem.mchnId;
          this.detlVo.mchnGrpNm = this.flexGrid.selectedRows[0].dataItem.mchnGrpNm;
          this.detlVo.mchnDtlNm = this.flexGrid.selectedRows[0].dataItem.mchnDtlNm;
          this.detlVo.examTrm = this.flexGrid.selectedRows[0].dataItem.examTrm;
          this.detlVo.trnCrsNm = this.flexGrid.selectedRows[0].dataItem.trnCrsNm;
          this.detlVo.certiNm = this.flexGrid.selectedRows[0].dataItem.certiNm;
          this.transPortRentlOffCd = this.search_rentloffcd(this.flexGrid.selectedRows[0].dataItem.rentlOffCd);
          this.setAmt();

        } catch (error) {
          this.detlVo.mchnId = undefined;
          this.detlVo.mchnGrpNm = "";
          this.detlVo.mchnDtlNm = "";
          this.detlVo.examTrm = 0;
          this.detlVo.trnCrsNm = "";
          this.detlVo.certiNm = "";
          this.transPortRentlOffCd = "";
        }
      });
    });


    flexGrid.gotFocus.addHandler((s, e) => {
      setTimeout(() => {
        try {
          let itemSource = [];
          let wkVo: PotRtmtReceVo = new PotRtmtReceVo();
          wkVo.mchnId = this.flexGrid.selectedRows[0].dataItem.mchnId;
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
            if (this.itemSource.length > 2) {
              this.detlVo.wkType = itemSource[0].item;
            } else {
              this.detlVo.wkType = '기타';
            }
          });
        } catch (error) {

        }


        try {
          this.chageinput = this.flexGrid.selectedRows[0].dataItem.oprtTpCd == 'OP0001';
          if (!this.chageinput) {
            this.detlVo.rentlPerd = 1;
          }
          this.detlVo.mchnId = this.flexGrid.selectedRows[0].dataItem.mchnId;
          this.detlVo.mchnGrpNm = this.flexGrid.selectedRows[0].dataItem.mchnGrpNm;
          this.detlVo.mchnDtlNm = this.flexGrid.selectedRows[0].dataItem.mchnDtlNm;
          this.detlVo.examTrm = this.flexGrid.selectedRows[0].dataItem.examTrm;
          this.detlVo.trnCrsNm = this.flexGrid.selectedRows[0].dataItem.trnCrsNm;
          this.detlVo.certiNm = this.flexGrid.selectedRows[0].dataItem.certiNm;
          this.transPortRentlOffCd = this.search_rentloffcd(this.flexGrid.selectedRows[0].dataItem.rentlOffCd);
          this.setAmt();

        } catch (error) {
          this.detlVo.mchnId = undefined;
          this.detlVo.mchnGrpNm = "";
          this.detlVo.mchnDtlNm = "";
          this.detlVo.examTrm = 0;
          this.detlVo.trnCrsNm = "";
          this.detlVo.certiNm = "";
          this.transPortRentlOffCd = "";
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
      // console.log(this.fileObj);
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
      if (this.isMod) {
        // this.detlVo.fromDay = DateUtil.getToday();
        // this.detlVo.fromDay = DateUtil.getToday();
        this.selectMchnMgrListModPopup(0);
      } else {
        this.selectMchnMgrListPopup(this.searchVo.pageIndex);
      }

    }
  }

  public change_rentlPerd() {
    if (this.currentTargetId) {
      const targetCal = this.calendarInstances.get(this.currentTargetId);
      if (targetCal) {
        setTimeout(() => {
          targetCal.valueChanged.raise(targetCal, new wjcCore.EventArgs());
        }, 50);
      }
    }
  }



  /**
   * 임대료 산출
   */
  public setAmt() {
    if (this.flexGrid.selectedRows.length == 0 && this.id === '_new') {
      this.detlVo.rentlAmt = 0;
      return;
    }
    const codeVo = new CmmDetailCodeVo();
    codeVo.comnCd = 'COM_0107';
    this.cmmCodeService.selectCodeList(codeVo).subscribe(res => {
      let element = res.resultList;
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
        this.detlVo.rentlAmtTotal = this.floorToHundreds(rentlAmt * realrentlPerd * waiverRate);
        this.detlVo.rentlAmt = rentlAmt * waiverRate;
        this.detlVo.reductionRate = (1.0 - waiverRate);
        this.detlVo.reductionRateDis = this.detlVo.reductionRate * 100;
        if (this.detlVo.includeAmt == 'Y') {
          this.detlVo.rentlAmtTotal = this.detlVo.rentlAmtTotal + this.detlVo.dlvryAmt;
        }
      } else if (res.resultList.length > 0) {
        // 감면 이벤트 존재
        reeRate = parseFloat(res.resultList[0].userDefnVdval1);

        switch (res.resultList[0].cdVdval) {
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
              this.detlVo.rentlAmtTotal = this.floorToHundreds(eventAmt);
              if (this.detlVo.includeAmt == 'Y') {
                this.detlVo.rentlAmtTotal = this.detlVo.rentlAmtTotal + this.detlVo.dlvryAmt;
              }
              this.detlVo.rentlAmt = eventAmtDay;
              this.detlVo.reductionRate = (1.0 - reeRate);
              this.detlVo.reductionRateDis = this.detlVo.reductionRate * 100;
            } else {
              this.detlVo.rentlAmtTotal = this.floorToHundreds(userAmt);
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
        this.detlVo.rentlAmtTotal = this.floorToHundreds(rentlAmt * realrentlPerd * this.userRate);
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
    });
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
}