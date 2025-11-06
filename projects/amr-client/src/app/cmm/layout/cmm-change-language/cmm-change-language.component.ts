import { Component, OnInit, AfterViewInit } from '@angular/core';
import { Router } from '@angular/router';
import { lastValueFrom } from 'rxjs';

import { ArrayUtil, LocalStorageUtil } from 'cmm-lib';
import { ItemInf } from 'cmm-lib';
import { CmmLocaleService, LocaleConstants } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
import { CmmShareService } from 'cmm-lib';
import { LoginVo } from '../../model/LoginVo';
import { CmmLoginService } from '../../services/cmm-login.service';
import { MenuListService } from '../../services/menu-list.service';
import { ComMyMenuService } from '../../../com/services/com-my-menu.service';
import { ComMyMenuVo } from '../../../com/model/com-my-menu-vo';

/**
 * 프로젝트 공통 CmmChangeLanguage
 *
 * Jeong SeungJin (2017.11.24)
 */
@Component({
  selector: '[cmm-change-language]',
  templateUrl: './cmm-change-language.component.html',
  styleUrls: ['./cmm-change-language.component.css'],
})
export class CmmChangeLanguageComponent implements OnInit, AfterViewInit {
  
  constructor(
    private cmmLocaleService: CmmLocaleService,
    private cmmLoginService: CmmLoginService,
    private cmmCodeService: CmmCodeService,
    private cmmShareService: CmmShareService,
    private menuListService: MenuListService,
    private comMyMenuService: ComMyMenuService,
    private router: Router
  ) {}

  ngOnInit() {
    
  }

  ngAfterViewInit(): void {
    
  }

  /**
   * Locale변경에 대한 처리
   */
  public async click_changeLocale(locale: string){
    const bfLocale = LocaleConstants.locale;
    LocaleConstants.locale = locale;
    this.cmmLocaleService.getLocaleResources(); // 다국어 resource 세팅
    this.cmmLocaleService.getWijmoCulture();
    this.cmmShareService.chgLangSubj.next(locale);

    // 언어설정 세션정보 변경
    const loginVo: LoginVo = this.cmmLoginService.loginVo;
    loginVo.locale = locale;
    LocalStorageUtil.saveCookie('langCd', locale);
    const loginResult: any = await lastValueFrom(this.cmmLoginService.changeLogin(loginVo));
    this.cmmCodeService.setCodeNm(); // 코드명 재조회
    this.cmmCodeService.codeList = new Map<string, any>(); // 코드 초기화
    this.cmmCodeService.prcsSttsCdList = new Array<ItemInf>(); // 처리상태코드

    this.cmmLoginService.loginVo = loginResult.loginVo;
    this.cmmLoginService.loginUserInfoVo = loginResult.loginUserInfoVo;

    // TopMenu Loading
    const menuResult: any = await lastValueFrom(this.menuListService.selectListTopMenu(loginVo));
    this.menuListService.topMenuList = menuResult.resultList;
    if(ArrayUtil.isNotEmpty(menuResult.resultList)){
      this.menuListService.currTopMenuUrl = 'changeLocale';
    }

    // MyMenu Loading
    const myMenuVo = new ComMyMenuVo();
    const myResult: any = await lastValueFrom(this.comMyMenuService.selectListMyMenu(myMenuVo));
    this.comMyMenuService.myMenuList = myResult.resultList;
    
    this.router.navigate(['/main']).then(()=>{ // 첫화면 이동
      if(bfLocale.startsWith('ar') || locale.startsWith('ar')){
        window.location.reload(); // 아랍어는 리로딩
      }
    });
  }

  /**
   * get current Locale
   */
  public getCurrentLocale(){
    return LocaleConstants.locale.split('-')[0].toUpperCase();
  }
}
