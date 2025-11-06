import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
 * 기관사용자 권한 Vo
 *
 * Jeong SeungJin
 */
export class PotIttuserAuthVo extends DefaultVo {

  /** 기관코드 */
  public ittCd: string;
  /** 사용자ID */
  public userId: string;
  /** 역할ID */
  public roleId: string;
  /** 조직코드 */
  public orgnCd: string;
  /** 조직명 */
  public orgnNm: string;
  /** 조직관리코드 */
  public orgnMgmtCd: string;
  /** 권한등록일자 */
  public authRgsrDt: string;
  /** 사용여부 */
  public useYn: string;
  /** 삭제여부 */
  public delYn: string;
  
  /** 응용분류코드 */
  public appClsfCd: string;
  /** 업무분류코드 */
  public bsopClsfCd: string;
  /** 역할명 */
  public roleNm: string;

  /** 권한부여코드 */
 public authAthzCd: string;

  constructor(){
    super();

    this.ittCd = '';
    this.userId = '';
    this.roleId = '';
    this.orgnMgmtCd = '';
    this.authRgsrDt = '';
    this.useYn = '';
    this.delYn = '';
    this.appClsfCd = '';
    this.bsopClsfCd = '';
    this.roleNm = '';
    this.authAthzCd = '';
  }

  public searchValid = {
    appClsfCd:   ValidUtil.required
  };
}
