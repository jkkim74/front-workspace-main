import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';

import { PotSysMenuVo } from '../model/pot-sys-menu-vo';

/**
 * 시스템 메뉴 서비스
 *
 * Jeong SeungJin
 */
@Injectable({
  providedIn: 'root'
})
export class PotSysMenuService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * 메뉴 목록조회
   */
  public selectSysMenuList(searchVo: PotSysMenuVo){
    return this.cmmGateway.post('pot/ptmt/auth/selectSysMenuList.do', searchVo);
  }

  /**
   * 시스템메뉴 언어별 상세 조회
   */
   public selectSysMenuNmList(searchVo: PotSysMenuVo){
    return this.cmmGateway.post('pot/ptmt/auth/selectSysMenuNmList.do', searchVo);
  }

  /**
   * 시스템메뉴 등록
   */
  public insertSysMenu(paramVo: PotSysMenuVo){
    return this.cmmGateway.post('pot/ptmt/auth/insertSysMenu.do', paramVo);
  }

  /**
   * 시스템메뉴 수정
   */
  public updateSysMenu(paramVo: PotSysMenuVo){
    return this.cmmGateway.post('pot/ptmt/auth/updateSysMenu.do', paramVo);
  }

  /**
   * 시스템메뉴 삭제
   */
  public deleteSysMenu(paramVo: PotSysMenuVo){
    return this.cmmGateway.post('pot/ptmt/auth/deleteSysMenu.do', paramVo);
  }

  public selectSitemapMenuList(searchVo: PotSysMenuVo){
    return this.cmmGateway.post('pot/ptmt/auth/selectSitemapMenuList.do', searchVo);
  }
}
