import { ValidUtil } from 'cmm-lib';
/**
 * Vo Connexion
 * !==로그인 Vo==!
 *
 * KyouOhk Ahn
 */
export declare class LoginVo {
    /** Identifiant !==ID==! */
    id: string;
    /** Nom !==이름==! */
    name: string;
    /** N˚ carte d'identité !==주민등록번호==! */
    inhbRgsrNo: string;
    /** Date de naissance !==생년월일==! */
    brdy: string;
    /** E-mail !==이메일==! */
    eml: string;
    /** Mot de passe !==비밀번호==! */
    password: string;
    /** Type d'utilisateur !==사용자구분 : IPT, EPT, ECG : 별도 코드 없이 로그인 구분으로 사용==! */
    userSe: string;
    /** ID service !==조직ID : 최초 로그인시에 Top메뉴에 따른 Left메뉴를 조회하는 용도 => topMenuId==! */
    orgnztId: string;
    /** Code de l'organisme !==조직코드==! */
    orgnCd: string;
    /** Nom de l'organisme !==조직명==! */
    orgnNm: string;
    /** ID propre !==고유ID==! */
    uniqId: string;
    /** URL !==URL==! */
    url: string;
    /** IP utilisateurs !==사용자IP==! */
    ip: string;
    /** DN authentification GPKI !==GPKI인증 DN==! */
    dn: string;
    /** Information du pack des langues !==언어팩 정보==! */
    locale: string;
    /** Vérifier la sauvegarde de l'ID !==ID저장 체크 : localstorage==! */
    isSaved: string;
    /** Cocher la connexion lors du routage !==routing시에 로그인 체크 interval : cmm-session-gard==! */
    lastCheckLoggedInMoment: any;
    /** N° de série de menu !==메뉴일련번호 : top메뉴의 시작번호==! */
    menuSrno: string;
    rentlOffCd: string;
    /** ID de l'administrateur !==관리자ID==! */
    mngrId: string;
    /** Mot de passe de l'administrateur !==관리자Password==! */
    mngrPwd: string;
    /** Connexion O/N par administrateur !==관리자로그인여부==! */
    mngrLgnYn: string;
    loginComment: String;
    constructor();
    loginValid: {
        id: typeof ValidUtil.required;
        password: typeof ValidUtil.required;
    };
    findIdValid: {
        name: typeof ValidUtil.required;
        eml: typeof ValidUtil.required;
    };
    findPwdValid: {
        id: typeof ValidUtil.required;
        name: typeof ValidUtil.required;
        eml: typeof ValidUtil.required;
    };
    mngrLoginValid: {};
}
