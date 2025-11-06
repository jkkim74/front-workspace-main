import { Injectable } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';

import { CmmGatewayService, CmmLocaleService, FormUtil } from 'cmm-lib';
import { PotPwdchngVo } from '../model/pot-pwdchng-vo';

@Injectable({
  providedIn: 'root'
})
export class PotPwdchngService {
  private formUtil: FormUtil;

  constructor(
    public cmmGateway: CmmGatewayService,
    public toastr: ToastrService,
    public localeService: CmmLocaleService,
    public modalService: BsModalService
  ) { 
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  /**
   * 현재 비밀번호 조회
   */
  public selectPwdchng(serchVO: PotPwdchngVo){
    return this.cmmGateway.post('pot/mypt/mypage/selectPwdchng.do', serchVO);
  }

  /**
   * 비밀번호 수정
   */
  public updatePwdchng(paramVo: PotPwdchngVo){
    return this.cmmGateway.post('pot/mypt/mypage/updatePwdchng.do', paramVo);
  }

  /**
   * 비밀번호 유효성 체크
   */
  public businessValidation(pwdChngVo: PotPwdchngVo){
    // 입력된 신규비밀번호가 일치하지 않습니다.
    if(pwdChngVo.newPwd !== pwdChngVo.newPwdConf){
      this.formUtil.modalMessage('warning', 'msg.00097', 'T_CFRM_RSLT'); 
      pwdChngVo.newPwd = '';
      pwdChngVo.newPwdConf = '';
      return false;
    }

    // 비밀번호에 아이디가 포함되었습니다.
    if(pwdChngVo.newPwd.indexOf(pwdChngVo.userId) > -1){
      this.formUtil.modalMessage('warning', 'msg.00044', 'T_CFRM_RSLT'); 
      pwdChngVo.newPwd = '';
      pwdChngVo.newPwdConf = '';
      return false;
    }

    // 숫자, 대문자, 소문자, 특수문자 조합으로 8~15자리를 사용해야 합니다.
    if(pwdChngVo.newPwd && pwdChngVo.newPwd === pwdChngVo.newPwdConf){
      if(!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#\$%\^&\*]).{8,15}$/.test(pwdChngVo.newPwd)){
        this.formUtil.modalMessage('warning', 'msg.00041', 'T_CFRM_RSLT'); 
        pwdChngVo.newPwd = '';
        pwdChngVo.newPwdConf = '';
        return false;
      }
    }

    // 같은 문자를 4번 이상 사용하실 수 없습니다.
    if(/(\w)\1\1\1/.test(pwdChngVo.newPwd)){
      this.formUtil.modalMessage('warning', 'msg.00043', 'T_CFRM_RSLT'); 
      pwdChngVo.newPwd = '';
      pwdChngVo.newPwdConf = '';
      return false;
    }

    return true;
  }
}
