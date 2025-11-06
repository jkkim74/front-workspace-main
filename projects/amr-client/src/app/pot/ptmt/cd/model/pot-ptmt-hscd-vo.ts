import { CmmLangVo, DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
 * HS코드 Vo
 *
 * 민명기
 */
export class PotPtmtHsCdVo extends DefaultVo {
  /** HS코드 */
  public hsCd:string;
  /** HS적용시작일자 */
  public hsAplyStrtDt:string;
  /** HS적용종료일자 */
  public hsAplyEndDt:string;
  /** HS분류코드 */
  public hsClsfCd:string;
  /** 상위HS코드 */
  public uprHsCd:string;
  /** 상위HS적용시작일자 */
  public uprHsAplyStrtDt:string;
  /** HS설명 */
  public hsDesc:string;
  /** 수량단위1코드 */
  public qtyUt1Cd:string;
  /** 수량단위2코드 */
  public qtyUt2Cd:string;
  /** 수량단위3코드 */
  public qtyUt3Cd:string;
  /** 브랜드명기재여부 */
  public brndNmWrteYn:string;
  /** 성분기재여부 */
  public ingrWrteYn:string;
  /** 시장가격코드 */
  public mrktPrcCd:string;
  /** 감가상각율 */
  public dprcRt:string;
  /** 최종여부 */
  public lastYn:string;
  /** 삭제여부 */
  public delYn:string 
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
  /** 기준일자 (조회) */
  public basedDt: string;
  

  /** 언어목록 */
  public langList: Array<CmmLangVo>;

  constructor(){
    super();
    this.hsCd = '';
    this.hsAplyStrtDt = '';
    this.hsAplyEndDt = '';
    this.hsClsfCd = '';
    this.uprHsCd = '';
    this.uprHsAplyStrtDt = '';
    this.hsDesc = '';
    this.qtyUt1Cd = '';
    this.qtyUt2Cd = '';
    this.qtyUt3Cd = '';
    this.brndNmWrteYn = '';
    this.ingrWrteYn = '';
    this.mrktPrcCd = '';
    this.dprcRt = '';
    this.lastYn = '';
    this.delYn = '';    
    this.basedDt = '';
    
    this.locale = '';   

    this.frstRegstId = '';
    this.frstRgsrDttm = '';
    this.lastChprId = '';
    this.lastChgDttm = '';

    this.langList = new Array<CmmLangVo>();
  }

  public searchValid = {
    
  };

  public inputValid = {
    hsCd: [ValidUtil.required, ValidUtil.hsCd],
    hsAplyStrtDt: [ValidUtil.required, ValidUtil.maxLength(10), ValidUtil.isDate],
    hsAplyEndDt: [ValidUtil.required, ValidUtil.maxLength(10), ValidUtil.isDate],
    hsClsfCd: [ValidUtil.required, ValidUtil.maxLength(2)],
    uprHsCd: [ValidUtil.required, ValidUtil.maxLength(18)],
    uprHsAplyStrtDt: [ValidUtil.required, ValidUtil.maxLength(10), ValidUtil.isDate],
    //hsDesc: [ValidUtil.required, ValidUtil.maxLength(512)],
    qtyUt1Cd: ValidUtil.maxLength(3),
    qtyUt2Cd: ValidUtil.maxLength(3),
    qtyUt3Cd: ValidUtil.maxLength(3),
    brndNmWrteYn: ValidUtil.maxLength(1),
    ingrWrteYn: ValidUtil.maxLength(1),
    mrktPrcCd: ValidUtil.maxLength(17),
    dprcRt: ValidUtil.maxLength(17),
    lastYn: ValidUtil.maxLength(1),
    delYn: ValidUtil.maxLength(1),
  };
}
