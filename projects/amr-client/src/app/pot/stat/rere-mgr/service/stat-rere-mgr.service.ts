import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { StatRereMgrVo } from '../model/stat-rere-mgr-vo';

/**
 * 게시판 서비스
 *
 * jsj
 */
@Injectable({
  providedIn: 'root'
})
export class StatRereMgrService {

  constructor(public cmmGateway: CmmGatewayService) { }

  public selectRereMgrList(searchVo: StatRereMgrVo){
    return this.cmmGateway.post('pot/stat/rere/selectRereMgrList.do', searchVo);
  }


}77
