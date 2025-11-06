import { Component, OnInit, OnDestroy, AfterViewInit, HostListener, isDevMode, Inject,ViewEncapsulation } from '@angular/core';
import { DOCUMENT, ViewportScroller } from '@angular/common';
import {
  Router,
  Event as RouterEvent,
  NavigationStart,
  NavigationEnd,
  NavigationCancel,
  NavigationError,
  Scroll
} from '@angular/router';

import { ArrayUtil, CmmCodeService } from 'cmm-lib';
import { StringUtil } from 'cmm-lib';
import { UIUtil } from 'cmm-lib';

import { CmmLocaleService, LocaleConstants } from 'cmm-lib';
import { CmmSpinnerService } from 'cmm-lib';
import { MenuListService } from './cmm/services/menu-list.service';
import { ComMyMenuService } from './com/services/com-my-menu.service';
import { CmmLoginService } from './cmm/services/cmm-login.service';
import { CmmShareService } from 'cmm-lib';
import { LoginVo } from './cmm/model/LoginVo';
import { ComMyMenuVo } from './com/model/com-my-menu-vo';

import $ from 'jquery';

declare var BaseLayout: any;

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  encapsulation: ViewEncapsulation.None  // ← 추가
})
export class AppComponent implements OnInit, AfterViewInit, OnDestroy {
  public title = 'amr-client';
  private body: HTMLBodyElement = this.document.getElementsByTagName('body')[0];
  public viewStyle = 'main';
  public hasControlSideBar = false;
  public direction = 'ltr'; // 텍스트 방향

  constructor(
    private router: Router,
    private spinner: CmmSpinnerService,
    private localeService: CmmLocaleService,
    private cmmCodeService: CmmCodeService,
    private menuListService: MenuListService,
    public comMyMenuService: ComMyMenuService,
    public cmmLoginService: CmmLoginService,
    private cmmShareService: CmmShareService,
    private scroller: ViewportScroller,
    @Inject(DOCUMENT) private document: Document
  ) {
    if( LocaleConstants.locale.startsWith('ar')) {
      this.direction = 'rtl';
    }else{
      this.direction = 'ltr';
    }

    this.router = router;
    router.events.subscribe(event => this.handleRouteEvent(event));
    
    // en-US, fr-FR, ko-KR
    this.localeService.getLocaleResources();
    this.localeService.getWijmoCulture();

    this.cmmCodeService.setSrnoGsnList();
    this.cmmCodeService.setParamList();
  }

  ngOnInit() {
    // add the the body classes
    this.body.classList.add('skin-ecg');
    this.body.classList.add('sidebar-mini');
    UIUtil.loadStyle('wijmo-light.css');
    UIUtil.changeCssProperty('BLUE');
  }

  ngAfterViewInit(){
    setTimeout(()=>{
      BaseLayout.init();
    }, 1000);
  }

   ngOnDestroy() {
    // remove the the body classes
    this.body.classList.remove('skin-ecg');
    this.body.classList.remove('sidebar-mini');
  }

  handleRouteEvent(event: RouterEvent): void {
    if (event instanceof NavigationStart) {
      if(window.sdkPtr && window.sdkPtr.running){
        var wacomdestroyEvent = new Event('wacomdestroy');
        window.dispatchEvent(wacomdestroyEvent);
      }
      this.spinner.start();
      console.log('url : '+event.url);
      if(StringUtil.splitEqual('/, /main, /angular', event.url)){ // main화면인 경우 적용 style이 달라짐
        this.viewStyle = 'main';
      }else{
        this.viewStyle = 'sub';
      }

      const navigationStart: NavigationStart = <NavigationStart> event;
      if (this.menuListService.currTopMenuUrl !== navigationStart.url) {
        const topMenuList = this.menuListService.getTopMenuList();
        const result = topMenuList?.find(item => item.link === navigationStart.url);
        if (result) { // topmenu의 경우
          this.menuListService.currTopMenuUrl = navigationStart.url;
        }
      }
    }

    const isNavigationEnd = event instanceof NavigationEnd || event instanceof NavigationCancel || event instanceof NavigationError;
    if ( isNavigationEnd ) {
      this.scroller.scrollToPosition([0, 0]);
      this.router.navigated = false;
      this.spinner.stop();
    }

    if(event instanceof Scroll){
      UIUtil.windowResize();
    }
  }

  /**
   * Login 후처리
   */
  public event_logined(loginVo:LoginVo){
    // TopMenu Loading
    this.menuListService.selectListTopMenu(loginVo).subscribe(res => {
      this.menuListService.topMenuList = res.resultList;
      if(ArrayUtil.isNotEmpty(res.resultList)){
        // currTopMenuUrl을 변경하면 이벤트를 타고 LeftArea에서 LeftMenu를 조회함
        this.menuListService.currTopMenuUrl = res.resultList[0].link;
        this.menuListService.currTopMenuUrl = 'changeLocale';
      }
    });

    // MyMenu Loading
    if(this.cmmLoginService.isLogin){ // 로그인 상태인 경우
      const myMenuVo = new ComMyMenuVo();
      this.comMyMenuService.selectListMyMenu(myMenuVo).subscribe(res => {
        this.comMyMenuService.myMenuList = res.resultList;
      });
    }

    // MainView call
    this.router.navigate(['/main']); 
  }

  /* 개발도구 단축키 차단: 브라우저 메뉴를 통한 원천차단 불가 */
  @HostListener('window:keydown', ['$event'])
  public keyEvent(event: KeyboardEvent) {
    if(!isDevMode()){
      if (event.key === 'F12') {
        event.preventDefault();
      }else if(event.key === 'I' && event.ctrlKey && event.shiftKey){
        event.preventDefault();
      }
    }
  }

  /* 우클릭 방지 */
  @HostListener('document:contextmenu', ['$event'])
  public contextEvent(event: PointerEvent) {
    if(!isDevMode()){
      if(event.type === 'contextmenu'){
        event.preventDefault();
      }
    }
  }
}
