import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

export class ComCoUserVo extends DefaultVo {
  /** 사용자ID */
  public userId: string;
  /** 사용자명 */
  public userNm: string;
  /** 사용자구분코드 */
  public userTpCd: string;
  /** 사업자등록번호 */
  public tin: string;
  /** 업체명 */
  public coNm: string;
  /** 주민등록번호 */
  public inhbRgsrNo: string;
  /** 전화번호 */
  public tlphNo: string;
  /** 성별코드 */
  public gndrCd: string;
  /** 성별코드명 */
  public gndrNm: string;
  /** 사용자주소 */
  public userAddr: string;
  /** 이메일 */
  public eml: string;
  /** 국적코드명 */
  public natNm: string;
  /** 국적코드 */
  public natCd: string;
  /** 여권번호 */
  public psprNo: string;
  /** 이메일수신여부 */
  public emlRcpnYn: string;
  /** SMS수신여부 */
  public smsRcpnYn: string;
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
  /** locale */
  public locale: string;
  /** readOnlyYn */
  public readOnlyYn: boolean;

  constructor(){
    super();

    this.userId = '';
    this.tin = '';
    this.coNm = '';
    this.userTpCd = '';
    this.userNm = '';
    this.inhbRgsrNo = '';
    this.tlphNo = '';
    this.gndrNm = '';
    this.gndrCd = '';
    this.userAddr = '';
    this.eml = '';
    this.natNm = '';
    this.natCd = '';
    this.psprNo = '';
    this.emlRcpnYn = '';
    this.smsRcpnYn = '';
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
    this.readOnlyYn = false;
  }

  public searchValid = {
    userId: ValidUtil.maxLength(50),
    tin: ValidUtil.maxLength(17),
    coNm: ValidUtil.maxLength(70),
    userTpCd: ValidUtil.maxLength(2),
    userNm: ValidUtil.maxLength(70),
    inhbRgsrNo: ValidUtil.maxLength(20),
    tlphNo: ValidUtil.maxLength(50),
    gndrCd: ValidUtil.maxLength(1),
    userAddr: ValidUtil.maxLength(140),
    eml: ValidUtil.maxLength(50),
    natCd: ValidUtil.maxLength(2),
    psprNo: ValidUtil.maxLength(50),
    emlRcpnYn: ValidUtil.maxLength(1),
    smsRcpnYn: ValidUtil.maxLength(1),
    delYn: ValidUtil.maxLength(1),
    frstRegstId: ValidUtil.maxLength(50),
    frstRgsrDttm: ValidUtil.maxLength(11),
    lastChprId: ValidUtil.maxLength(50),
    lastChgDttm: ValidUtil.maxLength(11)
  };

  public inputValid = {
    userId: [ValidUtil.required, ValidUtil.maxLength(50)],
    tin: ValidUtil.maxLength(17),
    userTpCd: [ValidUtil.required, ValidUtil.maxLength(2)],
    userNm: [ValidUtil.required, ValidUtil.maxLength(70)],
    inhbRgsrNo: ValidUtil.maxLength(20),
    tlphNo: ValidUtil.maxLength(50),
    gndrCd: [ValidUtil.required, ValidUtil.maxLength(1)],
    userAddr: [ValidUtil.required, ValidUtil.maxLength(140)],
    eml: ValidUtil.maxLength(50),
    natCd: ValidUtil.maxLength(2),
    psprNo: ValidUtil.maxLength(50),
    emlRcpnYn: [ValidUtil.required, ValidUtil.maxLength(1)],
    smsRcpnYn: [ValidUtil.required, ValidUtil.maxLength(1)],
    delYn: [ValidUtil.required, ValidUtil.maxLength(1)],
    frstRegstId: [ValidUtil.required, ValidUtil.maxLength(50)],
    frstRgsrDttm: [ValidUtil.required, ValidUtil.maxLength(11)],
    lastChprId: [ValidUtil.required, ValidUtil.maxLength(50)],
    lastChgDttm: [ValidUtil.required, ValidUtil.maxLength(11)]
  };
}
