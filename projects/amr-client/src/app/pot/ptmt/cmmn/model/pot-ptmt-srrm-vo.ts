import { CmmUploadInf } from 'cmm-lib';
import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
 * 자료실관리 조회 Vo
 *
 * jsj
 */
export class PotPtmtSrrmVo extends DefaultVo {

  /** 자료실일련번호 */
  public srrmSrno: number;
  /** 대상응용분류코드값 */
  public trgtAppClsfCdVal: string;
  /** 입력대상응용분류코드 */
  public inputTrgtAppClsfCdVal: Array<string>;
  /** 자료실구분코드 */
  public srrmTpCd: string;
  /** 자료실제목 */
  public srrmTtle: string;
  /** 자료실내용 */
  public srrmCn: string;
  /** 작성자ID */
  public mdpnId: string;
  /** 작성자명 */
  public mdpnNm: string;
  /** 작성자기관명 */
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
  /** 첨부파일목록 */
  public fileList: CmmUploadInf[];

  constructor(){
    super();

    this.srrmSrno = 0;
    this.trgtAppClsfCdVal = '';
    this.inputTrgtAppClsfCdVal = new Array<string>();    
    this.srrmTpCd = '';
    this.srrmTtle = '';
    this.srrmCn = '';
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
    this.fileList= [];
  }

  public searchValid = {
    searchKeywordFrom: ValidUtil.required,
    searchKeywordTo: ValidUtil.required,
    srrmSrno: ValidUtil.maxLength(22),
    trgtAppClsfCd: ValidUtil.maxLength(3),
    srrmTpCd: ValidUtil.maxLength(2),
    srrmTtle: ValidUtil.maxLength(300),
    srrmCn: ValidUtil.maxLength(4000),
    mdpnId: ValidUtil.maxLength(50),
    inqtCnt: ValidUtil.maxLength(22),
    prtlBltnYn: ValidUtil.maxLength(1),
    atchFileId: ValidUtil.maxLength(18)
  };

  public inputValid = {
    srrmSrno: [ValidUtil.required, ValidUtil.maxLength(22)],
    inputTrgtAppClsfCdVal: ValidUtil.required,
    srrmTpCd: [ValidUtil.required, ValidUtil.maxLength(2)],
    srrmTtle: [ValidUtil.required, ValidUtil.maxLength(300)],
    srrmCn: [ValidUtil.required, ValidUtil.maxLength(4000)],
    mdpnId: ValidUtil.maxLength(50),
    inqtCnt: ValidUtil.maxLength(22),
    prtlBltnYn: [ValidUtil.required, ValidUtil.maxLength(1)],
    atchFileId: ValidUtil.maxLength(18)
  };
}
