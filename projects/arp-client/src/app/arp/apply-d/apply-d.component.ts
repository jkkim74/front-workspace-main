import { ChangeDetectorRef, Component, Injectable, OnInit, ViewChild } from '@angular/core';
import { CmmLoginService } from '../../cmm/services/cmm-login.service';
import { ArrayUtil, CmmCodeService, CmmDetailCodeVo, CmmLocaleService, CmmPagingComponent, CmmWjFlexGridComponent, ColumnProvider, DateUtil, FormUtil, ObjectUtil, PageHeaderVo, PipeUtil, StringUtil, WijmoUtil } from 'cmm-lib';
import { LoginVo } from '../../cmm/model/LoginVo';
import { LoginUserInfoVo } from '../../cmm/model/login-user-info-vo';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';
import * as wjcCore from '@grapecity/wijmo';
import * as wijmo from '@grapecity/wijmo';
import * as wjInput from '@grapecity/wijmo.input';
import * as wjcGrid from '@grapecity/wijmo.grid';
import { WjMultiRow } from '@grapecity/wijmo.angular2.grid.multirow';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import { PotRtmtMkrVo } from 'projects/amr-client/src/app/pot/rtmt/mkr/model/pot-rtmt-mkr-vo';
import { ActivatedRoute, ActivatedRouteSnapshot, Router, RouterStateSnapshot } from '@angular/router';
import { PotMbmtMemberService } from '../service/pot-mbmt-member.service';
import { PotMbmtMemberVo } from '../model/pot-mbmt-member-vo';
import { PotPtmtMchnService } from '../service/pot-ptmt-mchn.service';
import { PotPtmtMchnVo } from '../model/pot-ptmt-mchn-vo';
import { PotRtmtReceService } from '../service/pot-rtmt-rece.service';
import { PotRtmtReceVo } from '../model/pot-rtmt-rece-vo';
import { size } from 'lodash';
import { PotRtmtTrngService } from '../service/pot-rtmt-trng.service';
import { ComSymtHoildayVo } from '../model/com-holiday-vo';
import { ComSymtHolidayService } from '../service/arp-holiday.service';

@Injectable()
export class ApplyDResolveService {
  constructor(
    private comCodeService?: CmmCodeService
  ) { }
  // COM_0027 성별코드 POT_0065 회원등급 COM_0016   , POT_0067 농기계 보험 코드
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return Promise.all([
      this.comCodeService.setComCodeList('COM_0027,COM_0016,POT_0065,POT_0067,POT_0068, POT_0078, POT_0070, COM_0102, POT_0079, COM_0107, POT_0081, POT_0071, RTM_0002')
    ]);
  }
}


@Component({
  selector: 'apply-d',
  templateUrl: './apply-d.component.html',
  styleUrls: ['./apply-d.component.css']
})
export class ApplyDComponent implements OnInit {
  public loginVo: LoginVo = new LoginVo();
  public searchVo: PotRtmtMkrVo = new PotRtmtMkrVo();
  public loginUserInfoVo: LoginUserInfoVo = new LoginUserInfoVo();
  public lenght = 0;
  public detlForm: FormGroup;
  private formUtil: FormUtil;
  public chkLogin = false;
  public hisList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public detlVo: PotRtmtReceVo = new PotRtmtReceVo();
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  public changeTime = Number(this.cmmCodeService.getParam("P_CURRENTDATE_TIME"))
  public weekend = this.cmmCodeService.getParam("P_WEEKEND_RENTL") == "Y";
  public saturday = this.cmmCodeService.getParam("P_SATURDAY_RENTL") == "Y";
  public city = this.cmmCodeService.getParam("P_CIPR") + " " + this.cmmCodeService.getParam("P_CICO");
  public select = document.querySelector('#select');
  public firstDay: Date;
  public lastDay: Date;
  public userRate = 1;
  public maxPerd;
  public userRateString = "";
  public checked = false;
  public holidayList: any;
  // @ViewChild('paging') private paging: CmmPagingComponent;
  // @ViewChild('flexGrid4') private flexGrid4: CmmWjFlexGridComponent;

  public loginForm: FormGroup;
  public mngrLoginForm: FormGroup;
  public rentlAmtString = "";
  public rentlAmtTotalString = "";
  public rentlAmtTotal = 0;
  public rentlOffNm = "";
  public mngrLgnVo: LoginVo = new LoginVo();
  private _events: any[];
  private _tooltip: wjcCore.Tooltip;
  id: number;

  constructor(
    public cmmLoginService: CmmLoginService,
    private toastr: ToastrService,
    private potPtmtMchnService: PotPtmtMchnService,
    private potRtmtReceService: PotRtmtReceService,
    private potMbmtMemberService: PotMbmtMemberService,
    private potRtmtTrngService: PotRtmtTrngService,
    private comSymtHolidayService: ComSymtHolidayService,
    private cmmCodeService: CmmCodeService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private router: Router,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef
  ) {
    this.cmmLoginService.checkLogin().subscribe(res => {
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
      this.detlVo.discCode = this.cmmLoginService.loginUserInfoVo.mbrLvlCd;
      // this.detlVo.ycgNo = this.cmmLoginService.loginUserInfoVo.ycgNo;

      if (this.chkLogin) { // 기 로그인 상태인 경우
        this.route.params.subscribe(params => {
          this.id = params['id'];
          this.detlVo.mchnId = this.id;
          this.potMbmtMemberService.selectRest(String(this.loginUserInfoVo.ycgNo)).subscribe((resRest) => {
            this.potMbmtMemberService.selectCertList(String(this.loginUserInfoVo.ycgNo)).subscribe((rescert) => {
              this.potRtmtTrngService.selectMemberTrngListAll(this.loginUserInfoVo.ycgNo).subscribe((restrn) => {
                this.selectCostEx(resRest, rescert, restrn);
              });
            });
          });
        });
      } else {
        this.router.navigate(['/']);
      }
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
      this.holidayList = this.holidayList.map(holiday => ({
        ...holiday,
        holiYmd: new Date(holiday.holiYmd) // holiYmd를 Date로 변환
      }));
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


  public event_initGrid4(flexGrid: WjFlexGrid) {
    // var s = 'trnStrYmd'.concat('trnEndYmd');
    const gridLayout = [
      { header: '번호', binding: 'rum', width: 130, align: 'center' },
      { header: '장비분류', binding: 'amdNm', width: '2*', align: 'center' },
      { header: '장비형식', binding: 'formNm', width: '*', align: 'center' },
      { header: '보유대수', binding: 'countMchn', width: '*', align: 'center' },
      { header: '사용료', binding: 'maxRentlAmt', width: '*', align: 'center' },
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
    flexGrid.rows.defaultSize = 48;
  }

  private selectCostEx(resRest: any, rescert: any, restrn: any) {
    // this.calendar.removeChild()
    this.select = document.querySelector('#select');
    // while (this.calendar.hasChildNodes()) {
    //   this.calendar.removeChild(this.calendar.firstChild);
    // }
    const pot0070 = this.cmmCodeService.codeList.get('POT_0070');
    const pot0081 = this.cmmCodeService.codeList.get('POT_0081');
    const pot0071 = this.cmmCodeService.codeList.get('POT_0071');
    const rtm0002 = this.cmmCodeService.codeList.get('RTM_0002');
    this.potPtmtMchnService.selectMchnArp(this.detlVo).subscribe({
      next: (res) => {
      if (StringUtil.isNotEmpty(res.resultVo)) {
        this.detlVo = res.resultVo;
        let mchnElement = res.resultVo;


        //임대가능여부 체크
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
        );

        let isCertExpired = false;

        if (mchnElement.certiNm != '' && mchnElement.certiNm != null) {
          isCertExpired = true;
          for (let index = 0; index < rescert?.resultList?.length; index++) {
            const certElement = rescert.resultList[index];

            if (certElement.certiCd == mchnElement.certiNm || new Date(certElement.valdEndYmd) >= new Date()) {
              isCertExpired = false;
            }
          }
        }

        let isTrnExpired = false;


        if (mchnElement.trnCrsNm != '' && mchnElement.trnCrsNm != null) {
          isTrnExpired = true;
          for (let index = 0; index < restrn?.resultList?.length; index++) {
            const trnElement = restrn.resultList[index];
            if (trnElement.trnCrsCd == mchnElement.trnCrsNm || new Date(trnElement.effEndYmd) >= new Date() || trnElement.trnComStat == "Y") {
              isTrnExpired = false;
            }
          }
        }

        if (isRestExpired || isCertExpired || isTrnExpired) {
          this.router.navigate(['/']);
        }

        this.detlVo.basicRentlAmt = JSON.parse(JSON.stringify(this.detlVo.rentlAmt));
        let img = "";
        let routerLink = "";

        const codeVo = new CmmDetailCodeVo();
        this.cmmCodeService.selectCodeList(codeVo).subscribe(res1 => {
          for (let index = 0; index < res1.resultList.length; index++) {
            const element1 = res1.resultList[index];
            if (element1.cdVdval == this.detlVo.mbrLvlCd) {
              this.userRate = element1.userDefnVdval1;
              // this.detlVo.discCode = element1.
            }
          }
          const codeVo = new CmmDetailCodeVo();
          codeVo.comnCd = 'POT_0065';
          this.cmmCodeService.selectCodeList(codeVo).subscribe(res1 => {
            for (let index = 0; index < res1.resultList.length; index++) {
              const element1 = res1.resultList[index];
              if (element1.cdVdval == this.cmmLoginService.loginUserInfoVo.mbrLvlCd) {
                this.userRate = element1.userDefnVdval1;
              }
            }

            this.setAmt();
          });
        });

        this.detlVo.mchnId = (mchnElement.mchnId).toString();
        this.detlVo.fromDay = DateUtil.getToday();
        this.detlVo.rentlPerd = 1;
        this.detlVo.discCode = this.cmmLoginService.loginUserInfoVo.mbrLvlCd;

        const pot0070 = this.cmmCodeService.codeList.get('POT_0070');
        for (let i = 0; i < pot0070.length; i++) {
          if (pot0070[i].item == mchnElement.rentlOffCd) {
            this.rentlOffNm = pot0070[i].itemNm;
          }
        }

        // TODO: 일 임대료, 총 임대료 구분 필요

        for (let index = 0; index < mchnElement.cntnRentlCnt; index++) {
          if (index == 0) {
            let option = wijmo.createElement('<option selected value="' + (index + 1) + '" >' + (index + 1) + '</option>');
            this.select.appendChild(option);
          } else {
            let option = wijmo.createElement('<option value="' + (index + 1) + '" >' + (index + 1) + '</option>');
            this.select.appendChild(option);
          }
        }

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
          document.querySelector('#calendar')?.replaceChildren(calendarHTML);
        });

        let wkLoadUnitCd = document.querySelector('#wkLoadUnitCd');
        for (let index = 0; index < size(pot0081); index++) {
          if (index == 0) {
            let option = wijmo.createElement('<option selected value="' + pot0081[index].item + '" >' + pot0081[index].itemNm + '</option>');
            wkLoadUnitCd.appendChild(option);
          } else {
            let option = wijmo.createElement('<option value="' + pot0081[index].item + '" >' + pot0081[index].itemNm + '</option>');
            wkLoadUnitCd.appendChild(option);
          }
        }
        this.detlVo.wkLoadUnitCd = pot0081[0].wkType;

        let payMethCd = document.querySelector('#payMethCd');
        for (let index = 0; index < size(pot0071); index++) {
          if (index == 0) {
            let option = wijmo.createElement('<option selected value="' + pot0071[index].item + '" >' + pot0071[index].itemNm + '</option>');
            payMethCd.appendChild(option);
          } else {
            let option = wijmo.createElement('<option value="' + pot0071[index].item + '" >' + pot0071[index].itemNm + '</option>');
            payMethCd.appendChild(option);
          }
        }
        this.detlVo.payMethCd = pot0071[0].payMethCd;

        let dlvryType = document.querySelector('#dlvryType');
        for (let index = 0; index < size(rtm0002); index++) {
          if (index == 0) {
            let option = wijmo.createElement('<option selected value="' + rtm0002[index].item + '" >' + rtm0002[index].itemNm + '</option>');
            dlvryType.appendChild(option);
          } else if (index == 4 && this.detlVo.dlvryYn == 'Y') {
            let option = wijmo.createElement('<option value="' + rtm0002[index].item + '" >' + rtm0002[index].itemNm + '</option>');
            dlvryType.appendChild(option);
          }
        }
        this.detlVo.dlvryType = rtm0002[0].dlvryType;

        this.potRtmtReceService.selectWkTypeArp(this.detlVo).subscribe(resWkType => {
          try {
            if (StringUtil.isNotEmpty(resWkType.resultList)) {
              let elementWkType = resWkType.resultList;
              let wkType = document.querySelector('#wkType');
              for (let index = 0; index < size(elementWkType); index++) {
                if (index == 0) {
                  let option = wijmo.createElement('<option selected value="' + elementWkType[index].wkType + '" >' + elementWkType[index].wkType + '</option>');
                  wkType.appendChild(option);
                } else {
                  let option = wijmo.createElement('<option value="' + elementWkType[index].wkType + '" >' + elementWkType[index].wkType + '</option>');
                  wkType.appendChild(option);
                }
              }
              let option = wijmo.createElement('<option value="' + "기타" + '" >' + "기타" + '</option>');
              wkType.appendChild(option);
              this.detlVo.wkType = elementWkType[0].wkType;
            }
          } catch (error) {

          }
        });
        this.detlVo.wkLoadUnitCd = 'RLU002';
        this.detlVo.payMethCd = 'PAY002';
        this.detlVo.dlvryType = 'DLI001';
        this.detlVo.wkLoad = 0;
        this.detlVo.workerNm = this.cmmLoginService.loginUserInfoVo.userNm;

        if (mchnElement.amdNm != mchnElement.workNm) {
          mchnElement.amdNm = mchnElement.amdNm + "(" + mchnElement.workNm + ")";
        }
        for (let i = 0; i < pot0070.length; i++) {
          if (pot0070[i].item == mchnElement.rentlOffCd) {
            mchnElement.rentlOffNm = pot0070[i].itemNm;
          }
        }

        if (mchnElement.picFilepath == "") {
          img = "/arp/angular/assets/img/no-image.gif";
        } else {
          img = 'data:image/png;base64,' + mchnElement.picFilepath;
        }
      }
    },
      error: (err) => {
        this.formUtil.modalMessage('warning', '잘못된 경로입니다.', 'T_CFRM_RSLT');
        this.router.navigate(['/arp/apply/_new']);
      }
    });
  }

  /**
 * 등록
 */
  public click_Regist() {
    this.detlVo.mbrId = this.cmmLoginService.loginUserInfoVo.userId;
    this.detlVo.mbrNm = this.cmmLoginService.loginUserInfoVo.userNm;
    this.detlVo.rcptUsrId = this.cmmLoginService.loginUserInfoVo.userId;
    this.detlVo.ycgMbrNo = this.cmmLoginService.loginUserInfoVo.ycgNo;
    this.detlVo.rcptClsCd = "RT0003";
    if (!StringUtil.isNumber((this.detlVo.wkLoad) + "")) {
      this.formUtil.modalMessage('warning', '작업량은 숫자만 입력 가능합니다.', 'T_WARN');
      return;
    }
    if (this.checked) {
      if (StringUtil.isNotEmpty(this.detlVo.rentBgnYmd) && StringUtil.isNotEmpty(this.detlVo.rentBgnYmd)) {
        if (StringUtil.isNotEmpty(this.detlVo.workerNm)) {
          // this.detlVo.basicRentlAmt = this.detlVo.rentlAmt;
          // this.detlVo.rentlAmt = this.rentlAmtTotal;
          this.potRtmtReceService.insertReceArp(this.detlVo).subscribe(res => {
            if (ObjectUtil.isNotEmpty(res)) {
              switch (res.status) {
                case 200:
                  this.formUtil.modalMessage('info', '신청완료되었습니다.', 'T_INFO');
                  this.router.navigate(['/arp/member-mchn-list']);
                  break;
                case 500:
                  // this.formUtil.modalMessage('warning', res.message, 'T_WARN');
                  this.formUtil.confirmMessage((confirmResult) => {

                    if (confirmResult) {
                      history.back();
                    }
                  }, res.message, 'T_WARN');
                  break;
                default:
                  break;
              }
            }
          });
        } else {
          this.formUtil.modalMessage('warning', '작업자를 확인해주세요.', 'T_WARN');
        }
      } else {
        this.formUtil.modalMessage('warning', '임대일을 확인해주세요.', 'T_WARN');
      }
    } else {
      this.formUtil.modalMessage('warning', '사용조건 및 준수사항 동의가 필요합니다.', 'T_WARN');
    }


  }

  public onChange(deviceValue) {
    this.detlVo.rentlPerd = deviceValue.target.value;
    // this.rentlAmtString = "임대료 " + PipeUtil.number(this.detlVo.rentlAmt) + "원 X " + deviceValue.target.value + "일 X " + this.userRateString + " = " + PipeUtil.number(this.detlVo.rentlAmtTotal) + " 원";
    // this.rentlAmtTotalString = PipeUtil.number(deviceValue.target.value * this.detlVo.rentlAmt) + " 원";
  }

  public onCheckboxChange(e) {
    this.checked = e.target.checked;
    // console.log(e.target.checked);
  }


  private setAmtBack() {
    const codeVo = new CmmDetailCodeVo();
    codeVo.comnCd = 'COM_0107';
    this.cmmCodeService.selectCodeList(codeVo).subscribe(res => {
      let element = res.resultList;
      let reeRate = 1;
      if (res.resultList.length > 0) {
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
            let userAmt = this.detlVo.rentlAmt * this.detlVo.rentlPerd * this.userRate;
            let eventAmt = this.detlVo.rentlAmt * this.detlVo.rentlPerd * (1.0 - reeRate);
            if (userAmt > eventAmt) {
              this.detlVo.rentlAmtTotal = eventAmt;
              this.userRateString = "할인율 " + (100 - (reeRate * 100)) + "%";
              this.detlVo.reductionRate = (1.0 - reeRate) * 100;
            } else {
              this.detlVo.rentlAmtTotal = userAmt;
              this.userRateString = "할인율 " + (100 - (this.userRate * 100)) + "%";
              this.detlVo.reductionRate = (1.0 - this.userRate) * 100;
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
        this.detlVo.rentlAmtTotal = this.detlVo.rentlAmt * this.detlVo.rentlPerd * this.userRate;
        this.userRateString = "할인율 " + (100 - (this.userRate * 100)) + "%";
        this.detlVo.reductionRate = (1.0 - this.userRate) * 100;
      }

      this.rentlAmtString = "임대료 " + PipeUtil.number(this.detlVo.rentlAmt) + " 원 X 일 X " + this.userRateString + " = " + PipeUtil.number(this.detlVo.rentlAmtTotal) + " 원";
      this.rentlAmtTotalString = PipeUtil.number(this.detlVo.rentlAmtTotal) + " 원";
    });
  }

  private setAmtback2() {
    const codeVo = new CmmDetailCodeVo();
    codeVo.comnCd = 'COM_0107';
    this.cmmCodeService.selectCodeList(codeVo).subscribe(res => {
      let element = res.resultList;
      let reeRate = 1;
      let realrentlPerd = 0;
      if (this.detlVo.amdNm == "농기계용사다리") {
        // 사다리일 경우 임대료 계산시 임대일 배율 1일로 고정
        realrentlPerd = 1;
      } else {
        realrentlPerd = this.detlVo.rentlPerd;
      }
      if (res.resultList.length > 0) {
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
            let userAmt = this.detlVo.rentlAmt * realrentlPerd * this.userRate;
            let eventAmt = this.detlVo.rentlAmt * realrentlPerd * reeRate;
            let userAmtDay = this.detlVo.rentlAmt * this.userRate;
            let eventAmtDay = this.detlVo.rentlAmt * reeRate;
            if (userAmt > eventAmt) {
              this.detlVo.rentlAmtTotal = eventAmt;
              this.detlVo.rentlAmt = eventAmtDay;
              this.userRateString = "할인율 " + (100 - (reeRate * 100)) + "%";
              this.detlVo.reductionRate = (1.0 - reeRate) * 100;
            } else {
              this.detlVo.rentlAmtTotal = userAmt;
              this.detlVo.rentlAmt = userAmtDay;
              this.userRateString = "할인율 " + (100 - (this.userRate * 100)) + "%";
              this.detlVo.reductionRate = (1.0 - this.userRate) * 100;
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
        this.detlVo.rentlAmtTotal = this.detlVo.rentlAmt * realrentlPerd * this.userRate;
        this.detlVo.rentlAmt = this.detlVo.rentlAmt * this.userRate;
        this.userRateString = "할인율 " + (100 - (this.userRate * 100)) + "%";
        this.detlVo.reductionRate = (1.0 - this.userRate) * 100;
      }
      // this.detlVo.basicRentlAmt = this.detlVo.rentlAmt;
      this.rentlAmtString = "임대료 " + PipeUtil.number(this.detlVo.basicRentlAmt) + " 원 X " + realrentlPerd + " 일 X " + this.userRateString + " = " + PipeUtil.number(this.detlVo.rentlAmtTotal) + " 원";
      this.rentlAmtTotalString = PipeUtil.number(this.detlVo.rentlAmtTotal) + " 원";
    });
  }

  public setAmt() {
    this.detlVo.rentlAmt = this.detlVo.basicRentlAmt;
    const codeVo = new CmmDetailCodeVo();
    codeVo.comnCd = 'COM_0107';

    this.cmmCodeService.selectCodeList(codeVo).subscribe(res => {
      const element = res.resultList || [];
      let reeRate = 1;
      const realrentlPerd = (this.detlVo.amdNm === "농기계용사다리") ? 1 : this.detlVo.rentlPerd;

      if (element.length > 0) {
        reeRate = parseFloat(element[0].userDefnVdval1) || 1;

        const userAmt = this.detlVo.rentlAmt * realrentlPerd * this.userRate;
        const eventAmt = this.detlVo.rentlAmt * realrentlPerd * reeRate;
        const userAmtDay = this.detlVo.rentlAmt * this.userRate;
        const eventAmtDay = this.detlVo.rentlAmt * reeRate;

        switch (element[0].cdVdval) {
          case "REE001":
            // Add REE001 logic if required
            break;
          case "REE002":
            // Add REE002 logic if required
            break;
          case "REE003":
            // Add REE003 logic if required
            break;
          case "REE004":
            if (userAmt > eventAmt) {
              this.setDiscountValues(eventAmt, eventAmtDay, reeRate);
            } else {
              this.setDiscountValues(userAmt, userAmtDay, this.userRate);
            }
            break;
          case "REE005":
            // Add REE005 logic if required
            break;
          case "REE006":
            // Add REE006 logic if required
            break;
          case "REE007":
            // Add REE007 logic if required
            break;
          case "REE008":
            // Add REE008 logic if required
            break;
          default:
            // Default case logic if required
            break;
        }
      } else {
        // 감면 이벤트 미존재
        this.setDiscountValues(
          this.detlVo.rentlAmt * realrentlPerd * this.userRate,
          this.detlVo.rentlAmt * this.userRate,
          this.userRate
        );
      }

      this.updateRentlStrings(realrentlPerd);
    });
  }

  private setDiscountValues(totalAmt: number, dailyAmt: number, rate: number) {
    this.detlVo.rentlAmtTotal = totalAmt;
    this.detlVo.rentlAmt = dailyAmt;
    this.userRateString = `할인율 ${100 - (rate * 100)}%`;
    this.detlVo.reductionRate = (1.0 - rate) * 100;
  }

  private updateRentlStrings(realrentlPerd: number) {
    this.rentlAmtString = `임대료 ${PipeUtil.number(this.detlVo.basicRentlAmt)} 원 X ${realrentlPerd} 일 X ${this.userRateString} = ${PipeUtil.number(this.detlVo.rentlAmtTotal)} 원`;
    this.rentlAmtTotalString = `${PipeUtil.number(this.detlVo.rentlAmtTotal)} 원`;
  }



  public utf8_to_b64(str) {
    return window.btoa(unescape(encodeURIComponent(str)));
  }

  public b64_to_utf8(str) {
    return decodeURIComponent(escape(window.atob(str)));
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
      adjustedDate.setDate(adjustedDate.getDate() + 1);
    }
    else if (this.changeTime > 0 && currentHour >= thresholdHour) {
      adjustedDate.setDate(adjustedDate.getDate() + 1);
    } else {
      adjustedDate.setDate(adjustedDate.getDate());
    }

    return adjustedDate;
  }

  generateCustomCalendarHTML(
    startDate: Date,
    period: number,
    bookedDates: string[],
    holidays: { date: string; type: string }[]
  ): HTMLElement {
    const table = document.createElement('table');
    table.style.width = '100%';
    table.style.borderCollapse = 'collapse';
    table.style.fontSize = '16px';
    table.style.tableLayout = 'fixed';

    table.innerHTML = `
      <thead>
        <tr>
          ${['일', '월', '화', '수', '목', '금', '토'].map(d =>
      `<th style="border: 1px solid #ccc; padding: 4px; text-align: center; height: 40px">${d}</th>`).join('')}
        </tr>
      </thead>
      <tbody></tbody>
    `;

    const tbody = table.querySelector('tbody')!;
    const start = new Date(startDate);
    const end = new Date(start);
    end.setDate(start.getDate() + period - 1);
    const temp = new Date(start);

    let selectedCells: HTMLTableCellElement[] = [];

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
      const holidayInfo = holidays.find(h => h.date === ymd);
      const type = holidayInfo?.type || null;
      const isHoliday = !!holidayInfo;

      cell.style.border = '1px solid #ccc';
      cell.style.textAlign = 'center';
      cell.style.padding = '4px';
      cell.style.width = '14.2%';
      cell.style.height = '60px';

      // 텍스트
      cell.textContent = isBooked ? '예약중' : String(temp.getDate());

      // 색상 처리
      if (isBooked) {
        cell.style.backgroundColor = 'darkgray';
        cell.style.color = 'white';
        cell.style.fontWeight = 'bold';
        if (isHoliday || (!this.weekend && day === 0)) {
          cell.textContent = String(temp.getDate());
          cell.style.color = 'red';
          cell.style.fontWeight = '';
        }
      } else if (isHoliday || (!this.weekend && day === 0) || (!this.saturday && day === 6)) {
        cell.style.backgroundColor = 'darkgray';
        if (type === 'HTP004') {
          cell.textContent = '예약중';
          cell.style.color = 'white';
          cell.style.fontWeight = 'bold';
        } else if(day === 6){
          cell.style.color = 'blue';
        } else {
          cell.style.color = 'red';
        }
      } else {
        if (day === 6) {
          cell.style.color = 'blue';
        } else if (day === 0) {
          cell.style.color = 'red';
        }
      }
      const isReservable = !isBooked && !isHoliday && !(!this.weekend && day === 0) && !(!this.saturday && day === 6);
      if (isReservable) {
        const clickedDate = new Date(temp);
        const dateStr = PipeUtil.timestampYYYYMMDD(clickedDate);

        cell.dataset['date'] = ymd;  // ← 정확한 날짜 스트링 저장
        cell.style.cursor = 'pointer';


        cell.onclick = () => {
          const dateStr = cell.dataset['date']!;
          const clickedDate = new Date(dateStr);


          // 초기화
          selectedCells.forEach(c => c.style.backgroundColor = '');
          selectedCells = [];

          const perd = this.detlVo.rentlPerd;
          let foundCount = 0;
          let validCount = 0;
          const allCells = Array.from(table.querySelectorAll('td'))
            .filter(td => !!td.dataset['date']) as HTMLTableCellElement[];

          switch (this.city) {
            case "경상북도 청도군":
              // 화면에 보이지 않는 +5일치 날짜 셀 생성하여 추가
              const lastDateStr = allCells[allCells.length - 1].dataset['date']!;
              const lastDate = new Date(lastDateStr);

              for (let i = 1; i <= 5; i++) {
                const nextDate = DateUtil.addDays(lastDate, i);
                const nextYmd = PipeUtil.timestampYYYYMMDD(nextDate);
                const day = nextDate.getDay();
                const isBooked = bookedDates.includes(nextYmd);
                const isHoliday = holidays.some(h => h.date === nextYmd);
                const isReservable = !isBooked && !isHoliday && (this.weekend || day !== 0) && (this.saturday && day !== 6);

                const td = document.createElement('td');
                td.dataset['date'] = nextYmd;
                td.style.display = 'none'; // DOM에는 추가하지만 화면에는 보이지 않게
                if (isReservable) {
                  allCells.push(td);
                }
              }
              break;

            default:
              break;
          }
          console.log("allCells", allCells);
          for (const td of allCells) {
            const tdDateStr = td.dataset['date'];
            if (!tdDateStr) continue;

            const tdDate = new Date(tdDateStr);
            const diffDays = Math.floor((tdDate.getTime() - clickedDate.getTime()) / (1000 * 60 * 60 * 24));

            if (diffDays >= 0 && diffDays < perd) {
              const isBooked = bookedDates.includes(tdDateStr);
              const isHoliday = holidays.some(h => h.date === tdDateStr);
              const day = tdDate.getDay(); // 0: 일요일

              if (isBooked || isHoliday || (!this.weekend && day === 0) || (!this.saturday && day === 6)) {
                validCount = 0;
                break;
              }

              td.style.backgroundColor = '#a8e6a2'; // 연두색
              selectedCells.push(td);
              validCount++;
            }

            if (validCount >= perd) break;
          }
          console.log("validCount", validCount);
          console.log("perd", perd);
          if (validCount == perd) {
            this.detlVo.rentBgnYmd = dateStr;
            this.detlVo.rentEndYmd = PipeUtil.timestampYYYYMMDD(DateUtil.addDays(clickedDate, perd - 1));
          } else {
            selectedCells.forEach(c => c.style.backgroundColor = '');
            selectedCells = [];
            this.detlVo.rentBgnYmd = '';
            this.detlVo.rentEndYmd = '';
            this.formUtil.modalMessage('warning', '임대 불가능 일자입니다.', 'T_CFRM_RSLT'); // 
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

    if (row.children.length > 0) {
      tbody.appendChild(row);
    }

    return table;
  }

}
