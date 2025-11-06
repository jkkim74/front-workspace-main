import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
 * My Info Vo
 *
 * Jeong SeungJin
 */
export class PotMyinfoVo extends DefaultVo{
  /** 사용자ID */
  public userId: string;
  /** 사용자명 */
  public userNm: string;
  /** 사용자구분 */
  public userTpCd: string;
  /** 주민번호 */
  public inhbRgsrNo: string;
  /** 기관 */
  public ittCd: string;
  /** 기관명 */
  public ittNm: string;
  /** 부서 */
  public deptCd: string;
  /** 부서명 */
  public deptNm: string;
  /** 성별 */
  public gndrCd: string;
  /** 휴대전화번호 */
  public moblNo: string;
  /** 부서전화번호 */
  public deptTlphNo: string;
  /** 이메일 */
  public eml: string;
  /** 주소 */
  public userAddr: string;
  /** mail수신여부 */
  public emlRcpnYn: string;
  /** sms수신여부 */
  public smsRcpnYn: string;
  /** 사진이미지내용 */
  public phtoImgeCn: any;
  /** 인증서등록여부 */
  public pbcnRgsrYn: string;

  constructor(){
    super();
    this.userId = '';
    this.userNm = '';
    this.userTpCd = '';
    this.inhbRgsrNo = '';
    this.ittCd = '';
    this.ittNm = '';
    this.deptCd = '';
    this.deptNm = '';
    this.gndrCd = '';
    this.moblNo = '';
    this.deptTlphNo = '';
    this.eml = '';
    this.userAddr = '';
    this.emlRcpnYn = '';
    this.smsRcpnYn = '';
    this.phtoImgeCn = [];
    this.pbcnRgsrYn = '';
  }

  public inputValid = {
    moblNo: [ValidUtil.maxLength(50), ValidUtil.isNumber],
    eml: [ValidUtil.required, ValidUtil.email, ValidUtil.maxLength(50)],
    userAddr: ValidUtil.maxLength(140)
  };
}
