import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';

import { PotSysMenuVo } from '../model/pot-sys-menu-vo';
import { PotMenuScrnCnctVo } from '../model/pot-menu-scrn-cnct-vo';

/**
 * 메뉴화면 연결 서비스
 *
 * Jeong SeungJin
 */
@Injectable({
  providedIn: 'root'
})
export class PotMenuScrnCnctService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * 메뉴 목록 트리조회
   */
  public selectCnctMenuList(searchVo: PotSysMenuVo){
    return this.cmmGateway.post('pot/ptmt/auth/selectCnctMenuList.do', searchVo);
  }

  /**
   * 메뉴 목록 트리조회
   */
  public selectMenuScrnCnct(searchVo: PotSysMenuVo){
    return this.cmmGateway.post('pot/ptmt/auth/selectMenuScrnCnct.do', searchVo);
  }

  /**
   * 메뉴화면연결등록
   */
  public insertMenuScrnCnct(paramVo: PotMenuScrnCnctVo){
    return this.cmmGateway.post('pot/ptmt/auth/insertMenuScrnCnct.do', paramVo);
  }

  /**
   * 메뉴화면연결삭제
   */
  public deleteMenuScrnCnct(paramVo: PotMenuScrnCnctVo){
    return this.cmmGateway.post('pot/ptmt/auth/deleteMenuScrnCnct.do', paramVo);
  }
}
