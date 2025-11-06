import { ErrorHandler, Injectable, Injector, isDevMode} from '@angular/core';
import { Router } from '@angular/router';
import { BsModalService } from 'ngx-bootstrap/modal';
import { BsModalRef } from 'ngx-bootstrap/modal';

import { CmmLocaleService, ObjectUtil } from 'cmm-lib';
import { CmmErrorPopupComponent } from 'cmm-lib';
import { CmmSpinnerService } from 'cmm-lib';
import { CmmLoginService } from './cmm-login.service';
import { CmmShareService } from 'cmm-lib';
import { CmmModalMessageComponent } from 'cmm-lib';

@Injectable({
  providedIn: 'root'
})
export class CmmErrorHandler implements ErrorHandler {
  public modalRef: BsModalRef;
  private modalService: BsModalService;
  private cmmShareService = <CmmShareService>this.injector.get(CmmShareService);
  
  constructor(
    private injector: Injector,
    private spinner: CmmSpinnerService,
    public localeService: CmmLocaleService
  ) { 
    this.cmmShareService.cmmErrorEvent.subscribe(error => {this.handleError(error)});
  }

  public handleError(error) {
    if(isDevMode()){
      console.error(error);
      if(error.dicesStackTraces){
        console.log(error.dicesStackTraces);
      }
    }

    this.modalService = <BsModalService>this.injector.get(BsModalService);
    const message = error.dicesAjaxMessage || error.message || error.toString();

    if(error.rejection){    // 추후 시간날 때 에러 유형별 처리가 필요할 듯..
      error = error.rejection;
    }

    try{
      let dicesStackTraces = '';
      if(error.dicesStackTraces && isDevMode()){
        dicesStackTraces = error.dicesStackTraces;
      }
      if(ObjectUtil.hasValue(error.status)){
        const errStatus: string = error.status;
        let title = '';
        let msg = '';
        if (error.status === 901) { // CMM_DICES_VALIDATION_ERR
          const validError = JSON.parse(error.dicesAjaxMessage);
          let resultMsg = '';
          for(let i = 0; i<validError.length; i++){
            const ve = validError[i];
            resultMsg += ve.msg + '<br/>';
          }
          msg = resultMsg;
        }else if (error.status === 902) {
          title = 'CMM_DICES_BIZ_ERR [' + errStatus + ']';
          msg = error.dicesAjaxMessage;
        }else if (error.status === 903) {
          title = 'CMM_EGOV_BIZ_ERR [' + errStatus + ']';
          msg = message;
        }else if (error.status === 904) {
          title = 'CMM_DATA_ACCESS_ERR [' + errStatus + ']';
          msg = message;
        }else if (error.status === 905) {
          title = 'CMM_TRANSACTION_FAILED_ERR [' + errStatus + ']';
          msg = message;
        }else if (error.status === 906) {
          title = 'CMM_COMN_FW_ERR [' + errStatus + ']';
          msg = message;
        }else if (error.status === 907 || error.status === 401) {
          this.doLogout();
          return;
        }else if (error.status === 908) { // warning modal
          title = 'CMM_DICES_BIZ_ERR [' + errStatus + ']';
          msg = error.dicesAjaxMessage;
        }else if (error.status === 500) {
          title = '오류'
          msg = this.localeService.messageformat(error.code);
        }else{
          title = '오류'
          msg = this.localeService.messageformat(error.code);
        }

        if (error.status === 908) {
          this.openWarnModal(error.status, msg);
        }else{
          this.openModal(error.status, title, msg, dicesStackTraces);
        }
      }else{
        if(error.message==='DOLOGOUT'){
          this.spinner.errorStop();
          this.doLogout();
        }else{
          this.openModal('000', '오류', message, dicesStackTraces);
          this.spinner.errorStop();
        }
      }
    }catch(e){
      this.spinner.errorStop();
    }

  }

  private doLogout(){
    const router = <Router>this.injector.get(Router);
    const cmmLoginService = <CmmLoginService>this.injector.get(CmmLoginService);
    cmmLoginService.isLogin = false;
    cmmLoginService.loginVo = null;
    this.cmmShareService.logoutSubj.next('doLogout');
    this.cmmShareService.addLog('error', 'Session out');
    router.navigate(['/']);
  }

  public openModal(status, title, msg, dicesStackTraces) {
    const initialState = {
      title: title,
      message: msg,
      stackTraces: '' // dicesStackTraces
    };
    if(status === 901 || status === 902){
      initialState.stackTraces = ''; // biz error
    }else if(status === 904){
      initialState.message = 'msg.00089'; // data access error
    }else{
      if(!isDevMode()){
        initialState.title = 'T_ERR';
        initialState.message = 'msg.00018'; // other server error
      }
    }
    this.cmmShareService.addLog('error', msg + ':' + dicesStackTraces);
    this.modalRef = this.modalService.show(CmmErrorPopupComponent, {initialState});
  }

  public openWarnModal(status: string, modalMessage: string){
    const initParam = {
      modalStatus : 'warning',
      modalSize : 'modal-lg',
      title : 'T_WARN',
      message : modalMessage
    };
    this.modalRef = this.modalService.show(CmmModalMessageComponent, {class: 'modal-lg', initialState: initParam});
  }

}
