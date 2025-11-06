import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { PotSymtLogVo } from '../model/pot-symt-log-vo';

/**
 * 게시판 서비스
 *
 * jsj
 */
@Injectable({
  providedIn: 'root'
})
export class PotSymtLogService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * sms 발송 목록 조회
   */
  public selectLogList(searchVo: PotSymtLogVo){
    return this.cmmGateway.post('pot/log/selectLogList.do', searchVo);
  }

}
