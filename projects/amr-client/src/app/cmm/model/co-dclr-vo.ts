/**
 * VO Informations des entreprises autorisées
 * !==업체신고정보 Vo==!
 *
 * KyouOhk Ahn
 */
export class CoDclrVo {
  /** ID d'utilisateur !==사용자ID==! */
  public userId: string;
  /** NIU !==사업자등록번호==! */
  public tin: string;
  /** Nom de l'entreprise !==업체명==! */
  public coNm: string;
  /** Code d'activité de l'entreprise !==업체신고코드==! */
  public coDclrCd: string;
  /** Code de catégorie d'entreprise !==업체신고구분코드==! */
  public coDclrTpCd: string;
  /** Code de transporteur !==운송사코드==! */
  public carrCd: string;

  constructor(){
      this.userId = '';
      this.tin = '';
      this.coNm = '';
      this.coDclrCd = '';
      this.coDclrTpCd = '';
      this.carrCd = '';
  }
}
