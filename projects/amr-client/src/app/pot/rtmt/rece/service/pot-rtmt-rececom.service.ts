import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { PotRtmtReceComVo } from '../model/pot-rtmt-rece-com-vo';
import { PotRtmtReceComListVo } from '../model/pot-rtmt-rece-com-list-vo';
import { PotRtmtReceComIdVo } from '../model/pot-rtmt-rece-com-id-vo';
import { PotRtmtReceVo } from '../model/pot-rtmt-rece-vo';

/**
 * 게시판 서비스
 *
 * jsj
 */
@Injectable({
  providedIn: 'root'
})
export class PotRtmtReceComService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   */
  public selectRcecComList(searchVo: PotRtmtReceComListVo){
    return this.cmmGateway.post('pot/rtmt/rececom/selectRcecComList.do', searchVo);
  }

  public selectRcecComListEx(searchVo: PotRtmtReceComListVo) {
    return this.cmmGateway.post('pot/rtmt/rececom/selectRcecComListEx.do', searchVo);
  }

//   /**
//    */
  public selectRcecCom(searchVo: PotRtmtReceComVo){
    return this.cmmGateway.post('pot/rtmt/rececom/selectRcecCom.do', searchVo);
  }

  public selectRcecCom2(searchVo: PotRtmtReceVo) {
    return this.cmmGateway.post('pot/rtmt/rececom/selectRcecCom.do', searchVo);
  }

//   /**
//    */
  public insertRcecCom(paramVo: PotRtmtReceComVo){
    return this.cmmGateway.post('pot/rtmt/rececom/insertRcecCom.do', paramVo);
  }

  //   /**
  //    */
  public cancelRcecCom(paramVo: PotRtmtReceComIdVo) {
    return this.cmmGateway.post('pot/rtmt/rececom/cancelRcecCom.do', paramVo);
  }

//   /**
//    */
  public updateRcecCom(paramVo: PotRtmtReceComVo){
    return this.cmmGateway.post('pot/rtmt/rececom/updateRcecCom.do', paramVo);
  }

//   /**
//    */
  public deleteRcecCom(paramVo:PotRtmtReceComVo){
    return this.cmmGateway.post('pot/rtmt/rececom/deleteRcecCom.do', paramVo);
  }


}
