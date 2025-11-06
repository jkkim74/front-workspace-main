import { CmmUploadInf } from 'cmm-lib';
import { DefaultVo } from 'cmm-lib';

/**
 * Avis d'amélioration
 * !==개선의견==!
 *
 * Jeong SeungJin
 */
export class ComImpvOpinVo extends DefaultVo {

  /** N° de série d'avis d'amélioration !== 개선의견일련번호 ==! */
  public impvOpinSrno:string;
  /** Code de classification des programmes d'appli !== 응용분류코드 ==! */
  public appClsfCd:string;
  /** Code de commentaire d'amélioration !== 개선의견구분코드 ==! */
  public impvOpinTpCd:string;
  /** Titre de l'avis d'amélioration !== 개선의견제목 ==! */
  public impvOpinTtle:string;
  /** Contenu de l'avis d'amélioration !== 개선의견내용 ==! */
  public impvOpinCn:string;
  /** ID de l'auteur !== 작성자ID ==! */
  public mdpnId:string;
  /** Date de saisie !== 작성일자 ==! */
  public makeDttm:string;
  /** Nombre de vues !== 조회건수 ==! */
  public inqtCnt:number;
  /** ID de la pièce jointe !== 첨부파일ID ==! */
  public atchFileId:string;
  /** Code de statut de traitement !== 처리상태코드 ==! */
  public prcsSttsCd:string;
  /** Nombre de réponses !== 답변개수 ==! */
  public answCnt:number;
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
  /** Date et heure de modification finale !== 첨부파일 ==! */
  public fileList: CmmUploadInf[];

  constructor(){
    super();

    this.impvOpinSrno = '';
    this.appClsfCd = '';
    this.impvOpinTpCd = '';
    this.impvOpinTtle = '';
    this.impvOpinCn = '';
    this.mdpnId = '';
    this.makeDttm = '';
    this.inqtCnt = 0;
    this.atchFileId = '';
    this.prcsSttsCd = '';
    this.answCnt = 0;
    this.delYn = '';
    this.frstRegstId = '';
    this.frstRgsrDttm = '';
    this.lastChprId = '';
    this.lastChgDttm = '';
    this.fileList = [];
  }
}
