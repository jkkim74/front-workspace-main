/**
 * 인쇄물 발행 Vo
 */
export class CmmPrtmPblsVo {
  /** Numéro de problème !==발행번호==! */
  public pblsNo:string;
  /** Identifiant du rapport !==보고서ID==! */
  public rpdcId:string;
  /** Numéro de rapport !==신고번호==! */
  public dclrReffNo:string;
  /** Identifiant de l'émetteur !==발행자ID==! */
  public pblhId:string;
  /** Date de publication !==발행일시==! */
  public pblsDttm:string;
  /** Contenu de la publication !==발행내용==! */
  public pblsCn:string;
  /** Suppression ON !== 삭제여부 ==! */
  public delYn:string;
  /** ID du premier enregistrant  !== 최초등록자ID ==! */
  public frstRegstId:string;
  /** Date et heure de premier enregistrement !== 최초등록일시 ==! */
  public frstRgsrDttm:string;
  /** ID du modificateur final !== 최종변경자ID ==! */
  public lastChprId:string;
  /** Date et heure de modification finale !== 최종변경일시 ==! */
  public lastChgDttm:string;

  constructor(){
    this.pblsNo = '';
    this.rpdcId = '';
    this.dclrReffNo = '';
    this.pblhId = '';
    this.pblsDttm = '';
    this.pblsCn = '';
    this.delYn = '';
    this.frstRegstId = '';
    this.frstRgsrDttm = '';
    this.lastChprId = '';
    this.lastChgDttm = '';
  }
}
