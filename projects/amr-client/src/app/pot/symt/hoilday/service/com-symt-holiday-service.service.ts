import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { ComSymtHoildayVo } from '../model/com-symt-holiday-vo';

@Injectable({
  providedIn: 'root'
})
export class ComSymtHolidayService {
  constructor(public cmmGateway: CmmGatewayService) { }

  public selectHolidayList(searchVo: ComSymtHoildayVo) {
    return this.cmmGateway.post('pot/symt/holi/selectHoliDayList.do', searchVo);
  }

  public selectHistoryList(searchVo: ComSymtHoildayVo) {
    return this.cmmGateway.post('pot/symt/holi/selectHistoryList.do', searchVo);
  }

  public applyDeleteAll(searchVo: ComSymtHoildayVo) {
    return this.cmmGateway.post('pot/symt/holi/applyDelHolidayList.do', searchVo);
  }

  public applyAll(list: any[]) {
    return this.cmmGateway.post('pot/symt/holi/applyHolidayList.do', list);
  }
}
