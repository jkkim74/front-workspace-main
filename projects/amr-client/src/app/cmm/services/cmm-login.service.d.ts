import { CmmGatewayService } from 'cmm-lib';
import { CmmShareService } from 'cmm-lib';
import { LoginVo } from '../model/LoginVo';
import { LoginUserInfoVo } from '../model/login-user-info-vo';
import * as i0 from "@angular/core";
/**
 * Service de connexion
 * !==로그인 서비스==!
 *
 * KyouOhk Ahn
 */
export declare class CmmLoginService {
    cmmGateway: CmmGatewayService;
    cmmShareService?: CmmShareService | undefined;
    /** Vérifier Connexion O/N !==로그인 여부==! */
    isLogin: boolean;
    /** Consulter les informations de connexion  !==로그인 정보==! */
    loginVo: LoginVo;
    private _loginUserInfoVo;
    constructor(cmmGateway: CmmGatewayService, cmmShareService?: CmmShareService | undefined);
    /**
     * Configurer une valeur actuelle du menu supérieur
     * !==current TopMenu setting==!
     */
    set loginUserInfoVo(vo: LoginUserInfoVo);
    /**
     * Charger une valeur actuelle du menu supérieur
     * !==current TopMenu getting==!
     */
    get loginUserInfoVo(): LoginUserInfoVo;
    /**
     * Traitement 'se connecter'
     * !==로그인 처리==!
     */
    actionLogin(loginVo: LoginVo): import("rxjs").Observable<any>;
    /**
     * Traitement 'se déconnecter'
     * !==로그아웃 처리==!
     */
    actionLogout(loginVo: LoginVo): import("rxjs").Observable<any>;
    /**
     * Vérifier le statut de connexion et les rôles
     * !==Session Gard에서 라우팅시 로그인 상태 및 권한여부 체크==!
     */
    checkLogin(): import("rxjs").Observable<any>;
    /**
     * Demander le changement des informations de session au serveur lors de la modification des informations personnelles et du changement de la langue
     * !==개인정보 변경 및 언어변경시 서버에 세션정보 변경을 요청==!
     */
    changeLogin(loginVo: LoginVo): import("rxjs").Observable<any>;
    /**
     * Rechercher ID
     * !==ID 찾기==!
     */
    selectLoginId(loginVo: LoginVo): import("rxjs").Observable<any>;
    /**
     * Réinitialiser le mot de passe
     * !==Password 초기화==!
     */
    updateResetPwd(loginVo: LoginVo): import("rxjs").Observable<any>;
    /**
     * Vérifier le mot de passe
     * !==비밀번호 확인==!
     */
    confirmPwdChk(searchVo: LoginUserInfoVo): import("rxjs").Observable<any>;
    static ɵfac: i0.ɵɵFactoryDeclaration<CmmLoginService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<CmmLoginService>;
}
