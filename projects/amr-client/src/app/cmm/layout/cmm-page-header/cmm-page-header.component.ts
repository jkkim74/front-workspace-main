import { Component, OnInit, Input } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';
import { BsModalRef } from 'ngx-bootstrap/modal';

import { LocaleConstants, PageHeaderVo } from 'cmm-lib';
import { StringUtil } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { CmmHelpPopupComponent } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { CmmShareService } from 'cmm-lib';
import { ArrayUtil } from 'cmm-lib';
import { ObjectUtil } from 'cmm-lib';
import { ComImpvOpinQpopupComponent } from 'com-lib';
import { ComImpvOpinService } from 'com-lib';
import { ComImpvOpinVo } from 'com-lib';

import { ComMyMenuVo } from '../../../com/model/com-my-menu-vo';
import { ComMyMenuService } from '../../../com/services/com-my-menu.service';
import { MenuListService } from '../../services/menu-list.service';
import { CmmLoginService } from '../../services/cmm-login.service';

@Component({
  selector: 'cmm-page-header',
  templateUrl: './cmm-page-header.component.html',
  styleUrls: ['./cmm-page-header.component.css']
})
export class CmmPageHeaderComponent implements OnInit {

  /** 팝업 레퍼런스(팝업창) */
  public popupRef: BsModalRef;
  /** Form Util */
  private formUtil: FormUtil;
  @Input() public pageHeader: PageHeaderVo = new PageHeaderVo();
  @Input() public headerVisible = true;
  @Input() public applyStyle = 'default';
  /** Screen ID */
  public scrnId = '';
  /** current LeftMenu Object */
  private currentMenu:any;
  /** current MyMenu Object */
  private myMenu:any;
  /** MyMenu regist check */
  public regMyMenu = false;
  /** check MenuList */
  public chkMenu = true;
  /** Login check */
  public isLogin = false;
  /** pageGuide visible */
  public isPageGuide = false;

  constructor(
    private route: Router,
    private cmmShareService: CmmShareService,
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private comImpvOpinService: ComImpvOpinService,
    private comMyMenuService: ComMyMenuService,
    private menuListService: MenuListService,
    private cmmLoginService: CmmLoginService
  ) {
    this.formUtil = new FormUtil(toastr, localeService, modalService);
    this.isLogin = cmmLoginService.isLogin;
  }

  ngOnInit() {
    // Navigate setting
    if(StringUtil.isBlank(this.pageHeader.scrnId)){
      this.scrnId = '[Screen ID]';
    }else{
      this.scrnId = '['+this.pageHeader.scrnId+']';
    }

    if(!this.headerVisible){ // header가 보이지 않는 경우, 아래처리 필요 없음
      return;
    }

    if(ArrayUtil.isNotEmpty(this.pageHeader.pageGuide)){
      this.isPageGuide = true;
    }

    // Current Menu
    // this.pageHeader.nav1 = '';
    // this.pageHeader.nav2 = '';
    this.currentMenu = ArrayUtil.findBy(this.menuListService.menuList, 'acesUrlr', this.route.url);

    // My Menu
    this.myMenu = ArrayUtil.findBy(this.comMyMenuService.myMenuList, 'acesUrl', this.route.url);
    if(ObjectUtil.hasValue(this.myMenu)){ // 기 등록된 경우
      this.regMyMenu = true;
    }

    // navigate
    if(ObjectUtil.hasValue(this.currentMenu)){ // routing된 url이 LeftMenu에 있는 경우
      this.pageHeader.topMenuUrl = this.menuListService.currTopMenuUrl;
      const topMenu = ArrayUtil.findBy(this.menuListService.getTopMenuList(), 'link', this.pageHeader.topMenuUrl);
      this.pageHeader.topMenuNm = topMenu.menuNm;

      // 2Step Menu
      if(ObjectUtil.hasValue(this.currentMenu)){
        const step2Menu = ArrayUtil.findBy(this.menuListService.menuList, 'menuId', this.currentMenu.uprMenuId);
        // 3Step Menu
        if(ObjectUtil.hasValue(step2Menu)){
          this.pageHeader.nav2 = step2Menu.menuNm;
          const step3Menu = ArrayUtil.findBy(this.menuListService.menuList, 'menuId', step2Menu.uprMenuId);
          if(ObjectUtil.hasValue(step3Menu)){
            this.pageHeader.nav1 = step3Menu.menuNm;
          }
        }
      }
      this.menuListService.lastPageHeader = this.pageHeader;
    }else if(ObjectUtil.hasValue(this.myMenu)){ // MyMenu를 통해 직접접근이 된 경우
      this.pageHeader.topMenuUrl = this.myMenu.menuPathList[0].acesUrl;
      this.pageHeader.topMenuNm = this.myMenu.menuPathList[0].menuNm;

      // 2Step Menu
      if(ObjectUtil.hasValue(this.myMenu.menuPathList[1])){
        this.pageHeader.nav1 = this.myMenu.menuPathList[1].menuNm;
        // 3Step Menu
        if(ObjectUtil.hasValue(this.myMenu.menuPathList[2])){
          if(this.myMenu.menuPathList[2].acesUrl !== this.route.url){
            this.pageHeader.nav2 = this.myMenu.menuPathList[2].menuNm;
          }
        }
      }
      this.menuListService.lastPageHeader = this.pageHeader;
    }else{ // 상위 화면을 통해 routing된 경우
      this.chkMenu = false; // 즐겨찾기 아이콘 삭제
      const lastPageHeader = this.menuListService.lastPageHeader;
      this.pageHeader.topMenuUrl = lastPageHeader.topMenuUrl;
      if (this.pageHeader.nav2 == '') {
        this.pageHeader.topMenuNm = lastPageHeader.topMenuNm;
        this.pageHeader.nav1 = lastPageHeader.nav1;
        this.pageHeader.nav2 = lastPageHeader.nav2;
      } else {
        this.pageHeader.topMenuNm = this.pageHeader.topMenuNm;
        this.pageHeader.nav1 = this.pageHeader.nav1;
        this.pageHeader.nav2 = this.pageHeader.nav2;
      }
    }

  }

  /**
   * check Navigate
   */
  public checkNavigate(nav: string){
    return StringUtil.isNotBlank(nav);
  }

  /**
   * call help(pdf)
   */
  public click_helpPdf(){
    const initParam = {
      title: 'Online Help',
      scrnId: this.pageHeader.scrnId,
      renderText: false,
      showAll: true
    };
    this.popupRef = this.modalService.show(
      CmmHelpPopupComponent,
      {class: 'modal-pdf', initialState: initParam}
    );
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      subscription.unsubscribe();
    });
  }

  public click_bookMark(){
    const myMenuVo = new ComMyMenuVo();
    if(ObjectUtil.hasValue(this.currentMenu)){
      myMenuVo.menuSrno = this.currentMenu.menuId;
    }else{
      myMenuVo.menuSrno = this.myMenu.menuSrno;
    }
    if(this.regMyMenu){ // 기 등록된 경우
      this.formUtil.confirmMessage((confirmResult)=>{
        if(confirmResult){
          this.comMyMenuService.deleteMyMenu(myMenuVo).subscribe(res => {
            if(res.resultCnt === 0){
              this.formUtil.toastrMessage('info', 'msg.00717', 'T_INFO');  // Le menu a été supprimé au Mes menus. !==MyMenu가 삭제되었습니다.==!
              this.regMyMenu = false; // 등록상태 표시
              this.comMyMenuService.selectListMyMenu(myMenuVo).subscribe(result => {
                this.comMyMenuService.myMenuList = result.resultList; // MyMenu 갱신
              });
            }
          });
        }
      }, 'msg.00004', 'L_CFRM');
    }else if(ArrayUtil.isNotEmpty(this.comMyMenuService.myMenuList) && this.comMyMenuService.myMenuList.length >= 10){ // 이미 10건이 등록된 경우
      this.formUtil.toastrMessage('warning', 'msg.00718', 'T_WARN'); // Vous avez dépassé le nombre maximal de menus au Mes menus. !==등록가능 갯수를 초과하였습니다.==!
    }else{
      this.comMyMenuService.insertMyMenu(myMenuVo).subscribe(res => {
        if(res.resultCnt > 0){
          this.formUtil.toastrMessage('info', 'msg.00716', 'T_INFO');  // Le menu a été ajouté au Mes menus. !==MyMenu로 등록되었습니다.==!
          this.regMyMenu = true; // 등록상태 표시
          this.comMyMenuService.selectListMyMenu(myMenuVo).subscribe(result => {
            this.comMyMenuService.myMenuList = result.resultList; // MyMenu 갱신
          });
        }
      });
    }
  }

  public click_impvOpin(){
    /*const url = this.route.url;
    const urlParam:Array<any> = StringUtil.getUrlParam(url);
    let scrnTp = '';
    if(ArrayUtil.isNotEmpty(urlParam)){
      if(urlParam[0].param === 'cagRqstTpCd'){
        scrnTp = urlParam[0].paramVal;
      }
    }*/
    const initParam = {
      scrnId: this.pageHeader.scrnId
      // scrnTp: scrnTp
    };
    let positionXY;
    const screenWidth = window.innerWidth;
    if(screenWidth < 1024){
      positionXY = {'x':10, 'y':50};
    }else{
      positionXY = {'x': (screenWidth - 900) / 2, 'y': 50};
    }
    this.cmmShareService.dragPopupSubj.next({
      show: true,
      popup: ComImpvOpinQpopupComponent,
      param: initParam,
      posXY: positionXY
    });
  }

  public click_Close(event: MouseEvent){
    this.isPageGuide = false;
  }

  public click_headerTitle(event: MouseEvent){
    if(ArrayUtil.isNotEmpty(this.pageHeader.pageGuide)){
      this.isPageGuide = true;
    }
  }

}
