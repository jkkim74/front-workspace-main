import { Component, OnInit, ChangeDetectorRef, ViewChild, ElementRef } from '@angular/core';
import { AfterViewInit } from '@angular/core';
import { ArrayUtil, CmmShareService, ObjectUtil } from 'cmm-lib';
import { Router, ActivatedRoute } from '@angular/router';
import { MenuListService } from '../../services/menu-list.service';
import { CmmLoginService } from '../../services/cmm-login.service';
import { StringUtil } from 'cmm-lib';
import { CmmInjector } from 'cmm-lib';
import { LoginVo } from '../../model/LoginVo';
import { LoginUserInfoVo } from '../../model/login-user-info-vo';

declare var $: any;

@Component({
  selector: 'cmm-top-menu',
  templateUrl: './cmm-top-menu.component.html',
  styleUrls: ['./cmm-top-menu.component.css']
})
export class CmmTopMenuComponent implements OnInit, AfterViewInit {
  @ViewChild('moreBtn') moreBtn: ElementRef;
  @ViewChild('moreMenu') moreMenu: ElementRef;
  public selectedMenu;
  public topMenuList: Array<any>;
  public moreMenuList: Array<any>;
  private _leftAreaWidth = 190;
  private _moreMenuBtnWidth = 31;
  private _sidebarToggleBtnWidth = 42.3;
  private _topmenubarWidth;
  private _navWidth;
  private _winWidth;
  public isShowMoreMenuBtn = false;
  public isDisplayMoreMenu = false;
  private i = 0;

  public loginVo: LoginVo = new LoginVo();
  public loginUserInfoVo: LoginUserInfoVo = new LoginUserInfoVo();
  public chkLogin = false;

  constructor(private cmmShareService: CmmShareService,
    private menuListService: MenuListService,
    private cdr: ChangeDetectorRef,
    private cmmLoginService: CmmLoginService,
    private router: Router
  ) { 
    this.cmmLoginService.checkLogin().subscribe(res => {
      console.log("checkLogin");
      console.log(res);
      if(ObjectUtil.hasNoValue(res) || ObjectUtil.hasNoValue(res.loginVo)){
        this.loginVo = new LoginVo();
      }else{
        this.loginVo = res.loginVo;
        this.loginUserInfoVo = res.loginUserInfoVo;
      }

      if(StringUtil.isNotBlank(this.loginVo.id)){
        this.chkLogin = true;
      }else{
        this.chkLogin = false;
      }
      this.cmmLoginService.isLogin = this.chkLogin;
      this.cmmLoginService.loginVo = this.loginVo;
      this.cmmLoginService.loginUserInfoVo = this.loginUserInfoVo;
      
      if(this.chkLogin){ // 기 로그인 상태인 경우
        // TopMenu Loading
        this.menuListService.selectListTopMenu(this.loginVo).subscribe(result => {
          this.menuListService.topMenuList = result.resultList;
          if(ArrayUtil.isNotEmpty(result.resultList)){
            // currTopMenuUrl을 변경하면 이벤트를 타고 LeftArea에서 LeftMenu를 조회함
            this.menuListService.currTopMenuUrl = result.resultList[0].link;
          }
        });

      }
    });

  }

  ngOnInit() {
    this.moreMenuList = new Array<any>();
    this.setNavBarWidth();

    $(window).resize(()=>{
      const winWidth = $(window).width();
      this._winWidth = winWidth;
      // 윈도우 사이즈가 768 아래로 떨어지는 경우 줄이는 버튼 안보이게 처리
      if(winWidth < 768){
        this.cmmShareService.cmmChgWindowMobile.next({type:'mobile', 'topMenuList':this.topMenuList});
        $('.topmenubar').hide();
      }else if(winWidth >= 768){
        this.cmmShareService.cmmChgWindowMobile.next({type:'window', 'topMenuList':this.topMenuList});
        $('.topmenubar').show();
      }
      this.reconstituteTopMenuWidth();
      // 768 이상으로 바뀌는 경우에는 다시 보이게 처리
    });
    // const cmmShareService = <CmmShareService>CmmInjector.get(CmmShareService);
    this.cmmShareService.sidebarToggleSubj.subscribe(()=>{
      setTimeout(()=>{
        const winWidth = $(window).width();
        this._winWidth = winWidth;
        // 윈도우 사이즈가 768 아래로 떨어지는 경우 줄이는 버튼 안보이게 처리
        if(winWidth < 768){
          this.cmmShareService.cmmChgWindowMobile.next({type:'mobile', 'topMenuList':this.topMenuList});
          $('.topmenubar').hide();
        }else if(winWidth >= 768){
          this.cmmShareService.cmmChgWindowMobile.next({type:'window', 'topMenuList':this.topMenuList});
          $('.topmenubar').show();
        }
        this.reconstituteTopMenuWidth();
      });
    });

    // this.topMenuList = this.menuListService.getTopMenuList();
    // 로그인 후 TopMenu정보를 가져오면 상단메뉴 처리
    this.menuListService.loginTopMenu.subscribe((topMenu:any) => {
      this.topMenuList = topMenu;
      this.cdr.detectChanges();
      const topmenubarWidth = $('.topmenubar').outerWidth( true );
      this._topmenubarWidth = topmenubarWidth;
      setTimeout(()=>{ // 프로세스 연결을 끊어줌
        this.reconstituteTopMenuWidth();
      });
    });

    this.menuListService.chgTopMenu.subscribe(e=>{
      console.log('e=' + e);
      this.selectedMenu = e;
      this.cdr.detectChanges();
    });
  }

  ngAfterViewInit(){
    // 컴포넌트가 그려진 이후에 더보기 버튼의 동적인 처리를 위하여
    const topmenubarWidth = $('.topmenubar').outerWidth( true );
    this._topmenubarWidth = topmenubarWidth;
  }

  private setNavBarWidth(){
    this.cmmShareService.cmmNavWidth.subscribe(e=>{
      this._navWidth = <number>e;
      this._winWidth = $(window).width(); // 현재 윈도우 사이즈

      if(this._winWidth >= 768){
        this.cmmShareService.cmmChgWindowMobile.next({type:'window', 'topMenuList':this.topMenuList});
        // $('#msidebar').hide();
        // $('#m_sidebar-toggle').hide();
        // $('#sidebar-toggle').show();
        $('.topmenubar').show();
        this.reconstituteTopMenuWidth();
      }else{
        this.cmmShareService.cmmChgWindowMobile.next({type:'mobile', 'topMenuList':this.topMenuList});
        // $('#m_sidebar-toggle').show();
        // $('#msidebar').show();
        // $('#sidebar-toggle').hide();
        $('.topmenubar').hide();
        // $('#m_sidebar-toggle').show();
      }

      this.cmmShareService.cmmNavWidth.unsubscribe();
    });
  }

  private reconstituteTopMenuWidth(){
    const topMenuLI = $('.topmenubar > .topmenuLI');
    let leftAreaWidth = this._leftAreaWidth;
    if($('.logo-mini').css('display')==='block'){
      leftAreaWidth = 40;
    }
    let i = 0;
    if(this._winWidth - leftAreaWidth - this._topmenubarWidth - this._navWidth - this._sidebarToggleBtnWidth>=0){
      if(this.moreBtn){
        this.moreBtn.nativeElement.style.display = 'none';
      }
      $('#moreMenu').collapse('hide');
      while(i<topMenuLI.length){
        $(topMenuLI[i]).show();
        i++;
      }
      this.moreMenuList = new Array<any>();
      this.cdr.detectChanges();
      return;
    }
    const sumWidth = leftAreaWidth + this._navWidth + this._sidebarToggleBtnWidth + this._moreMenuBtnWidth;
    // 표현 가능한 최대 width 사이즈를 계산.

    let sumLiwidth = 0;
    while(i<topMenuLI.length){
      sumLiwidth += $(topMenuLI[i]).width();
      if(this._winWidth-sumWidth-sumLiwidth>0){
        $(topMenuLI[i]).show();
        i++;
      }else{
        break;
      }
    }
    if(i !== topMenuLI.length){
      this.isShowMoreMenuBtn = true;
      this.cdr.detectChanges();
      if(this.moreBtn){
        this.moreBtn.nativeElement.style.display = 'block';
      }
      this.moreMenuList = new Array<any>();
      while(i<topMenuLI.length){
        this.moreMenuList.push(this.topMenuList[i]);
        // 나머지 li 들은 hide 시킴
        $(topMenuLI[i]).hide();
        i++;
      }
      $('#moreMenu').on('hide.bs.collapse', ()=>{
        console.log('hide.bs.collapse');
        this.isDisplayMoreMenu = false;
      });
      $('#moreMenu').on('show.bs.collapse', ()=>{
        console.log('show.bs.collapse');
        this.isDisplayMoreMenu = true;
      });
      $('#moreMenu').on('hidden.bs.collapse', ()=>{
        console.log('hidden.bs.collapse');
        this.isDisplayMoreMenu = false;
      });
      $('#moreMenu').on('shown.bs.collapse', ()=>{
        console.log('shown.bs.collapse');
        this.isDisplayMoreMenu = true;
      });
      this.cdr.detectChanges();
    }else{
      if(this.moreBtn){
        this.moreBtn.nativeElement.style.display = 'none';
      }
    }
  }

  public navigateUrl(url: string){
    if(StringUtil.isNotBlank(url)){
      const urlArr = url.split('?');
      if(urlArr.length === 1){
        this.router.navigateByUrl(url);
      }else{
        const paramArr = urlArr[1].split('&');
        const paramObj = {};
        for(let i = 0; i<paramArr.length; i++){
          const param = paramArr[i].split('=');
          paramObj[param[0]] = param[1];
        }
        this.router.navigate([urlArr[0]], {queryParams : paramObj});
      }
      $('#moreMenu').collapse('hide');
    }
  }

}
