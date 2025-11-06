import { DefaultVo } from 'cmm-lib';

/**
 * Répondre aux commentaires
 * !== 개선의견답변 ==!
 *
 * Jeong SeungJin
 */
export class ComImpvOpinAnswVo extends DefaultVo {
  /** N° de série d'avis d'amélioration !== 개선의견일련번호 ==! */
  public impvOpinSrno:string;
  /** N° de série de réponse !== 답변일련번호 ==! */
  public answSrno:string;
  /** Répondre au contenu !== 답변내용 ==! */
  public answCn:string;
  /** ID de la réponse !== 답변자ID ==! */
  public anpnId:string;
  /** Date de réponse !== 답변일자 ==! */
  public answDttm:string;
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
    super();

    this.impvOpinSrno = '';
    this.answSrno = '';
    this.answCn = '';
    this.anpnId = '';
    this.answDttm = '';
    this.delYn = '';
    this.frstRegstId = '';
    this.frstRgsrDttm = '';
    this.lastChprId = '';
    this.lastChgDttm = '';
  }
}
