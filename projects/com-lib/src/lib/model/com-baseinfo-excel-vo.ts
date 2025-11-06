import { ValidUtil } from 'cmm-lib';
import { DefaultVo } from 'cmm-lib';
import { ObjectUtil } from 'cmm-lib';


/**
 * 기준(기초)정보 엑셀 업로드 VO
 *
 */
export class ComBaseInfoExcelVo extends DefaultVo {

  // COM_해외거래처
  public comOvbcVoList: Array<ComBaseInfoExcelVo> = new Array<ComBaseInfoExcelVo>();
  // COM_업체
  public comCoVoList: Array<ComBaseInfoExcelVo> = new Array<ComBaseInfoExcelVo>();
  // COM_업체사용자
  public comCoUserVoList: Array<ComBaseInfoExcelVo> = new Array<ComBaseInfoExcelVo>();
  // COM_업체신고코드
  public comCoDclrCdVoList: Array<ComBaseInfoExcelVo> = new Array<ComBaseInfoExcelVo>();
  // POTI_상위조직
  public uprOrgnVoList: Array<ComBaseInfoExcelVo> = new Array<ComBaseInfoExcelVo>();
  // POTI_조직
  public orgnVoList: Array<ComBaseInfoExcelVo> = new Array<ComBaseInfoExcelVo>();
  // POTI_직원
  public comEmpInfoVoList: Array<ComBaseInfoExcelVo> = new Array<ComBaseInfoExcelVo>();
  // COM_창고
  public comWrhsVoList: Array<ComBaseInfoExcelVo> = new Array<ComBaseInfoExcelVo>();
  // 운송여정
  public trnpInryVoList: Array<ComBaseInfoExcelVo> = new Array<ComBaseInfoExcelVo>();
  // 환율
  public fxrtVoList: Array<ComBaseInfoExcelVo> = new Array<ComBaseInfoExcelVo>();

  public crtfNo: string; // 인증번호

  public cntyCd2digit: string; // 국가코드(2자리)
  public cntyCd3digit: string; // 국가코드(3자리)
  public cntyNm: string; // 국가명
  public currUtCd: string; // 통화단위코드
  public dtFrmt: string; // 날자포멧

  public ovrsBucnCd: string; // 해외거래처코드

  public tin: string; // 사업자등록번호
  public coTpCd: string; // 업체구분코드
  public coNm: string; // 업체명
  public coAddr: string; // 업체주소

  public userId: string; // 사용자ID
  public pwd: string; // 비밀번호
  public eml: string; // 이메일
  public userNm: string; // 사용자명
  public emlRcpnYn: string; // 이메일수신여부

  public coDclrTpCd: string; // 업체신고유형코드
  public coDclrCd: string; // 업체신고코드

  public uprOrgnCd: string; // 상위기관코드
  public uprOrgnNm: string; // 상위기관명
  public orgnCd: string; // 조직코드
  public orgnNm: string; // 조직명
  public seaYn: string; // 해상화물취급여부
  public airYn: string; // 항공화물취급여부
  public roadYn: string; // 육상화물취급여부

  public pbsrNo: string; // 세관직원ID
  public empNm: string; // 세관직원명
  public mngrYn: string; // 관리자여부
  public csclRespYn: string; // 통관담당여부
  public cagRespYn: string; // 화물담당여부
  public rskRespYn: string; // 위험관리담당여부

  public wrhsNm: string; // 창고명
  public ldunPsblYn: string; // 하역가능여부
  public wrhsTpCd: string; // 창고구분코드
  public jrsdOrgnCd: string; // 관할조직코드
  public jrsdPbsrNo: string; // 관할세관직원ID

  public trnpInryMgmtNo: string; // 운송여정관리번호
  public trnpInryNm: string; // 운송여정명
  public dprp: string; // 출발지
  public vlct1: string; // 경유지1
  public vlct2: string; // 경유지2
  public vlct3: string; // 경유지3
  public vlct4: string; // 경유지4
  public vlct5: string; // 경유지5
  public arlc: string; // 도착지
  public brdrPsgYn: string; // 국경통과여부
  public inryValdPrid: string; // 운송기한

  public currCd: string; // 통화코드
  public fxrt: number; // 환율

  public delYn: string;
  public frstRegstId: string;
  public frstRgsrDttm: string;
  public lastChprId: string;
  public lastChgDttm: string;

  constructor(obj?: any){
    super();
    this.crtfNo = '';

    this.cntyCd2digit = ''; // 국가코드(2자리)
    this.cntyCd3digit = ''; // 국가코드(3자리)
    this.cntyNm = ''; // 국가명
    this.currUtCd = ''; // 통화단위코드
    this.dtFrmt = ''; // 날자포멧

    this.ovrsBucnCd = ''; // 해외거래처코드

    this.tin = ''; // 사업자등록번호
    this.coTpCd = ''; // 업체구분코드
    this.coNm = ''; // 업체명
    this.coAddr = ''; // 업체주소

    this.userId = ''; // 사용자ID
    this.pwd = ''; // 비밀번호
    this.eml = ''; // 이메일
    this.userNm = ''; // 사용자명
    this.emlRcpnYn = ''; // 이메일수신여부

    this.coDclrTpCd = ''; // 업체신고유형코드
    this.coDclrCd = ''; // 업체신고코드

    this.uprOrgnCd = ''; // 상위기관코드
    this.uprOrgnNm = ''; // 상위기관명
    this.orgnCd = ''; // 조직코드
    this.orgnNm = ''; // 조직명
    this.seaYn = ''; // 해상화물취급여부
    this.airYn = ''; // 항공화물취급여부
    this.roadYn = ''; // 육상화물취급여부

    this.pbsrNo = ''; // 세관직원ID
    this.empNm = ''; // 세관직원명
    this.mngrYn = ''; // 관리자여부
    this.csclRespYn = ''; // 통관담당여부
    this.cagRespYn = ''; // 화물담당여부
    this.rskRespYn = ''; // 위험관리담당여부

    this.wrhsNm = ''; // 창고명
    this.ldunPsblYn = ''; // 하역가능여부
    this.wrhsTpCd = ''; // 창고구분코드
    this.jrsdOrgnCd = ''; // 관할조직코드
    this.jrsdPbsrNo = ''; // 관할세관직원ID

    this.trnpInryMgmtNo = ''; // 운송여정관리번호
    this.trnpInryNm = ''; // 운송여정명
    this.dprp = ''; // 출발지
    this.vlct1 = ''; // 경유지1
    this.vlct2 = ''; // 경유지2
    this.vlct3 = ''; // 경유지3
    this.vlct4 = ''; // 경유지4
    this.vlct5 = ''; // 경유지5
    this.arlc = ''; // 도착지
    this.brdrPsgYn = ''; // 국경통과여부
    this.inryValdPrid = ''; // 운송기한

    this.currCd = ''; // 통화코드
    this.fxrt = 0; // 환율

    this.delYn = '';
    this.frstRegstId = '';
    this.frstRgsrDttm = '';
    this.lastChprId = '';
    this.lastChgDttm = '';

    if(ObjectUtil.isNotEmpty(obj)) {
      for(const key in obj) {
        if (obj.hasOwnProperty(key)) {
          if(ObjectUtil.isNotEmpty(obj[key])) {
            this[key] = obj[key];
          }
        }
      }
    }
  }

  public cntnInfoValid = {
    cntyCd2digit: [ValidUtil.required, ValidUtil.minLength(2), ValidUtil.maxLength(2), ValidUtil.isUpperNum],
    cntyCd3digit: [ValidUtil.required, ValidUtil.minLength(3), ValidUtil.maxLength(3), ValidUtil.isUpperNum],
    cntyNm: [ValidUtil.required, ValidUtil.maxLength(256)],
    currUtCd: [ValidUtil.required, ValidUtil.minLength(3), ValidUtil.maxLength(3), ValidUtil.isUpperNum],
    dtFrmt: [ValidUtil.required],
    crtfNo: [ValidUtil.required]
  };

  public ovbcValid = {
    ovrsBucnCd: [ValidUtil.required, ValidUtil.maxLength(17), ValidUtil.isUpperNum],
    cntyCd2digit: [ValidUtil.required, ValidUtil.minLength(2), ValidUtil.maxLength(2), ValidUtil.isUpperNum],
    coNm: [ValidUtil.required, ValidUtil.maxLength(70)],
    coAddr: [ValidUtil.required, ValidUtil.maxLength(140)]
  };

  public coValid = {
    tin: [ValidUtil.required, ValidUtil.maxLength(17), ValidUtil.isUpperNum],
    coTpCd: [ValidUtil.required, ValidUtil.minLength(1), ValidUtil.maxLength(1), ValidUtil.isUpperNum],
    coNm: [ValidUtil.required, ValidUtil.maxLength(70)],
    coAddr: [ValidUtil.required, ValidUtil.maxLength(140)]
  };

  public coUserValid = {
    tin: [ValidUtil.required, ValidUtil.maxLength(17), ValidUtil.isUpperNum],
    userId: [ValidUtil.required, ValidUtil.maxLength(17), ValidUtil.isUpperNum],
    pwd: [ValidUtil.required, ValidUtil.maxLength(70)],
    eml: [ValidUtil.required, ValidUtil.maxLength(50)],
    userNm: [ValidUtil.required, ValidUtil.maxLength(70)],
    emlRcpnYn: [ValidUtil.required, ValidUtil.minLength(1), ValidUtil.maxLength(1), ValidUtil.isUpperNum]
  };

  public coDclrCdValid = {
    tin: [ValidUtil.required, ValidUtil.maxLength(17), ValidUtil.isUpperNum],
    coDclrTpCd: [ValidUtil.required, ValidUtil.minLength(1), ValidUtil.maxLength(1), ValidUtil.isUpperNum],
    coDclrCd: [ValidUtil.required, ValidUtil.minLength(5), ValidUtil.maxLength(5), ValidUtil.isUpperNum]
  };

  public cstmOrgnValid = {
    uprOrgnCd: [ValidUtil.required, ValidUtil.patternType('sctrCd'), ValidUtil.isUpperNum],
    uprOrgnNm: [ValidUtil.required, ValidUtil.maxLength(256)],
    orgnCd: [ValidUtil.required, ValidUtil.patternType('cstmCd'), ValidUtil.isUpperNum],
    orgnNm: [ValidUtil.required, ValidUtil.maxLength(256)],
    seaYn: [ValidUtil.required, ValidUtil.minLength(1), ValidUtil.maxLength(1), ValidUtil.isUpperNum],
    airYn: [ValidUtil.required, ValidUtil.minLength(1), ValidUtil.maxLength(1), ValidUtil.isUpperNum],
    roadYn: [ValidUtil.required, ValidUtil.minLength(1), ValidUtil.maxLength(1), ValidUtil.isUpperNum]
  };

  public cstmEmpValid = {
    orgnCd: [ValidUtil.required, ValidUtil.patternType('cstmCd'), ValidUtil.isUpperNum],
    pbsrNo: [ValidUtil.required, ValidUtil.maxLength(17), ValidUtil.isUpperNum],
    pwd: [ValidUtil.required, ValidUtil.maxLength(70)],
    empNm: [ValidUtil.required, ValidUtil.maxLength(70)],
    eml: [ValidUtil.required, ValidUtil.maxLength(50)],
    mngrYn: [ValidUtil.required, ValidUtil.minLength(1), ValidUtil.maxLength(1), ValidUtil.isUpperNum],
    emlRcpnYn: [ValidUtil.required, ValidUtil.minLength(1), ValidUtil.maxLength(1), ValidUtil.isUpperNum],
    csclRespYn: [ValidUtil.required, ValidUtil.minLength(1), ValidUtil.maxLength(1), ValidUtil.isUpperNum],
    cagRespYn: [ValidUtil.required, ValidUtil.minLength(1), ValidUtil.maxLength(1), ValidUtil.isUpperNum],
    rskRespYn: [ValidUtil.required, ValidUtil.minLength(1), ValidUtil.maxLength(1), ValidUtil.isUpperNum],
  };

  public whrsValid = {
    tin: [ValidUtil.required, ValidUtil.maxLength(17), ValidUtil.isUpperNum],
    coDclrCd: [ValidUtil.required, ValidUtil.minLength(5), ValidUtil.maxLength(5), ValidUtil.isUpperNum],
    wrhsNm: [ValidUtil.required, ValidUtil.maxLength(256)],
    ldunPsblYn: [ValidUtil.required, ValidUtil.minLength(1), ValidUtil.maxLength(1), ValidUtil.isUpperNum],
    wrhsTpCd: [ValidUtil.required, ValidUtil.minLength(1), ValidUtil.maxLength(1), ValidUtil.isUpperNum],
    jrsdOrgnCd: [ValidUtil.required, ValidUtil.patternType('cstmCd'), ValidUtil.isUpperNum],
    jrsdPbsrNo: [ValidUtil.required, ValidUtil.maxLength(17), ValidUtil.isUpperNum],
  };

  public trnpInryValid = {
    trnpInryMgmtNo: [ValidUtil.required, ValidUtil.maxLength(10), ValidUtil.isUpperNum],
    trnpInryNm: [ValidUtil.required, ValidUtil.maxLength(500)],
    dprp: [ValidUtil.required, ValidUtil.patternType('cstmCd'), ValidUtil.isUpperNum],
    vlct1: [ValidUtil.patternType('cstmCd'), ValidUtil.isUpperNum],
    vlct2: [ValidUtil.patternType('cstmCd'), ValidUtil.isUpperNum],
    vlct3: [ValidUtil.patternType('cstmCd'), ValidUtil.isUpperNum],
    vlct4: [ValidUtil.patternType('cstmCd'), ValidUtil.isUpperNum],
    vlct5: [ValidUtil.patternType('cstmCd'), ValidUtil.isUpperNum],
    arlc: [ValidUtil.required, ValidUtil.patternType('cstmCd'), ValidUtil.isUpperNum],
    brdrPsgYn: [ValidUtil.required, ValidUtil.minLength(1), ValidUtil.maxLength(1), ValidUtil.isUpperNum],
  };

  public crtfInfoValid = {
    eml: [ValidUtil.required, ValidUtil.email]
  };

  public fxrtValid = {
    currCd: [ValidUtil.required, ValidUtil.maxLength(3), ValidUtil.isUpperNum],
    fxrt: [ValidUtil.required, ValidUtil.isDecimal]
  };

}
