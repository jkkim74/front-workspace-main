import { CmmLangVo, DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
 * 공통코드상세 Vo
 *
 * jsj
 */
export class PotPtmtComnCdDetlVo extends DefaultVo {

  /** 공통코드 */
  public comnCd: string;
  /** 코드유효값 */
  public cdVdval: string;
  /** 코드유효값명 */
  public cdVdvalNm: string;
  /** 상위공통코드 */
  public uprComnCd: string;
  /** 상위코드유효값 */
  public uprCdVdval: string;
  /** 유효시작일자 */
  public valdStrtDt: string;
  /** 유효종료일자 */
  public valdEndDt: string;
  /** 정렬순서 */
  public sortOrdr: string;
  /** 사용여부 */
  public useYn: string;
  /** (상세 )공통코드 */
  public detlComnCd: string;
  /** (상세 )코드유효값 */
  public detlCdVdval: string;
  /** (상세 )상위공통코드 */
  public detlUprComnCd: string;
  /** (상세 )상위코드유효값 */
  public detlUprCdVdval: string;
  /** (상세 )상위코드유효값 */
  public detlUprCdVdvalNm: string;
  /** (상세 )유효시작일자 */
  public detlValdStrtDt: string;
  /** (상세 )유효종료일자 */
  public detlValdEndDt: string;
  /** (상세 )정렬순서 */
  public detlSortOrdr: string;
  /** (상세 )정렬순서 */
  public orgDetlSortOrdr: string;
  /** 코드유효값(원본) */
  public orgCdVdval: string;
  /** 사용자정의유효값1 */
  public userDefnVdval1: string;
  /** 사용자정의유효값2 */
  public userDefnVdval2: string;
  /** 사용자정의유효값3 */
  public userDefnVdval3: string;
  /** 사용여부 */
  public detlUseYn: string;
  /** 사용여부 */
  public detlUseYnNm: string;
  /** 최초등록자ID */
  public frstRegstId: string;
  /** 최초등록일시 */
  public frstRgsrDttm: string;
  /** 최종변경자ID */
  public lastChprId: string;
  /** 최종변경일시 */
  public lastChgDttm: string;

  /** 언어목록 */
  public langList: Array<CmmLangVo>;

  constructor(){
    super();

    this.comnCd = '';
    this.cdVdval = '';
    this.uprComnCd = '';
    this.uprCdVdval = '';
    this.valdStrtDt = '';
    this.valdEndDt = '';
    this.sortOrdr = '';
    this.useYn = '';
    this.cdVdvalNm = '';
    this.detlComnCd = '';
    this.detlCdVdval = '';
    this.detlUprComnCd = '';
    this.detlUprCdVdval = '';
    this.detlUprCdVdvalNm = '';
    this.detlValdStrtDt = '';
    this.detlValdEndDt = '';
    this.detlSortOrdr = '';
    this.orgDetlSortOrdr = '';
    this.orgCdVdval = '';
    this.userDefnVdval1 = '';
    this.userDefnVdval2 = '';
    this.userDefnVdval3 = '';
    this.detlUseYn = '';
    this.detlUseYnNm = '';
    this.frstRegstId = '';
    this.frstRgsrDttm = '';
    this.lastChprId = '';
    this.lastChgDttm = '';

    this.langList = new Array<CmmLangVo>();
  }

  public registerValid = {
    detlCdVdval: [ValidUtil.required, ValidUtil.maxLength(20)],
    detlUprCdVdval: ValidUtil.maxLength(20),
    detlSortOrdr : [ValidUtil.maxLength(10), ValidUtil.isNumber],
    userDefnVdval1 : [ValidUtil.byteMax(100)],
    userDefnVdval2 : [ValidUtil.byteMax(100)],
    userDefnVdval3 : [ValidUtil.byteMax(100)],
    detlUseYn: [ValidUtil.required, ValidUtil.minLength(1), ValidUtil.maxLength(1)]
  };
}
