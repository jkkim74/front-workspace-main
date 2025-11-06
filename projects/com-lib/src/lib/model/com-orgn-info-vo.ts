import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

export class ComOrgnInfoVo extends DefaultVo {
  /** 조직관리코드 */
  public orgnMgmtCd: string;
  /** 조직코드 */
  public orgnCd: string;
  /** 조직명 */
  public orgnNm: string;
  /** 조직구분코드 */
  public orgnTpCd: string;
  /** 조직구분코드명 */
  public orgnTpNm: string;
  /** 섹터코드 */
  public sctrCd: string;
  /** 상위조직코드 */
  public uprOrgnCd: string;
  /** 최상위조직관리코드 */
  public hsrkOrgnMgmtCd: string;
  /** 상위조직관리코드 */
  public uprOrgnMgmtCd: string;
  
  /** 조직설명 */
  public orgnDesc: string;
  /** 조직지역코드 */
  public orgnRegnCd: string;
  /** 조직주소 */
  public orgnAddr: string;
  /** 대표전화번호 */
  public rprsTlphNo: string;
  /** 대표팩스번호 */
  public rprsFaxNo: string;  
  /** 조직상태코드 */
  public orgnSttsCd: string;
  /** 조직표시순서 */
  public orgnIndcOrdr: number;
  /** 경로 */
  public orgnPath: string;
  /** level */
  public lev: string;
  /** displayName */
  public displayName: string;
  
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
  /** 최초 여부 */
  // public firstChk: boolean;
  /** 체크박스 */
  public chkSel: boolean;
  /** 최초체크 */
  public frstChk: string;
  /** inputCds */
  public inputCds: string;
  /** locale */
  public locale: string;
  /** 다건선택 조직코드 */
  public orgnCds: string;
  /** 조회 제외 조직코드  */
  public orgnCdNot: string;
  // public orgnTpCds: Array<String> = new Array<String>();
  

  constructor(){
    super();

    this.orgnMgmtCd = '';
    this.orgnNm = '';
    this.orgnCd = '';
    this.sctrCd = '';
    this.orgnCds = '';
    this.orgnTpCd = '';
    this.orgnTpNm = '';
    this.uprOrgnCd = '';

    this.orgnNm = '';
    this.orgnDesc = '';
    this.orgnRegnCd = '';
    this.orgnAddr = '';
    this.rprsTlphNo = '';
    this.rprsFaxNo = '';
    this.hsrkOrgnMgmtCd = '';
    this.uprOrgnMgmtCd = '';
    this.orgnSttsCd = '';
    this.orgnIndcOrdr = 0;
    this.delYn = '';
    this.frstRegstId = '';
    // this.frstRgsrDttmFrom = '';
    // this.frstRgsrDttmTo = '';
    this.frstRgsrDttm = '';
    this.lastChprId = '';
    // this.lastChgDttmFrom = '';
    // this.lastChgDttmTo = '';
    this.lastChgDttm = '';
    // this.firstChk = false;
    this.chkSel = false;
    this.frstChk = 'on';
    this.inputCds = '';
    this.locale = '';
    this.orgnCdNot = '';
    this.orgnPath = '';
    this.lev = '';
    this.displayName = '';
    // this.orgnTpCds = new Array<String>();
  }

  public searchValid = {
    orgnMgmtCd: ValidUtil.maxLength(17),
    orgnCd: ValidUtil.maxLength(5),
    orgnTpCd: ValidUtil.maxLength(2),
    orgnNm: ValidUtil.maxLength(200),
  };
}
