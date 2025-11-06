import { CmmUploadInf } from 'cmm-lib';
import { DefaultVo } from 'cmm-lib';
import { ItemInf } from 'cmm-lib';
import { PotMyptNtarScmiVo } from './pot-mypt-ntar-scmi-vo';
import { ValidUtil } from 'cmm-lib';

/**
 * 게시판 조회 Vo
 *
 * jsj
 */
export class PotMyptNtarVo extends DefaultVo {

  /** 게시물일련번호 */
  public ntarSrno: number;
  /** 응용분류코드 */
  public appClsfCd: string;
  /** 게시물제목 */
  public ntarTtle: string;
  /** 게시물내용 */
  public ntarCn: string;
  /** 작성자ID */
  public mdpnId: string;
  /** 작성자명 */
  public mdpnNm: string;
  /** 작성일시 */
  public makeDttm: string;
  /** 조회건수 */
  public inqtCnt: number;
  /** 추천건수 */
  public rcogCnt: number;
  /** 댓글건수 */
  public scmiCnt: number;
  /** 조회사용자추천건수 */
  public userRcogCnt: number;
  /** 첨부파일ID **/
  public atchFileId: string;
  /** 삭제여부 **/
  public delYn: string;
  /** 최초등록자ID **/
  public frstRegstId: string;
  /** 최초등록일시 **/
  public frstRgsrDttm: string;
  /** 최종변경자ID **/
  public lastChprId: string;
  /** 최종변경일시 **/
  public lastChgDttm: string;
  /** 삭제여부 **/
  public ntarDelYn: string;
  /** 첨부파일 목록 */
  public fileList: CmmUploadInf[];
  /** 댓글목록 */
  public scmiList: Array<PotMyptNtarScmiVo>;
  /** 게시물 댓글 내역 조회 Vo */
  public PotMyptNtarScmiVo: PotMyptNtarScmiVo;


  constructor(){
    super();

    this.ntarSrno = 0;
    this.appClsfCd = '';
    this.ntarTtle = '';
    this.ntarCn = '';
    this.mdpnId = '';
    this.mdpnNm = '';
    this.makeDttm = '';
    this.inqtCnt = 0;
    this.rcogCnt = 0;
    this.scmiCnt = 0;
    this.userRcogCnt = 0;
    this.atchFileId = '';
    this.delYn = '';
    this.frstRegstId = '';
    this.frstRgsrDttm = '';
    this.lastChprId = '';
    this.lastChgDttm = '';
    this.ntarDelYn = '';
    this.fileList = [];
    this.scmiList = new Array<PotMyptNtarScmiVo>();
    this.PotMyptNtarScmiVo = new PotMyptNtarScmiVo();
  }

  public searchValid = {
    searchKeywordFrom: ValidUtil.required,
    searchKeywordTo: ValidUtil.required,
    ntarSrno: ValidUtil.maxLength(22),
    appClsfCd: ValidUtil.maxLength(3),
    ntarTtle: ValidUtil.maxLength(300),
    mdpnNm: ValidUtil.maxLength(70)
  };

  public inputValid = {
    ntarSrno: ValidUtil.maxLength(22),
    appClsfCd: ValidUtil.maxLength(3),
    ntarTtle: [ValidUtil.required, ValidUtil.maxLength(300)],
    ntarCn: [ValidUtil.required, ValidUtil.byteMax(15000)],
  };
}
