import { CmmUploadInf } from 'cmm-lib';
import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
 * 개선의견 조직 이력 조회 Vo
 *
 * jsj
 */
export class PotPtmtImpvOpinOrgnHVo extends DefaultVo {

  /** 개선의견일련번호 */
  public impvOpinSrno: number;
  /** 조직일련번호 */
  public orgnSrno: number;
  /** 조직관리코드 */
  public orgnMgmtCd: string;
  /** 조직코드 */
  public orgnCd: string;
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

  constructor(){
    super();

    this.impvOpinSrno = 0;
    this.orgnSrno = 0;
    this.orgnMgmtCd = '';
    this.orgnCd = '';
    this.delYn = '';
    this.frstRegstId = '';
    this.frstRgsrDttm = '';
    this.lastChprId = '';
    this.lastChgDttm = '';
  }

  public inputValid = {
    impvOpinSrno: [ValidUtil.required, ValidUtil.maxLength(22)],
    orgnSrno: ValidUtil.maxLength(3),
    orgnMgmtCd: [ValidUtil.required, ValidUtil.maxLength(17)],
    delYn: ValidUtil.maxLength(1)
  };

}
