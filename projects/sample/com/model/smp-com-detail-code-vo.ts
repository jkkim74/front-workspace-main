import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

export class SmpComDetailCodeVo extends DefaultVo {

  /** 코드 */
  // public code: string;
  /** 코드설명 */
  // public codeDc: string;
  /** 사용여부 */
  // public useAt: string;
  /** 등록일시 */
  // public frstRegistPnttm: string;
  /** 등록자 */
  // public frstRegisterId: string;
  /** 변경일시 */
  // public lastUpdtPnttm: string;
  /** 변경자 */
  // public lastUpdusrId: string;
  /** 상위코드명 */
  // public uprComnNm: string;
  /** 상위코드 */
  // public uprComnCd: string;
  /** 상위코드유효값 */
  // public uprCdVdval: string;
  /** 유효시작일자 (시작)*/
  // public valdStrtDtFrom: string;
  /** 유효시작일자 (종료)*/
  // public valdStrtDtTo: string;
  /** 유효시작일자 */
  // public valdStrtDt: string;
  /** 유효종료일자 (시작)*/
  // public valdEndDtFrom: string;
  /** 유효종료일자 (종료)*/
  // public valdEndDtTo: string;
  /** 유효종료일자 */
  // public valdEndDt: string;
  /** 정렬순서 */
  // public sortOrdr: string;
  /** 삭제여부 */
  // public delYn: string;
  /** 최초등록자ID */
  // public frstRegstId: string;
  /** 최초등록일시 (시작) */
  // public frstRgsrDttmFrom: string;
  /** 최초등록일시 (종료) */
  // public frstRgsrDttmTo: string;
  /** 최초등록일시 */
  // public frstRgsrDttm: string;
  /** 최종변경자ID */
  // public lastChprId: string;
  /** 최종변경일시(시작) */
  // public lastChgDttmFrom: string;
  /** 최종변경일시(종료) */
  // public lastChgDttmTo: string;
  /** 최종변경일시 */
  // public lastChgDttm: string;
  /** 언어명 */
  // public langNm: string;
  /** 언어코드 */
  // public langCd: string;

  /** 공통코드 */
  public comnCd: string;
  /** 공통명 */
  public comnNm: string;
  /** 사용여부 */
  public useYn: string;





  /** 황용하 추가 */
  /** 코드아이디 */
  // public codeId: string;
  /** 코드명 */
  // public codeNm: string;
  /** 코드유효값 */
  public cdVdval: string;
  /** 코드유효값명 */
  public cdVdvalNm: string;
  /** 공통코드명 */
  public comnCdNm: string;
  /** 체크박스 */
  public chkSel: boolean;
  /** 최초체크 */
  public frstChk: string;
  /** inputCds */
  public inputCds: string;

  constructor(){
    super();
/*
    this.code = '';
    this.codeDc = '';
    this.useAt = '';
    this.frstRegistPnttm = '';
    this.frstRegisterId = '';
    this.lastUpdtPnttm = '';
    this.lastUpdusrId = '';
    this.comnNm = '';
    this.uprComnNm = '';
    this.uprComnCd = '';
    this.uprCdVdval = '';
    this.valdStrtDtFrom = '';
    this.valdStrtDtTo = '';
    this.valdStrtDt = '';
    this.valdEndDtFrom = '';
    this.valdEndDtTo = '';
    this.valdEndDt = '';
    this.sortOrdr = '';
    this.delYn = '';
    this.frstRegstId = '';
    this.frstRgsrDttmFrom = '';
    this.frstRgsrDttmTo = '';
    this.frstRgsrDttm = '';
    this.lastChprId = '';
    this.lastChgDttmFrom = '';
    this.lastChgDttmTo = '';
    this.lastChgDttm = '';
    this.langNm = '';
    this.langCd = '';
*/


    this.comnCd = '';
    this.comnNm = '';
    this.useYn = '';
    // this.codeId = '';
    // this.codeNm = '';
    this.cdVdval = '';
    this.cdVdvalNm = '';
    this.comnCdNm = '';
    this.chkSel = false;
    this.frstChk = 'on';
    this.inputCds = '';
  }

  public comDetailCodeValid = {
    comnCd: [ValidUtil.minLength(6), ValidUtil.maxLength(6)],
    comnNm: ValidUtil.maxLength(30)
  };
}
