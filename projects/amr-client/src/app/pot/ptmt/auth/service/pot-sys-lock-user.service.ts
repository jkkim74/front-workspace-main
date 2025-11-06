import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';

import { PotSysLockUserVo } from '../model/pot-sys-lock-user-vo';

/**
 * !==시스템 LOCK사용자 서비스==!
 *
 * Jeong SeungJin
 */
@Injectable({
  providedIn: 'root'
})
export class PotSysLockUserService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   *
   * !== 시스템LOCK사용자 목록 조회 ==!
   */
  public selectSysLockUserList(searchVo: PotSysLockUserVo){
    return this.cmmGateway.post('poti/pm/authmgmt/selectSysLockUserList.do', searchVo);
  }

  /**
   *
   * !== 시스템LOCK사용자 LOCK 해제 ==!
   */
  public updateSysLockUser(paramVo: PotSysLockUserVo){
    return this.cmmGateway.post('poti/pm/authmgmt/updateSysLockUser.do', paramVo);
  }
}
