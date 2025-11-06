import { CmmLangVo, DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
 * 사용자역할 Vo
 *
 * Jeong SeungJin
 */
export class PotUserRoleVo extends DefaultVo {

  /** 역할ID */
  public roleId: string;
  /** 응용분류코드 */
  public appClsfCd: string;
  /** 업무분류코드 */
  public bsopClsfCd: string;
  /** 역할명 */
  public roleNm: string;
  /** 역할설명 */
  public roleDesc: string;
  /** 역할유형코드 */
  public rolePtCd: string;
  /** 역할업무구분코드 */
  public roleBsopTpCd: string;
  /** 역할사용자구분코드 */
  public roleUserTpCd: string;
  /** 업체신고유형코드 */
  public coDclrTpCd: string;
  /** 기관유형코드 */
  public ittTpCd: string;
  /** 기관코드 */
  public ittCd: string;
  /** 사용여부 */
  public useYn: string;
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

  /** 언어목록 */
  public langList: Array<CmmLangVo>;

  /** 자식노드 */
  public cNode: string;
  /** 부모노드 */
  public pNode: string;
  /** 노드명 */
  public nodeNm: string;

  constructor(){
    super();

    this.roleId = '';
    this.appClsfCd = '';
    this.bsopClsfCd = '';
    this.roleNm = '';
    this.roleDesc = '';
    this.rolePtCd = '';
    this.roleBsopTpCd = '';
    this.roleUserTpCd = '';
    this.coDclrTpCd = '';
    this.ittTpCd = '';
    this.ittCd = '';
    this.useYn = '';
    this.delYn = '';
    this.frstRgsrDttm = '';
    this.frstRegstId = '';
    this.lastChgDttm = '';
    this.lastChprId = '';

    this.langList = new Array<CmmLangVo>();
  }

  public searchValid = {
    roleId: ValidUtil.maxLength(30),
    appClsfCd: ValidUtil.maxLength(3),
    bsopClsfCd: ValidUtil.maxLength(3),
    roleNm: ValidUtil.maxLength(75),
  };

  public inputValid = {
    appClsfCd: [ValidUtil.required, ValidUtil.maxLength(3)],
    bsopClsfCd: [ValidUtil.required, ValidUtil.maxLength(3)],
    roleDesc: ValidUtil.maxLength(750),
    rolePtCd: [ValidUtil.required]
  };
}
