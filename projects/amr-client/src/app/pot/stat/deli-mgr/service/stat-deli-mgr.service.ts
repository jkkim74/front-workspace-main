import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { StatRentalStateVo } from '../model/stat-rental-state-vo';
import { StatTestStateVo } from '../model/stat-Test-state-vo';

/**
 * 게시판 서비스
 *
 * jsj
 */
@Injectable({
  providedIn: 'root'
})
export class StatDeliMgrService {

  constructor(public cmmGateway: CmmGatewayService) { }

  public callPcStatTest(searchVo: StatRentalStateVo){
    return this.cmmGateway.post('pot/stat/deli/callDeliList.do', searchVo);
  }

  public selectK(searVo: StatTestStateVo) {
    return this.cmmGateway.post('pot/stat/deli/selectK.do',searVo);
  }
  public selectG(searVo: StatTestStateVo) {
    return this.cmmGateway.post('pot/stat/deli/selectG.do',searVo);
  }
  public selectB(searVo: StatTestStateVo) {
    return this.cmmGateway.post('pot/stat/deli/selectB.do',searVo);
  }
  public selectY(searVo: StatTestStateVo) {
    return this.cmmGateway.post('pot/stat/deli/selectY.do',searVo);
  }
  public selectM(searVo: StatTestStateVo) {
    return this.cmmGateway.post('pot/stat/deli/selectM.do',searVo);
  }
  public selectC(searVo: StatTestStateVo) {
    return this.cmmGateway.post('pot/stat/deli/selectC.do',searVo);
  }
  public selectE(searVo: StatTestStateVo) {
    return this.cmmGateway.post('pot/stat/deli/selectE.do',searVo);
  }
  public selectJ(searVo: StatTestStateVo) {
    return this.cmmGateway.post('pot/stat/deli/selectJ.do',searVo);
  }
  public selectP(searVo: StatTestStateVo) {
    return this.cmmGateway.post('pot/stat/deli/selectP.do',searVo);
  }
  public selectH(searVo: StatTestStateVo) {
    return this.cmmGateway.post('pot/stat/deli/selectH.do',searVo);
  }
  public selectYe(searVo: StatTestStateVo) {
    return this.cmmGateway.post('pot/stat/deli/selectYe.do',searVo);
  }
  public selectHo(searVo: StatTestStateVo) {
    return this.cmmGateway.post('pot/stat/deli/selectHo.do',searVo);
  }
  public selectHa(searVo: StatTestStateVo) {
    return this.cmmGateway.post('pot/stat/deli/selectHa.do',searVo);
  }
  public selectS(searVo: StatTestStateVo) {
    return this.cmmGateway.post('pot/stat/deli/selectS.do',searVo);
  }
  public selectO(searVo: StatTestStateVo) {
    return this.cmmGateway.post('pot/stat/deli/selectO.do',searVo);
  }
}
