import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
 * Q&A 답변 조회 Vo
 *
 * jsj
 */
export class PotMyptQestAnswVo extends DefaultVo {

  /** 질문일련번호 */
  public qestSrno: number;
  /** 답변일련번호 */
  public answSrno: number;
  /** 답변내용 */
  public answCn: string;
  /** 답변자ID */
  public anpnId: string;
  /** 답변일자 */
  public answDt: string;
  /** 삭제여부 */
  public delYn: string;
  /** 최초등록자ID */
  public answFrstRegstId: string;
  /** 최초등록일시 */
  public answFrstRgsrDttm: string;
  /** 최종변경자ID */
  public answLastChprId: string;
  /** 최종변경일시 */
  public answLastChgDttm: string;
  /** 수정여부 */
  public upYn: boolean;

  constructor(){
    super();

    this.qestSrno = 0;
    this.answSrno = 0;
    this.answCn = '';
    this.anpnId = '';
    this.answDt = '';
    this.delYn = '';
    this.answFrstRegstId = '';
    this.answFrstRgsrDttm = '';
    this.answLastChprId = '';
    this.answLastChgDttm = '';
    this.upYn = false;
  }

  public searchValid = {
    searchKeywordFrom: ValidUtil.required,
    searchKeywordTo: ValidUtil.required,
    anpnId: ValidUtil.maxLength(50),
    answDt: ValidUtil.maxLength(10)
  };

  public inputValid = {
    qestSrno: [ValidUtil.required, ValidUtil.maxLength(22)],
    answSrno: ValidUtil.maxLength(22),
    answCn: [ValidUtil.required, ValidUtil.maxLength(4000)],
    anpnId: ValidUtil.maxLength(50),
    answDt: ValidUtil.maxLength(10),
    delYn: ValidUtil.maxLength(1)
  };

  public updateValid = {
    qestSrno: [ValidUtil.required, ValidUtil.maxLength(22)],
    answSrno: [ValidUtil.required, ValidUtil.maxLength(22)],
    answCn: ValidUtil.maxLength(4000),
    anpnId: ValidUtil.maxLength(50),
    answDt: ValidUtil.maxLength(10)
  };
}
