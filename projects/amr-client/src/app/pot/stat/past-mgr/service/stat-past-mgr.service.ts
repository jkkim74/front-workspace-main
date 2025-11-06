import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { StatPastMgrVo } from '../model/stat-past-mgr-vo';

/**
 * 게시판 서비스
 *
 * jsj
 */
@Injectable({
  providedIn: 'root'
})
export class StatPastMgrService {

  constructor(public cmmGateway: CmmGatewayService) { }

  public selectPastMgrList(searchVo: StatPastMgrVo){
    return this.cmmGateway.post('pot/stat/past/selectPastMgrList.do', searchVo);
  }


}
