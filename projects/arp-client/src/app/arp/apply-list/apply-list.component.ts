import { ChangeDetectorRef, Component, Injectable, OnInit, ViewChild } from '@angular/core';
import { CmmLoginService } from '../../cmm/services/cmm-login.service';
import { ArrayUtil, CmmCodeService, CmmLocaleService, CmmPagingComponent, CmmWjFlexGridComponent, ColumnProvider, DateUtil, EncodeUtil, FormUtil, ObjectUtil, PageHeaderVo, PaginationInfoVo, PipeUtil, StringUtil, ValidUtil, WijmoUtil } from 'cmm-lib';
import { LoginVo } from '../../cmm/model/LoginVo';
import { LoginUserInfoVo } from '../../cmm/model/login-user-info-vo';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import * as wjcCore from '@grapecity/wijmo';
import * as wijmo from '@grapecity/wijmo';
import * as input from '@grapecity/wijmo.input';
import { CellMaker } from '@grapecity/wijmo.grid.cellmaker';
import * as wjcGrid from '@grapecity/wijmo.grid';
import * as wjInput from '@grapecity/wijmo.input';
import { WjMultiRow } from '@grapecity/wijmo.angular2.grid.multirow';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import { PotRtmtMkrVo } from 'projects/amr-client/src/app/pot/rtmt/mkr/model/pot-rtmt-mkr-vo';
import { ActivatedRoute, ActivatedRouteSnapshot, Router, RouterStateSnapshot } from '@angular/router';
import { PotMbmtMemberService } from '../service/pot-mbmt-member.service';
import { PotMbmtMemberVo } from '../model/pot-mbmt-member-vo';
import { PotPtmtMchnService } from '../service/pot-ptmt-mchn.service';
import { PotPtmtMchnVo } from '../model/pot-ptmt-mchn-vo';
import { PotRtmtReceVo } from '../model/pot-rtmt-rece-vo';
import { PotRtmtReceMaintDayVo } from '../model/pot-rtmt-rece-maint-date-vo';
import { PotRtmtReceService } from '../service/pot-rtmt-rece.service';
import { MchnDtlPopupComponent } from '../mchn-dtl-popup/mchn-dtl-popup.component';
import { PotRtmtTrngService } from '../service/pot-rtmt-trng.service';
import { ComSymtHoildayVo } from '../model/com-holiday-vo';
import { ComSymtHolidayService } from '../service/arp-holiday.service';

@Injectable()
export class ApplyListResolveService {
  constructor(
    private comCodeService?: CmmCodeService
  ) { }
  // COM_0027 성별코드 POT_0065 회원등급 COM_0016   , POT_0067 농기계 보험 코드
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return Promise.all([
      this.comCodeService.setComCodeList('COM_0027,COM_0016,POT_0065,POT_0067,POT_0068, POT_0078, POT_0070')
    ]);
  }
}


@Component({
  selector: 'apply-list',
  templateUrl: './apply-list.component.html',
  styleUrls: ['./apply-list.component.css']
})
export class ApplyListComponent implements OnInit {
  grid;
  public loginVo: LoginVo = new LoginVo();
  public searchVo: PotRtmtMkrVo = new PotRtmtMkrVo();
  public loginUserInfoVo: LoginUserInfoVo = new LoginUserInfoVo();
  public lenght = 0;
  public detlForm: FormGroup;
  private formUtil: FormUtil;
  public popupRef: BsModalRef;
  public chkLogin = false;
  public hisList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public mchnList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public maxPerd;
  public detlVo: PotRtmtReceVo = new PotRtmtReceVo();
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  public dateVo: PotRtmtReceMaintDayVo = new PotRtmtReceMaintDayVo();
  public changeTime = Number(this.cmmCodeService.getParam("P_CURRENTDATE_TIME"))
  public insrYn = this.cmmCodeService.getParam("P_INSR_CHECK") == 'Y'
  public weekend = this.cmmCodeService.getParam("P_WEEKEND_RENTL") == "Y";
  public saturday = this.cmmCodeService.getParam("P_SATURDAY_RENTL") == "Y";
  public calendar = document.querySelector('#calendar');
  @ViewChild('flexGrid') private flexGrid: CmmWjFlexGridComponent;
  @ViewChild('theCalendar', { static: true }) theCalendar: input.Calendar;
  @ViewChild('paging') private paging: CmmPagingComponent;
  public listWrap = document.querySelector('#listWrap');
  public firstDay: Date;
  public lastDay: Date;
  public amdNm = "";
  public workNm = "";
  public rentlOffCd = "";
  private _holidays: { [key: string]: string };
  public mchnGrpNm = "";
  public trngList: any;
  public holidayList: any;
  private _events: any[];
  private _tooltip: wjcCore.Tooltip;
  // @ViewChild('paging') private paging: CmmPagingComponent;
  // @ViewChild('flexGrid4') private flexGrid4: CmmWjFlexGridComponent;
  tplImage = CellMaker.makeImage({

    // label: 'image for ${item.country}',
    // click: (e, ctx) => alert('Clicked image for ' + ctx.item.country)
  });
  public loginForm: FormGroup;
  public mngrLoginForm: FormGroup;
  public mngrLgnVo: LoginVo = new LoginVo();

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    public cmmLoginService: CmmLoginService,
    private toastr: ToastrService,
    private potPtmtMchnService: PotPtmtMchnService,
    private potRtmtReceService: PotRtmtReceService,
    private potRtmtTrngService: PotRtmtTrngService,
    private potMbmtMemberService: PotMbmtMemberService,
    private comSymtHolidayService: ComSymtHolidayService,
    private cmmCodeService: CmmCodeService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cdr: ChangeDetectorRef
  ) {
    this.cmmLoginService.checkLogin().subscribe(res => {
      console.log("checkLogin");
      console.log(res);
      if (ObjectUtil.hasNoValue(res) || ObjectUtil.hasNoValue(res.loginVo)) {
        this.loginVo = new LoginVo();
      } else {
        this.loginVo = res.loginVo;
        this.loginUserInfoVo = res.loginUserInfoVo;
      }

      if (StringUtil.isNotBlank(this.loginVo.id)) {
        this.chkLogin = true;
      } else {
        this.chkLogin = false;
      }
      this.cmmLoginService.isLogin = this.chkLogin;
      this.cmmLoginService.loginVo = this.loginVo;
      this.cmmLoginService.loginUserInfoVo = this.loginUserInfoVo;
      // this.detlVo.ycgNo = this.cmmLoginService.loginUserInfoVo.ycgNo;


      this.route.params.subscribe(params => {
        this.detlVo.amdNm = this.b64_to_utf8(params['amdNm']);
        this.detlVo.workNm = this.b64_to_utf8(params['workNm']);
        this.detlVo.rentlOffCd = this.b64_to_utf8(params['rentlOffCd']);
        this.detlVo.mchnGrpNm = this.b64_to_utf8(params['mchnGrpNm']);
        this.detlVo.fromDay = DateUtil.getToday();
        // this.selectMchnMgrListPopup(0);

        if (this.chkLogin) { // 기 로그인 상태인 경우

        } else {

        }
        this.selectMchnMgrListPopup(0);
      });

    });
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    // this.detlForm = this.formUtil.getFormGroup(this.detlVo);

    const searchVo = new ComSymtHoildayVo();
    searchVo.searchKeywordFrom = DateUtil.getToday(-30);
    searchVo.searchKeywordTo = DateUtil.getToday(+90);
    this.comSymtHolidayService.selectHolidayListArp(searchVo).subscribe(res => {
      this.holidayList = res.resultList;
    });
    this.maxPerd = Number(this.cmmCodeService.getParam("P_RENTL_MAX_PERD"));
    // this.loginForm = this.formUtil.getFormGroup(this.loginVo, this.loginVo.loginValid);
    this.detlForm = this.formUtil.getFormGroup(this.detlVo, this.detlVo.inputValid);
    // this.detlForm = new FormGroup({
    // });
  }

  public click_editMember() {

    this.cmmLoginService.confirmPwdChk(this.loginUserInfoVo).subscribe(res => {
      if (ObjectUtil.hasNoValue(res) || ObjectUtil.hasNoValue(res.loginVo)) {
        if (res.rsltData === 'msg.00186') {
          this.formUtil.modalMessage('warning', 'msg.00186', 'T_CFRM_RSLT'); // 현재 비밀번호가 일치하지 않습니다.
          return;
        } else {
          this.router.navigate(['/arp/req-member-mod']);
        }
      } else {
      }
    });
  }

  private selectMchnMgrListPopup(pageIndex: number) {
    this.detlVo.mchnId = null;
    this.detlVo.mchnDtlNm = '';
    this.mchnList = new wjcCore.CollectionView();
    // this.spinner.start();
    // this.searchVo.pageSize = 2;
    this.detlVo.recordCountPerPage = 5;
    this.detlVo.pageSize = 5;
    this.detlVo.pageIndex = pageIndex;
    if (this.chkLogin) {
      this.potMbmtMemberService.selectInsrList(String(this.loginUserInfoVo.ycgNo)).subscribe((resInsr) => {
        this.potMbmtMemberService.selectRest(String(this.loginUserInfoVo.ycgNo)).subscribe((resRest) => {
          this.potMbmtMemberService.selectCertList(String(this.loginUserInfoVo.ycgNo)).subscribe((rescert) => {
            this.potRtmtTrngService.selectMemberTrngListAll(this.loginUserInfoVo.ycgNo).subscribe((restrn) => {
              this.executeMachineService(resInsr, resRest, rescert, restrn);
            });
          });
        });
      });
    } else {
      // ycgNo 값이 없는 경우, 필요한 기본값을 전달하거나 null로 실행
      this.executeMachineService(null, null, null, null);
    }
    // this.spinner.start();

    // setTimeout(async () => {
    //   this.spinner.stop();
    // }, 3000);
  }

  public executeMachineService(resInsr: any, resRest: any, rescert: any, restrn: any): void {
    const isRestExpired = resRest?.resultList && resRest?.resultList.some(
      (item: { valdEndYmd: string }) => {
        const dateString = item.valdEndYmd; // "20250128"
        const formattedDate = new Date(
          parseInt(dateString.substring(0, 4)), // 연도
          parseInt(dateString.substring(4, 6)) - 1, // 월 (0-based)
          parseInt(dateString.substring(6, 8)) // 일
        );
        return formattedDate >= new Date();
      }
    )
    let isInsrExpired = false;
    if (this.insrYn) {
      isInsrExpired = true;
      for (let index = 0; index < resInsr?.resultList?.length; index++) {
        const instElement = resInsr.resultList[index];

        if (new Date(instElement.valdEndYmd) >= new Date()) {
          isInsrExpired = false;
        }
      }
    }

    this.detlVo.recordCountPerPage = 99999;
    this.detlVo.pageSize = 99999;
    this.potPtmtMchnService.selectMchnMgrListPopupArpEx(this.detlVo).subscribe((res) => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        this.listWrap = document.querySelector('#listWrap');
        while (this.listWrap.hasChildNodes()) {
          this.listWrap.removeChild(this.listWrap.firstChild);
        }
        // this.flexGrid.itemFormatter = this.flexGrid_itemFormatter;
        // this.paging.pagingInfo = res.paginationInfo;
        // 목록 이미지 호출

        for (let index = 0; index < res.resultList.length; index++) {
          const len = res.resultList.length;
          const mchnElement = res.resultList[index];
          this.trngList = mchnElement;

          let isCertExpired = false;

          if (mchnElement.certiNm != '' && mchnElement.certiNm != null) {
            isCertExpired = true;
            for (let index = 0; index < rescert?.resultList?.length; index++) {
              const certElement = rescert.resultList[index];

              if (certElement.certiCd == mchnElement.certiNm && new Date(certElement.valdEndYmd) >= new Date()) {
                isCertExpired = false;
              }
            }
          }

          let isTrnExpired = false;


          if (mchnElement.trnCrsNm != '' && mchnElement.trnCrsNm != null) {
            isTrnExpired = true;
            for (let index = 0; index < restrn?.resultList?.length; index++) {
              const trnElement = restrn.resultList[index];
              if (trnElement.trnCrsCd == mchnElement.trnCrsNm && new Date(trnElement.effEndYmd) >= new Date() && trnElement.trnComStat == "Y") {
                isTrnExpired = false;
              }
            }
          }

          if (mchnElement.picFilepath != "") {
            // mchnElement.picFilepath = 'data:image/png;base64,' + mchnElement.picFilepath;
          } else {
            mchnElement.picFilepath = '/arp/angular/assets/img/no-image.gif';
          }

          let detailButton = "";
          let button = "";
          let accept = "";
          try {
            detailButton = '<button class="disabled" disabled>장비정보 자세히보기</button>';
            detailButton = '<button id="detailBtn_' + mchnElement.mchnId + '">장비정보 자세히보기</button>';
            let app = wijmo.createElement('<button style="cursor:pointer" class="btn btn-xs btn-primary">임대신청</button>');
            app.onclick = function () {
              console.log("helloworld");
            }
            if (this.chkLogin) {
              if (this.loginUserInfoVo.userSttsCd == "A") {
                console.log("checkLogin", this.cmmLoginService.isLogin);
                if (isRestExpired) {
                  button = '<button class="green disabled" disabled style = "width: 200px;">이용제한 회원입니다.</button>';
                }
                else if (isInsrExpired) {
                  button = '<button class="green disabled" disabled style = "width: 200px;">보험이 만료된 회원입니다.</button>';
                }
                else if (isCertExpired && isTrnExpired) {
                  button = '<button class="green disabled" disabled style = "width: 200px;">교육이수 및 자격증 필요</button>';
                }
                else if (
                  isCertExpired &&
                  (
                    StringUtil.isBlank(mchnElement.trnCrsNm) ||   // 교육이 없는 경우는 자격증 만료만 봄
                    (StringUtil.isNotBlank(mchnElement.trnCrsNm) && isTrnExpired) // 교육이 있을 경우, 교육도 만료여야 함
                  )
                ) {
                  button = '<button class="green disabled" disabled>자격증 필요</button>';
                }
                else if (
                  isTrnExpired &&
                  (
                    StringUtil.isBlank(mchnElement.certiNm) ||   // 자격증이 없는 경우는 교육 만료만 봄
                    (StringUtil.isNotBlank(mchnElement.certiNm) && isCertExpired) // 자격증이 있을 경우, 자격증도 만료여야 함
                  )
                ) {
                  button = '<button class="green disabled" disabled>교육이수 필요</button>';
                }
                else {
                  button = '<button id="button_' + mchnElement.mchnId + '" class="green">임대신청</button>';
                  let app = wijmo.createElement('<button style="cursor:pointer" class="btn btn-xs btn-primary">임대신청</button>');
                  let routerLink = "/arp/apply/d/" + mchnElement.mchnId;
                  let router = this.router;
                  app.onclick = function () {
                    // console.log(routerLink);
                    router.navigate([routerLink]);
                    // this.router.navigate([path]);
                  }
                  app.addEventListener("keydown", function (event) {
                    if (event.key === "Enter") {
                      router.navigate([routerLink]);
                    }
                  });
                }
              } else {
                button = '<button class="green disabled" disabled>승인 대기중입니다</button>';
                accept = '<p style="color:red;">승인여부는 해당 임대사업소에 문의 바랍니다.<p/>';
                accept += '<p style="color:red;"> -농업기술센터: 054-979-8303<p/>';
                accept += '<p style="color:red;"> -동부분점: 054-971-7552<p/>';
                accept += '<p style="color:red;"> -남부분점: 054-975-1507<p/>';
              }
            } else {
              button = '<button class="green disabled" disabled>로그인이 필요합니다</button>';
            }
          } catch (error) {

          }

          mchnElement.rentlOffCd = this.cmmCodeService.getCode('POT_0070', mchnElement.rentlOffCd);
          let area = wijmo.createElement(
            '<div class="list-item">' +
            // '<p class="num">번호 : 484</p>' +
            '<div class="info-wrap">' +
            '<div class="img-box">' +
            '<img src="' + mchnElement.picFilepath + '" alt = "' + mchnElement.mchnDtlNm + '" onerror="this.onerror=null; this.src=\'/arp/angular/assets/img/no-image.gif\'"/>' +
            '</div>' +
            '<div class="info-box">' +
            '<div class="info-table">' +
            '<dl>' +
            '<dt>동력기</dt>' +
            '<dd>' + mchnElement.amdNm + '</dd>' +
            '</dl>' +
            '<dl>' +
            '<dt>작업기</dt>' +
            '<dd>' + mchnElement.workNm + '</dd>' +
            '</dl>' +
            '<dl>' +
            '<dt>형식</dt>' +
            '<dd>' + mchnElement.formNm + '</dd>' +
            '</dl>' +
            '<dl>' +
            '<dt>규격</dt>' +
            '<dd>' + mchnElement.amdType + '</dd>' +
            '</dl>' +
            '<dl>' +
            '<dt>농기계그룹</dt>' +
            '<dd>' + mchnElement.mchnGrpNm + '</dd>' +
            '</dl>' +
            '<dl>' +
            '<dt>상세기종</dt>' +
            '<dd>' + mchnElement.mchnDtlNm + '</dd>' +
            '</dl>' +
            '<dl>' +
            '<dt>임대사업소</dt>' +
            '<dd>' + mchnElement.rentlOffCd + '</dd>' +
            '</dl>' +
            '<dl>' +
            '<dt>사용료</dt>' +
            '<dd><span class="price">' + PipeUtil.number(mchnElement.rentlAmt) + '원</span></dd>' +
            '</dl>' +
            '</div>' +
            '<div class="btn-list">' +
            // '<button class="disabled" disabled>' +
            // '장비정보 자세히보기' +
            // '</button>' +
            detailButton +
            // '<button class="green">임대신청</button>' +
            button +
            '</div>' +
            accept +
            '</div>' +
            '<div id="datepicker-container">' +
            // '<div id="datepicker"></div>' +

            '<div id="calendar" class= "calendar"></div>' +
            '<ul class="maker">' +
            '<li>' +
            '<span class="color"></span>' +
            '예약가능' +
            '</li>' +
            '<li>' +
            '<span class="color"></span>' +
            '예약불가능' +
            '</li>' +
            '</ul>' +
            '</div>' +
            '</div>' + '<br/>' +
            '</div>'
          );
          this.listWrap.appendChild(area);
          detailButton = '<button id="detailBtn_' + mchnElement.mchnId + '">장비정보 자세히보기</button>';
          document.getElementById("detailBtn_" + mchnElement.mchnId).onclick = () => {
            this.popupDetailMchn(mchnElement);
          }
          if (this.chkLogin) {
            if (isCertExpired && isTrnExpired) {
              button = '<button class="green disabled" disabled>교육이수 및 자격증 필요</button>';
            } else if (isCertExpired) {
              button = '<button class="green disabled" disabled>자격증필요</button>';
            } else if (isTrnExpired) {
              button = '<button class="green disabled" disabled>교육이수필요</button>';
            } else {
              button = '<button id="button_' + mchnElement.mchnId + '" class="green">임대신청</button>';
              let routerLink = "/arp/apply/d/" + mchnElement.mchnId;
              let router = this.router;
              const buttonElement = document.getElementById("button_" + mchnElement.mchnId);

              if (buttonElement) {
                buttonElement.onclick = () => {
                  console.log("checkLogin", this.cmmLoginService.isLogin);
                  router.navigate([routerLink]);
                };
              }
            }
          }
          const pot0070 = this.cmmCodeService.codeList.get('POT_0070');
          for (let i = 0; i < pot0070.length; i++) {
            if (pot0070[i].item == mchnElement.rentlOffCd) {
              mchnElement.rentlOffCd = pot0070[i].itemNm;
            }
          }

          mchnElement.dtlMm =
            "\r\n동력기     : " + mchnElement.amdNm +
            "\r\n작업기     : " + mchnElement.workNm +
            "\r\n형식       : " + mchnElement.formNm +
            "\r\n규격       : " + mchnElement.amdType +
            "\r\n농기계그룹 : " + mchnElement.mchnGrpNm +
            "\r\n상세기종   : " + mchnElement.mchnDtlNm +
            "\r\n일 임대료  : " + PipeUtil.number(mchnElement.rentlAmt) +
            "\r\n임대사업소 : " + mchnElement.rentlOffCd
            ;

          this.detlVo.mchnId = (mchnElement.mchnId).toString();
          // console.log(this.detlVo.mchnId);
          // this.dateVo.fromDay = '2024-02-01';

          this.mchnList = new wjcCore.CollectionView(res.resultList);
          this.potRtmtReceService.calSelectMainDateArpEx(this.detlVo).subscribe(resMaint => {

            const calendarHTML = this.generateCustomCalendarHTML(
              this.setToNextDayIfAfter(new Date),
              this.maxPerd || 14, // 원하는 날짜 수 (ex: 14일)
              resMaint.resultList.map(x => PipeUtil.timestampYYYYMMDD(x.dt)), // 예약일
              this.holidayList.map(h => ({
                date: PipeUtil.timestampYYYYMMDD(h.holiYmd),
                type: h.holiTypeCd
              }))
            );
            document.querySelectorAll('#calendar')[index].replaceChildren(calendarHTML);

            try {
              if (this.chkLogin) {
                if (this.loginUserInfoVo.userSttsCd == "A") {
                  if (isRestExpired) {
                    button = '<button class="green disabled" disabled style = "width: 200px;">이용제한 회원입니다.</button>';
                  } else if (isCertExpired && isTrnExpired) {
                    button = '<button class="green disabled" disabled style = "width: 200px;">교육이수 및 자격증 필요</button>';
                  } else if (isCertExpired) {
                    button = '<button class="green disabled" disabled>자격증 필요</button>';
                  } else if (isTrnExpired) {
                    button = '<button class="green disabled" disabled>교육이수 필요</button>';
                  } else {
                    button = '<button id="button_' + mchnElement.mchnId + '" class="green">임대신청</button>';
                    let app = wijmo.createElement('<button style="cursor:pointer" class="btn btn-xs btn-primary">임대신청</button>');
                    let routerLink = "/arp/apply/d/" + mchnElement.mchnId;
                    let router = this.router;
                    app.onclick = function () {
                      // console.log(routerLink);
                      router.navigate([routerLink]);
                      // this.router.navigate([path]);
                    }
                  }
                } else {
                  let app = wijmo.createElement('<div >회원가입 <br/>승인 대기중입니다.</div>');
                }
              } else {
                let app = wijmo.createElement('<div >로그인이 필요합니다.</div>');
              }
            } catch (error) {

            }

          });


        };
      } else {
        this.paging.init();
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.mchnList = new wjcCore.CollectionView<any>([]);
      }
      this.mchnList = new wjcCore.CollectionView(res.resultList);
    });
  }

  private _getHoliday(date: Date) {
    let day = date.getDate(),
      month = date.getMonth() + 1;
    //
    let weekDay = date.getDay(),
      weekNum = Math.floor((day - 1) / 7) + 1;
    let holiday = this._holidays[month + '/' + weekNum + '/' + weekDay];
    //
    return holiday;
  }


  public event_initGrid(flexGrid: WjFlexGrid) {
    // flexGrid.rows.defaultSize = 350;
    // flexGrid.rowHeaders
    flexGrid.columns[0].visible = false;
    flexGrid.columns[1].visible = false;
    flexGrid.columns[2].visible = false;
    flexGrid.columns[3].visible = false;
    flexGrid.columns[4].visible = false;


    flexGrid.selectionChanged.addHandler((s, e) => {
      setTimeout(() => {
        try {
          this.detlVo.mchnId = this.flexGrid.selectedRows[0].dataItem.mchnId;
          this.detlVo.mchnGrpNm = this.flexGrid.selectedRows[0].dataItem.mchnGrpNm;
          this.detlVo.mchnDtlNm = this.flexGrid.selectedRows[0].dataItem.mchnDtlNm;
        } catch (error) {
        }
      });
    });
    let colCnt = flexGrid.rowHeaders.columns.length;
    // flexGrid.itemFormatter = this.flexGrid_itemFormatter;

    this.grid = flexGrid;
    // ********************************************************************************
    flexGrid.isReadOnly = true;
    let isCellFocused = false;
    let lastScrollTop = 0;

    let scrollArea = document.querySelector('[wj-part="root"]');
    window.addEventListener(
      'scroll',
      (e) => {
        console.log('scroll', isCellFocused);
        if (isCellFocused) {
          isCellFocused = false;
          document.documentElement.scrollTop = lastScrollTop;
        }
      },
      true
    );

    scrollArea.addEventListener(
      'mousedown',
      (e) => {
        console.log('mousedown');
        isCellFocused = true;
        lastScrollTop = document.documentElement.scrollTop;
      },
      true
    );
  }


  public flexGrid_itemFormatter(p: wjcGrid.GridPanel, r: number, c: number, cell: HTMLElement) {
    if (p.cellType === wjcGrid.CellType.Cell) { // regular cells
      const cellValue = p.getCellData(r, c, false);
      const binding = p.columns[c].binding;
      var formatValue = p.getCellData(r, c, true);
      let html = '';

      // switch (binding) {
      //   case 'trnDeadline':
      //     formatValue = PipeUtil.date(formatValue, 'YYYY-MM-DD');
      //     break;
      //   case 'trnStrYmd':
      //     formatValue = PipeUtil.date(formatValue, 'YYYY-MM-DD');
      //     break;
      //   case 'trnEndYmd':
      //     formatValue = PipeUtil.date(formatValue, 'YYYY-MM-DD');
      //     break;
      //   default:
      //     break;
      // }
      switch (c) { // Position de la colonne !==컬럼위치==!
        case 8:
          console.log(this.chkLogin);
          if (this.chkLogin) { // 기 로그인 상태인 경우
            cell.innerHTML = '<button onclick="click_tost" class="btn btn-xs btn-primary">임대신청</button>';
            const button = cell.firstChild as HTMLElement;
            // button.onclick = () => this.click_tost();
          } else {
            // cell.innerHTML = '<div >로그인이 필요합니다.</div>';

            cell.innerHTML = '<button onclick="click_tost" class="btn btn-xs btn-primary">임대신청</button>';
            const button = cell.firstChild as HTMLElement;
            // button.onclick = () => this.click_tost();
          }
          // button.onclick = () => this.click_popupWrhsPopup(this);
          break;
        default:
          html = '<div>' + formatValue + '</div>';
          break;
      }
      // if (cell.innerHTML !== html) {
      //   cell.innerHTML = html;
      // }
    }
  }

  public click_tost(id: number) {
    console.log(id);
    // if (this.chkLogin) {
    //   this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
    // } else {
    //   this.formUtil.modalMessage('warning', 'msg.00186', 'T_CFRM_RSLT'); // 현재 비밀번호가 일치하지 않습니다.
    // }
  }

  public event_cellEditEnded(editGrid: WjFlexGrid, event: wjcGrid.CellRangeEventArgs) {
  }

  public event_changedPagingInfo(pagingInfo: PaginationInfoVo) {
    this.formUtil.pagingToVo(this.detlVo, pagingInfo);
    if (pagingInfo.totalRecordCount > 0) {
      this.selectMchnMgrListPopup(this.detlVo.pageIndex);
    }
  }

  public utf8_to_b64(str) {
    return window.btoa(unescape(encodeURIComponent(str)));
  }

  public b64_to_utf8(str) {
    return decodeURIComponent(escape(window.atob(str)));
  }

  public popupDetailMchn(element: any) {
    // cancelRcecIn
    const initParam = {
      dataItem: element,
    };
    let popupRef: BsModalRef = this.modalService.show(
      MchnDtlPopupComponent,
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

  public setToNextDayIfAfter(date: Date): Date {
    const adjustedDate = new Date(date);

    const now = new Date();
    // now.setHours(8, 0, 0, 0);  // 8시 00분 00초 000밀리초

    const currentHour = now.getHours();

    let thresholdHour: number;

    if (this.changeTime == null) {
      thresholdHour = 0;
    } else if (this.changeTime < 0) {
      thresholdHour = 24 + this.changeTime;
    } else {
      thresholdHour = this.changeTime;
    }
    if (this.changeTime < 0 && currentHour >= thresholdHour) {
      adjustedDate.setDate(adjustedDate.getDate() + 2);
    }
    else if (this.changeTime < 0 && currentHour < thresholdHour) {
      adjustedDate.setDate(adjustedDate.getDate()+1);
    }
    else if (this.changeTime > 0 && currentHour >= thresholdHour) {
      adjustedDate.setDate(adjustedDate.getDate()+1);
    } else {
      adjustedDate.setDate(adjustedDate.getDate());
    }

    return adjustedDate;
  }

  generateCustomCalendarHTML(
    startDate: Date,
    period: number,
    bookedDates: string[],
    holidays: any[]
  ): HTMLElement {
    console.log("holidays", holidays);

    const table = document.createElement('table');
    table.style.width = '100%';
    table.style.borderCollapse = 'collapse';
    table.style.fontSize = '16px';
    table.style.tableLayout = 'fixed';

    table.innerHTML = `
        <thead>
          <tr>
            <th style="border: 1px solid #ccc; padding: 4px; text-align : center; height: 40px">일</th>
            <th style="border: 1px solid #ccc; padding: 4px; text-align : center; height: 40px">월</th>
            <th style="border: 1px solid #ccc; padding: 4px; text-align : center; height: 40px">화</th>
            <th style="border: 1px solid #ccc; padding: 4px; text-align : center; height: 40px">수</th>
            <th style="border: 1px solid #ccc; padding: 4px; text-align : center; height: 40px">목</th>
            <th style="border: 1px solid #ccc; padding: 4px; text-align : center; height: 40px">금</th>
            <th style="border: 1px solid #ccc; padding: 4px; text-align : center; height: 40px">토</th>
          </tr>
        </thead>
        <tbody></tbody>
      `;

    const tbody = table.querySelector('tbody')!;
    const start = new Date(startDate); // 시작일자 외부에서 받음
    const end = new Date(start);
    end.setDate(start.getDate() + period - 1);

    const temp = new Date(start);

    let row = document.createElement('tr');
    for (let i = 0; i < temp.getDay(); i++) {
      const emptyTd = document.createElement('td');
      emptyTd.style.border = '1px solid #ccc';
      emptyTd.style.width = '14.2%';
      emptyTd.style.height = '40px';
      row.appendChild(emptyTd);
    }

    while (temp <= end) {
      const cell = document.createElement('td');
      const ymd = PipeUtil.timestampYYYYMMDD(temp);
      const day = temp.getDay();
      const isBooked = bookedDates.includes(ymd);
      const isHoliday = holidays.some(h => h.date === ymd);
      const type = holidays.find(h => h.date === ymd)?.type || null;

      cell.style.border = '1px solid #ccc';
      cell.style.textAlign = 'center';
      cell.style.padding = '4px';
      cell.style.width = '14.2%';
      cell.style.height = '60px';

      if (isBooked) {
        cell.textContent = '예약중';
        cell.style.backgroundColor = 'darkgray';
        cell.style.color = 'white';
        cell.style.fontWeight = 'bold';
        if (isHoliday || (!this.weekend && day === 0)){
          cell.textContent = String(temp.getDate());
          cell.style.color = 'red';
          cell.style.fontWeight = '';
        }
      } else if (isHoliday || (!this.weekend && day === 0) || (!this.saturday && day === 6)) {
        cell.textContent = String(temp.getDate());
        cell.style.backgroundColor = 'darkgray';
        if (type == "HTP004") {
          cell.textContent = '예약중';
          cell.style.color = 'white';
          cell.style.fontWeight = 'bold';
        } else if(day === 6){
          cell.style.color = 'blue';
        } else {
          cell.style.color = 'red';
        }
      } else {
        cell.textContent = String(temp.getDate());
        if (day === 6) {
          cell.style.color = 'blue';
        }else if(day === 0){
          cell.style.color = 'red';
        }
      }

      row.appendChild(cell);

      if (day === 6) {
        tbody.appendChild(row);
        row = document.createElement('tr');
      }

      temp.setDate(temp.getDate() + 1);
    }

    if (row.children.length > 0) {
      tbody.appendChild(row);
    }

    return table;
  }

}
