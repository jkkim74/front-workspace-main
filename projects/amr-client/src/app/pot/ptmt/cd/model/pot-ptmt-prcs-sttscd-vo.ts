import { CmmLangVo, DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

export class PotPtmtPrcsSttsCdVo extends DefaultVo {

  /** 처리상태코드(조회) */
  public searPrcsSttsCd: string;
  /** 처리상태코드명(조회) */
  public searPrcsSttsCdNm: string;
  /** 코드유효값(조회) */
  public searCdVdval: string;
  /** 코드유효값 명(조회) */
  public searCdVdvalNm: string;
  /** 처리상태코드 */
  public prcsSttsCd: string;
  /** 처리상태코드(원본) */
  public orgPrcsSttsCd: string;
  /** 업무분류코드 */
  public bsopClsfCd: string;
  /** 응용분류코드 */
  public appClsfCd: string;
  /** 대상테이블명 */
  public trgtTblNm: string;
  /** 대상컬럼명 */
  public trgtColNm: string;
  /** 사용여부 */
  public useYn: string;
  /** 삭제여부 */
  public delYn: string;
  /** 처리상태코드명 */
  public prcsSttsCdNm: string;
  /** 코드유효값 */
  public cdVdval: string;
  /** 코드유효값 (원본)*/
  public orgCdVdval: string;
  /** 정렬순서 */
  public sortOrdr: string;
  /** 코드유효값 명 */
  public cdVdvalNm: string;
  /** 등록 결과 명*/
  public resultNm: string;
  /** 처리상태코드 */
  public detlPrcsSttsCd: string;
  /** 코드유효값(상세) */
  public detlCdVdval: string;
  /** 사용여부(상세) */
  public detlUseYn: string;
  /** 정렬순서(상세) */
  public detlSortOrdr: string;
  /** 사용구분코드(상세) */
  public detlUseTpCd: string;
  /** 코드설명 */
  public cdDesc: string;

  /** 언어목록 */
  public langList: Array<CmmLangVo>;

  constructor(){
    super();
    this.searPrcsSttsCd = '';
    this.searPrcsSttsCdNm = '';
    this.searCdVdval = '';
    this.searCdVdvalNm = '';
    this.prcsSttsCd = '';
    this.orgPrcsSttsCd = '';
    this.bsopClsfCd = '';
    this.appClsfCd = '';
    this.trgtTblNm = '';
    this.trgtColNm = '';
    this.useYn = '';
    this.delYn = '';
    this.prcsSttsCdNm = '';
    this.cdVdval = '';
    this.orgCdVdval = '';
    this.sortOrdr = '';
    this.cdVdvalNm = '';
    this.resultNm = '';
    this.detlPrcsSttsCd = '';
    this.detlCdVdval = '';
    this.detlUseYn = '';
    this.detlSortOrdr = '';
    this.detlUseTpCd = '';
    this.cdDesc = '';
    this.langList = new Array<CmmLangVo>();
  }

  public searchValid = {
    searPrcsSttsCd: [  ValidUtil.maxLength(8) ],
    searPrcsSttsCdNm: [ ValidUtil.maxLength(200) ],
    searCdVdval: [ ValidUtil.maxLength(8) ],
    searCdVdvalNm: [ ValidUtil.maxLength(200) ]
  };

  public registerValid = {
    prcsSttsCd: [ ValidUtil.maxLength(8), ValidUtil.required ],
    cdDesc : [ ValidUtil.maxLength(1000) ]
  };

  public registerDetlValid = {
    detlPrcsSttsCd: [ ValidUtil.maxLength(8), ValidUtil.required ],
    detlCdVdval: [ ValidUtil.maxLength(20), ValidUtil.required ],
    detlUseTpCd: [ ValidUtil.required ]
  };
}
