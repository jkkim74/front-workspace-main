import { CmmLangVo, DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
 * 국가코드 Vo
 *
 * jsj
 */
export class PotPtmtCntyCdVo extends DefaultVo {
  /** 국가코드 */
  public cntyCd: string;
  /** 국가명 */
  public cntyNm: string;
  /** 등록결과명 */
  public resultNm: string;
  /** 3자리국가코드 */
  public dgt3CntyCd: string;
  /** 3자리숫자국가코드 */
  public dgt3NumCntyCd: string;
  /** 국가영어약어명 */
  public cntyEngAbrtNm: string;
  /** 그리드체크여부 */
  public chkSel: boolean;
  /** 최초체크 */
  public frstChk: string;
  /** inputCds */
  public inputCds: string;
  /** 국가코드(조회) */
  public searCntyCd: string;
  /** 국가명(조회) */
  public searCntyNm: string;
  /** 최초등록자ID */
  public frstRegstId: string;
  /** 최초등록일시 */
  public frstRgsrDttm: string;
  /** 최종변경자ID */
  public lastChprId: string;
  /** 최종변경일시 */
  public lastChgDttm: string;
  /** locale */
  public locale: string;

  /** 언어목록 */
  public langList: Array<CmmLangVo>;

  constructor(){
    super();
    this.cntyCd = '';
    this.langCd = '';
    this.cntyNm = '';
    this.resultNm = '';
    this.dgt3CntyCd = '';
    this.dgt3NumCntyCd = '';
    this.cntyEngAbrtNm = '';
    this.chkSel = false;
    this.frstChk = '';
    this.inputCds = '';
    this.locale = '';

    this.searCntyCd = '';
    this.searCntyNm = '';

    this.frstRegstId = '';
    this.frstRgsrDttm = '';
    this.lastChprId = '';
    this.lastChgDttm = '';

    this.langList = new Array<CmmLangVo>();
  }

  public searchValid = {
    searCntyCd: [ ValidUtil.minLength(2), ValidUtil.maxLength(2) ],
    searCntyNm: ValidUtil.maxLength(75)
  };

  public registerValid = {
    cntyCd: [ValidUtil.required, ValidUtil.minLength(2), ValidUtil.maxLength(2)],
    dgt3CntyCd: [ValidUtil.minLength(3), ValidUtil.maxLength(3)],
    dgt3NumCntyCd: [ValidUtil.maxLength(3)],
    cntyEngAbrtNm: ValidUtil.maxLength(75)
  };
}
