import { Component, OnInit, Output, EventEmitter, ViewChild, ViewEncapsulation } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';

import { CmmCodeService, CmmLocaleService } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { StringUtil } from 'cmm-lib';
import { LoginVo } from '../../model/LoginVo';
import { CmmLoginService } from '../../services/cmm-login.service';
import { CmmRecaptchaComponent } from 'cmm-lib';
import { HttpClient } from '@angular/common/http';
import { LocationStrategy } from '@angular/common';

declare var $: any;

/**
 * Ecran retrouver l'ID ou réinitialiser le mot de passe
 * !==ID를 찾거나 비밀번호를 초기화하는 화면==!
 */
@Component({
  selector: 'cmm-find-password',
  templateUrl: './cmm-find-password.component.html',
  styleUrls: ['./cmm-find-password.component.css'],
})
export class CmmFindPasswordComponent implements OnInit {

  public foundIdForm: FormGroup;
  public resetPwdForm: FormGroup;
  private apiUrl: string;
  public loginIdVo: LoginVo = new LoginVo();
  public loginPwdVo: LoginVo = new LoginVo();
  private formUtil: FormUtil;
  public chkLogin = false;
  public idFailCnt = 0;
  public pwdFailCnt = 0;
  public isHidden = true;
  public isPassed = 'false';
  public isHidden2 = true;
  public isPassed2 = 'false';
  public baseDomain = '';
  private _options = new Headers({ 'Content-Type': 'application/json' });

  
  @Output() logined: EventEmitter<any> = new EventEmitter();
  @Output() changeLoginMode = new EventEmitter<any>();

  @ViewChild('reCaptcha') captcha: CmmRecaptchaComponent;
  @ViewChild('reCaptcha2') captcha2: CmmRecaptchaComponent;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private location: LocationStrategy,
    private modalService: BsModalService,
    private cmmCodeService: CmmCodeService,
    public cmmLoginService: CmmLoginService,
    public http: HttpClient,
  ) {
    this.formUtil = new FormUtil(toastr, localeService, modalService);
    const angularBase = location.getBaseHref();
    this.apiUrl = angularBase;
    // const url = this.apiUrl.substring(0, 7);
    // console.log(url);
  }

  ngOnInit() {
    this.foundIdForm = this.formUtil.getFormGroup(this.loginIdVo, this.loginIdVo.findIdValid1);
    this.resetPwdForm = this.formUtil.getFormGroup(this.loginPwdVo, this.loginPwdVo.findPwdValid1);
    this.click_Reset();
    this.loginIdVo.reqType = 'mobile';
    this.loginPwdVo.reqType = 'mobile';
    this.baseDomain = this.cmmCodeService.getParam('P_NONGCALL_DOMAIN');
  }

  /**
   * Réinitialiser
   * !==Search Form Initialize : 초기화==!
   */
  public click_Reset() {
    this.reset_idInfo();
    this.reset_pwdInfo();

    this.captcha_reset();
  }

  /**
   * Réinitialiser les informations pour retrouver ID
   * !==ID info Initialize : ID찾기 정보 초기화==!
   */
  public reset_idInfo() {
    this.loginIdVo.id = '';
    this.loginIdVo.password = '';
    this.loginIdVo.name = '';
    this.loginIdVo.celPhFst = '010';
    this.loginIdVo.celPhMdl = '';
    this.loginIdVo.celPhLst = '';
    this.loginIdVo.eml = '';
  }

  /**
   * Réinitialiser les informations pour réinitialiser le mot de passe
   * !==Password info Initialize : Password 정보 초기화==!
   */
  public reset_pwdInfo() {
    this.loginPwdVo.id = '';
    this.loginPwdVo.password = '';
    this.loginPwdVo.celPhFst = '010';
    this.loginPwdVo.celPhMdl = '';
    this.loginPwdVo.celPhLst = '';
    this.loginPwdVo.name = '';
    this.loginPwdVo.eml = '';
  }

  /**
   * Réinitialiser le CAPTCHA
   * !==captcha Initialize : 보안문자 초기화==!
   */
  public captcha_reset() {
    setTimeout(() => {
      if (!this.isHidden) {
        this.captcha.reset();
      }
      if (!this.isHidden2) {
        this.captcha2.reset();
      }
    }, 100);
  }

  /**
   * Traitement de la réponse à CAPTCHA pour retrouver ID
   * !==ID 찾기 보안문자 처리==!
   */
  public resolved(captchaResponse: string) {
    console.log(`Resolved captcha with response ${captchaResponse}:`);
    this.isPassed = captchaResponse;
  }

  /**
   * Traitement de la réponse à CAPTCHA pour réinitialiser le Mot de passe
   * !==비밀번호 초기화 보안문자 처리==!
   */
  public resolved2(captchaResponse: string) {
    console.log(`Resolved captcha2 with response ${captchaResponse}:`);
    this.isPassed2 = captchaResponse;
  }

  /**
   * Événement changer mode de la connexion
   * !==Change Login Mode==!
   */
  public click_changeLoginMode(mode: string) {
    this.captcha_reset();
    this.changeLoginMode.emit(mode); // !==change event 적용==!
  }

  /**
   * Evénement clique sur le bouton 'Retrouver ID'
   * !==Find Id==!
   */
  public click_selectMyID() {
    if (this.idFailCnt >= 5) {
      // !==실패 횟수 5회 초과인 경우 보안문자 필수입력 메시지 호출==!
      if (this.isPassed === 'false') {
        const resultMsg = this.localeService.messageformat('msg.00095'); // Vérifiez les caractères sécurisés. !==보안문자를 확인하세요.==!
        this.formUtil.modalMessage('warning', resultMsg, 'T_CFRM_RSLT');
        return;
      }
    }

    this.loginIdVo.name = this.loginIdVo.name.trim();
    this.loginIdVo.eml = this.loginIdVo.eml.trim();
    let validResult = '';
    if (this.loginIdVo.reqType === 'mobile') {
      this.foundIdForm = this.formUtil.getFormGroup(this.loginIdVo, this.loginIdVo.findIdValid1);
      validResult = this.formUtil.formValidMessage(this.foundIdForm, this.loginIdVo);
    } else if (this.loginIdVo.reqType === 'email') {
      this.foundIdForm = this.formUtil.getFormGroup(this.loginIdVo, this.loginIdVo.findIdValid2);
      validResult = this.formUtil.formValidMessage(this.foundIdForm, this.loginIdVo);
    }
    if (validResult === 'true') {
      this.cmmLoginService.selectLoginId(this.loginIdVo).subscribe(res => {
        if (StringUtil.isNotEmpty(res.chkId)) {
          this.formUtil.modalMessage('info', '가입된 아이디: ' + res.chkId, '아이디찾기');
          this.click_Reset();
        } else {
          this.idFailCnt = this.idFailCnt + 1;
          const resultMsg = this.localeService.messageformat('msg.00093');  // Identifiant inexistant.  !==입력한 ID와 일치하는 정보가 없습니다.==!
          this.formUtil.modalMessage('warning', resultMsg, 'T_CFRM_RSLT');

          if (this.idFailCnt >= 5) {
            // !==5회이상 ID 찾기 실패 시 보안문자 보이도록 조치==!
            this.isHidden = false;
          }
          this.captcha_reset();
        }
      });
    } else {
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * Evénement clique sur le bouton 'Réinitialiser le mot de passe'
   * !==password 초기화==!
   */
  public click_initMyPassword() {
    if (this.pwdFailCnt >= 5) {
      // !==실패 횟수 5회 초과인 경우 보안문자 필수입력 메시지 호출==!
      if (this.isPassed2 === 'false') {
        const resultMsg = this.localeService.messageformat('msg.00095');  // Vérifiez les caractères sécurisés. !==보안문자를 확인하세요.==!
        this.formUtil.modalMessage('warning', resultMsg, 'T_CFRM_RSLT');
        return;
      }
    }

    this.loginPwdVo.id = this.loginPwdVo.id.trim();
    this.loginPwdVo.name = this.loginPwdVo.name.trim();
    this.loginPwdVo.eml = this.loginPwdVo.eml.trim();
    // const validResult = this.formUtil.formValidMessage(this.resetPwdForm, this.loginPwdVo);
    let validResult = '';
    if (this.loginPwdVo.reqType === 'mobile') {
      this.resetPwdForm = this.formUtil.getFormGroup(this.loginPwdVo, this.loginPwdVo.findPwdValid1);
      validResult = this.formUtil.formValidMessage(this.resetPwdForm, this.loginPwdVo);
    } else if (this.loginPwdVo.reqType === 'email') {
      this.resetPwdForm = this.formUtil.getFormGroup(this.loginPwdVo, this.loginPwdVo.findPwdValid2);
      validResult = this.formUtil.formValidMessage(this.resetPwdForm, this.loginPwdVo);
    }
    if (validResult === 'true') {
      this.cmmLoginService.updateResetPwd(this.loginPwdVo).subscribe(res => {
        if (StringUtil.isEmpty(res.rtnMsg)) {
          let resultMsg;
          resultMsg = this.localeService.messageformat('휴대폰번호로 임시비밀번호 발급되었습니다.');
          this.formUtil.modalMessage('info', resultMsg, 'T_CFRM_RSLT');



          
          // let paraJson;
          // paraJson = {
          //   "phone": this.loginPwdVo.celPhFst + '-' + this.loginPwdVo.celPhMdl + '-' + this.loginPwdVo.celPhLst,
          //   "text": "임시비밀번호는 " + res.pwd + " 입니다. 로그인후 비밀번호를 변경해주세요.",
          //   "type": 0
          // };
          // var memberData = new Object();
          // if (this.loginPwdVo.reqType === 'mobile') {
          //   // console.log(JSON.stringify(paraJson));
          //   let headers = new Headers();
          //   headers.append('Content-Type', 'application/json');

          //   // this.http.post('http://172.25.0.162:27830/api/sms/send', { "paraJson": this.utf8_to_b64(JSON.stringify(paraJson)) })
          //   // const endpoint = `https://${this.baseDomain}/nongcall/nongcall/api/detectionNB6T/monitoringDetail/pid`;
          //   const endpoint = `https://gb.go.kr/nongcall/nongcall/api/sms`;
          //   this.http.post(endpoint, { "paraJson": this.utf8_to_b64(JSON.stringify(paraJson)) })
          //     .subscribe((res: any[]) => {
          //       console.log(res);
          //       resultMsg = this.localeService.messageformat('휴대폰번호로 임시비밀번호 발급되었습니다.');
          //       // this.formUtil.modalMessage('info', '휴대폰번호로 임시비밀번호 발급되었습니다.', 'T_CFRM_RSLT');
          //     }, (err: any[]) => {
          //       resultMsg = this.localeService.messageformat('문자 전송에 실패하였습니다.');
          //       // this.formUtil.modalMessage('info', '문자 전송에 실패하였습니다.', 'T_CFRM_RSLT');
          //     });
          // } else if (this.loginPwdVo.reqType === 'email') {
          //   resultMsg = this.localeService.messageformat('msg.00096');  // Le mot de passe a été envoyé à votre adresse email.  !==메일로 비밀번호를 전송했습니다.==!
          // }
          // this.formUtil.modalMessage('info', resultMsg, 'T_CFRM_RSLT');
          this.click_Reset();
        } else {
          this.pwdFailCnt = this.pwdFailCnt + 1;
          if (res.rtnMsg === 'msg.00637') {
            const msg = this.localeService.messageformat('msg.00637', [this.localeService.translate('L_PWD_INTZ')]); // Réinitialiser le mot de passe !==비밀번호 초기화==!
            this.formUtil.modalMessage('warning', msg, 'T_CFRM_RSLT'); // L'e-mail {0} n'est pas envoyé.  !=={0} 메일 발송에 실패 하였습니다.==!
          } else if (res.rtnMsg === 'msg.03598') {
            const msg = this.localeService.messageformat('msg.03598'); // !==일치하는 정보가 존재하지 않습니다.==!
            this.formUtil.modalMessage('warning', msg, 'T_CFRM_RSLT');
          }

          if (this.pwdFailCnt >= 5) {
            // !==5회이상 패스워드 초기화 실패 시 보안문자 보이도록 조치==!
            this.isHidden2 = false;
          }
          this.captcha_reset();
        }
      });
    } else {
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }


  public click_initMyPassword_test() {
    if (this.pwdFailCnt >= 5) {
      // !==실패 횟수 5회 초과인 경우 보안문자 필수입력 메시지 호출==!
      if (this.isPassed2 === 'false') {
        const resultMsg = this.localeService.messageformat('msg.00095');  // Vérifiez les caractères sécurisés. !==보안문자를 확인하세요.==!
        this.formUtil.modalMessage('warning', resultMsg, 'T_CFRM_RSLT');
        return;
      }
    }

    this.loginPwdVo.id = this.loginPwdVo.id.trim();
    this.loginPwdVo.name = this.loginPwdVo.name.trim();
    this.loginPwdVo.eml = this.loginPwdVo.eml.trim();
    // const validResult = this.formUtil.formValidMessage(this.resetPwdForm, this.loginPwdVo);
    let validResult = '';
    if (this.loginPwdVo.reqType === 'mobile') {
      this.resetPwdForm = this.formUtil.getFormGroup(this.loginPwdVo, this.loginPwdVo.findPwdValid1);
      validResult = this.formUtil.formValidMessage(this.resetPwdForm, this.loginPwdVo);
    } else if (this.loginPwdVo.reqType === 'email') {
      this.resetPwdForm = this.formUtil.getFormGroup(this.loginPwdVo, this.loginPwdVo.findPwdValid2);
      validResult = this.formUtil.formValidMessage(this.resetPwdForm, this.loginPwdVo);
    }
    if (validResult === 'true') {
      this.cmmLoginService.updateResetPwd(this.loginPwdVo).subscribe(res => {
        if (StringUtil.isEmpty(res.rtnMsg)) {
          let resultMsg;
          let paraJson;
          paraJson = {
            "mobile": this.loginPwdVo.celPhFst + '-' + this.loginPwdVo.celPhMdl + '-' + this.loginPwdVo.celPhLst,
            "msg": "임시비밀번호는 " + res.pwd + " 입니다. 로그인후 비밀번호를 변경해주세요.",
            "type": 0
          };
          var memberData = new Object();
          if (this.loginPwdVo.reqType === 'mobile') {
            // console.log(JSON.stringify(paraJson));
            let headers = new Headers();
            headers.append('Content-Type', 'application/json');

            // this.http.post('http://172.25.0.162:27830/api/sms/send', { "paraJson": this.utf8_to_b64(JSON.stringify(paraJson)) })
            this.http.post('https://gb.go.kr/nongcall/nongcall/api/sms', { "paraJson": this.utf8_to_b64(JSON.stringify(paraJson)) })
              .subscribe((res: any[]) => {
                console.log(res);
                resultMsg = this.localeService.messageformat('휴대폰번호로 임시비밀번호 발급되었습니다.');
                // this.formUtil.modalMessage('info', '휴대폰번호로 임시비밀번호 발급되었습니다.', 'T_CFRM_RSLT');
              }, (err: any[]) => {
                resultMsg = this.localeService.messageformat('문자 전송에 실패하였습니다.');
                // this.formUtil.modalMessage('info', '문자 전송에 실패하였습니다.', 'T_CFRM_RSLT');
              });
          } else if (this.loginPwdVo.reqType === 'email') {
            resultMsg = this.localeService.messageformat('msg.00096');  // Le mot de passe a été envoyé à votre adresse email.  !==메일로 비밀번호를 전송했습니다.==!
          }
          this.formUtil.modalMessage('info', resultMsg, 'T_CFRM_RSLT');
          this.click_Reset();
        } else {
          this.pwdFailCnt = this.pwdFailCnt + 1;
          if (res.rtnMsg === 'msg.00637') {
            const msg = this.localeService.messageformat('msg.00637', [this.localeService.translate('L_PWD_INTZ')]); // Réinitialiser le mot de passe !==비밀번호 초기화==!
            this.formUtil.modalMessage('warning', msg, 'T_CFRM_RSLT'); // L'e-mail {0} n'est pas envoyé.  !=={0} 메일 발송에 실패 하였습니다.==!
          } else if (res.rtnMsg === 'msg.03598') {
            const msg = this.localeService.messageformat('msg.03598'); // !==일치하는 정보가 존재하지 않습니다.==!
            this.formUtil.modalMessage('warning', msg, 'T_CFRM_RSLT');
          }

          if (this.pwdFailCnt >= 5) {
            // !==5회이상 패스워드 초기화 실패 시 보안문자 보이도록 조치==!
            this.isHidden2 = false;
          }
          this.captcha_reset();
        }
      });
    } else {
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  public chgMethodId($evt) {
    const val = $evt.target.value;
    this.loginIdVo.reqType = val;
    if (val === 'email') {
      $('.way-mail').show();
      $('.way-tel').hide();
    } else if (val === 'mobile') {
      $('.way-mail').hide();
      $('.way-tel').show();
    }
  }

  public chgMethodPwd($evt) {
    const val = $evt.target.value;
    this.loginPwdVo.reqType = val;
    if (val === 'email') {
      $('.way-mail2').show();
      $('.way-tel2').hide();
    } else if (val === 'mobile') {
      $('.way-mail2').hide();
      $('.way-tel2').show();
    }
  }

  public utf8_to_b64(str) {
    return window.btoa(unescape(encodeURIComponent(str)));
  }

  public b64_to_utf8(str) {
    return decodeURIComponent(escape(window.atob(str)));
  }

}
