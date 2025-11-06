
import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { PotMyptSrrmVo } from '../model/pot-mypt-srrm-vo';

/**
 * 자료실 서비스
 *
 * jsj
 */
@Injectable({
  providedIn: 'root'
})
export class PotMyptSrrmService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * 자료실 목록 조회
   */
  public selectSrrmList(searchVo: PotMyptSrrmVo){
    return this.cmmGateway.post('pot/mypt/cmmn/selectSrrmList.do', searchVo);
  }

  /**
   * 자료실 조회
   */
  public selectSrrm(searchVo: PotMyptSrrmVo){
    return this.cmmGateway.post('pot/mypt/cmmn/selectSrrm.do', searchVo);
  }

}
