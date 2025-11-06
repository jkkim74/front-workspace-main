/**
 * 결재 인터페이스
 *
 * Jeong SeungJin
 */
export interface OgaAprvInf {
  /** ID de l'approbation !==결재ID==! */
  aprvId: any;
  /** Statut d'approbation !==결재처리상태코드==! */
  aprvPrcsSttsCd: any;
  /** N˚ de référence de l''approbation !==결재참조번호(신고서번호)==! */
  aprvReffNo: any;
  /** Code de type de travail !==업무분류코드(COM_0022)==! */
  bsopClsfCd: any;
  /** Code de catégorie de tâches d'approbation  !==결재업무구분코드(COM_0005)==! */
  aprvBsopTpCd: any;
  /** Nom du SVC à traiter postérieurement !==후처리할 SVC명==! */
  aprvDtlScrnUrl: any;
  /** Méthode à appeler lors du chargement de l'écran détaillé !==화면 loading시 호출될 메소드==! */
  selectAfCall(): void;
}
