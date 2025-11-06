import { DefaultVo } from 'cmm-lib';

/**
 *
 * !==처리상태코드 Vo==!
 *
 * Park HanJung
 */
export class ComPrcsSttsCdVo extends DefaultVo {
  /** 처리상태코드 */
  public prcsSttsCd: string;
  /** 처리상태코드명 */
  public prcsSttsCdNm: string;
  /** 응용분류체계ID */
  public appClsfCd: string;
  /** 업무분류체계ID */
  public bsopClsfCd: string;
  /** 대상테이블명 */
  public trgtTblNm: string;
  /** 대상컬럼명 */
  public trgtColNm: string;
  /** 사용여부 */
  public useYn: string;
  /** 삭제여부 */
  public delYn: string;
  
  /** 코드유효값 */
  public cdVdval: string;
  /** 코드유효값 명 */
  public cdVdvalNm: string;
  /** 정렬순서 */
  public sortOrdr: string;
  
  /** 처리상태코드(상세) */
  public detlPrcsSttsCd: string;
  /** 코드유효값(상세) */
  public detlCdVdval: string;
  /** 코드유효값명(상세) */
  public detlCdVdvalNm: string;
  /** 사용여부(상세) */
  public detlUseYn: string;
  /** 정렬순서(상세) */
  public detlSortOrdr: string;

  /** 처리상태코드(조회) */
  public searPrcsSttsCd: string;
  /** 처리상태코드명(조회) */
  public searPrcsSttsCdNm: string;
  /** 코드유효값(조회) */
  public searCdVdval: string;
  /** 코드유효값 명(조회) */
  public searCdVdvalNm: string;

  /** 처리상태코드(원본) */
  public orgPrcsSttsCd: string;
  /** 코드유효값 (원본)*/
  public orgCdVdval: string;
  /** 등록 결과 명: success,false */
  public resultNm: string;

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
    this.detlCdVdvalNm = '';
    this.detlUseYn = '';
    this.detlSortOrdr = '';
  }

}
