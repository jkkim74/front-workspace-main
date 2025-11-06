import { Component, OnInit, ElementRef, OnDestroy } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';
import { BsModalRef } from 'ngx-bootstrap/modal';

import { FormUtil } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { LoginUserInfoVo } from '../../../cmm/model/login-user-info-vo';
import { CmmLoginService } from '../../../cmm/services/cmm-login.service';

/**
 * 비빌번호 확인 팝업
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'oga-pwd-chk-popup',
  templateUrl: './oga-pwd-chk-popup.component.html',
  styleUrls: ['./oga-pwd-chk-popup.component.css']
})
export class OgaPwdChkPopupComponent implements OnInit, OnDestroy {
  public title = 'T_PWD_CFRM'; // 비밀번호확인
  public scrnId = '';
  public formUtil: FormUtil;

  public pwdCfrmVo: LoginUserInfoVo = new LoginUserInfoVo();
  public pwdCfrmForm: FormGroup;

  public loginUserInfoVo: LoginUserInfoVo;

  public outputParam: any;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmLoginService: CmmLoginService,
    public bsModalRef: BsModalRef,
    public elRef: ElementRef
  ) {
    this.loginUserInfoVo = this.cmmLoginService.loginUserInfoVo;
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.scrnId = this.elRef.nativeElement.tagName.toUpperCase();
    this.pwdCfrmForm = this.formUtil.getFormGroup(this.pwdCfrmVo, this.pwdCfrmVo.pwdCfrmValid);
  }

  ngOnDestroy(){
    if(this.bsModalRef.content){
      this.bsModalRef.content.closePopup = this.scrnId;
    }
  }

  /**
   * 비밀번호 확인
   */
  public click_Confirm(event: MouseEvent){
    const validResult = this.formUtil.formValidMessage(this.pwdCfrmForm, this.pwdCfrmVo);

    if(validResult === 'true'){
      this.pwdCfrmVo.userId = this.loginUserInfoVo.userId;
      this.cmmLoginService.confirmPwdChk(this.pwdCfrmVo).subscribe(res => {
        if(res.rsltData === 'msg.00186'){
          this.formUtil.modalMessage('warning', 'msg.00186', 'T_CFRM_RSLT'); // 현재 비밀번호가 일치하지 않습니다.
          this.pwdCfrmVo.pwd = '';
          return;
        }else{
          this.outputParam = res.rsltData;
          this.bsModalRef.content.confirm = true;
          this.bsModalRef.content.outputParam = this.outputParam;
          this.bsModalRef.content.closePopup = this.scrnId;
          this.bsModalRef.hide();
        }
      });
    }else{
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * 모달창을 닫는다.
   */
  public click_Close(event: MouseEvent){
    this.bsModalRef.hide();
  }
}
