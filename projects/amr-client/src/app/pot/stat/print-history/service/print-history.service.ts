import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { StatPrintHistoryVo } from '../model/stat-print-history-vo';

/**
 * 게시판 서비스
 *
 * jsj
 */
@Injectable({
  providedIn: 'root'
})
export class StatPrintHistoryService {

  constructor(public cmmGateway: CmmGatewayService) { }

  public selectPrintHisList(searchVo: StatPrintHistoryVo) {
    return this.cmmGateway.post('pot/stat/printhistory/selectPrintHisList.do', searchVo);
  }

  public insertPrintHis(searchVO: StatPrintHistoryVo) {
    return this.cmmGateway.post('pot/stat/printhistory/insertPrintHis.do', searchVO);
  }

}
