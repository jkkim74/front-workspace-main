import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

export class ComCoVo extends DefaultVo {
  /** 사업자등록번호 */
  public tin: string;
  /** 업체명 */
  public coNm: string;
  /** 업체구분코드 */
  public tinTpCd: string;
  /** 업체구분코드명 */
  public tinTpNm: string;
  /** 상태유형코드 */
  public tinSttsCd: string;
  /** 상태유형코드명 */
  public tinSttsNm: string;
  /** 대표전화번호 */
  public rprsTlphNo: string;
  /** 대표팩스번호 */
  public rprsFaxNo: string;
  /** 대표이메일 */
  public rprsEml: string;
  /** 업체주소 */
  public coAddr: string;
  /** 위도 */
  public lttd: number;
  /** 경도 */
  public lngt: number;
  /** 처리상태코드 */
  public prcsSttsCd: string;
  /** 처리상태코드명 */
  public prcsSttsNm: string;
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
  /** 체크박스 */
  public chkSel: boolean;
  /** 최초체크 */
  public frstChk: string;
  /** inputCds */
  public inputCds: string;
  /** locale */
  public locale: string;

  constructor(){
    super();

    this.tin = '';
    this.tinTpCd = '';
    this.tinTpNm = '';
    this.coNm = '';
    this.tinSttsCd = '';
    this.tinSttsNm = '';
    this.rprsTlphNo = '';
    this.rprsFaxNo = '';
    this.rprsEml = '';
    this.coAddr = '';
    this.lttd = 0;
    this.lngt = 0;
    this.prcsSttsNm = '';
    this.prcsSttsCd = '';
    this.delYn = '';
    this.frstRegstId = '';
    // this.frstRgsrDttmFrom = '';
    // this.frstRgsrDttmTo = '';
    this.frstRgsrDttm = '';
    this.lastChprId = '';
    // this.lastChgDttmFrom = '';
    // this.lastChgDttmTo = '';
    this.lastChgDttm = '';
    this.chkSel = false;
    this.frstChk = 'on';
    this.inputCds = '';
    this.locale = '';
  }

  public searchValid = {
    tin: [ValidUtil.required, ValidUtil.maxLength(17)],
    coTpCd: ValidUtil.maxLength(2),
    coNm: ValidUtil.maxLength(70),
    sttsTpCd: ValidUtil.maxLength(2),
    rprsTlphNo: ValidUtil.maxLength(50),
    rprsFaxNo: ValidUtil.maxLength(50),
    rprsEml: ValidUtil.maxLength(50),
    coAddr: ValidUtil.maxLength(140),
    lttd: ValidUtil.maxLength(22),
    lngt: ValidUtil.maxLength(22),
    prcsSttsCd: ValidUtil.maxLength(2)
  };

  public inputValid = {
    tin: [ValidUtil.required, ValidUtil.maxLength(17)],
    coTpCd: [ValidUtil.required, ValidUtil.maxLength(2)],
    coNm: [ValidUtil.required, ValidUtil.maxLength(70)],
    sttsTpCd: [ValidUtil.required, ValidUtil.maxLength(2)],
    rprsTlphNo: [ValidUtil.required, ValidUtil.maxLength(50)],
    rprsFaxNo: ValidUtil.maxLength(50),
    rprsEml: ValidUtil.maxLength(50),
    coAddr: [ValidUtil.required, ValidUtil.maxLength(140)],
    lttd: [ValidUtil.required, ValidUtil.maxLength(22)],
    lngt: [ValidUtil.required, ValidUtil.maxLength(22)],
    prcsSttsCd: [ValidUtil.required, ValidUtil.maxLength(2)]
  };
}
