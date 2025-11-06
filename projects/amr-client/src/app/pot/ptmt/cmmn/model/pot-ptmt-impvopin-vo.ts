import { CmmUploadInf } from 'cmm-lib';
import { DefaultVo } from 'cmm-lib';
import { PotPtmtImpvOpinAnswVo } from './pot-ptmt-impvopinansw-vo';
import { ValidUtil } from 'cmm-lib';

/**
 * 개선의견관리 조회 Vo
 *
 * jsj
 */
export class PotPtmtImpvopinVo extends DefaultVo {

  /** 개선의견일련번호 */
  public impvOpinSrno: number;
  /** 응용분류코드 */
  public appClsfCd: string;
  /** 개선의견구분코드 */
  public impvOpinTpCd: string;
  /** 개선의견제목 */
  public impvOpinTtle: string;
  /** 개선의견내용 */
  public impvOpinCn: string;
  /** 작성자ID */
  public mdpnId: string;
  /** 작성자명 */
  public mdpnNm: string;
  /** 작성일자 */
  public makeDt: string;
  /** 조회건수 */
  public inqtCnt: number;
  /** 첨부파일ID */
  public atchFileId: string;
  /** 처리상태코드 */
  public prcsSttsCd: string;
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
  /** 조직관리코드 */
  public orgnMgmtCd: string;
  /** 조직코드 */
  public orgnCd: string;
  /** 조직명 */
  public orgnNm: string;  
  /** 첨부파일목록 */
  public fileList: CmmUploadInf[];
  /** 답변내역목록 */
  public answList: Array<PotPtmtImpvOpinAnswVo>;
  /** 답변내역 */
  public potPtmtImpvOpinAnswVo: PotPtmtImpvOpinAnswVo;

  public inqTp: string; // I, A(ALL)

  constructor(){
    super();
    this.inqTp = '';
    this.impvOpinSrno = 0;
    this.appClsfCd = '';
    this.impvOpinTpCd = '';
    this.impvOpinTtle = '';
    this.impvOpinCn = '';
    this.mdpnId = '';
    this.mdpnNm = '';
    this.makeDt = '';
    this.inqtCnt = 0;
    this.atchFileId = '';
    this.prcsSttsCd = '';
    this.delYn = '';
    this.frstRegstId = '';
    this.frstRgsrDttm = '';
    this.lastChprId = '';
    this.lastChgDttm = '';
    this.orgnMgmtCd = '';
    this.orgnCd = '';
    this.fileList = [];
    this.answList = new Array<PotPtmtImpvOpinAnswVo>();
  }

  public searchValid = {
    searchKeywordFrom: ValidUtil.required,
    searchKeywordTo: ValidUtil.required,
    impvOpinSrno: ValidUtil.maxLength(22),
    appClsfCd: ValidUtil.maxLength(3),
    impvOpinTpCd: ValidUtil.maxLength(2),
    impvOpinTtle: ValidUtil.maxLength(300)
  };

  public inputValid = {
    impvOpinSrno: ValidUtil.maxLength(22),
    appClsfCd: ValidUtil.maxLength(3),
    impvOpinTpCd: [ValidUtil.required, ValidUtil.maxLength(2)],
    impvOpinTtle: [ValidUtil.required, ValidUtil.maxLength(300)],
    impvOpinCn: ValidUtil.maxLength(4000),
    mdpnId: ValidUtil.maxLength(50),
    makeDt: ValidUtil.maxLength(10),
    inqtCnt: ValidUtil.maxLength(22),
    orgnMgmtCd: ValidUtil.maxLength(17),
    atchFileId: ValidUtil.maxLength(18)
  };
}
