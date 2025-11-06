import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
import { CmmGatewayService } from 'cmm-lib';
import { ComMyMenuVo } from '../model/com-my-menu-vo';

/**
 * Mon menu
 * !==My Menu==!
 *
 * Jeong SeungJin
 */
@Injectable({
  providedIn: 'root'
})
export class ComMyMenuService {

  /** MyMenu List */
  private _myMenuList: Array<any>;
  /** 로그인후 TopMenu 로딩에 대한 이벤트 처리 */
  public loadMyMenu = new Subject<any>();

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * MyMenu getting
   */
  get myMenuList(){
    return this._myMenuList;
  }

  /**
   * MyMenu List setting
   */
  set myMenuList(myMenu:Array<any>){
    this.loadMyMenu.next(myMenu);
    this._myMenuList = myMenu;
  }

  /**
   * Voir la liste de MyMenu.
   * !==MyMenu목록을 조회한다.==!
   */
  public selectListMyMenu(searchVo: ComMyMenuVo){
    return this.cmmGateway.post('com/etc/selectListMyMenu.do', searchVo);
  }

  /**
   * Voir Mon menu compte.
   * !==MyMenu개수를 조회한다.==!
   */
  public selectMyMenuCnt(searchVo: ComMyMenuVo){
    return this.cmmGateway.post('com/etc/selectMyMenuCnt.do', searchVo);
  }

  /**
   * Enregistrez mon menu.
   * !==My menu를 등록한다.==!
   */
  public insertMyMenu(paramVo: ComMyMenuVo){
    return this.cmmGateway.post('com/etc/insertMyMenu.do', paramVo);
  }

  /**
   * Supprimer mon menu
   * !==My menu를 삭제한다.==!
   */
  public deleteMyMenu(paramVo: ComMyMenuVo){
    return this.cmmGateway.post('com/etc/deleteMyMenu.do', paramVo);
  }

}
