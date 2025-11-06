import { CmmUploadInf } from 'cmm-lib';
import { DefaultVo } from 'cmm-lib';
import { ItemInf } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
 * 개선의견관리 답변 조회 Vo
 *
 * jsj
 */
export class PotPtmtImpvOpinAnswVo extends DefaultVo {

  /** 개선의견일련번호 */
  public impvOpinSrno: number;
  /** 답변일련번호 */
  public answSrno: number;
  /** 답변내용 */
  public answCn: string;
  /** 답변자ID */
  public anpnId: string;
  /** 답변자명 */
  public anpnNm: string;
  /** 답변일자 */
  public answDt: string;
  /** 삭제여부 */
  public answDelYn: string;
  /** 최초등록자ID */
  public answFrstRegstId: string;
  /** 최초등록일시 */
  public answFrstRgsrDttm: string;
  /** 최종변경자ID */
  public answLastChprId: string;
  /** 최종변경일시 */
  public answLastChgDttm: string;
  /** 처리상태코드 */
  public prcsSttsCd: string;
  /** 수정여부 */
  public upYn: boolean;

  constructor(){
    super();

    this.impvOpinSrno = 0;
    this.answSrno = 0;
    this.answCn = '';
    this.anpnId = '';
    this.anpnNm = '';
    this.answDt = '';
    this.answDelYn = '';
    this.answFrstRegstId = '';
    this.answFrstRgsrDttm = '';
    this.answLastChprId = '';
    this.answLastChgDttm = '';
    this.prcsSttsCd = '';
  }

  public searchValid = {
    searchKeywordFrom: ValidUtil.required,
    searchKeywordTo: ValidUtil.required,
    impvOpinSrno: ValidUtil.maxLength(22),
    answSrno: ValidUtil.maxLength(3),
    answCn: ValidUtil.maxLength(4000)
  };

  public inputValid = {
    impvOpinSrno: ValidUtil.maxLength(22),
    answSrno: ValidUtil.maxLength(3),
    answCn: [ValidUtil.required, ValidUtil.maxLength(4000)],
    prcsSttsCd: [ValidUtil.required, ValidUtil.maxLength(3)],
    anpnId: ValidUtil.maxLength(50),
    answDt: ValidUtil.maxLength(10)
  };

  public updateValid = {
    impvOpinSrno: ValidUtil.maxLength(22),
    answSrno: ValidUtil.maxLength(3),
    answCn: [ValidUtil.required, ValidUtil.maxLength(4000)],
    anpnId: ValidUtil.maxLength(50),
    answDt: ValidUtil.maxLength(10)
  };
}
