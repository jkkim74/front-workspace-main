import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';
import { CmmUploadInf } from 'cmm-lib';

/**
 * 공지사항관리 조회 Vo
 *
 * jsj
 */
export class PotRtmtNtcMgrVo extends DefaultVo {

  /** 공지사항일련번호 */
  public ntcMtrSrno: number;
  /** 대상응용분류코드 */
  public trgtAppClsfCdVal: string;
  /** 입력대상응용분류코드 */
  public inputTrgtAppClsfCdVal: Array<string>;
  /** 공지유형 */
  public ntcPtCd: string;
  /** 긴급공지여부 */
  public emrgNtcYn: string;
  /** 공지취소여부 */
  public ntcCnclYn: string;
  /** 조직관리코드 */
  public orgnMgmtCd: string;
  /** 조직코드 */
  public orgnCd: string;
  /** 조직관리코드명 */
  public orgnNm: string;
  /** 공지구분코드 */
  public ntcTpCd: string;
  /** 공지제목 */
  public ntcTtle: string;
  /** 공지내용 */
  public ntcCn: string;
  /** 작성자조직코드 */
  public mdpnOrgnMgmtCd: String;
  /** 작성자ID */
  public mdpnId: string;
  /** 작성자명 */
  public mdpnNm: string;
  /** 공지기관 */
  public mdpnIttNm: string;  
  /** 최초작성일시 */
  public makeDttm: string;
  /** 조회건수 */
  public inqtCnt: number;
  /** 포털게시여부 */
  public prtlBltnYn: string;
  /** 포털게시여부 */
  public ppupBltnYn: string;
  /** 포탈게시일자 */
  public bltnEndYmd: string;
  /** 결재ID */
  public aprvId: string;
  /** 결재처리일시 */
  public aprvDt: string;
  /** 첨부파일ID **/
  public atchFileId: string;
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
  public indivYn: string;
  /** 처리상태코드 */
  public prcsSttsCd: string;
  /** 작성일자(from) */
  public makeDttmFrom: string;
  /** 작성일자(to) */
  public makeDttmTo: string;
  public fileList: CmmUploadInf[];

  constructor(){
    super();

    this.ntcMtrSrno = 0;
    this.trgtAppClsfCdVal = '';
    this.inputTrgtAppClsfCdVal = new Array<string>();
    this.ntcPtCd = '01';
    this.emrgNtcYn = '';
    this.ntcCnclYn = '';
    this.orgnMgmtCd = '';
    this.orgnCd = '';
    this.orgnNm = '';
    this.ntcTpCd = '';
    this.ntcTtle = '';
    this.ntcCn = '';
    this.mdpnOrgnMgmtCd = '';
    this.mdpnId = '';
    this.mdpnNm = '';
    this.mdpnIttNm = '';
    this.makeDttm = '';
    this.inqtCnt = 0;
    this.prtlBltnYn = 'N';
    this.ppupBltnYn = 'N';
    this.bltnEndYmd = '';
    this.aprvId = '';
    this.aprvDt = '';
    this.atchFileId = '';
    this.delYn = '';
    this.frstRegstId = '';
    this.frstRgsrDttm = '';
    this.lastChprId = '';
    this.lastChgDttm = '';
    this.indivYn = 'N';
    this.prcsSttsCd = '';
    this.fileList = [];
  }

  public searchValid = {
    makeDttmFrom: ValidUtil.required,
    makeDttmTo: ValidUtil.required,
    ntcMtrSrno: ValidUtil.maxLength(22),
    trgtAppClsfCd: ValidUtil.maxLength(3),
    orgnMgmtCd: ValidUtil.maxLength(17),
    ntcTpCd: ValidUtil.maxLength(2),
    ntcTtle: ValidUtil.maxLength(300),
    // ntcCn: ValidUtil.maxLength(4000),
    mdpnId: ValidUtil.maxLength(50),
    inqtCnt: ValidUtil.maxLength(22),
    prtlBltnYn: ValidUtil.maxLength(1),
    aprvId: ValidUtil.maxLength(19)
  };

  public inputValid = {
    ntcPtCd : [ValidUtil.required, ValidUtil.maxLength(2)],
    ntcMtrSrno: [ValidUtil.required, ValidUtil.maxLength(22)],
    // inputTrgtAppClsfCdVal: ValidUtil.required,
    // ntcTpCd: [ValidUtil.required, ValidUtil.maxLength(2)],
    ntcTtle: [ValidUtil.required, ValidUtil.maxLength(300)],
    // ntcCn: [ValidUtil.required, ValidUtil.maxLength(4000)],
    orgnMgmtCd: [],
    aprvId: ValidUtil.maxLength(19),
    mdpnId: ValidUtil.maxLength(50),
    inqtCnt: ValidUtil.maxLength(22),
    prtlBltnYn: ValidUtil.maxLength(1)
  };
}
