import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
 * 역할화면연결 Vo
 *
 * Jeong SeungJin
 */
export class PotRoleScrnCnctVo extends DefaultVo {
  /** 응용분류코드 */
  public appClsfCd: string;
  /** 업무분류코드 */
  public bsopClsfCd: string;
  /** 역할ID */
  public roleId: string;
  /** 역할명 */
  public roleNm: string;
  /** 화면ID */
  public scrnId: string;
  /** 화면명 */
  public scrnNm: string;

  /** 자식노드 */
  public cNode: string;
  /** 부모노드 */
  public pNode: string;
  /** 노드명 */
  public nodeNm: string;

  constructor(){
    super();

    this.appClsfCd = '';
    this.bsopClsfCd = '';
    this.roleId = '';
    this.roleNm = '';
    this.scrnId = '';
    this.scrnNm = '';
    
    this.cNode = '';
    this.pNode = '';
    this.nodeNm = '';
  }

  public searchValid = {
    appClsfCd: [ValidUtil.required]
  };

  public insertValid = {
    scrnId: [ValidUtil.required, ValidUtil.maxLength(17)]
  };
}
