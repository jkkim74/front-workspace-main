import { Component, OnInit, Output, EventEmitter, HostListener, ChangeDetectorRef } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { BsModalService } from 'ngx-bootstrap/modal';

import { CmmLocaleService, LocalStorageUtil, LocaleConstants } from 'cmm-lib';
import { ArrayUtil } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { StringUtil } from 'cmm-lib';
import { ObjectUtil } from 'cmm-lib';
import { LoginVo } from '../../model/LoginVo';
import { LoginUserInfoVo } from '../../model/login-user-info-vo';
import { ItemInf } from 'cmm-lib';
import { CmmLoginService } from '../../services/cmm-login.service';
import { CmmShareService } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
import { Subscription } from 'rxjs';
import { Router } from '@angular/router';
// import { ControlSidebarComponent } from '../control-sidebar/control-sidebar.component';
import { TopAreaComponent } from '../top-area/top-area.component';

/**
 * Ecran connexion
 * !==로그인 화면==!
 */
@Component({
  selector: 'cmm-login',
  templateUrl: './cmm-login.component.html',
  styleUrls: ['./cmm-login.component.css']
})
export class CmmLoginComponent implements OnInit {
  /** !==로그인 화면 전환==! */
  public loginMode = 'LOGIN'; // LOGIN, FIND, REGIST

  public loginForm: FormGroup;
  public loginVo: LoginVo = new LoginVo();
  public loginUserInfoVo: LoginUserInfoVo = new LoginUserInfoVo();
  public mngrLoginForm: FormGroup;
  public mngrLgnVo: LoginVo = new LoginVo();
  private formUtil: FormUtil;
  public chkLogin = false;
  public popupRef: BsModalRef;
  @Output() logined: EventEmitter<any> = new EventEmitter();
  @Output() sessioned: EventEmitter<any> = new EventEmitter();

  public langList: Array<any> = [
    {langCd: 'ko-KR', langNm: '한국어'}
  ];
  public currentLangNm = 'Français';

  public adminLgnYn = 'N';

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    public cmmLoginService: CmmLoginService,
    private cmmShareService: CmmShareService,
    private cmmCodeService: CmmCodeService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {
    this.formUtil = new FormUtil(toastr, localeService, modalService);
    this.cmmLoginService.checkLogin().subscribe(res => {
      // console.log("checkLogin");
      // console.log(res);
      if (ObjectUtil.hasNoValue(res) || ObjectUtil.hasNoValue(res.loginVo)) {
        this.loginVo = new LoginVo();
      } else {
        this.loginVo = res.loginVo;
        this.loginUserInfoVo = res.loginUserInfoVo;
      }

      if (StringUtil.isNotBlank(this.loginVo.id)) {
        this.chkLogin = true;
      } else {
        this.chkLogin = false;
      }
      this.cmmLoginService.isLogin = this.chkLogin;
      this.cmmLoginService.loginVo = this.loginVo;
      this.cmmLoginService.loginUserInfoVo = this.loginUserInfoVo;

      if (this.chkLogin) { // 기 로그인 상태인 경우
        if (this.cmmLoginService.loginVo.memberTypeCd == 'MTP002') {
          this.router.navigate(['/arp/dlvry-out']);
        } else {
          this.router.navigate(['/']);
        }
      } else {
      }
    });
  }

  ngOnInit() {
    const selectedLang = ArrayUtil.findBy(this.langList, 'langCd', LocaleConstants.locale);
    this.currentLangNm = selectedLang.langNm;

    this.loginForm = this.formUtil.getFormGroup(this.loginVo, this.loginVo.loginValid);

    this.cmmShareService.logoutSubj.subscribe(e=>{
      this.cmmCodeService.codeList.clear();
      this.click_Reset();
      this.cdr.detectChanges();
    });
    this.cmmShareService.chgSession.subscribe(e=>{
      const selectedLang2 = ArrayUtil.findBy(this.langList, 'langCd', LocaleConstants.locale);
      this.currentLangNm = selectedLang2.langNm;
    });
    this.click_Reset();
    this.cmmCodeService.resetParam(); // 파라메터 로딩
  }

  /**
   * Réinitialiser
   * !==초기화==!
   */
  public click_Reset(){
    this.loginVo.id = '';
    this.loginVo.password = '';

    if(StringUtil.isNotBlank(localStorage.getItem('YCGARP_SAVE_ID'))){
      this.loginVo.isSaved = 'Y';
      this.loginVo.id = localStorage.getItem('YCGARP_SAVE_ID');
    }

    this.adminLgnYn = 'N';
  }

  /**
   * Procéder à la connexion
   * !==Login : 로그인처리==!
   */
  public loginAction() {
    if(StringUtil.isNotBlank(this.loginVo.id) && this.loginVo.isSaved === 'Y'){
      localStorage.setItem('YCGARP_SAVE_ID', this.loginVo.id);
    }
    const validResult = this.loginValidation(this.loginVo);
    if(validResult === 'true'){ // !==Form Validation 결과 이상이 없는 경우==!
      this.loginVo.dn = 'login';
      this.loginVo.userSe = 'ARP';
      this.loginVo.mngrLgnYn = 'N';
      this.loginVo.locale = LocaleConstants.locale;
      LocalStorageUtil.saveCookie('langCd', LocaleConstants.locale);
      this.cmmLoginService.actionLogin(this.loginVo).subscribe(res => {
        if(ObjectUtil.hasNoValue(res) || ObjectUtil.hasNoValue(res.loginVo)){
          this.chkLogin = false;
          this.loginVo = new LoginVo();
          this.loginUserInfoVo = new LoginUserInfoVo();
        }else{
          this.loginVo = res.loginVo;
          this.loginUserInfoVo = res.loginUserInfoVo;
          if(StringUtil.isNotBlank(this.loginVo.id)){
            this.chkLogin = true;
          }else{
            this.chkLogin = false;
          }
        }
        this.cmmLoginService.isLogin = this.chkLogin;
        this.cmmLoginService.loginVo = this.loginVo;
        this.cmmLoginService.loginUserInfoVo = this.loginUserInfoVo;

        if(this.chkLogin){ // !==로그인이 성공한 경우==!
          // 로그인시 동일아이디로 이전 로그인 사실이 확인된 경우 메세지 안내처리
          if(res.loginVo.loginComment === 'msg.02419'){
            const resultMsg = this.localeService.messageformat('msg.02419');
            this.toastr.warning(resultMsg, this.localeService.translate('T_WARN')); // 해당 사용자ID로 이미 접속한 정보가 존재합니다. 이는 정상적으로 로그아웃 하지 않았을 경우 발생 할 수 있습니다. 이전 접속 정보를 종료했습니다.
          }
          this.logined.emit(this.loginVo); // !==logined event 적용==!
          this.sessioned.emit(this.loginUserInfoVo);
          this.cmmShareService.addLog('login', 'Login success.');
          this.router.navigate(['/']);
          location.href = location.href;
        }else{
          this.cdr.detectChanges();
          if(ObjectUtil.hasNoValue(res) || ObjectUtil.hasNoValue(res.errCode)){
            const resultMsg = this.localeService.messageformat('msg.00082'); // Votre identifiant ou votre mot de passe n'est pas valide. !==로그인 ID 또는 비밀번호가 유효하지 않습니다.==!
            this.formUtil.modalMessage('warning', resultMsg, 'T_CFRM_RSLT');
          }else{
            if(res.errCode === 'msg.00082'){
              const resultMsg = this.localeService.messageformat('msg.00082'); // Votre identifiant ou votre mot de passe n'est pas valide. !==로그인 ID 또는 비밀번호가 유효하지 않습니다.==!
              this.formUtil.modalMessage('warning', resultMsg, 'T_CFRM_RSLT');
            }else if(res.errCode === 'msg.00083'){
              const resultMsg = this.localeService.messageformat('msg.00083');  // Votre compte est bloqué.  !==로그인 계정이 잠겼습니다.==!
              this.formUtil.modalMessage('warning', resultMsg, 'T_CFRM_RSLT');
            }else if(res.errCode === 'msg.00874'){
              const resultMsg = this.localeService.messageformat('msg.00874');  // Vous ne disposez pas d'habilitation à accéder. !==접근 권한이 없습니다.==!
              this.formUtil.modalMessage('warning', resultMsg, 'T_CFRM_RSLT');
            }else if(res.errCode === 'msg.00921'){
              /* L’utilisateur dispose de 5 essais. En cas d’échec au terme des 5 échecs, le compte sera bloqué.
               * Si vous avez oublié votre mot de passe, veuillez le réinitialiser.
               * !==로그인 시도 5회 실패 시 로그인 계정이 잡깁니다. 비밀번호를 잊은 경우, 비밀번호 초기화로 신규 비밀번호를 발급 받으세요.==!
               */
              const resultMsg = this.localeService.messageformat('msg.00921');
              this.formUtil.modalMessage('warning', resultMsg, 'T_CFRM_RSLT');
            }
          }
          this.cmmShareService.addLog('login', 'Login fail.');
        }
      });
    }else{ // !==이상이 있는 경우==!
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * Vérifier la validité
   * !==Login Validation==!
   */
  public loginValidation(loginVo:LoginVo, gbn?:string){
    let validResult = 'true';
    if(StringUtil.isNotEmpty(gbn) && gbn === 'Y'){
      if(StringUtil.isBlank(loginVo.id)){
        validResult = this.localeService.messageformat('msg.00265', [this.localeService.translate('L_ID')]);  // Identifiant est un champ obligatoire. !==ID는 필수 입력사항 입니다.==!
      }else if(StringUtil.isBlank(loginVo.mngrId)){
        validResult = this.localeService.messageformat('msg.00265', [this.localeService.translate('L_MNGR_ID')]); // ID de l'administrateur est un champ obligatoire. !==관리자ID는 필수 입력사항 입니다.==!
      }else if(StringUtil.isBlank(loginVo.mngrPwd)){
        validResult = this.localeService.messageformat('msg.00265', [this.localeService.translate('L_MNGR_PWD')]); // Mot de passe de l'administrateur est un champ obligatoire. !==관리자비밀번호는 필수 입력사항 입니다.==!
      }

      if(StringUtil.isNotBlank(loginVo.mngrId)){
        if(!/^[A-Za-z]*$/.test(loginVo.mngrId)){
          validResult = this.localeService.messageformat('msg.01585'); // Ceci n'est pas un compte l'administrateur. !==관리자 계정이 아닙니다.==!
        }
      }
      return validResult;
    }else{
      if(StringUtil.isBlank(loginVo.id)){
        validResult = this.localeService.messageformat('msg.00265', [this.localeService.translate('L_ID')]);  // Identifiant est un champ obligatoire. !==ID은 필수 입력사항 입니다.==!
      }else if(StringUtil.isBlank(loginVo.password)){
        validResult = this.localeService.messageformat('msg.00265', [this.localeService.translate('L_PWD')]); // Mot de passe est un champ obligatoire. !==비밀번호은 필수 입력사항 입니다.==!
      }
      return validResult;
    }
  }

  /**
   * Événement changer mode de la connexion
   * !==Change Login Mode==!
   */
  public click_changeLoginMode(mode: string){
    this.adminLgnYn = 'N';
    this.loginMode = mode;
  }

  /**
   * Événement cocher sauvegarder ID
   * !==Save ID check==!
   */
  public change_checkVal() {
    if (this.loginVo.isSaved === 'Y') {
      if (StringUtil.isBlank(localStorage.getItem('YCGARP_SAVE_ID')) && StringUtil.isNotBlank(this.loginVo.id)) {
        localStorage.setItem('YCGARP_SAVE_ID', this.loginVo.id);
      }
    } else {
      localStorage.removeItem('YCGARP_SAVE_ID');
    }
  }
}
