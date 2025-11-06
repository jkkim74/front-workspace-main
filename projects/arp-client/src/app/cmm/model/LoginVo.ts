import { ValidUtil } from 'cmm-lib';

/**
 * Vo Connexion
 * !==로그인 Vo==!
 *
 * KyouOhk Ahn
 */
export class LoginVo {
  /** Identifiant !==ID==! */
  public id: string;
  /** Nom !==이름==! */
  public name: string;
  /** N˚ carte d'identité !==주민등록번호==! */
  public inhbRgsrNo: string;
  /** Date de naissance !==생년월일==! */
  public brdy: string;
  /** E-mail !==이메일==! */
  public eml: string;
  /** Mot de passe !==비밀번호==! */
  public password: string;
  /** Type d'utilisateur !==사용자구분 : IPT, EPT, ECG : 별도 코드 없이 로그인 구분으로 사용==! */
  public userSe: string;
  /** ID service !==조직ID : 최초 로그인시에 Top메뉴에 따른 Left메뉴를 조회하는 용도 => topMenuId==! */
  public orgnztId: string;
  /** Code de l'organisme !==조직코드==! */
  public orgnCd: string;
  /** Nom de l'organisme !==조직명==! */
  public orgnNm: string;
  /** ID propre !==고유ID==! */
  public uniqId: string;
  /** URL !==URL==! */
  public url: string;
  /** IP utilisateurs !==사용자IP==! */
  public ip: string;
  /** DN authentification GPKI !==GPKI인증 DN==! */
  public dn: string;
  /** Information du pack des langues !==언어팩 정보==! */
  public locale: string;
  /** Vérifier la sauvegarde de l'ID !==ID저장 체크 : localstorage==! */
  public isSaved: string;
  /** Cocher la connexion lors du routage !==routing시에 로그인 체크 interval : cmm-session-gard==! */
  public lastCheckLoggedInMoment: any;
  /** N° de série de menu !==메뉴일련번호 : top메뉴의 시작번호==! */
  public menuSrno: string;

  public celPhFst: string;
  public celPhMdl: string;
  public celPhLst: string;

  public ycgNo: number;


  public memberTypeCd: string;
  public dlvryAgent: number;

  /** ID de l'administrateur !==관리자ID==! */
  public mngrId: string;
  /** Mot de passe de l'administrateur !==관리자Password==! */
  public mngrPwd: string;
  /** Connexion O/N par administrateur !==관리자로그인여부==! */
  public mngrLgnYn: string;
  public loginComment: String;
  public reqType: String;

  constructor(){
    this.id = '';
    this.name = '';
    this.ycgNo = 0;
    this.inhbRgsrNo = '';
    this.brdy = '';
    this.eml = '';
    this.password = '';
    this.userSe = '';
    this.orgnztId = '';
    this.orgnCd = '';
    this.orgnNm = '';
    this.uniqId = '';
    this.url = '';
    this.ip = '';
    this.dn = '';
    this.locale = '';
    this.isSaved = 'N';
    this.lastCheckLoggedInMoment = null;
    this.menuSrno = '';
    this.mngrId = '';
    this.mngrPwd = '';
    this.mngrLgnYn = 'N';
    this.loginComment = '';
    this.reqType = '';
    this.celPhFst = '';
    this.celPhMdl = '';
    this.celPhLst = '';

    this.memberTypeCd = '';
    this.dlvryAgent = 0;
  }

  public loginValid = {
    id : ValidUtil.required,
    password : ValidUtil.required
  };

  public findIdValid1 = {
    name : ValidUtil.required,
    celPhFst  : ValidUtil.required,
    celPhMdl  : ValidUtil.required,
    celPhLst  : ValidUtil.required
  };

  public findIdValid2 = {
    name : ValidUtil.required,
    eml : ValidUtil.required
  };

  public findPwdValid1 = {
    name: ValidUtil.required,
    id : ValidUtil.required,
    celPhFst  : ValidUtil.required,
    celPhMdl  : ValidUtil.required,
    celPhLst  : ValidUtil.required
  };

  public findPwdValid2 = {
    name: ValidUtil.required,
    id: ValidUtil.required,
    eml : ValidUtil.required
  };
}
