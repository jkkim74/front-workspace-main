import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { BsModalService, BsModalRef } from 'ngx-bootstrap/modal';

import { StringUtil, UIUtil } from 'cmm-lib';
import { ObjectUtil } from 'cmm-lib';
import { ArrayUtil } from 'cmm-lib';

import { CmmShareService } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
import { MenuInf } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { CmmLocaleService, LocaleConstants } from 'cmm-lib';

import { LoginVo } from '../../model/LoginVo';
import { LoginUserInfoVo } from '../../model/login-user-info-vo';
import { CmmViewPopupComponent } from 'cmm-lib';
import { MenuListService } from '../../services/menu-list.service';
import { ComMyMenuService } from '../../../com/services/com-my-menu.service';
import { CmmLoginService } from '../../services/cmm-login.service';
import { PotMyinfoService } from '../../../pot/mypt/mypage/service/pot-myinfo.service';
import { ComMyMenuVo } from '../../../com/model/com-my-menu-vo';
import { PotMyinfoVo } from '../../../pot/mypt/mypage/model/pot-myinfo-vo';

import { OgaPwdChkPopupComponent } from '../../../com/popup/oga-pwd-chk-popup/oga-pwd-chk-popup.component';
import { ComCompImportService } from '../../../com/services/com-comp-import.service';

declare var $: any;

/**
 * Left Area - Updated with Modern Design
 * 
 * Original Author: Jeong SeungJin
 * Updated: 2025-01-06 - New Design Implementation
 * 
 * Note: amr-sys.css and styles.css are loaded globally via angular.json
 */
@Component({
  selector: 'cmm-left-area',
  templateUrl: './left-area.component.html',
  styleUrls: ['./left-area.component.css']
})
export class LeftAreaComponent implements OnInit {
  public currType: string; // window, mobile
  public chkLogin = false;
  public loginVo: LoginVo = new LoginVo();
  public loginUserInfoVo: LoginUserInfoVo = new LoginUserInfoVo();
  public topMenuList: any; // top menu
  public activeRoute = ''; // active menu
  public activeMymenu = true; // active mymenu
  public activeTopmenu = true;
  public direction = 'ltr'; // 텍스트 방향
  public imgPath = 'noImg';
  public city = '';
  public isYcg = false;

  public formUtil: FormUtil;
  public popupRef: BsModalRef;
  public inputParam: any;

  // 메뉴 펼침/접힘 상태 관리 (New)
  public expandedMenus: Set<string> = new Set();

  @Input() public menuList: MenuInf[] = [];
  @Input() public myMenuList: ComMyMenuVo[] = [];

  // 아이콘 매핑 테이블 (Font Awesome -> Remixicon) (New)
  private iconMapping: { [key: string]: string } = {
    'fa-star': 'ri-star-line',
    'fa-dashboard': 'ri-dashboard-line',
    'fa-clipboard': 'ri-clipboard-line',
    'fa-box': 'ri-box-3-line',
    'fa-car': 'ri-car-line',
    'fa-cog': 'ri-settings-line',
    'fa-wrench': 'ri-tools-line',
    'fa-tools': 'ri-tools-line',
    'fa-circle-o': 'ri-checkbox-blank-circle-line',
    'fa-users': 'ri-team-line',
    'fa-user': 'ri-user-line',
    'fa-file': 'ri-file-line',
    'fa-folder': 'ri-folder-line',
    'fa-chart': 'ri-bar-chart-line',
    'fa-calendar': 'ri-calendar-line',
    'fa-bell': 'ri-notification-line',
    'fa-envelope': 'ri-mail-line',
    'fa-home': 'ri-home-line',
    'fa-list': 'ri-list-check',
    'fa-edit': 'ri-edit-line'
  };

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmCodeService: CmmCodeService,
    private cmmShareService: CmmShareService,
    private cmmLoginService: CmmLoginService,
    private menuListService: MenuListService,
    private comMyMenuService: ComMyMenuService,
    private potMyinfoService: PotMyinfoService,
    private comCompImportService: ComCompImportService,
    private router: Router
  ) {
    this.formUtil = new FormUtil(toastr, localeService, modalService);
    if (LocaleConstants.locale.startsWith('ar')) {
      this.direction = 'rtl';
    } else {
      this.direction = 'ltr';
    }

    // check Login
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

      if (this.chkLogin) { // 기 로그인 상태인 경우
        // TopMenu Loading
        this.menuListService.selectListTopMenu(this.loginVo).subscribe(result => {
          this.menuListService.topMenuList = result.resultList;
          if (ArrayUtil.isNotEmpty(result.resultList)) {
            // currTopMenuUrl을 변경하면 이벤트를 타고 LeftArea에서 LeftMenu를 조회함
            this.menuListService.currTopMenuUrl = result.resultList[0].link;
          }
        });

        // MyMenu Loading
        const myMenuVo = new ComMyMenuVo();
        this.comMyMenuService.selectListMyMenu(myMenuVo).subscribe(result => {
          this.myMenuList = result.resultList;
          this.comMyMenuService.myMenuList = this.myMenuList;
        });
      }
    });
  }

  ngOnInit() {
    // browser size change : window, mobile
    this.city = this.cmmCodeService.getParam("P_CIPR") + " " + this.cmmCodeService.getParam("P_CICO");

    if (this.city == "경상북도 예천군") {
      this.isYcg = true;
    }

    this.cmmShareService.cmmChgWindowMobile.subscribe(e => {
      if (this.topMenuList !== e.topMenuList) {
        this.topMenuList = e.topMenuList;
      }
      if (this.currType !== e.type) {
        this.currType = e.type;
      } else {
        return;
      }
    });

    // TopMenu change -> LeftMenu reload
    this.menuListService.chgTopMenu.subscribe((url: string) => {
      const searchVo = this.loginVo;
      searchVo.locale = LocaleConstants.locale;
      const topMenuList = this.menuListService.getTopMenuList();
      const currentTopMenu = ArrayUtil.findBy(topMenuList, 'link', url);
      if (ObjectUtil.isNotEmpty(currentTopMenu)) {
        searchVo.menuSrno = currentTopMenu.menuSrno;
        this.selectListMenu(searchVo);
      }
    });

    // MyMenu change
    this.comMyMenuService.loadMyMenu.subscribe((myMenuList: Array<any>) => {
      this.myMenuList = myMenuList;
    });

    // LoginUserInfoVo change
    this.cmmShareService.chgSession.subscribe((session: LoginUserInfoVo) => {
      if (this.cmmLoginService.isLogin) {
        this.loginUserInfoVo = session;
        if (this.router.url === '/login') {
          this.router.navigate(['/main']);
        }
        this.loadMyPhoto();
      }
    });

    // 현재 활성 경로 설정
    this.activeRoute = this.router.url;
  }

  /**
   * Left Menu 조회
   */
  public selectListMenu(loginVo: LoginVo) {
    this.menuListService.selectListMenu(loginVo).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        this.menuListService.menuList = res.resultList; // collection 보존. 라벨명 찾는 용도
        const treeMenu = ArrayUtil.arrayToTree(res.resultList, { 
          parentProperty: 'uprMenuId', 
          customID: 'menuId' 
        });
        this.menuList = treeMenu;
        UIUtil.windowResize();
      } else {
        this.menuListService.menuList = [];
        this.menuList = [];
      }
    });
  }

  /**
   * 하위 메뉴 존재 여부 체크
   */
  public checkChildren(menuList: any): boolean {
    if (ArrayUtil.isEmpty(menuList.children)) {
      return false;
    } else {
      return true;
    }
  }

  /**
   * URL 라우팅
   */
  public navigateUrl(url: string) {
    console.log(url);
    if (StringUtil.isNotBlank(url)) {
      this.activeRoute = url;
      
      const urlArr = url.split('?');
      if (urlArr.length === 1) {
        this.router.navigateByUrl(url);
      } else {
        const paramArr = urlArr[1].split('&');
        const paramObj = {};
        for (let i = 0; i < paramArr.length; i++) {
          const param = paramArr[i].split('=');
          paramObj[param[0]] = param[1];
        }
        this.router.navigate([urlArr[0]], { queryParams: paramObj });
      }
      
      const winWidth = $(window).width();
      if (winWidth < 768) {
        UIUtil.leftSidebar(false);
      }
    }
  }

  /**
   * 메뉴 활성 상태 체크 (New)
   */
  public isActive(url: string): boolean {
    return this.activeRoute === url;
  }

  /**
   * 메뉴 토글 (펼침/접힘) (New)
   */
  public toggleMenu(menuId: string): void {
    if (this.expandedMenus.has(menuId)) {
      this.expandedMenus.delete(menuId);
    } else {
      this.expandedMenus.add(menuId);
    }
  }

  /**
   * 메뉴 펼침 상태 체크 (New)
   */
  public isExpanded(menuId: string): boolean {
    return this.expandedMenus.has(menuId);
  }

  /**
   * 아이콘 매핑 (Font Awesome -> Remixicon) (New)
   */
  public mapIcon(iconClass: string): string {
    if (!iconClass) {
      return 'ri-file-line'; // 기본 아이콘
    }

    // 'fa fa-dashboard' -> 'fa-dashboard' 추출
    const iconName = iconClass.split(' ').find(cls => cls.startsWith('fa-'));
    
    if (iconName && this.iconMapping[iconName]) {
      return this.iconMapping[iconName];
    }

    // 매핑이 없으면 기본 아이콘
    return 'ri-file-line';
  }

  /**
   * 나의정보 화면 팝업으로 호출
   */
  public async click_myinfoPopup() {
    this.router.navigate(['/pot/mypt/mypage/pot-mypt0101002']);
  }

  /**
   * 로그인 시 등록된 사진이 있을 경우 좌측 상단에 load
   */
  public loadMyPhoto() {
    const imgVo = new PotMyinfoVo();
    this.potMyinfoService.selectMyImage(imgVo).subscribe(res => {
      if (ObjectUtil.isNotEmpty(res.resultVo.phtoImgeCn) && 
          !StringUtil.isBlank(res.resultVo.phtoImgeCn)) {
        this.imgPath = 'data:image/png;base64,' + res.resultVo.phtoImgeCn;
      } else {
        this.imgPath = 'noImg';
      }
    });
  }

  /**
   * 메뉴 포커스 이벤트
   */
  onMenuFocus(menuName: string) {
    console.log(menuName + ' 메뉴에 포커스되었습니다!');
  }

  /**
   * Enter 키 이벤트 핸들러
   */
  onEnter_1(menuName: string) {
    console.log('1');
    this.navigateUrl(menuName);
  }

  onEnter_2(menuName: string) {
    console.log('2');
    this.activeRoute = menuName;
    this.navigateUrl(menuName);
  }

  onEnter_3(menuName: string) {
    console.log('3');
    this.activeRoute = menuName;
    this.navigateUrl(menuName);
  }

  /**
   * 농콜 페이지 열기
   */
  openNongcall() {
    if (this.isYcg) {
      window.open('http://ycg.kr/nongcall/', '_blank');
    } else {
      window.open('http://gb.go.kr/nongcall/', '_blank');
    }
  }

  /**
   * 사이드바 토글 (New)
   */
  public toggleSidebar(): void {
    UIUtil.leftSidebar(false);
  }
}
