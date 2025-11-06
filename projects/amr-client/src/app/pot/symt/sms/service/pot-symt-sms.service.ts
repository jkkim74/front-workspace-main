import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { PotSymtSmsVo } from '../model/pot-symt-sms-vo';

/**
 * 게시판 서비스
 *
 * jsj
 */
@Injectable({
  providedIn: 'root'
})
export class PotSymtSmsService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * sms 발송 목록 조회
   */
  public selectSmsList(searchVo: PotSymtSmsVo){
    return this.cmmGateway.post('pot/symt/sms/selectSmsList.do', searchVo);
  }

  /**
   * sms 신규 발송
   * @param searchVo 
   * @returns 
   */
  public insertSms(searchVo: PotSymtSmsVo) {
    return this.cmmGateway.post('pot/symt/sms/insertSms.do', searchVo);
  }

}
