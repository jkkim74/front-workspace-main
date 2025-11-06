import { AfterViewInit, Component, Input, OnInit } from '@angular/core';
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

/**
 * Left Area
 *
 * Jeong SeungJin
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

  @Input() public menuList: MenuInf[] = [];
  @Input() public myMenuList: ComMyMenuVo[] = [];

  public primaryGroups: Array<{ key:string; label:string; icon:string; link?:string; children?:MenuInf[]; }> = [];
  private openGroupMap: {[key:string]: boolean} = {};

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

        // this.router.navigate(['/main']);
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
      // this.loginVo = this.cmmLoginService.loginVo;
      // this.loginUserInfoVo = this.cmmLoginService.loginUserInfoVo;
      if (this.cmmLoginService.isLogin) {
        this.loginUserInfoVo = session;
        if (this.router.url === '/login') {
          this.router.navigate(['/main']);
        }

        this.loadMyPhoto();
      }
    });
  }

  /**
   * Left Menu
   */
  public selectListMenu(loginVo: LoginVo) {
    this.menuListService.selectListMenu(loginVo).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        this.menuListService.menuList = res.resultList; // collection 보존. 라벨명 찾는 용도
        const treeMenu = ArrayUtil.arrayToTree(res.resultList, { parentProperty: 'uprMenuId', customID: 'menuId' });
        this.menuList = treeMenu;
        this.buildPrimaryGroups();
        UIUtil.windowResize();
      } else {
        this.menuListService.menuList = [];
        this.menuList = [];
        this.primaryGroups = [];
      }
    });
  }

  /**
   * Build primary groups (1뎁스 메뉴)
   */
  private buildPrimaryGroups() {
    // 트리 구조에서 재귀적으로 메뉴 찾기
    const findInTree = (nodes: any[], name: string): any => {
      if (!nodes || !Array.isArray(nodes)) return null;
      for (const node of nodes) {
        if ((node.menuNm || '') === name || (node.menuNm || '').includes(name)) {
          return node;
        }
        if (ArrayUtil.isNotEmpty(node.children)) {
          const found = findInTree(node.children, name);
          if (found) return found;
        }
      }
      return null;
    };

    // 원본 플랫 리스트에서도 찾기
    const findInFlatList = (name: string): any => {
      const flatList = this.menuListService.menuList || [];
      return flatList.find((m: any) => (m.menuNm || '') === name || (m.menuNm || '').includes(name));
    };

    const groups = [
      { key:'favorite', label:'즐겨찾기', icon:'ri-star-line' },
      { key:'dashboard', label:'대시보드', icon:'ri-dashboard-line', link:'/main' },
      { key:'rental', label:'임대관리', icon:'ri-clipboard-line' },
      { key:'parts', label:'부품관리', icon:'ri-box-3-line' },
      { key:'tour', label:'순회관리', icon:'ri-car-line' },
      { key:'admin', label:'운영관리', icon:'ri-settings-line' },
      { key:'system', label:'시스템관리', icon:'ri-tools-line' }
    ];
    const rentalChildCandidates = ['임대신청 관리','농기계 관리','교육신청 관리','커뮤니티'];

    this.primaryGroups = groups.map(g => {
      if (g.link) {
        return { ...g, children: [] };
      }

      // 트리 구조에서 찾기
      let root = findInTree(Array.isArray(this.menuList) ? this.menuList : [], g.label);
      
      // 트리에서 못 찾으면 플랫 리스트에서 찾기
      if (!root) {
        const flatItem = findInFlatList(g.label);
        if (flatItem) {
          // 플랫 리스트에서 찾았으면, 트리에서 해당 메뉴의 children 찾기
          root = findInTree(Array.isArray(this.menuList) ? this.menuList : [], flatItem.menuNm);
        }
      }

      let children: any[] = root && ArrayUtil.isNotEmpty(root.children) ? root.children : [];

      // 보정: 임대관리 루트가 없거나 비어있으면 후보명으로 찾기
      if (g.key === 'rental' && ArrayUtil.isEmpty(children)) {
        const set = new Set(rentalChildCandidates);
        // 트리 구조에서 찾기
        const rentalChildren: any[] = [];
        const collectChildren = (nodes: any[]) => {
          if (!nodes || !Array.isArray(nodes)) return;
          for (const node of nodes) {
            if (set.has((node.menuNm || '').toString())) {
              rentalChildren.push(node);
            }
            if (ArrayUtil.isNotEmpty(node.children)) {
              collectChildren(node.children);
            }
          }
        };
        collectChildren(Array.isArray(this.menuList) ? this.menuList : []);
        children = rentalChildren;
      }

      return { ...g, children: children };
    });
    this.openGroupMap = {};
    this.primaryGroups.forEach(g => { if (!g.link) { this.openGroupMap[g.key] = false; }});
  }

  public toggleGroup(g: {key:string, link?: string, children?: any[]}) {
    if (g.link) { return; }
    this.openGroupMap[g.key] = !this.openGroupMap[g.key];
  }

  public isGroupOpen(g: {key:string}) {
    return !!this.openGroupMap[g.key];
  }

  public toggleSidebar() {
    try {
      UIUtil.leftSidebar(false);
    } catch (e) {
      // ignore
    }
  }

  /**
   * Child menu check
   */
  public checkChildren(menuList) {
    if (ArrayUtil.isEmpty(menuList.children)) {
      return false;
    } else {
      return true;
    }
  }

  /**
   * routing url
   */
  public navigateUrl(url: string) {
    console.log(url);
    if (StringUtil.isNotBlank(url)) {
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
   * 나의정보 화면 팝업으로 호출 - 2018.08.08 add
   */
  public async click_myinfoPopup() {
    this.router.navigate(['/pot/mypt/mypage/pot-mypt0101002']);
    // // 로그인사용자정보 화면
    // const potMypt0101002Component = await this.comCompImportService.importComponent('PotMypt0101002Component');
    // // 비밀번호 확인 팝업
    // this.popupRef = this.modalService.show(OgaPwdChkPopupComponent, {class: 'modal-md'});
    // const subscription = this.modalService.onHidden.subscribe((reason: string) => {
    //   if(this.formUtil.checkClosePopup(this.popupRef)){
    //     if(this.popupRef?.content.confirm){
    //       const outputParam: any = this.popupRef.content.outputParam;
    //       if(outputParam === 'Y'){
    //         const initParam = {
    //           viewComponent : potMypt0101002Component,
    //           title: 'T_MY_INFO_MGMT',
    //           headerVisible: false,
    //           dataParam : {'callTp': 'pop'}
    //         };
    //         this.popupRef = this.modalService.show(CmmViewPopupComponent, {class: 'modal-lg', initialState: initParam});
    //         const subscription2 = this.modalService.onHidden.subscribe((reason: string) => {
    //           if(this.formUtil.checkClosePopup(this.popupRef)){
    //             subscription2.unsubscribe();
    //           }
    //         });
    //       }
    //     }
    //     subscription.unsubscribe();
    //   }
    // });
  }

  /**
   * 로그인 시 등록된 사진이 있을 경우 좌측 상단에 load
   */
  public loadMyPhoto() {
    const imgVo = new PotMyinfoVo();
    this.potMyinfoService.selectMyImage(imgVo).subscribe(res => {
      if (ObjectUtil.isNotEmpty(res.resultVo.phtoImgeCn) && !StringUtil.isBlank(res.resultVo.phtoImgeCn)) {
        this.imgPath = 'data:image/png;base64,' + res.resultVo.phtoImgeCn;
      } else {
        this.imgPath = 'noImg';
      }
    });
  }

  onMenuFocus(menuName: string) {
    console.log(menuName + ' 메뉴에 포커스되었습니다!');
  }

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

  openNongcall() {
    if (this.isYcg) window.open('http://ycg.kr/nongcall/', '_blank');
    else window.open('http://gb.go.kr/nongcall/', '_blank');
  }
}
