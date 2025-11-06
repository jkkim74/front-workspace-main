import { CmmUploadInf } from 'cmm-lib';
import { DefaultVo } from 'cmm-lib';
import { PotMyptQestAnswVo } from './pot-mypt-qest-answ-vo';
import { ValidUtil } from 'cmm-lib';

/**
 * Q&A 조회 Vo
 *
 * jsj
 */
export class PotMyptQestVo extends DefaultVo {

  /** 질문일련번호 */
  public qestSrno: number;
  /** 응용분류코드 */
  public appClsfCd: string;
  /** 조직관리코드 */
  public orgnMgmtCd: string;
  /** 질문제목 */
  public qestTtle: string;
  /** 질문내용 */
  public qestCn: string;
  /** 작성자ID */
  public mdpnId: string;
  /** 작성자명 */
  public mdpnNm: string;
  /** 작성일자 */
  public makeDt: string;
  /** 조회건수 */
  public inqtCnt: number;
  /** 공개여부 */
  public oppbYn: string;
  /** 첨부파일ID */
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
  /** 첨부파일 목록*/
  public fileList: CmmUploadInf[];
  /** 댓글목록 */
  public answList: Array<PotMyptQestAnswVo>;
  /** 조직코드 */
  public orgnCd: string;
  /** 조직명 */
  public orgnNm: string;

  constructor(){
    super();

    this.qestSrno = 0;
    this.appClsfCd = '';
    this.orgnMgmtCd = '';
    this.qestTtle = '';
    this.qestCn = '';
    this.mdpnId = '';
    this.mdpnNm = '';
    this.makeDt = '';
    this.inqtCnt = 0;
    this.oppbYn = 'Y';
    this.atchFileId = '';
    this.delYn = '';
    this.frstRegstId = '';
    this.frstRgsrDttm = '';
    this.lastChprId = '';
    this.lastChgDttm = '';
    this.fileList = [];
    this.answList = new Array<PotMyptQestAnswVo>();
    this.orgnCd = '';
    this.orgnNm = '';
  }

  public searchValid = {
    searchKeywordFrom: ValidUtil.required,
    searchKeywordTo: ValidUtil.required,
    appClsfCd: ValidUtil.maxLength(3),
    orgnMgmtCd: ValidUtil.maxLength(17),
    qestTtle: ValidUtil.maxLength(300),
    mdpnId: ValidUtil.maxLength(50),
    makeDt: ValidUtil.maxLength(10)
  };

  public inputValid = {
    qestSrno: ValidUtil.maxLength(22),
    appClsfCd: ValidUtil.maxLength(3),
    orgnMgmtCd: ValidUtil.maxLength(17),
    qestTtle: [ValidUtil.required, ValidUtil.maxLength(300)],
    qestCn: [ValidUtil.required, ValidUtil.byteMax(15000)],
    mdpnId: ValidUtil.maxLength(50),
    makeDt: ValidUtil.maxLength(10),
    inqtCnt: ValidUtil.maxLength(22),
    atchFileId: ValidUtil.maxLength(18),
    delYn: ValidUtil.maxLength(1)
  };
}
