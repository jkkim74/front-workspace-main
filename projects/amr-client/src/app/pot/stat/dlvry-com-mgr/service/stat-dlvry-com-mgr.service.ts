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
export class StatDlvryComMgrService {

  constructor(public cmmGateway: CmmGatewayService) { }

  public callPcStatTest(searchVo: StatRentalStateVo){
    return this.cmmGateway.post('pot/stat/rent/callMcList.do', searchVo);
  }


  public callRentGridList(searchVo: StatTestStateVo){
    return this.cmmGateway.post('pot/stat/rent/rentGridList.do', searchVo);
  }

  public selectDlvryList(searchVo: StatRentalStateVo) {
    return this.cmmGateway.post('pot/stat/dlvry/selectDlvryList.do', searchVo);
  }
}
