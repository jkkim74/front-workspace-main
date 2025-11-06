import { Injectable, isDevMode } from '@angular/core';
import { Subject, Observable } from 'rxjs';
import { CmmGatewayService } from 'cmm-lib';
import { PageHeaderVo } from 'cmm-lib';
import { LocaleConstants } from 'cmm-lib';
import { ArrayUtil } from 'cmm-lib';
import { DefaultVo } from 'cmm-lib';
import { LoginVo } from '../model/LoginVo';
import { SampleConstants } from 'projects/sample/sample.constants';

@Injectable({
  providedIn: 'root'
})
export class MenuListService {
  /** TopMenu 목록 */
  private _topMenuList: Array<any>;
  /** 로그인후 TopMenu 로딩에 대한 이벤트 처리 */
  public loginTopMenu = new Subject<any>();
  /** 현재 선택된 TopMenu URL */
  private _currTopMenuUrl: string;
  /** TopMenu 클릭에 대한 이벤트 처리 */
  public chgTopMenu = new Subject<string>();
  /** LeftMenu 목록 */
  public menuList: any[] = []; // menu collection
  /** Last PageHeader Info */
  public lastPageHeader: PageHeaderVo = new PageHeaderVo();

  /** 생성자 */
  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * Parcourez le menu de gauche. !== 좌측메뉴를 조회한다. ==!
   */
  public selectListMenu(loginVo: LoginVo){
    if(loginVo.menuSrno === '99999'){
      return this.selectListSampleMenu(loginVo);
    }else{
      return this.cmmGateway.post('com/menu/selectListMenu.do', loginVo);
    }
  }

  /**
   * Affichez le menu principal. !== 상단메뉴를 조회한다. ==!
   */
  public selectListTopMenu(loginVo: LoginVo){
    return this.cmmGateway.post('com/menu/selectListTopMenu.do', loginVo);
  }

  /**
   * Afficher les autorisations d'écran !== 화면권한을 조회한다. ==!
   */
  public selectScrnAuth(searchVo: DefaultVo){
    return this.cmmGateway.postNoSpin('com/menu/selectScrnAuthArp_ex.do', searchVo);
  }

  /**
   * current TopMenu setting
   */
  set currTopMenuUrl(value: string){
    if(value === 'LOGIN'){
      if(ArrayUtil.isNotEmpty(this._topMenuList)){
        this._currTopMenuUrl = this._topMenuList[0].link;
      }
      this.chgTopMenu.next(this._currTopMenuUrl);
    }else if(value === 'changeLocale'){
      this.chgTopMenu.next(this._currTopMenuUrl);
    }else if(this._currTopMenuUrl !== value ){
      this.chgTopMenu.next(value);
      this._currTopMenuUrl = value;
    }
  }

  /**
   * current TopMenu getting
   */
  get currTopMenuUrl(){
    return this._currTopMenuUrl;
  }

  /**
   * TopMenu List setting
   */
  set topMenuList(topMenu:any){
    if(isDevMode()){
      topMenu.push(
        {menuSrno: "99991", link: "/arp/req-member-reg", icon: "", menuNm: "회원가입"},
        {menuSrno: "99992", link: "/arp/member-mod", icon: "", menuNm: "회원정보수정"}
      );
    }
    this.loginTopMenu.next(topMenu);
    this._topMenuList = topMenu;
  }

  /**
   * TopMenu List getting
   */
  public getTopMenuList() {
    return this._topMenuList;
  }

  public noLoginTopMenu(){
    const loginVo = new LoginVo();
    loginVo.locale = LocaleConstants.locale;
    this.selectListTopMenu(loginVo).subscribe(res => {
      this.topMenuList = res.resultList;
      if(ArrayUtil.isNotEmpty(res.resultList)){
        this.currTopMenuUrl = 'LOGIN';
      }
    });
  }

  public selectListSampleMenu(loginVo: LoginVo){
    
    return new Observable((observer)=>{
      observer.next(
        {resultList: SampleConstants.menu}
      );
      observer.complete();
    });
}

}
