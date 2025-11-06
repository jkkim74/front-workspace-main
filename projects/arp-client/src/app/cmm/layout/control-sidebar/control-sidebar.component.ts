import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';

import { CmmCodeService, CmmLocaleService, CmmShareService, FormUtil, LocaleConstants, ObjectUtil, StringUtil, UIUtil } from 'cmm-lib';
import { Router } from '@angular/router';
import { MenuListService } from '../../services/menu-list.service';
import { CmmLoginService } from '../../services/cmm-login.service';
import { LoginVo } from '../../model/LoginVo';
import { LoginUserInfoVo } from '../../model/login-user-info-vo';

@Component({
  selector: 'cmm-control-sidebar',
  templateUrl: './control-sidebar.component.html',
  styleUrls: ['./control-sidebar.component.css']
})
export class ControlSidebarComponent implements OnInit {
  public minTitle = 'USC';
  public systemTitle = 'PORTAL';
  private formUtil: FormUtil;
  public direction = 'ltr'; // 텍스트 방향
  public dmscCntyNm = '';
  public loginVo: LoginVo = new LoginVo();
  public loginUserInfoVo: LoginUserInfoVo = new LoginUserInfoVo();
  public chkLogin = false;
  public isDlvry = false;

  constructor(
    private router: Router,
    private menuListService: MenuListService,
    public cmmLoginService: CmmLoginService,
    private cmmCodeService: CmmCodeService,
    private cmmShareService: CmmShareService,
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
  ) { 
    this.formUtil = new FormUtil(toastr, localeService, modalService);
    if (LocaleConstants.locale.startsWith('ar')) {
      this.direction = 'rtl';
    } else {
      this.direction = 'ltr';
    }
    this.cmmLoginService.checkLogin().subscribe(res => {
      // console.log("checkLogin");
      // console.log(res);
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
        // TopMenu Loading
        // this.menuListService.selectListTopMenu(this.loginVo).subscribe(result => {
        //   this.menuListService.topMenuList = result.resultList;
        //   if (ArrayUtil.isNotEmpty(result.resultList)) {
        //     // currTopMenuUrl을 변경하면 이벤트를 타고 LeftArea에서 LeftMenu를 조회함
        //     this.menuListService.currTopMenuUrl = result.resultList[0].link;
        //   }
        // });
        if (this.cmmLoginService.loginVo.memberTypeCd == 'MTP002') {
          this.isDlvry = true;
        } else {
          this.isDlvry = false;
        }
      } else {
        this.isDlvry = false;
      }
    });
  }

  ngOnInit() {
    this.dmscCntyNm = this.cmmCodeService.getParam('DMSC_CNTY_NM');
  }

  public click_home() {
    this.router.navigate(['/main']);
  }

  /**
 * Déconnexion
 * !==로그아웃 처리==!
 */
  public logoutAction() {
    this.closSide();
    this.formUtil.confirmMessage((confirmResult) => {
      if (confirmResult) {
        this.isDlvry = false;
        const loginVo = this.cmmLoginService.loginVo;
        this.cmmLoginService.actionLogout(loginVo).subscribe(res => {
          if (res.resultMsg === 'logout') {
            this.cmmLoginService.isLogin = false;
            this.cmmLoginService.loginVo = new LoginVo();
            this.cmmShareService.logoutSubj.next('doLogout');
          }
          this.cmmShareService.addLog('login', 'Logout.');
          this.router.navigate(['/login']);
        });
      }
    }, 'msg.01286', 'B_LGN_OUT');
  }

  public closSide() {      // body에 overflow 속성을 visible로 변경
    $("body").css("overflow", "visible");
    // side-menu를 사라지게 함
    $(".side-menu").fadeOut();

    // .home-indicator를 다시 보이기
    $(".home-indicator").fadeIn();
  }

}
