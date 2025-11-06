import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
 * 결재순서 Vo
 *
 * Jeong SeungJin
 */
export class OgaAprvOrdrVo extends DefaultVo{
  /** 그리드선택 */
  public chkSel: boolean;
  /** 사용자ID */
  public userId: string;
  /** 결재선일련번호 */
  public aprlSrno: number;
  /** 결재선상세일련번호 */
  public aprlDtlSrno: number;
  /** 결재순서 */
  public aprvOrdr: number;
  /** 결재사용자ID */
  public aprvEmpUserId: string;
  /** 결재사용자명 */
  public aprvEmpUserNm: string;
  /** 결재자기관명 */
  public aprvIttNm: string;
  /** 결재자부서명 */
  public aprvOrgnNm: string;
  /** 결재ID */
  public aprvId: string;
  /** 결재결과코드 */
  public aprvRsltCd: string;
  /** 수정구분 */
  public editTp: string;

  constructor(){
    super();
    this.chkSel = false;
    this.userId = '';
    this.aprlSrno = 0;
    this.aprlDtlSrno = 0;
    this.aprvOrdr = 0;
    this.aprvEmpUserId = '';
    this.aprvEmpUserNm = '';
    this.aprvIttNm = '';
    this.aprvOrgnNm = '';
    this.editTp = '';
  }

  public searchValid = {

  };

  public inputValid = {

  };
}
