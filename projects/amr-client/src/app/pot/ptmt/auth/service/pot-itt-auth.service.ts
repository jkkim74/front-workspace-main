import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { PotIttAuthHistVo } from '../model/pot-itt-auth-hist-vo';
import { PotIttAuthVo } from '../model/pot-itt-auth-vo';


@Injectable({
  providedIn: 'root'
})
export class PotIttAuthService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * 기관별 역할 목록조회
   */
  public selectIttAuthList(searchVo: PotIttAuthVo){
    return this.cmmGateway.post('pot/ptmt/auth/selectIttAuthList.do', searchVo);
  }

  /**
   * 기관별 역할 등록
   */
  public insertIttAuth(paramList: Array<PotIttAuthVo>){
    return this.cmmGateway.post('pot/ptmt/auth/insertIttAuth.do', paramList);
  }

  /**
   * 기관별 역할 이력 조회
  */
  public selectIttRoleHistList(searchVo: PotIttAuthHistVo){
    return this.cmmGateway.post('pot/ptmt/auth/selectIttRoleHistList.do', searchVo);
  }
}

