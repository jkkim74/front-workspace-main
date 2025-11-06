import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { ComMainDashboardVo } from '../../model/com-main-dashboard-vo';
import { ComMainReceCountVo } from '../../model/com-main-rece-count-vo';

@Injectable({
  providedIn: 'root'
})
export class MainViewService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * Voir les statistiques de la collection
   * !==징수통계(합)을 조회한다==!
   */
  public selectMainMchnStatus(searchVo: ComMainDashboardVo){
    return this.cmmGateway.postNoSpin('pot/main/selectMainMchnStatus_ex.do', searchVo);
  }

  public selectReceCountYear(searchVo: ComMainReceCountVo) {
    return this.cmmGateway.postNoSpin('pot/main/selectReceCountYear_ex.do', searchVo);
  }

  public selectReceCountMonth(searchVo: ComMainReceCountVo) {
    return this.cmmGateway.postNoSpin('pot/main/selectReceCountMonth_ex.do', searchVo);
  }

  public selectReceCountWeek(searchVo: ComMainReceCountVo) {
    return this.cmmGateway.postNoSpin('pot/main/selectReceCountWeek_ex.do', searchVo);
  }
}
