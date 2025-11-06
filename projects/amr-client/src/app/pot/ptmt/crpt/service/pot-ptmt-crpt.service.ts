import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { PotPtmtCrptDclrVo } from '../model/pot-ptmt-crptdclr-vo';

/**
 * !==부패신고관리 서비스==!
 */
@Injectable({
  providedIn: 'root'
})
export class PotPtmtCrptService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * !==부패신고 리스트 조회==!
   */
  public selectCrptDclrList(selectVo: PotPtmtCrptDclrVo) {
    return this.cmmGateway.post('pot/ptmt/crpt/selectCrptDclrList.do', selectVo);
  }

  /**
   * !==부패신고 민원 처리==!
   */
  public updateCrptDclrPrcs(updateVo: PotPtmtCrptDclrVo) {
    return this.cmmGateway.post('pot/ptmt/crpt/updateCrptDclrPrcs.do', updateVo);
  }
}
