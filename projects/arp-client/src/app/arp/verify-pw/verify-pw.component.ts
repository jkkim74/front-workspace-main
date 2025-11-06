import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CmmLoginService } from '../../cmm/services/cmm-login.service';
import { CmmLocaleService, FormUtil, ObjectUtil, StringUtil } from 'cmm-lib';
import { LoginVo } from '../../cmm/model/LoginVo';
import { LoginUserInfoVo } from '../../cmm/model/login-user-info-vo';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';
import { PotRtmtMkrVo } from 'projects/amr-client/src/app/pot/rtmt/mkr/model/pot-rtmt-mkr-vo';
import { Router } from '@angular/router';

@Component({
  selector: 'verify-pw',
  templateUrl: './verify-pw.component.html',
  styleUrls: ['./verify-pw.component.css']
})
export class VerifyPwComponent implements OnInit {
  public loginVo: LoginVo = new LoginVo();
  public searchVo: PotRtmtMkrVo = new PotRtmtMkrVo();
  public loginUserInfoVo: LoginUserInfoVo = new LoginUserInfoVo();
  public detlForm: FormGroup;
  private formUtil: FormUtil;
  public chkLogin = false;

  public loginForm: FormGroup;
  public mngrLoginForm: FormGroup;
  public mngrLgnVo: LoginVo = new LoginVo();
  
  constructor(
    public cmmLoginService: CmmLoginService,
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private router: Router,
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

      if (this.chkLogin) {
         // 기 로그인 상태인 경우
      }else{
        this.router.navigate(['/']); 
      }
    });
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    // this.detlForm = this.formUtil.getFormGroup(this.detlVo);

    // this.loginForm = this.formUtil.getFormGroup(this.loginVo, this.loginVo.loginValid);
    this.detlForm = this.formUtil.getFormGroup(this.loginUserInfoVo, this.loginUserInfoVo.pwdCfrmValid);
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
}
