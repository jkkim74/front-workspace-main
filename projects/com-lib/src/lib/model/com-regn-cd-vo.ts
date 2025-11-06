import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

export class ComRegnCdVo extends DefaultVo {
  /** !== 지역코드 ==! */
  public regnCd: string;
  /** !== 지역명 ==! */
  public regnNm: string;
  /** !== 지역유형코드 ==! */
  public regnTpCd: string;
  /** !== 지역유형코드 ==! */
  public regnTpNm: string;
  /** !== 국가코드 ==! */
  public cntyCd: string;
  /** !== 국가코드 ==! */
  public cntyNm: string;
  /** !== 제외국가코드 ==! */
  public exCntyCd: string;

  /** !== 체크박스 ==!*/
  public chkSel: boolean;
  /** !== 최초여부 ==!*/
  public frstChk: string;
  /** inputCds */
  public inputCds: string;
  /** readOnlyYn */
  public readOnlyYn: boolean;
  
  /** !== 지역유형코드 ==! */
  public searRegnTpCd: string;
  /** !== 국가코드 ==! */
  public searCntyCd: string;
  /** !== 언어코드 ==! */
  // public langCd: string;
  /** !== 언어코드 ==! */
  // public langNm: string;
  /** locale */
  public locale: string;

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

  constructor(){
    super();

    this.regnNm = '';
    this.regnCd = '';
    this.regnTpNm = '';
    this.regnTpCd = '';
    this.cntyNm = '';
    this.cntyCd = '';
    this.exCntyCd = '';
    // this.langNm = '';
    // this.langCd = '';
    this.frstChk = 'on';
    this.chkSel = false;
    this.inputCds = '';
    this.readOnlyYn = false;
    this.delYn = '';
    this.frstRegstId = '';
    this.frstRgsrDttm = '';
    this.lastChprId = '';
    this.lastChgDttm = '';
    this.locale = '';
    this.searRegnTpCd = '';
    this.searCntyCd = '';
  }

  public searchValid = {
    searCntyCd: [ValidUtil.required, ValidUtil.maxLength(2)],
    searRegnTpCd: [ValidUtil.required, ValidUtil.maxLength(2)],
    regnCd: ValidUtil.maxLength(5),
    regnNm: ValidUtil.maxLength(200)
  };
}
