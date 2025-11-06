import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';

import { PotIttuserAuthVo } from '../model/pot-ittuser-auth-vo';
import { PotIttuserVo } from '../../itt/model/pot-ittuser-vo';
import { PotIttUserAuthHistVo } from '../model/pot-ittuser-auth-hist-vo';

/**
 * 기관사용자 권한 서비스
 *
 * Jeong SeungJin
 */
@Injectable({
  providedIn: 'root'
})
export class PotIttuserAuthService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * 기관사용자 권한 목록조회
   */
  public selectIttUserAuthList(searchVo: PotIttuserVo){
    return this.cmmGateway.post('pot/ptmt/auth/selectIttUserAuthList.do', searchVo);
  }

  /**
   * 기관사용자 역할 등록
   */
  public insertIttUserAuth(paramList: Array<PotIttuserAuthVo>){
    return this.cmmGateway.post('pot/ptmt/auth/insertIttUserAuth.do', paramList);
  }

   /**
   * 기관별 역할 이력 조회
  */
    public selectIttUserRoleHistList(searchVo: PotIttUserAuthHistVo){
      return this.cmmGateway.post('pot/ptmt/auth/selectIttUserRoleHistList.do', searchVo);
    }
}
