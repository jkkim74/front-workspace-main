import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';

@Injectable({
  providedIn: 'root'
})
export class AboutViewService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * Voir les statistiques de la collection
   * !==징수통계(합)을 조회한다==!
   */
  public selectColtStatsSum(){
    return this.cmmGateway.post('com/etc/selectColtStatsSum_ex.do', null);
  }

  /**
   * Afficher les statistiques d'importation
   * !==수입통계(합)을 조회한다==!
   */
  public selectImpStatsSum(){
    return this.cmmGateway.post('com/etc/selectImpStatsSum_ex.do', null);
  }

  /**
   * Afficher les statistiques d'exportation
   * !==수출통계(합)을 조회한다==!
   */
  public selectExpStatsSum(){
    return this.cmmGateway.post('com/etc/selectExpStatsSum_ex.do', null);
  }

  /**
   * Afficher les statistiques de l'écran principal
   * !==메인화면 통계를 조회한다==!
   */
  public selectMainStatsSum(){
    return this.cmmGateway.post('com/etc/selectMainStatsSum_ex.do', null);
  }

}
