import { ChangeDetectorRef, Component, Injectable, OnInit, ViewChild } from '@angular/core';
import { CmmLoginService } from '../../cmm/services/cmm-login.service';
import { ArrayUtil, CmmCodeService, CmmLocaleService, CmmPagingComponent, CmmWjFlexGridComponent, ColumnProvider, DateUtil, FormUtil, ObjectUtil, PageHeaderVo, PipeUtil, StringUtil, WijmoUtil } from 'cmm-lib';
import { LoginVo } from '../../cmm/model/LoginVo';
import { LoginUserInfoVo } from '../../cmm/model/login-user-info-vo';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';
import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';
import { WjMultiRow } from '@grapecity/wijmo.angular2.grid.multirow';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import { PotRtmtMkrVo } from 'projects/amr-client/src/app/pot/rtmt/mkr/model/pot-rtmt-mkr-vo';
import { ActivatedRoute, ActivatedRouteSnapshot, Router, RouterStateSnapshot } from '@angular/router';
import { PotMbmtMemberService } from '../service/pot-mbmt-member.service';
import { PotMbmtMemberVo } from '../model/pot-mbmt-member-vo';
import { PotRtmtTrngService } from '../service/pot-rtmt-trng.service';
import { PotRtmtTrngVo } from '../model/pot-rtmt-trng-vo';
import { isToday } from 'date-fns';

@Injectable()
export class EducationDResolveService {
  constructor(
    private comCodeService?: CmmCodeService
  ) { }
  // COM_0027 성별코드 POT_0065 회원등급 COM_0016   , POT_0067 농기계 보험 코드
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return Promise.all([
      this.comCodeService.setComCodeList('COM_0027,COM_0016,POT_0065,POT_0067,POT_0072, COM_0105')
    ]);
  }
}


@Component({
  selector: 'education-d',
  templateUrl: './education-d.component.html',
  styleUrls: ['./education-d.component.css']
})
export class EducationDComponent implements OnInit {
  id: number;
  public loginVo: LoginVo = new LoginVo();
  public searchVo: PotRtmtMkrVo = new PotRtmtMkrVo();
  public loginUserInfoVo: LoginUserInfoVo = new LoginUserInfoVo();
  public detlForm: FormGroup;
  private formUtil: FormUtil;
  public chkLogin = false;
  public hisList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public detlVo: PotRtmtTrngVo = new PotRtmtTrngVo();
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  @ViewChild('paging') private paging: CmmPagingComponent;
  // @ViewChild('flexGrid4') private flexGrid4: CmmWjFlexGridComponent;

  public isApp = false;
  public isPos = false;
  public isImPos = false;
  public isW = false;

  public loginForm: FormGroup;
  public mngrLoginForm: FormGroup;
  public mngrLgnVo: LoginVo = new LoginVo();

  constructor(
    public cmmLoginService: CmmLoginService,
    private toastr: ToastrService,
    private potSymtMemberService: PotMbmtMemberService,
    private potRtmtTrngService: PotRtmtTrngService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private router: Router,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef
  ) {
    this.formUtil = new FormUtil(toastr, localeService, modalService);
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
      this.detlVo.ycgNo = this.cmmLoginService.loginUserInfoVo.ycgNo;

      this.route.params.subscribe(params => {
        this.id = params['id'];
        this.detlVo.trnCrsId = this.id;
      });


      if (this.chkLogin) { // 기 로그인 상태인 경우
        this.selectDetail();
      } else {
        this.selectDetailEx();
      }
    });
  }

  ngOnInit() {

    // this.detlForm = this.formUtil.getFormGroup(this.detlVo);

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

  /**
   * 세부정보 불러오기
   */
  private selectDetail(): void {
    this.potRtmtTrngService.selectTrng(this.detlVo).subscribe({
      next: (res) => {
        if (ObjectUtil.isNotEmpty(res.resultVo)) {
          if (res.resultVo.delYn === 'Y') {
            this.formUtil.modalMessage('warning', '잘못된 경로입니다.', 'T_CFRM_RSLT');
            this.router.navigate(['/arp/education']);
            return;
          }
          this.detlVo = res.resultVo;
          if (this.cmmLoginService.loginUserInfoVo.userSttsCd == "A") {
            this.detlVo.ycgNo = this.cmmLoginService.loginUserInfoVo.ycgNo;
            this.potRtmtTrngService.selectInsrList(this.detlVo).subscribe(res1 => {
              if (ObjectUtil.isNotEmpty(res1.resultList)) {
                this.isApp = true;
                this.isPos = false;
                this.isImPos = false;
                this.isW = false;
              } else {
                let satrtCheck = DateUtil.checkDateRange(DateUtil.getToday(), this.detlVo.rcvEndYmd)
                let entCheck = DateUtil.checkDateRange(this.detlVo.rcvStrYmd, DateUtil.getToday())
                if (satrtCheck && entCheck) {
                  this.isApp = false;
                  this.isPos = true;
                  this.isImPos = false;
                  this.isW = false;
                } else {
                  console.log(satrtCheck, entCheck);
                  this.isApp = false;
                  this.isPos = false;
                  this.isImPos = true;
                  this.isW = false;
                }
              }
            });
          } else {
            this.isApp = false;
            this.isPos = false;
            this.isImPos = false;
            this.isW = true;
          }
        } else {
          this.formUtil.modalMessage('warning', 'msg.01867', 'T_CFRM_RSLT');
          this.isApp = false;
          this.isPos = false;
          this.isImPos = false;
        }
      },
      error: (err) => {
        this.formUtil.modalMessage('warning', '잘못된 경로입니다.', 'T_CFRM_RSLT');
        this.router.navigate(['/arp/education']);
      }
    });
  }

  private selectDetailEx(): void {
    this.potRtmtTrngService.selectTrngEx(this.detlVo).subscribe(res => {
      // if (ObjectUtil.isNotEmpty(res.resultVo)) {
      // } else {
      // }

      this.detlVo = res.resultVo;
      this.isApp = false;
      this.isPos = true;
      this.isImPos = false;
    });
  }

  /**
   * 교육신청
   */
  public click_pos() {
    if (this.chkLogin) {
      this.potRtmtTrngService.applyMachList(this.detlVo).subscribe(res => {
        // if (ObjectUtil.isNotEmpty(res1.resultList)) {
        // }
        this.formUtil.modalMessage('info', 'msg.00121', 'T_INFO');
        this.selectDetail();
      });
    } else {
      this.formUtil.modalMessage('warning', 'msg.00515', 'T_CFRM_RSLT');
    }
  }


}
