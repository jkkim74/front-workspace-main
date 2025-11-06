import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { PotMyptNtcMtrVo } from '../model/pot-mypt-ntcmtr-vo';

/**
 * 공지사항 서비스
 *
 * jsj
 */
@Injectable({
  providedIn: 'root'
})
export class PotMyptNtcMtrService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * 공지사항 목록 조회
   */
  public selectNtcmtrList(searchVo: PotMyptNtcMtrVo){
    return this.cmmGateway.post('pot/mypt/cmmn/selectNtcMtrList.do', searchVo);
  }

  /**
   * 공지사항 조회
   */
  public selectNtcmtr(searchVo: PotMyptNtcMtrVo){
    return this.cmmGateway.post('pot/mypt/cmmn/selectNtcMtr.do', searchVo);
  }

}
