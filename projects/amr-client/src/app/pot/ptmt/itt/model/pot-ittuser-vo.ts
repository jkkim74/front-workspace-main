import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
 * 기관사용자 Vo
 *
 * Jeong SeungJin
 */
export class PotIttuserVo extends DefaultVo {

  /** 사용자ID */
  public userId: string;
  /** 사용자구분코드 */
  public userTpCd: string;
  /** 사용자명 */
  public userNm: string;
  /** 조직관리코드 */
  public orgnMgmtCd: string;
  /** 주민등록번호 */
  public inhbRgsrNo: string;
  /** 휴대전화번호 */
  public moblNo: string;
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

  /** 기관코드 */
  public ittCd: string;
  /** 기관명 */
  public ittNm: string;
  /** 조직코드 */
  public orgnCd: string;
  /** 조직명 */
  public orgnNm: string;
  public rprsTlphNo: string;

  /** !== 기관사용자역할목록 ==! */
  public ittUserRoleList: string;
  /** !== 기관사용자권한목록 ==! */
  public ittUserAuthList: string;
  /** !== 기관사용자권한체크 ==! */
  public ittUserAuthChk: any;
  
  /** 결과명 */
  public resultNm: string;
  /** 체크 */
  public chkSel: boolean;

  constructor(){
    super();

    this.userId = '';
    this.userTpCd = '';
    this.userNm = '';
    this.orgnMgmtCd = '';
    this.inhbRgsrNo = '';
    this.moblNo = '';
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

    this.ittNm = '';
    this.ittCd = '';
    this.orgnCd = '';
    this.orgnNm = '';
    this.rprsTlphNo = '';

    this.ittUserRoleList = '';
    this.ittUserAuthList = '';
    this.ittUserAuthChk = [];
    
    this.resultNm = '';
    this.chkSel = false;
  }

  public searchValid = {
    userId: ValidUtil.maxLength(50),
    ittCd: [ValidUtil.required, ValidUtil.maxLength(5)],
    userTpCd: ValidUtil.maxLength(2),
    userNm: ValidUtil.maxLength(70)
  };

  public inputValid = {
    userId: [ValidUtil.required, ValidUtil.maxLength(50)],
    ittCd: [ValidUtil.required, ValidUtil.maxLength(5)],
    userTpCd: [ValidUtil.required, ValidUtil.maxLength(2)],
    userNm: [ValidUtil.required, ValidUtil.maxLength(70)],
    inhbRgsrNo: [ValidUtil.maxLength(20)],
    moblNo: [ValidUtil.maxLength(50), ValidUtil.phoneNumber],
    gndrCd: [ValidUtil.required, ValidUtil.maxLength(1)],
    userAddr: [ValidUtil.required, ValidUtil.maxLength(140)],
    eml: [ValidUtil.required, ValidUtil.maxLength(50), ValidUtil.email],
    emlRcpnYn: [ValidUtil.required, ValidUtil.maxLength(1)],
    smsRcpnYn: [ValidUtil.required, ValidUtil.maxLength(1)],
  };
}
