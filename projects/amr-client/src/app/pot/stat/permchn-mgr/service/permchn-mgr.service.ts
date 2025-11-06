import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { StatPermchnMgrVo } from '../model/stat-permchn-mgr-vo';

/**
 * 게시판 서비스
 *
 * jsj
 */
@Injectable({
  providedIn: 'root'
})
export class PermchnMgrService {

  constructor(public cmmGateway: CmmGatewayService) { }

  public selectPermchnList(searchVo: StatPermchnMgrVo){
    return this.cmmGateway.
    post('pot/stat/permchn/selectPermchnList.do', searchVo);
  }

  public selectPermchnAllList(searchVo: StatPermchnMgrVo){
    return this.cmmGateway.
    post('pot/stat/permchn/selectPermchnAllList.do', searchVo);
  }
}

