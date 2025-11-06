import { Injectable } from '@angular/core';
import { CmmGatewayService, CmmGatewayServiceArp } from 'cmm-lib';
import { CmmShareService } from 'cmm-lib';
import { LoginVo } from '../model/LoginVo';
import { LoginUserInfoVo } from '../model/login-user-info-vo';
import { ObjectUtil } from 'cmm-lib';

/**
 * Service de connexion
 * !==로그인 서비스==!
 *
 * KyouOhk Ahn
 */
@Injectable({
  providedIn: 'root'
})
export class CmmLoginService {

  /** Vérifier Connexion O/N !==로그인 여부==! */
  public isLogin = false;
  /** Consulter les informations de connexion  !==로그인 정보==! */
  public loginVo: LoginVo = new LoginVo();
  private _loginUserInfoVo: LoginUserInfoVo = new LoginUserInfoVo();

  // public chgSession = new Subject<any>();

  constructor(
    public cmmGateway: CmmGatewayServiceArp,
    public cmmShareService?: CmmShareService
  ) { }

  /**
   * Configurer une valeur actuelle du menu supérieur
   * !==current TopMenu setting==!
   */
  set loginUserInfoVo(vo: LoginUserInfoVo){
    if(!ObjectUtil.isEqual(vo, this._loginUserInfoVo)){
      this._loginUserInfoVo = vo;
      this.cmmShareService.chgSession.next(vo);
    }
  }

  /**
   * Charger une valeur actuelle du menu supérieur
   * !==current TopMenu getting==!
   */
  get loginUserInfoVo(){
    return this._loginUserInfoVo;
  }

  /**
   * Traitement 'se connecter'
   * !==로그인 처리==!
   */
  public actionLogin(loginVo: LoginVo){
    return this.cmmGateway.post('uat/uia/actionLoginArp_ex.do', loginVo);
  }
  

  /**
   * Traitement 'se déconnecter'
   * !==로그아웃 처리==!
   */
  public actionLogout(loginVo: LoginVo){
    return this.cmmGateway.post('security/logout/logoutArp.do', loginVo);
  }

  /**
   * Vérifier le statut de connexion et les rôles
   * !==Session Gard에서 라우팅시 로그인 상태 및 권한여부 체크==!
   */
  public checkLogin(){
    return this.cmmGateway.getNoSpin('security/login/loginChkArp_ex.do');
  }

  /**
   * Demander le changement des informations de session au serveur lors de la modification des informations personnelles et du changement de la langue
   * !==개인정보 변경 및 언어변경시 서버에 세션정보 변경을 요청==!
   */
  public changeLogin(loginVo: LoginVo){
    return this.cmmGateway.post('security/authentication/dicesChangeLoginArp_ex.do', loginVo);
  }

  /**
   * Rechercher ID
   * !==ID 찾기==!
   */
  public selectLoginId(loginVo: LoginVo){
    return this.cmmGateway.post('com/login/selectLoginIdArp_ex.do', loginVo);
  }

  /**
   * Réinitialiser le mot de passe
   * !==Password 초기화==!
   */
  public updateResetPwd(loginVo: LoginVo){
    return this.cmmGateway.post('com/login/updateResetPwdArp_ex.do', loginVo);
  }

  /**
   * Vérifier le mot de passe
   * !==비밀번호 확인==!
   */
  public confirmPwdChk(searchVo: LoginUserInfoVo){
    return this.cmmGateway.post('com/login/confirmPwdChkArp.do', searchVo);
  }
}
