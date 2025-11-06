import { Component, OnInit, AfterViewInit, HostListener } from '@angular/core';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { BsModalService, BsModalRef } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';

import { ArrayUtil } from 'cmm-lib';
import { StringUtil } from 'cmm-lib';
import { DateUtil } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { CmmLocaleService, LocaleConstants } from 'cmm-lib';
import { CmmShareService } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
import { PageHeaderVo } from 'cmm-lib';
import { CmmViewPopupComponent } from 'cmm-lib';

import { LoginVo } from '../../model/LoginVo';
import { LoginUserInfoVo } from '../../model/login-user-info-vo';
import { CmmLoginService } from '../../services/cmm-login.service';
import { MenuListService } from '../../services/menu-list.service';
import { ComMainCntVo } from '../../../com/model/com-main-cnt-vo';
import { ComNtcMtrService } from '../../../com/services/com-ntc-mtr.service';
import { PotMytodoVo } from '../../../pot/mypt/mypage/model/pot-mytodo-vo';
import { PotEmlSmsNtceVo } from '../../../pot/mypt/mypage/model/pot-eml-sms-ntce-vo';
import { PotMytodoService } from '../../../pot/mypt/mypage/service/pot-mytodo.service';
import { PotMyntceService } from '../../../pot/mypt/mypage/service/pot-myntce.service';
import { ComCompImportService } from '../../../com/services/com-comp-import.service';
import { OgaAprvPrcsVo } from '../../../com/model/oga-aprv-prcs-vo';
export let NavbarWidth = 0;

/**
 * Navigation bar in Top Area
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'cmm-navbar',
  templateUrl: './cmm-navbar.component.html',
  styleUrls: ['./cmm-navbar.component.css']
})
export class CmmNavbarComponent implements OnInit, AfterViewInit {
  public loginUserInfoVo: LoginUserInfoVo;
  private screenHeight = 0;
  private screenWidth = 0;
  
  public popupRef: BsModalRef;
  private formUtil: FormUtil;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private router: Router,
    private cmmLoginService: CmmLoginService,
    private cmmShareService: CmmShareService,
    private comCodeService: CmmCodeService,
    private menuListService: MenuListService,
    private comCompImportService: ComCompImportService,
    private potMytodoService: PotMytodoService,
    private potMyntceService: PotMyntceService,
    private comNtcMtrService: ComNtcMtrService
  ) {
    this.loginUserInfoVo = this.cmmLoginService.loginUserInfoVo;
    this.formUtil = new FormUtil(toastr, localeService, modalService);
    this.onResize();
  }

  ngOnInit() {
    // LoginUserInfoVo change
    this.cmmShareService.chgSession.subscribe((session:LoginUserInfoVo) => {
      if(this.cmmLoginService.isLogin){
        this.loginUserInfoVo = session;
        const codeSet = 'COM_0005, COM_0015';
        this.comCodeService.setComCodeList(codeSet).then(()=>{
        });
      }
    });

    // query mainCnt
    this.cmmShareService.mainCntSubj.subscribe((cntVo)=>{
      /*this.aprvCnt = cntVo.aprvWtngCnt;
      this.todoCnt = cntVo.todoCnt;
      this.rcpnCnt = cntVo.rcpnCnt;*/
    });
  }

  ngAfterViewInit() {
    let navWidth = 227.64; // ko: 227.64  en:223.63  fr: 255
    // en-US, fr-FR, ko-KR
    if(LocaleConstants.locale==='en-US'){
      navWidth = 223.63;
    }else if(LocaleConstants.locale==='fr-FR'){
      navWidth = 255;
    }
    navWidth += 13; // 여유 공간 지정
    this.cmmShareService.cmmNavWidth.next(navWidth);
  }

  /**
   * Déconnexion
   * !==로그아웃 처리==!
   */
  public logoutAction() {
    this.formUtil.confirmMessage((confirmResult)=>{
      if(confirmResult){
        const loginVo = this.cmmLoginService.loginVo;
        this.cmmLoginService.actionLogout(loginVo).subscribe(res => {
          if(res.resultMsg === 'logout'){
            this.cmmLoginService.isLogin = false;
            this.cmmLoginService.loginVo = new LoginVo();
            this.cmmShareService.logoutSubj.next('doLogout');
          }
          this.cmmShareService.addLog('login', 'Logout.');
          this.router.navigate(['/login']);
        });
      }
    }, 'msg.01286', 'T_WARN');
  }


  @HostListener('window:resize', ['$event'])
  private onResize(event?) {
    this.screenHeight = window.innerHeight;
    this.screenWidth = window.innerWidth;
    this.cmmShareService.cmmWinSize.next({width: this.screenWidth, height: this.screenHeight});
  }

  public click_controlSidebar(event){
    this.cmmShareService.controlSidebarToggleSubj.next('open');
  }
}
