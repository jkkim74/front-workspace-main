
import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { PotMyptManlVo } from '../model/pot-mypt-manl-vo';

@Injectable({
  providedIn: 'root'
})
export class PotMyptManlService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * !==매뉴얼 목록 조회==!
   */
  public selectManlList(paramVo: PotMyptManlVo) {
    return this.cmmGateway.post('pot/mypt/manl/selectManlList.do', paramVo);
  }

  /**
   * !==매뉴얼 조회==!
   */
  public selectManl(paramVo: PotMyptManlVo) {
    return this.cmmGateway.post('pot/mypt/manl/selectManl.do', paramVo);
  }

}
