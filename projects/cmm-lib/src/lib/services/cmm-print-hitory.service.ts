import { Injectable } from '@angular/core';
import { CmmGatewayService } from '../services/cmm-gateway.service';
import { PrintHistoryVo } from '../model/PrintHistoryVo';

/**
 * Services d'impression
 * !==인쇄서비스==!
 *
 * Jeong SeungJin
 */
@Injectable({
  providedIn: 'root'
})
export class CmmPrintHistoryService {

  constructor(public cmmGateway: CmmGatewayService) { }

  public insertPrintHis(searchVO: PrintHistoryVo) {
    return this.cmmGateway.post('pot/stat/printhistory/insertPrintHis.do', searchVO);
  }

}
