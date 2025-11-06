import { CmmLangVo, DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
 * 공통코드 Vo
 *
 * jsj
 */
export class PotPtmtComnCdVo extends DefaultVo {

  /** 공통코드 */
  public comnCd: string;
  /** 공통코드명 */
  public comnCdNm: string;
  /** 코드유효값 */
  public cdVdval: string;
  /** 코드유효값명 */
  public cdVdvalNm: string;
  /** 업무분류코드 */
  public bsopClsfCd: string;
  /** 업무분류코드명 */
  public bsopClsfCdNm: string;
  /** 상위공통코드 */
  public uprComnCd: string;
  /** 상위공통코드 */
  public uprComnCdNm: string;
  /** 코드설명 */
  public cdDesc: string;
  /** 외부제공여부 */
  public xtrnOfrYn: string;
  /** 사용여부 */
  public useYn: string;
  /** 사용여부명 */
  public useYnNm: string;
  /** 공통코드(조회) */
  public searComnCd: string;
  /** 공통코드명(조회) */
  public searComnCdNm: string;
  /** 코드유효값(조회) */
  public searCdVdval: string;
  /** 코드유효값명(조회) */
  public searCdVdvalNm: string;
  /** 언어코드명 */
  public langNm: string;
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

    // 조회 조건 및 항목
    this.comnCd = '';
    this.comnCdNm = '';
    this.cdVdval = '';
    this.cdVdvalNm = '';
    this.bsopClsfCd = '';
    this.bsopClsfCdNm = '';
    this.uprComnCd = '';
    this.uprComnCdNm = '';
    this.cdDesc = '';
    this.xtrnOfrYn = '';
    this.useYn = '';
    this.useYnNm = '';
    this.searComnCd = '';
    this.searComnCdNm = '';
    this.searCdVdval = '';
    this.searCdVdvalNm = '';
    this.langNm = '';
    this.langCd = '';
    this.frstRegstId = '';
    this.frstRgsrDttm = '';
    this.lastChprId = '';
    this.lastChgDttm = '';
    this.locale = '';

    this.langList = new Array<CmmLangVo>();
  }

  public searchValid = {
    searComnCd: ValidUtil.maxLength(8),
    searComnCdNm: ValidUtil.maxLength(100),
    searCdVdval: ValidUtil.maxLength(20),
    searCdVdvalNm: ValidUtil.maxLength(100)
  };

  public registerValid = {
    bsopClsfCd: [ValidUtil.required],
    comnCd: [ValidUtil.minLength(8), ValidUtil.maxLength(8)],
    cdDesc: ValidUtil.maxLength(1000),
    uprComnCd: ValidUtil.maxLength(8),
    xtrnOfrYn:[ValidUtil.required, ValidUtil.minLength(1), ValidUtil.maxLength(1)],
    useYn: [ValidUtil.required, ValidUtil.minLength(1), ValidUtil.maxLength(1)]
  };
}
