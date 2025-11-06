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
import { PotRtmtTrngVo } from '../model/pot-rtmt-trng-vo';
import { PotRtmtReceService } from '../service/pot-rtmt-rece.service';
import { PotRtmtReceVo } from '../model/pot-rtmt-rece-vo';
import { Location } from '@angular/common';

@Injectable()
export class ReceDResolveService {
  constructor(
    private comCodeService?: CmmCodeService
  ) { }
  // COM_0027 성별코드 POT_0065 회원등급 COM_0016   , POT_0067 농기계 보험 코드
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return Promise.all([
      this.comCodeService.setComCodeList('COM_0027,COM_0016,POT_0065,POT_0067,POT_0072, COM_0105 ,POT_0070, RTM_0002, POT_0081')
    ]);
  }
}


@Component({
  selector: 'rece-d',
  templateUrl: './rece-d.component.html',
  styleUrls: ['./rece-d.component.css']
})
export class ReceDComponent implements OnInit {
  id: number;
  public loginVo: LoginVo = new LoginVo();
  public searchVo: PotRtmtMkrVo = new PotRtmtMkrVo();
  public loginUserInfoVo: LoginUserInfoVo = new LoginUserInfoVo();
  public detlForm: FormGroup;
  private formUtil: FormUtil;
  public chkLogin = false;
  public isReceCan = false;
  public hisList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public detlVo: PotRtmtReceVo = new PotRtmtReceVo();
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  @ViewChild('paging') private paging: CmmPagingComponent;
  // @ViewChild('flexGrid4') private flexGrid4: CmmWjFlexGridComponent;

  public loginForm: FormGroup;
  public mngrLoginForm: FormGroup;
  public mngrLgnVo: LoginVo = new LoginVo();

  constructor(
    public cmmLoginService: CmmLoginService,
    private toastr: ToastrService,
    private cmmCodeService: CmmCodeService,
    private potRtmtReceService: PotRtmtReceService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private router: Router,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef,
    private location: Location,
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

      this.route.params.subscribe(params => {
        this.id = params['id'];
        this.detlVo.rcptSeq = String(this.id);
      });


      if (this.chkLogin) { // 기 로그인 상태인 경우
        this.selectDetail();
      } else {
        this.router.navigate(['/']);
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

  /**
   * 세부정보 불러오기
   */
  private selectDetail(): void {
    this.potRtmtReceService.selectRcecArp(this.detlVo).subscribe({
      next: (res) => {
        if (ObjectUtil.isNotEmpty(res.resultVo)) {
          if (res.resultVo.ycgNo != this.cmmLoginService.loginUserInfoVo.ycgNo) {
            this.formUtil.modalMessage('warning', '잘못된 경로입니다.', 'T_CFRM_RSLT');
            this.router.navigate(['/arp/member-mchn-list']);
          } else {
            this.detlVo = res.resultVo;
            this.detlVo.rentlOffCd = this.cmmCodeService.getCode('POT_0070', this.detlVo.rentlOffCd);
            this.detlVo.dlvryType = this.cmmCodeService.getCode('RTM_0002', this.detlVo.dlvryType);
            this.detlVo.wkLoadUnitCd = this.cmmCodeService.getCode('POT_0081', this.detlVo.wkLoadUnitCd);
            if (this.detlVo.odrStsCd == "ODR001") {
              this.isReceCan = true;
            }
          }
        } else {
          this.formUtil.modalMessage('warning', 'msg.01867', 'T_CFRM_RSLT');
          this.router.navigate(['/arp/member-mchn-list']);
        }
      },
      error: (err) => {
        this.formUtil.modalMessage('warning', '잘못된 경로입니다.', 'T_CFRM_RSLT');
        this.router.navigate(['/arp/member-mchn-list']);
      }
    });
  }

  click_cancelPopup() {
    this.formUtil.confirmMessage(
      (confirmResult) => {
        if (confirmResult) {
          this.detlVo.rcptMm = "대민 임대예약취소";
          this.potRtmtReceService.cancelRcecArp(this.detlVo).subscribe((res) => {
            this.formUtil.toastrMessage("warning", "임대취소처리가 완료되었습니다.", "T_WARN");
            this.location.back();
          });
        }
      },
      "예약취소하시겟습니까?",
      "T_WARN"
    );

  }

}
