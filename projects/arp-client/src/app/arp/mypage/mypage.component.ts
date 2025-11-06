import { Component, OnInit } from '@angular/core';
import { CmmLoginService } from '../../cmm/services/cmm-login.service';
import { ObjectUtil, StringUtil } from 'cmm-lib';
import { LoginVo } from '../../cmm/model/LoginVo';
import { LoginUserInfoVo } from '../../cmm/model/login-user-info-vo';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'mypage',
  templateUrl: './mypage.component.html',
  styleUrls: ['./mypage.component.css']
})
export class MyPageComponent implements OnInit {
  public loginVo: LoginVo = new LoginVo();
  public loginUserInfoVo: LoginUserInfoVo = new LoginUserInfoVo();
  public chkLogin = false;

  constructor(
    public cmmLoginService: CmmLoginService,
    private router: Router,
     private route: ActivatedRoute,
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

      if (this.chkLogin) { // 기 로그인 상태인 경우

      }else{
        this.router.navigate(['/']);
      }
    });
  }

  ngOnInit() {
  }


  public enter(url: string) {
    this.router.navigate([url], { relativeTo: this.route });
  }

}
