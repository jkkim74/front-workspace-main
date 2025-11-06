import { Component, OnInit, ElementRef, AfterViewInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';

import { ObjectUtil } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { PageHeaderVo } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';

import { LoginUserInfoVo } from '../../../../cmm/model/login-user-info-vo';
import { CmmLoginService } from '../../../../cmm/services/cmm-login.service';
import { PotPwdchngVo } from '../model/pot-pwdchng-vo';
import { PotPwdchngService } from '../service/pot-pwdchng.service';

/**
 * 로그인계정 비밀번호 수정 화면
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'pot-mypt0101004',
  templateUrl: './pot-mypt0101004.component.html',
  styleUrls: ['./pot-mypt0101004.component.css']
})
export class PotMypt0101004Component extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  public formUtil: FormUtil;

  public pwdChngVo: PotPwdchngVo = new PotPwdchngVo();
  public pwdChngForm: FormGroup;
  
  public loginUserInfoVo: LoginUserInfoVo;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmLoginService: CmmLoginService,
    private potPwdchngService: PotPwdchngService,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.loginUserInfoVo = this.cmmLoginService.loginUserInfoVo;
    this.formUtil = new FormUtil(toastr, localeService, modalService);
   }

  ngOnInit() {
    this.pageHeader.title = 'T_PWD_ATR';  // 비밀번호수정
    this.pageHeader.scrnId = this.scrnId;

    this.pwdChngForm = this.formUtil.getFormGroup(this.pwdChngVo, this.pwdChngVo.inputValid);
  }

  ngAfterViewInit(): void {
    this.potPwdchngService_selectPwdchng();
  }

  /**
   * 로그인한 사용자의 비밀번호 변경을 위한 기초 데이터 조회
   */
  public potPwdchngService_selectPwdchng(){
    this.pwdChngVo.userId = this.loginUserInfoVo.userId;
    this.potPwdchngService.selectPwdchng(this.pwdChngVo).subscribe(res => {
      if(ObjectUtil.isNotEmpty(res.resultVo.userId)) {
        this.pwdChngVo = res.resultVo;
      }
    });
  }

  /**
   * 비밀번호 변경 처리
   */
  public click_Update(){
    const validResult = this.formUtil.formValidMessage(this.pwdChngForm, this.pwdChngVo);
    if(validResult !== 'true'){
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
      return;
    }
    if(this.potPwdchngService.businessValidation(this.pwdChngVo)){
      this.potPwdchngService.updatePwdchng(this.pwdChngVo).subscribe(res => {
        if(res.resultNm){
          this.formUtil.modalMessage('warning', res.resultNm, 'T_CFRM_RSLT');
        }else{
          this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO'); // 수정이 완료되었습니다.
          this.potPwdchngService_selectPwdchng();
        }
      });
    }
  }
  
}
