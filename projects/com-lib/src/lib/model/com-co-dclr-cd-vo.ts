import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

export class ComCoDclrCdVo extends DefaultVo {
  /** 업체신고코드 */
  public coDclrCd: string;
  /** 업체신고코드명 */
  public coDclrNm: string;
  /** 사업자등록번호 */
  public tin: string;
  /** 업체명 */
  public coNm: string;
  /** 업체신고유형코드 */
  public coDclrTpCd: string;
  /** 업체신고유형코드명 */
  public coDclrTpNm: string;
  /** 운송사코드 */
  public carrCd: string;
  /** 운송사코드명 */
  public carrNm: string;
  /** 삭제여부 */
  public delYn: string;
  /** 최초등록자ID */
  public frstRegstId: string;
  /** 최초등록일시시작 */
  // public frstRgsrDttmFrom: string;
  /** 최초등록일시종료 */
  // public frstRgsrDttmTo: string;
  /** 최초등록일시 */
  public frstRgsrDttm: string;
  /** 최종변경자ID */
  public lastChprId: string;
  /** 최종변경일시시작 */
  // public lastChgDttmFrom: string;
  /** 최종변경일시종료 */
  // public lastChgDttmTo: string;
  /** 최종변경일시 */
  public lastChgDttm: string;
  /** 번역필요 !== 체크박스 ==!*/
  public chkSel: boolean;
  /** 번역필요 !== 최초여부 ==!*/
  public frstChk: string;
  /** inputCds */
  public inputCds: string;
  /** locale */
  public locale: string;

  constructor(){
    super();

    this.tin = '';
    this.coNm = '';
    this.coDclrNm = '';
    this.coDclrCd = '';
    this.coDclrTpNm = '';
    this.coDclrTpCd = '';
    this.carrNm = '';
    this.carrCd = '';
    this.delYn = '';
    this.frstRegstId = '';
    // this.frstRgsrDttmFrom = '';
    // this.frstRgsrDttmTo = '';
    this.frstRgsrDttm = '';
    this.lastChprId = '';
    // this.lastChgDttmFrom = '';
    // this.lastChgDttmTo = '';
    this.lastChgDttm = '';
    this.locale = '';
    this.frstChk = 'on';
    this.chkSel = false;
    this.inputCds = '';
  }

  public searchValid = {
    tin: ValidUtil.maxLength(17),
    coNm: ValidUtil.maxLength(70),
    coDclrTpCd: ValidUtil.maxLength(1)
  };

  public inputValid = {
    tin: [ValidUtil.required, ValidUtil.maxLength(17)],
    coDclrCd: [ValidUtil.required, ValidUtil.maxLength(6)],
    coDclrPtCd: ValidUtil.maxLength(1),
    carrCd: ValidUtil.maxLength(6)
  };
}
