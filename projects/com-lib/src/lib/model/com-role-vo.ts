import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

export class ComRoleVo extends DefaultVo {

  /** ID du rôle !==역할ID(조회)==! */
  public searRoleId: string;
  /** Code du système de classification des programmes d'application  !==응용분류코드(조회)==! */
  public searAppClsfCd: string;
  /** Code de type de travail !==업무분류코드(조회)==! */
  public searBsopClsfCd: string;
  /** Code de type du rôle !==역할유형코드(조회)==! */
  public searRolePtCd: string;
  /** Nom du rôle !==역할명(조회)==! */
  public searRoleNm: string;
  /** Description (Consulter) !==역할설명(조회)==! */
  public searRoleDesc: string;

  /** ID du rôle !==역할ID==! */
  public roleId: string;
  /** Code du système de classification des programmes d'application  !==응용분류코드==! */
  public appClsfCd: string;
  /** Code de type de travail !==업무분류코드==! */
  public bsopClsfCd: string;
  /** Nom du rôle !==역할명==! */
  public roleNm: string;
  /** Code de type du rôle !==역할유형코드==! */
  public rolePtCd: string;
  /** Description !==역할설명==! */
  public roleDesc: string;
  /** Utilisé (O/N) !==사용여부==! */
  public useYn: string;
  
  /** Nom de la colonne !==컬럼명==! */
  public colNm: string;
  /** N° série de l'historique des modifications !==변경이력일련번호==! */
  public chgHistSrno: string;
  /** ID du rôle(Origianl) !==역할ID(원본)==! */
  public orgRoleId: string;
  /** Catégorie de système portail(Origianl) !==응용분류코드(원본)==! */
  public orgAppClsfCd: string;
  /** Categ. service(Origianl) !==업무분류코드(원본)==! */
  public orgBsopClsfCd: string;
  /** Nom du rôle(Origianl) !==역할명(원본)==! */
  public orgRoleNm: string;
  /** Type de rôle (Origianl) !==역할유형코드(원본)==! */
  public orgRolePtCd: string;
  /** Description (Origianl) !==역할설명(원본)==! */
  public orgRoleDesc: string;
  /** Avant la modif. !==변경전내용==! */
  public bfchCn: string;
  /** Après la modif. !==변경후내용==! */
  public afchCn: string;

  /** Supprimé O/N !==삭제여부==! */
  public delYn: string;
  /** ID du premier enregistrant  !==최초등록자ID==! */
  public frstRegstId: string;
  /** Date et heure de premier enregistrement !==최초등록일시==! */
  public frstRgsrDttm: string;
  /** ID du modificateur final !==최종변경자ID==! */
  public lastChprId: string;
  /** Date et heure de modification finale !==최종변경일시==! */
  public lastChgDttm: string;

  /** Code de type d'activité de l'entreprise !==업체신고유형코드==! */
  public coDclrTpCd: string;
  /** Code de type d'organisme !==기관유형코드==! */
  public ittTpCd: string;
  /** Catégorie d'activité !==역할업무구분코드==! */
  public roleBsopTpCd: string;
  /** Catégorie de poste !==역할사용자구분코드==! */
  public roleUserTpCd: string;
  /** ID du rôle !==역할ID==! */
  public pbsrNos: string[];
  /** Code du système de classification des programmes d'application  !==응용분류코드==! */
  public appClsfCds: string[];
  /** readOnlyYn */
  public readOnlyYn: boolean;

  constructor(){
    super();

    this.searRoleId = '';
    this.searAppClsfCd = '';
    this.searBsopClsfCd = '';
    this.searRolePtCd = '';
    this.searRoleNm = '';
    this.searRoleDesc = '';
    this.roleId = '';
    this.orgRoleId = '';
    this.appClsfCd = '';
    this.bsopClsfCd = '';
    this.roleNm = '';
    this.rolePtCd = '';
    this.roleDesc = '';
    this.useYn = '';
    this.delYn = '';
    this.colNm = '';
    this.chgHistSrno = '';
    this.bfchCn = '';
    this.afchCn = '';
    this.orgAppClsfCd = '';
    this.orgBsopClsfCd = '';
    this.orgRoleNm = '';
    this.orgRolePtCd = '';
    this.orgRoleDesc = '';
    this.frstRgsrDttm = '';
    this.frstRegstId = '';
    this.lastChgDttm = '';
    this.lastChprId = '';
    this.coDclrTpCd = '';
    this.ittTpCd = '';
    this.roleBsopTpCd = '';
    this.roleUserTpCd = '';
    this.pbsrNos = [];
    this.appClsfCds = [];
    this.readOnlyYn = false;
  }

  public searchValid = {
    searRoleId: ValidUtil.maxLength(30),
    searRoleNm: ValidUtil.maxLength(75),
  };
}
