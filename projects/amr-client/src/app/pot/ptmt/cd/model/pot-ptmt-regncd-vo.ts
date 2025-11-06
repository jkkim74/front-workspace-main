import { CmmLangVo, DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
 * 지역코드 Vo
 *
 * jsj
 */
export class PotPtmtRegnCdVo extends DefaultVo {
  /** 지역명 */
  public regnNm: string;

  /** 지역코드 */
  public regnCd: string;

  /** 지역유형코드명 */
  public regnTpNm: string;

  /** 지역유형코드 */
  public regnTpCd: string;

  /** 국가명 */
  public cntyNm: string;

  /** 국가코드 */
  public cntyCd: string;

  /** 언어명 */
  public langNm: string;

  /** 삭제여부 */
  public delYn: string;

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

    this.regnNm = '';
    this.regnCd = '';
    this.regnTpNm = '';
    this.regnTpCd = '';
    this.cntyNm = '';
    this.cntyCd = '';
    this.langNm = '';
    this.langCd = '';
    this.delYn = '';
    this.frstRegstId = '';
    this.frstRgsrDttm = '';
    this.lastChprId = '';
    this.lastChgDttm = '';
    this.locale = '';

    this.langList = new Array<CmmLangVo>();
  }

  public searchValid = {
    regnTpCd: [ValidUtil.required, ValidUtil.maxLength(2)],
    cntyCd: [ValidUtil.required, ValidUtil.maxLength(2)],
    regnCd: ValidUtil.maxLength(5),
    regnNm: ValidUtil.maxLength(200)
  };

  public registerValid = {
    regnCd: [ValidUtil.required, ValidUtil.maxLength(5)],
    regnNm: ValidUtil.maxLength(200),
    regnTpCd: [ValidUtil.required, ValidUtil.maxLength(2)],
    cntyCd: [ValidUtil.required, ValidUtil.maxLength(2)]
  };
}
