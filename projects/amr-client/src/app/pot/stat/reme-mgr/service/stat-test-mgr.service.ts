import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { StatRentalStateVo } from '../model/stat-rental-state-vo';
import { StatRemeStateVo } from '../model/stat-reme-state-vo';

/**
 * 게시판 서비스
 *
 * jsj
 */
@Injectable({
  providedIn: 'root'
})
export class StatRemeMgrService {

  constructor(public cmmGateway: CmmGatewayService) { }

  public callPcStatreme(searchVo: StatRentalStateVo){
    return this.cmmGateway.post('pot/stat/reme/callMemberList.do', searchVo);
  }

  public selectGrid(searchVo: StatRemeStateVo) {
    return this.cmmGateway.post('pot/stat/reme/selectYear.do',searchVo);
  }

  public selectKam(searchVo: StatRemeStateVo) {
    return this.cmmGateway.post('pot/stat/reme/selectKam.do', searchVo);
  }

  public selectGa(searchVo: StatRemeStateVo) {
    return this.cmmGateway.post('pot/stat/reme/selectGa.do', searchVo);
  }

  public selectBo(searchVo: StatRemeStateVo) {
    return this.cmmGateway.post('pot/stat/reme/selectBo.do', searchVo);
  }
  
  public selectYoung(searchVo: StatRemeStateVo) {
    return this.cmmGateway.post('pot/stat/reme/selectYoung.do', searchVo);
  }
  
  public selectYoungMun(searchVo: StatRemeStateVo) {
    return this.cmmGateway.post('pot/stat/reme/selectYoungMun.do', searchVo);
  }
  
  public selectYu(searchVo: StatRemeStateVo) {
    return this.cmmGateway.post('pot/stat/reme/selectYu.do', searchVo);
  }
  
  public selectEu(searchVo: StatRemeStateVo) {
    return this.cmmGateway.post('pot/stat/reme/selectEu.do', searchVo);
  }
  
  public selectJi(searchVo: StatRemeStateVo) {
    return this.cmmGateway.post('pot/stat/reme/selectJi.do', searchVo);
  }
  
  public selectPoung(searchVo: StatRemeStateVo) {
    return this.cmmGateway.post('pot/stat/reme/selectPoung.do', searchVo);
  }
  
  public selectHuo(searchVo: StatRemeStateVo) {
    return this.cmmGateway.post('pot/stat/reme/selectHuo.do', searchVo);
  }
  
  public selectYe(searchVo: StatRemeStateVo) {
    return this.cmmGateway.post('pot/stat/reme/selectYe.do', searchVo);
  }
  
  public selectHoung(searchVo: StatRemeStateVo) {
    return this.cmmGateway.post('pot/stat/reme/selectHoung.do', searchVo);
  }
  
  public selectOther(searchVo: StatRemeStateVo) {
    return this.cmmGateway.post('pot/stat/reme/selectOther.do', searchVo);
  }


}
