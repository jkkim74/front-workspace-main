import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

export class PotSymtPrmtVo extends DefaultVo {

  /** 파라미터ID(조회) */
  public searPrmtId: string;
  /** 파라미터값내용(조회) */
  public searPrmtValCn: string;
  /** 파라미터설명(조회) */
  public searPrmtDesc: string;
  /** 업무분류코드(조회) */
  public searBsopClsfCd: string;
  /** 파라미터명(조회) */
  public searPrmtNm: string;
  /** 업무분류코드 */
  public bsopClsfCd: string;
  /** 파라미터명 */
  public prmtNm: string;
  /** 파라미터ID */
  public prmtId: string;
  /** 적용시작일자 */
  public aplyStrtDt: string;
  /** 적용종료일자 */
  public aplyEndDt: string;
  /** 파라미터값내용 */
  public prmtValCn: string;
  /** 파라미터설명 */
  public prmtDesc: string;
  /** 파라미터ID(원본) */
  public orgPrmtId: string;
  /** 적용시작일자(원본) */
  public orgAplyStrtDt: string;
  /** 최초등록자ID */
  public frstRegstId: string;
  /** 최초등록일시 */
  public frstRgsrDttm: string;
  /** 최종변경자ID */
  public lastChprId: string;
  /** 최종변경일시 */
  public lastChgDttm: string;

  constructor(){
    super();

    this.searPrmtId = '';
    this.searPrmtValCn = '';
    this.searPrmtDesc = '';
    this.searBsopClsfCd = '';
    this.searPrmtNm = '';
    this.bsopClsfCd = '';
    this.prmtNm = '';
    this.prmtId = '';
    this.aplyStrtDt = '';
    this.aplyEndDt = '';
    this.prmtValCn = '';
    this.prmtDesc = '';
    this.frstRgsrDttm = '';
    this.frstRegstId = '';
    this.lastChgDttm = '';
    this.lastChprId = '';
    this.orgPrmtId = '';
    this.orgAplyStrtDt = '';
  }

  public searchValid = {
    searPrmtId: [ValidUtil.maxLength(50)],
    searPrmtValCn: [ValidUtil.maxLength(256)],
    searPrmtDesc: [ValidUtil.maxLength(512)],
    searPrmtNm: [ValidUtil.maxLength(512)],
  };

  public registerValid = {
    bsopClsfCd: [ValidUtil.required, ValidUtil.maxLength(3)],
    prmtId: [ValidUtil.required, ValidUtil.maxLength(50)],
    aplyStrtDt: [ValidUtil.required, ValidUtil.maxLength(10)],
    aplyEndDt: [ValidUtil.required, ValidUtil.maxLength(10)],
    prmtValCn : [ValidUtil.required, ValidUtil.maxLength(256)],
    prmtDesc: [ValidUtil.maxLength(512)],
    prmtNm: [ValidUtil.required, ValidUtil.maxLength(512)]
  };
}
