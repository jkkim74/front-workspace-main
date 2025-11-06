import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ArrayUtil, CmmLocaleService, CmmShareService, ObjectUtil, StringUtil } from 'cmm-lib';
import { LocaleConstants } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
import { CmmLoginService } from '../../services/cmm-login.service';
import { LoginVo } from '../../model/LoginVo';
import { LoginUserInfoVo } from '../../model/login-user-info-vo';
import { MenuListService } from '../../services/menu-list.service';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';

@Component({
  selector: 'cmm-top-area',
  templateUrl: './top-area.component.html',
  styleUrls: ['./top-area.component.css']
})
export class TopAreaComponent implements OnInit {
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
    private route: ActivatedRoute,
  ) {
    this.formUtil = new FormUtil(toastr, localeService, modalService);
    if( LocaleConstants.locale.startsWith('ar')) {
      this.direction = 'rtl';
    }else{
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
    // console.log(this.cmmLoginService.isLogin);

    /*side-menu*/

    // "menu-open"을 클릭할 때 이벤트 처리
    $(".menu-open").click(function () {
      // .home-indicator를 숨기기
      $(".home-indicator").fadeOut();

      // body에 overflow 속성을 hidden으로 변경
      $("body").css("overflow", "hidden");
      // side-menu를 나타나게 함
      $(".side-menu").fadeIn();
    });

    // "menu-close"를 클릭할 때 이벤트 처리
    $(".menu-close").click(function () {
      // body에 overflow 속성을 visible로 변경
      $("body").css("overflow", "visible");
      // side-menu를 사라지게 함
      $(".side-menu").fadeOut();

      // .home-indicator를 다시 보이기
      $(".home-indicator").fadeIn();
    });
  }

  public click_home(){
    this.router.navigate(['/main']);
  }

    /**
   * Déconnexion
   * !==로그아웃 처리==!
   */
  public logoutAction() {
    this.formUtil.confirmMessage((confirmResult)=>{
      if (confirmResult) {
        this.isDlvry = false;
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
    }, 'msg.01286', 'B_LGN_OUT');
  }


  public enter(url : string){
      this.router.navigate([url], { relativeTo: this.route });
  }
}
