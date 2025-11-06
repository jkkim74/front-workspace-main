import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

export class ComIttUserVo extends DefaultVo {
  /** 사용자ID */
  public userId: string;
  /** 사용자명 */
  public userNm: string;
  /** 기관코드 */
  public ittCd: string;
  /** 기관코드명 */
  public ittNm: string;
  /** 조직코드 */
  public orgnCd: string;
  /** 부서코드명 */
  public orgnNm: string;
  /** 사용자구분코드 */
  public userTpCd: string;
  /** 사용자구분코드명 */
  public userTpNm: string;
  /** 주민등록번호 */
  public inhbRgsrNo: string;
  /** 휴대전화번호 */
  public moblNo: string;
  /** 성별코드명 */
  public gndrNm: string;
  /** 성별코드 */
  public gndrCd: string;
  /** 사용자주소 */
  public userAddr: string;
  /** 이메일 */
  public eml: string;
  /** 이메일수신여부 */
  public emlRcpnYn: string;
  /** SMS수신여부 */
  public smsRcpnYn: string;
  /** 삭제여부 */
  public delYn: string;
  /** 최초등록자ID */
  public frstRegstId: string;
  /** 최초등록일시 */
  public frstRgsrDttm: string;
  /** 최종변경자ID */
  public lastChprId: string;
  /** 최종변경일시 */
  public lastChgDttm: string;
  /** locale */
  public locale: string;

  constructor(){
    super();

    this.userId = '';
    this.ittNm = '';
    this.ittCd = '';
    this.orgnNm = '';
    this.orgnCd = '';
    this.userTpNm = '';
    this.userTpCd = '';
    this.userNm = '';
    this.inhbRgsrNo = '';
    this.moblNo = '';
    this.gndrNm = '';
    this.gndrCd = '';
    this.userAddr = '';
    this.eml = '';
    this.emlRcpnYn = '';
    this.smsRcpnYn = '';
    this.delYn = '';
    this.frstRegstId = '';
    this.frstRgsrDttm = '';
    this.lastChprId = '';
    this.lastChgDttm = '';
    this.locale = '';
  }

  public searchValid = {
    userId: ValidUtil.maxLength(50),
    ittCd: ValidUtil.maxLength(5),
    orgnCd: ValidUtil.maxLength(17),
    userTpCd: ValidUtil.maxLength(2),
    userNm: ValidUtil.maxLength(70),
    inhbRgsrNo: ValidUtil.maxLength(20),
    moblNo: ValidUtil.maxLength(50),
    gndrCd: ValidUtil.maxLength(1),
    userAddr: ValidUtil.maxLength(140),
    eml: ValidUtil.maxLength(50),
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
    ittCd: [ValidUtil.required, ValidUtil.maxLength(3)],
    orgnCd: [ValidUtil.required, ValidUtil.maxLength(6)],
    userTpCd: [ValidUtil.required, ValidUtil.maxLength(2)],
    userNm: [ValidUtil.required, ValidUtil.maxLength(70)],
    inhbRgsrNo: ValidUtil.maxLength(20),
    moblNo: ValidUtil.maxLength(50),
    gndrCd: [ValidUtil.required, ValidUtil.maxLength(1)],
    userAddr: [ValidUtil.required, ValidUtil.maxLength(140)],
    eml: ValidUtil.maxLength(50),
    emlRcpnYn: [ValidUtil.required, ValidUtil.maxLength(1)],
    smsRcpnYn: [ValidUtil.required, ValidUtil.maxLength(1)],
    delYn: ValidUtil.maxLength(1),
    frstRegstId: ValidUtil.maxLength(50),
    frstRgsrDttm: ValidUtil.maxLength(11),
    lastChprId: ValidUtil.maxLength(50),
    lastChgDttm: ValidUtil.maxLength(11)
  };
}
