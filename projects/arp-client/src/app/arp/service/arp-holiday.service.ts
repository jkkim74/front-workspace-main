import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { ComSymtHoildayVo } from '../model/com-holiday-vo';
@Injectable({
  providedIn: 'root'
})
export class ComSymtHolidayService {
  constructor(public cmmGateway: CmmGatewayService) { }

  public selectHolidayListArp(searchVo: ComSymtHoildayVo) {
    return this.cmmGateway.post('pot/symt/holi/selectHoliDayListArp_ex.do', searchVo);
  }
}
