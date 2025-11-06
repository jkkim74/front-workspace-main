import { Injectable } from '@angular/core';
import { ArrayUtil, CmmCodeService, CmmGatewayService } from 'cmm-lib';

import { PotRoleScrnCnctVo } from '../model/pot-role-scrn-cnct-vo';
import { PotUserRoleVo } from '../model/pot-user-role-vo';

/**
 * 역할화면 연결 서비스
 *
 * Jeong SeungJin
 */
@Injectable({
  providedIn: 'root'
})
export class PotRoleScrnCnctService {

  constructor(
    public cmmGateway: CmmGatewayService,
    private cmmCodeService: CmmCodeService
  ) { }

  /**
   * 역할 목록조회
   */
  public selectUserRoleTreeList(searchVo: PotUserRoleVo){
    return this.cmmGateway.post('pot/ptmt/auth/selectCnctRoleList.do', searchVo);
  }

  /**
   * 역할별화면 목록조회
   */
  public selectRoleScrnList(searchVo: PotRoleScrnCnctVo){
    return this.cmmGateway.post('pot/ptmt/auth/selectRoleScrnList.do', searchVo);
  }

  /**
   * 역할 화면 등록
   */
  public insertRoleScrnCnct(paramList: Array<PotRoleScrnCnctVo>){
    return this.cmmGateway.post('pot/ptmt/auth/insertRoleScrnCnct.do', paramList);
  }

  /**
   * 역할 화면 삭제
   */
  public deleteRoleScrnCnct(paramList: Array<PotRoleScrnCnctVo>){
    return this.cmmGateway.post('pot/ptmt/auth/deleteRoleScrnCnct.do', paramList);
  }

  /**
   * 역할목록 트리구성
   */
  public createRoleTree(roleList: Array<PotUserRoleVo>, appClsfCd: string){
    if(ArrayUtil.isEmpty(roleList)) {
      return [];
    }
    const treeList: Array<PotUserRoleVo> = [];

    const rootNode = new PotUserRoleVo();
    rootNode.cNode = appClsfCd;
    rootNode.nodeNm = this.cmmCodeService.getCode('COM_0033', appClsfCd);
    treeList.push(rootNode);

    const codeCOM0022 = this.cmmCodeService.codeList.get('COM_0022');
    codeCOM0022.forEach(item => {
      const bsopItem = new PotUserRoleVo();
      bsopItem.cNode = item.item;
      bsopItem.pNode = appClsfCd;
      bsopItem.nodeNm = this.cmmCodeService.getCode('COM_0022', item.item);
      treeList.push(bsopItem);
    });

    roleList.map(item => {
      item.cNode = item.roleId;
      item.pNode = item.bsopClsfCd;
      item.nodeNm = item.roleNm;
    });
    treeList.push(...roleList);
    
    return ArrayUtil.arrayToTree(treeList, {parentProperty: 'pNode', customID: 'cNode'});
  }

  /**
   * 역할목록 트리구성
   */
   public createIttRoleTree(roleList: Array<PotUserRoleVo>, appClsfCd: string, ittCd: string){
    if(ArrayUtil.isEmpty(roleList)) {
      return [];
    }
    const treeList: Array<PotUserRoleVo> = [];

    const rootNode = new PotUserRoleVo();
    rootNode.cNode = appClsfCd;
    rootNode.nodeNm = this.cmmCodeService.getCode('COM_0033', appClsfCd);
    rootNode.ittCd = ittCd;
    treeList.push(rootNode);

    const codeCOM0022 = this.cmmCodeService.codeList.get('COM_0022');
    codeCOM0022.forEach(item => {
      const bsopItem = new PotUserRoleVo();
      bsopItem.cNode = item.item;
      bsopItem.pNode = appClsfCd;
      bsopItem.nodeNm = this.cmmCodeService.getCode('COM_0022', item.item);
      bsopItem.ittCd = ittCd;
      treeList.push(bsopItem);
    });

    roleList.map(item => {
      item.cNode = item.roleId;
      item.pNode = item.bsopClsfCd;
      item.nodeNm = item.roleNm;
      item.ittCd = item.ittCd;
    });
    treeList.push(...roleList);
    
    return ArrayUtil.arrayToTree(treeList, {parentProperty: 'pNode', customID: 'cNode'});
  }
}
