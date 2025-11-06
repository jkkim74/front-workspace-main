import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
 * My TODO Vo
 *
 * Jeong SeungJin
 */
export class PotMytodoVo extends DefaultVo{
  /** 할일ID */
  public todoId: string;
  /** 응용분류코드 */
  public appClsfCd: string;
  /** 업무분류코드 */
  public bsopClsfCd: string;
  /** 할일상태코드 */
  public todoSttsCd: string;
  /** 할일업무구분코드 */
  public todoBsopTpCd: string;
  /** 할일참조번호 */
  public todoReffNo: string;
  /** 문서상세코드 */
  public docDtlCd: string;
  /** 등록일시 */
  public rgsrDttm: string;
  /** 담당자ID */
  public chpnId: string;
  /** 담당자명 */
  public chpnNm: string;
  /** 차수 */
  //public mdfyDgcnt: number;
  /** 내비게이션조회여부: 화면상단 Navbar에서 조회하는 경우에 대한 flag. DB에서 페이징처리를 할지 말지를 결정 */
  public navbarYn: string;

  constructor(){
    super();
    this.todoId = '';
    this.appClsfCd = '';
    this.bsopClsfCd = '';
    this.todoSttsCd = '';
    this.todoBsopTpCd = '';
    this.todoReffNo = '';
    this.docDtlCd = '';
    this.rgsrDttm = '';
    this.chpnId = '';
    this.chpnNm = '';
    // this.mdfyDgcnt = 0;
    this.navbarYn = '';
  }

  public searchValid = {
    searchKeywordFrom : ValidUtil.required,
    searchKeywordTo : ValidUtil.required
  };

  public inputValid = {
  };
}
