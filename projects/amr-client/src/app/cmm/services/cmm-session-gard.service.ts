import { Injectable } from '@angular/core';
import { Router, ActivatedRouteSnapshot, RouterStateSnapshot, CanActivate, CanActivateChild, UrlTree } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { map, tap } from 'rxjs/operators';
import { Observable } from 'rxjs';

import { CmmLoginService } from './cmm-login.service';
import { CmmShareService, CmmSpinnerService } from 'cmm-lib';
import { MenuListService } from './menu-list.service';
import { StringUtil } from 'cmm-lib';
import { DefaultVo } from 'cmm-lib';

@Injectable({
  providedIn: 'root'
})
export class CmmSessionGardService implements CanActivate, CanActivateChild {

  constructor(
    private router: Router,
    private toastr: ToastrService,
    private spinner: CmmSpinnerService,
    private cmmShareService: CmmShareService,
    private cmmLoginService: CmmLoginService,
    private menuListService: MenuListService
  ) { }

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean | UrlTree | Observable<boolean | UrlTree> | Promise<boolean | UrlTree> {
    return this.canActivateChild(route, state);
  }

  canActivateChild(route: ActivatedRouteSnapshot, state: RouterStateSnapshot){
    this.cmmShareService.dragPopupSubj.next({
      show: false,
      popup: null
    });

    // log url
    this.cmmShareService.addLog('route', state.url);

    // noLoginUrl
    if(state.url.includes('/noLogin/') || state.url.includes('/main')){
      return true;
    }

    // Screen Auth check
    const searchVo = new DefaultVo();
    if(this.cmmLoginService.isLogin){
      searchVo.searchCondition = 'login';
    }else{
      searchVo.searchCondition = 'noLogin';
      this.router.navigate(['/login']);
      return false;
    }
    // 화면구분코드가 있는 경우

    console.log(state);
    this.spinner.stop();
    if(state.url.includes('cagRqstTpCd') || state.url.includes('compTpCd')){
      searchVo.searchKeywordFrom = state.url;
    }else{ // 화면구분코드가 없는 경우
      searchVo.searchKeywordFrom = state.url.split('?')[0];
    }
    searchVo.searchKeyword = StringUtil.getScrnIdFromUrl(state.url);
    return this.menuListService.selectScrnAuth(searchVo).pipe(
      map((res)=>{
        if(res.resultVal === 'Y'){
          return true;
        } else {
          this.router.navigate(['/error401']);
          return false;
          // this.toastr.error('You do not have access to this page.', 'WARNING');
          // return true;
        }
      })
    );


    /*if(this.cmmLoginService.loginVo.lastCheckLoggedInMoment){
      const nowMoment = _moment();
      const after10MinMoment = nowMoment.add(10, 'minute');
      if(after10MinMoment.isBefore(this.cmmLoginService.loginVo.lastCheckLoggedInMoment)){
        return true;
      }
    }

    // session check : error handler 907 -> route [/]
    return this.cmmLoginService.checkLogin(this.cmmLoginService.loginVo).map(res=>{
      if(ObjectUtil.hasNoValue(res) || ObjectUtil.hasNoValue(res.loginVo)){
        this.cmmLoginService.isLogin = false;
      }else{
        if(StringUtil.isBlank(res.loginVo.id)){
          this.cmmLoginService.isLogin = false;
        }
      }
      if(this.cmmLoginService.isLogin){
        this.cmmLoginService.loginVo.lastCheckLoggedInMoment = _moment();
      }
      return this.cmmLoginService.isLogin;
    });*/
  }

}
