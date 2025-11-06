/**
 * VO informations des rôles
 * !==권한정보 Vo==!
 *
 * KyouOhk Ahn
 */
export class RoleVo {
  /** N˚ matricule solde !==공무원번호==! */
  public pbsrNo: string;
  /** Code de l'organisme !==조직코드==! */
  public orgnCd: string;
  /** ID du rôle !==권한ID==! */
  public roleId: string;
  /** Gestion de l'organisme !==조직관리==! */
  public orgnMgmt: string;

  constructor(){
      this.pbsrNo = '';
      this.orgnCd = '';
      this.roleId = '';
      this.orgnMgmt = '';
  }
}
