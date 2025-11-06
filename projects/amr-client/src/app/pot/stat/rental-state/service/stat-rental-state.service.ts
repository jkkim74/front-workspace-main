import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { StatRentalStateVo } from '../model/stat-rental-state-vo';

/**
 * 게시판 서비스
 *
 * jsj
 */
@Injectable({
  providedIn: 'root'
})
export class StatRentalStateService {

  constructor(public cmmGateway: CmmGatewayService) { }

  public callPcStatRent(searchVo: StatRentalStateVo){
    return this.cmmGateway.post('pot/stat/rental/callPcStatRent.do', searchVo);
  }
}
