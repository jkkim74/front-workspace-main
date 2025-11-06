import { ValidUtil } from 'cmm-lib';
import { RoleVo } from './role-vo';

/**
 * 로그인 사용자 정보 Vo
 *
 * 신진엽
 */
 export class LoginUserInfoVo {
  /** 사용자ID */
  public userId: string;
  /** 사용자명 */
  public userNm: string;
  /** 주민등록번호 */
  public inhbRgsrNo: string;
  /** 비밀번호 */
  public pwd: string;
  /** E-mail */
  public eml: string;
  /** 사용자구분코드 */
  public userTpCd: string;
  /** 휴대전화번호 */
  public moblNo: string;
  /** 부서전화번호 */
  public deptTlphNo: string;
  /** 기관코드 */
  public ittCd: string;
  /** 기관유형코드 */
  public ittTpCd: string;
  /** 기관명 */
  public ittNm: string;
  /** 조직관리코드 */
  public orgnMgmtCd: string;  
  /** 조직코드 */
  public orgnCd: string;
  /** 조직명==! */
  public orgnNm: string;
  /** 상위부서코드 */
  public uprOrgnCd: string;
  /** 사용자IP */
  public userIp: string;
  /** 성별 */
  public gndrCd: string;
  /** 은행코드 */
  public bnkCd: string;
  /** 기관상태 */
  public ittSttsCd: string;
  /** 권한List */
  public roleList: Array<RoleVo> = new Array<RoleVo>();

   public ycgNo: number;
   
   public mbrLvlCd: string;

   public userSttsCd: string;
   
  /** 관리자ID */
  public mngrId: string;
  /** 관리자로그인여부 */
  public mngrLgnYn: string;

  constructor() {
    this.userId = '';
    this.userNm = '';
    this.ycgNo = 0;
    this.inhbRgsrNo = '';
    this.pwd = '';
    this.eml = '';
    this.userTpCd = '';
    this.moblNo = '';
    this.deptTlphNo = '';
    this.ittCd = '';
    this.ittTpCd = '';
    this.ittNm = '';
    this.orgnCd = '';
    this.orgnNm = '';
    this.uprOrgnCd = '';
    this.userIp = '';
    this.gndrCd = '';
    this.bnkCd = '';
    this.ittSttsCd = '';
    this.mbrLvlCd = '';
    this.userSttsCd = '';
  }

  public pwdCfrmValid = {
    pwd: [ValidUtil.required, ValidUtil.maxLength(15)]
  };
}
