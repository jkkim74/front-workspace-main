import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';

@Injectable({
  providedIn: 'root'
})
export class ComServerDataService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * Interrogez l'heure du serveur.
   * !==서버시간을 조회한다.==!
   *
   * dbTime: searchKeywordFrom, wasTime: searchKeywordTo
   */
   public selectServerTime(){
    return this.cmmGateway.post('com/etc/selectServerTime_ex.do', null);
  }

  public selectListUserLog(){
    return this.cmmGateway.post('com/etc/selectListUserLog_ex.do', null);
  }


}
