import { DefaultVo } from 'cmm-lib';

/**
 *
 * !==환율 Vo==!
 *
 * Park HanJung
 */
export class ComFxrtVo extends DefaultVo {
  /** Date de l'enregistrement !==등록일자==! */
	public rgsrDt: string;
  /** N° de sequence !== 일련번호 ==! */
	public srno: string;
  /** Date du debut d'application  !== 적용개시일자 ==! */
  public aplyBgnDt: string;
  /** Date de fin de l'application !== 적용종료일자 ==! */
  public aplyEndDt: string;
  /** Code de devise !== 통화코드 ==! */
  public currCd: string;
  /** Code de devise !== 통화코드 ==! */
  public currNm: string;
  /** Code de pays représentatif !== 대표국가코드 ==! */
	public rprsCntyCd: string;
  /** Taux de change !== 환율 ==! */
  public fxrt: number;
  /** Date du debut d'application  !== 적용개시일자(조회) ==! */
  // public aplyBgnDtFrom: string;
  /** Date du debut d'application  !== 적용개시일자(조회) ==! */
  // public aplyBgnDtTo: string;
  
  /** Offre externe ON !== 외부제공여부 ==! */
  // public xtrnOfrYn: string;
  /** Offre externe ON !== 외부제공여부 ==! */
  // public xtrnOfrYnNm: string;
  /** Date et heure d'offre externe !== 외부제공일시 ==! */
  // public xtrnOfrDttm: string;
  /** ID de l'employe charge d'offre externe !== 외부제공직원ID ==! */
  // public xtrnOfrEmpId: string;
  /** ID d'approbation  !== 결재ID ==! */
  // public aprvId: string;
  /** Suppression ON !== 삭제여부 ==! */
  public delYn: string;
  /** ID du premier enregistrant  !== 최초등록자ID ==! */
  public frstRegstId: string;
  /** Date et heure de premier enregistrement !== 최초등록일시 ==! */
  public frstRgsrDttm: string;
  /** ID du modificateur final !== 최종변경자ID ==! */
  public lastChprId: string;
  /** Date et heure de modification finale !== 최종변경일시 ==! */
  public lastChgDttm: string;
  /** Durée d'application !== 적용기간 ==! */
  public aplyDt: string;
  /** locale !== locale ==! */
  public locale: string;

  constructor(){
    super();
    this.rgsrDt = '';
    this.srno = '';
    // this.aplyBgnDtFrom = '';
    // this.aplyBgnDtTo = '';
    this.aplyBgnDt = '';
    this.aplyEndDt = '';
    this.aplyDt = '';
    // this.xtrnOfrYn = '';
    // this.xtrnOfrYnNm = '';
    // this.xtrnOfrDttm = '';
    // this.xtrnOfrEmpId = '';
    this.currNm = '';
    this.currCd = '';
    this.rprsCntyCd = '';
    this.fxrt = 0;
    // this.aprvId = '';
    this.delYn = '';
    this.frstRegstId = '';
    this.frstRgsrDttm = '';
    this.lastChprId = '';
    this.lastChgDttm = '';
    this.locale = '';
  }
}
