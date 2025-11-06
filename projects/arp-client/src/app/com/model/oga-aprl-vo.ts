import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';
import { OgaAprvOrdrVo } from './oga-aprv-ordr-vo';

/**
 * 결재선 Vo
 *
 * Jeong SeungJin
 */
export class OgaAprlVo extends DefaultVo{
  /** 사용자ID */
  public userId: string;
  /** 결재선일련번호 */
  public aprlSrno: number;
  /** 결재선명 */
  public aprlNm: string;
  /** 결재선설명 */
  public aprlDesc: string;
  /** 기본결재선여부 */
  public bscsAprlYn: string;
  /** 결재ID */
  public aprvId: string;
  /** 결재사용자ID */
  public aprvEmpUserId: string;
  /** 결재사용자명 */
  public aprvEmpUserNm: string;
  /** object list */
  public aprvOrdrLst: Array<OgaAprvOrdrVo> = new Array<OgaAprvOrdrVo>();

  constructor(){
    super();
    this.userId = '';
    this.aprlSrno = 0;
    this.aprlNm = '';
    this.aprlDesc = '';
    this.bscsAprlYn = 'N';
    this.aprvId = '';
    this.aprvEmpUserId = '';
    this.aprvEmpUserNm = '';
  }

  public searchValid = {

  };

  public inputValid = {

  };

  public saveInputValid = {
    aprlNm: [ValidUtil.required, ValidUtil.maxLength(300)],
    aprlDesc: ValidUtil.maxLength(750)
  };
}
