import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';
import { CmmUploadInf } from 'cmm-lib';

/**
 * FAQ관리 조회 Vo
 *
 * jsj
 */
export class PotPtmtFaqVo extends DefaultVo {

  /** FAQ일련번호 */
  public faqSrno: number;

  /** 대상응용분류코드값 */
  public trgtAppClsfCdVal: string;

  /** 입력대상응용분류코드값 */
  public inputTrgtAppClsfCdVal: Array<string>;

  /** FAQ구분코드 */
  public faqTpCd: string;

  /** FAQ제목 */
  public faqTtle: string;

  /** FAQ내용 */
  public faqCn: string;

  /** 작성자ID */
  public mdpnId: string;

  /** 작성자명 */
  public mdpnNm: string;

  /** 작성자 기관명 */
  public mdpnIttNm: string;

  /** 작성일시 */
  public makeDttm: string;

  /** 조회건수 */
  public inqtCnt: number;

  /** 포털게시여부 */
  public prtlBltnYn: string;

  /** 첨부파일ID **/
  public atchFileId: string;

  /** 첨부파일명 **/
  public atchFileNm: string;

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

  /** 운영자여부 */
  public faqOptrYn: string;

  /** 작성자 기관코드 */
  public mdpnIttCd: string;

  /** 첨부파일 목록 */
  public fileList: CmmUploadInf[];

  constructor(){
    super();

    this.faqSrno = 0;
    this.trgtAppClsfCdVal = '';
    this.inputTrgtAppClsfCdVal = new Array<string>();
    this.faqTpCd = '';
    this.faqTtle = '';
    this.faqCn = '';
    this.mdpnId = '';
    this.mdpnNm = '';
    this.mdpnIttNm = '';
    this.makeDttm = '';
    this.inqtCnt = 0;
    this.prtlBltnYn = 'N';
    this.atchFileId = '';
    this.atchFileNm = '';
    this.delYn = '';
    this.frstRegstId = '';
    this.frstRgsrDttm = '';
    this.lastChprId = '';
    this.lastChgDttm = '';
    this.faqOptrYn = '';
    this.mdpnIttCd = '';
    this.fileList = [];
  }

  public searchValid = {
    searchKeywordFrom: ValidUtil.required,
    searchKeywordTo: ValidUtil.required,
    faqSrno: ValidUtil.maxLength(22),
    trgtAppClsfCdVal: ValidUtil.maxLength(3),
    faqTpCd: ValidUtil.maxLength(3),
    faqTtle: ValidUtil.maxLength(300),
    faqCn: ValidUtil.maxLength(4000),
    mdpnId: ValidUtil.maxLength(50),
    inqtCnt: ValidUtil.maxLength(22),
    prtlBltnYn: ValidUtil.maxLength(1),
    atchFileId: ValidUtil.maxLength(18)
  };

  public inputValid = {
    faqSrno: [ValidUtil.required, ValidUtil.maxLength(22)],
    inputTrgtAppClsfCdVal: ValidUtil.required,
    faqTpCd: [ValidUtil.required, ValidUtil.maxLength(3)],
    faqTtle: [ValidUtil.required, ValidUtil.maxLength(300)],
    faqCn: [ValidUtil.required, ValidUtil.maxLength(4000)],
    mdpnId: ValidUtil.maxLength(50),
    inqtCnt: ValidUtil.maxLength(22),
    prtlBltnYn: [ValidUtil.required, ValidUtil.maxLength(1)],
    atchFileId: ValidUtil.maxLength(18)
  };
}
