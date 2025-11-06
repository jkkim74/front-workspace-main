import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

export class ComEmpInfoVo extends DefaultVo {
  /** 공무원번호 */
  public pbsrNo: string;
  /** 직원명 */
  public empNm: string;
  /** 조직코드 */
  public orgnCd: string;
  /** 조직명 */
  public orgnNm: string;
  /** 조직관리코드 */
  public orgnMgmtCd: string;  
  /** 세관직원번호 */
  public cstmEmpNo: string;
  /** 직원상태코드 */
  public empSttsCd: string;
  /** 직원상태코드명 */
  public empSttsCdNm: string;
  /** 카테고리코드 */
  public ctgyCd: string;
  /** 카테고리코드명 */
  public ctgyNm: string;
  /** 등급코드 */
  public gdCd: string;
  /** 등급코드명 */
  public gdNm: string;
  /** 직급코드 */
  public clpsCd: string;
  /** 직급코드명 */
  public clpsNm: string;
  /** 계급코드 */
  public clasCd: string;
  /** 계급코드명 */
  public clasNm: string;
  /** 성과지수 */
  public frtgExpo: string;
  /** 주민등록번호 */
  public inhbRgsrNo: string;
  /** 이메일 */
  public eml: string;
  /** 생년월일 */
  public brdy: string;
  /** 성별코드 */
  public gndrCd: string;
  /** 성별코드명 */
  public gndrNm: string;
  /** 휴대전화번호 */
  public moblNo: string;
  /** 부서전화번호 */
  public deptTlphNo: string;
  /** 직원주소 */
  public empAddr: string;
  /** 사진이미지경로명 */
  // public phtoImgePathNm: string;
  /** 근무지배정일자시작 */
  // public wrkpAsnDtFrom: string;
  /** 근무지배정일자종료 */
  // public wrkpAsnDtTo: string;
  /** 근무지배정일자 */
  public wrkpAsnDt: string;
  /** 입사일자시작 */
  // public encoDtFrom: string;
  /** 입사일자종료 */
  // public encoDtTo: string;
  /** 입사일자 */
  public encoDt: string;
  /** 퇴직일자시작 */
  // public rtmnDtFrom: string;
  /** 퇴직일자종료 */
  // public rtmnDtTo: string;
  /** 퇴직일자 */
  public rtmnDt: string;
  /** 외부직원여부 */
  public xtrnEmpYn: string;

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

  constructor(){
    super();
    this.pbsrNo = '';
    this.orgnNm = '';
    this.orgnCd = '';
    this.orgnMgmtCd = '';
    this.empNm = '';
    this.cstmEmpNo = '';
    this.empSttsCd = '';
    this.empSttsCdNm = '';
    this.ctgyNm = '';
    this.ctgyCd = '';
    this.gdNm = '';
    this.gdCd = '';
    this.clpsNm = '';
    this.clpsCd = '';
    this.clasNm = '';
    this.clasCd = '';
    this.frtgExpo = '';
    this.inhbRgsrNo = '';
    this.eml = '';
    this.brdy = '';
    this.gndrNm = '';
    this.gndrCd = '';
    this.moblNo = '';
    this.deptTlphNo = '';
    this.empAddr = '';
    // this.phtoImgePathNm = '';
    // this.wrkpAsnDtFrom = '';
    // this.wrkpAsnDtTo = '';
    this.wrkpAsnDt = '';
    // this.encoDtFrom = '';
    // this.encoDtTo = '';
    this.encoDt = '';
    // this.rtmnDtFrom = '';
    // this.rtmnDtTo = '';
    this.rtmnDt = '';
    this.xtrnEmpYn = '';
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
  }

  public searchValid = {
    pbsrNo: ValidUtil.maxLength(7),
    orgnMgmtCd: ValidUtil.maxLength(17),
    empNm: ValidUtil.maxLength(70),
    cstmEmpNo: ValidUtil.maxLength(5),
    empCd: ValidUtil.maxLength(2),
    ctgyCd: ValidUtil.maxLength(3),
    gdCd: ValidUtil.maxLength(3),
    clpsCd: ValidUtil.maxLength(3),
    clasCd: ValidUtil.maxLength(3),
    frtgExpo: ValidUtil.maxLength(5),
    inhbRgsrNo: ValidUtil.maxLength(20),
    eml: ValidUtil.maxLength(50),
    brdy: ValidUtil.maxLength(8),
    gndrCd: ValidUtil.maxLength(1),
    moblNo: ValidUtil.maxLength(50),
    deptTlphNo: ValidUtil.maxLength(50),
    empAddr: ValidUtil.maxLength(140),
    // phtoImgePathNm: ValidUtil.maxLength(200),
    wrkpAsnDt: ValidUtil.maxLength(8),
    encoDt: ValidUtil.maxLength(8),
    rtmnDt: ValidUtil.maxLength(8),
    xtrnEmpYn: ValidUtil.maxLength(1),
    delYn: ValidUtil.maxLength(1),
    frstRegstId: ValidUtil.maxLength(50),
    frstRgsrDttm: ValidUtil.maxLength(11),
    lastChprId: ValidUtil.maxLength(50),
    lastChgDttm: ValidUtil.maxLength(11)
  };

  public inputValid = {
    pbsrNo: ValidUtil.maxLength(7),
    orgnMgmtCd: ValidUtil.maxLength(17),
    empNm: ValidUtil.maxLength(70),
    cstmEmpNo: ValidUtil.maxLength(5),
    empCd: ValidUtil.maxLength(2),
    ctgyCd: ValidUtil.maxLength(3),
    gdCd: ValidUtil.maxLength(3),
    clpsCd: ValidUtil.maxLength(3),
    clasCd: ValidUtil.maxLength(3),
    frtgExpo: ValidUtil.maxLength(5),
    inhbRgsrNo: ValidUtil.maxLength(20),
    eml: ValidUtil.maxLength(50),
    brdy: ValidUtil.maxLength(8),
    gndrCd: ValidUtil.maxLength(1),
    moblNo: ValidUtil.maxLength(50),
    deptTlphNo: ValidUtil.maxLength(50),
    empAddr: ValidUtil.maxLength(140),
    // phtoImgePathNm: ValidUtil.maxLength(200),
    wrkpAsnDt: ValidUtil.maxLength(8),
    encoDt: ValidUtil.maxLength(8),
    rtmnDt: ValidUtil.maxLength(8),
    xtrnEmpYn: ValidUtil.maxLength(1),
    delYn: ValidUtil.maxLength(1),
    frstRegstId: ValidUtil.maxLength(50),
    frstRgsrDttm: ValidUtil.maxLength(11),
    lastChprId: ValidUtil.maxLength(50),
    lastChgDttm: ValidUtil.maxLength(11)
  };
}
