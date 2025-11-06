import { CmmLangVo, DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
 * 통화코드 Vo
 *
 * jsj
 */
export class PotPtmtCurrCdVo extends DefaultVo {

  /** 통화코드 */
  public currCd: string;
  /** 통화코드(조회) */
  public searCurrCd: string;
  /** 통화명(조회) */
  public searCurrNm: string;
  /** 3자리숫자통화코드(조회) */
  public searDgt3NumCurrCd: string;
  /** 대표국가코드(조회) */
  public searRprsCntyCd: string;
  /** 국가코드 */
  public cntyCd: string;
  /** 국가명 */
  public cntyNm: string;
  /** 통화명 */
  public currNm: string;
  /** 3자리숫자통화코드 */
  public dgt3NumCurrCd: string;
  /** 통화기호 */
  public currSmbl: string;
  /** 대표국가코드 */
  public rprsCntyCd: string;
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
    this.currCd = '';
    this.cntyCd = '';
    this.cntyNm = '';

    this.searCurrCd = '';
    this.searCurrNm = '';
    this.searDgt3NumCurrCd = '';
    this.searRprsCntyCd = '';
    this.currNm = '';
    this.dgt3NumCurrCd = '';
    this.currSmbl = '';
    this.rprsCntyCd = '';
    this.frstRegstId = '';
    this.frstRgsrDttm = '';
    this.lastChprId = '';
    this.lastChgDttm = '';
    this.locale = '';

    this.langList = new Array<CmmLangVo>();
  }

  public searchValid = {
    searCurrCd: ValidUtil.maxLength(3),
    searCurrNm: ValidUtil.maxLength(50),
    searDgt3NumCurrCd: [ValidUtil.isNumber, ValidUtil.maxLength(3)],
    searRprsCntyCd: ValidUtil.maxLength(2)
  };

  public registerValid = {
    currCd: [ValidUtil.required, ValidUtil.minLength(3), ValidUtil.maxLength(3)],
    dgt3NumCurrCd: [ValidUtil.required, ValidUtil.isNumber, ValidUtil.minLength(3), ValidUtil.maxLength(3)],
    rprsCntyCd: [ValidUtil.minLength(2), ValidUtil.maxLength(2)],
    currSmbl: ValidUtil.maxLength(8)
  };
}
