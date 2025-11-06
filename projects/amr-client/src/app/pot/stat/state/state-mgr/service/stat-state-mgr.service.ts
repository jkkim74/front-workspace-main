import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { StatRentalStateVo } from '../model/stat-rental-state-vo';
import { StatTestStateVo } from '../model/stat-test-state-vo';

/**
 * 게시판 서비스
 *
 * jsj
 */
@Injectable({
  providedIn: 'root'
})
export class StatStateMgrService {

  constructor(public cmmGateway: CmmGatewayService) { }

  public callPcStatRent(searchVo: StatRentalStateVo){
    return this.cmmGateway.post('pot/stat/state/callStateList.do', searchVo);
  }

  public selectPrice(searchVo: StatTestStateVo) {
    return this.cmmGateway.post('pot/stat/state/selectPrice.do',searchVo);
  }                        
  
  }
