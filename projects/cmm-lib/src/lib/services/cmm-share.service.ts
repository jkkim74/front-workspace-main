import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
import { LocalStorageUtil } from '../utils/LocalStorageUtil';
import { ArrayUtil } from '../utils/ArrayUtil';
import { DateUtil } from '../utils/DateUtil';

/**
 * @description
 * 포함 관계(상,하위)가 아닌 컴포넌트들에서 각 컴포넌트에 CmmShareService를 주입하여 컴포넌트에서 발생한 이벤트를
 *
 * 읽어서 완료되는 시점에 처리할 로직이 있는 경우에 사용함.
 *
 * Jeong SeungJin
 */
@Injectable({
  providedIn: 'root'
})
export class CmmShareService {
  /** topArea size change event */
  public cmmNavWidth = new Subject<any>();

  /** window size change event */
  public cmmWinSize = new Subject<any>();

  /** login event */
  public chgSession = new Subject<any>();

  /** logout event */
  public logoutSubj = new Subject<any>();

  /** quickPopup change event */
  public dragPopupSubj = new Subject<{show: boolean, popup: any, param?: any, posXY?: any}>();

  /** mainView count change event : not use */
  public mainCntSubj = new Subject<any>();

  /** Browser size change event : mobile, window */
  public cmmChgWindowMobile = new Subject<{type: string, topMenuList: any}>();

  /** TopArea sidebar toggle event */
  public sidebarToggleSubj = new Subject<any>();

  /** TopArea controlSidebar toggle event */
  public controlSidebarToggleSubj = new Subject<any>();

  /** language change event for a certificate of authentication */
  public chgLangSubj = new Subject<any>();

  /** TopArea navigationBar popup event */
  public navPopup = new Subject<any>();

  /** logList */
  public logList: Array<any> = [];

  /** touchDrag: mobile */
  public touchDragMobile = new Subject<any>();

  /** error event */
  public cmmErrorEvent = new Subject<any>();

  constructor() {
    if(LocalStorageUtil.checkStorage('log')){
      this.logList = LocalStorageUtil.loadLocal('logList');
      if(ArrayUtil.isEmpty(this.logList)){
        this.logList = [];
      }
    }
  }

  /**
   * cmmSessionGard(route) : url routing
   * cmmErrorHandler(error) : error, session timeout
   * cmmNavbar(login) : logout
   * cmmLogin(login) : login success / fail
   * cmmGateway(request) : server request
   */
  public addLog(logTp: string, logData: string){
    /* ControlSidebar를 미사용하면서 로그처리도 주석처리함 */
    const logTime = DateUtil.getDateTime('24s');
    this.logList.push({time: logTime, type: logTp, log: logData});
    if(this.logList.length > 100){
      this.logList.shift();
    }
    return logTime;
  }

}
