import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { PotRtmtWorkComVo } from '../model/pot-rtmt-work-com-vo';
import { PotRtmtWorkComListVo } from '../model/pot-rtmt-work-com-list-vo';
import { PotRtmtWorkComIdVo } from '../model/pot-rtmt-work-com-id-vo';
import { PotRtmtWorkVo } from '../model/pot-rtmt-work-vo';

/**
 * 게시판 서비스
 *
 * jsj
 */
@Injectable({
  providedIn: 'root'
})
export class PotRtmtWorkComService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   */
  public selectWorkComList(searchVo: PotRtmtWorkComListVo){
    return this.cmmGateway.post('pot/rtmt/workcom/selectWorkComList.do', searchVo);
  }

  public selectWorkComListEx(searchVo: PotRtmtWorkComListVo) {
    return this.cmmGateway.post('pot/rtmt/workcom/selectWorkComListEx.do', searchVo);
  }

//   /**
//    */
  public selectWorkCom(searchVo: PotRtmtWorkComVo){
    return this.cmmGateway.post('pot/rtmt/workcom/selectWorkCom.do', searchVo);
  }

  public selectWorkCom2(searchVo: PotRtmtWorkVo) {
    return this.cmmGateway.post('pot/rtmt/workcom/selectWorkCom.do', searchVo);
  }

//   /**
//    */
  public insertWorkCom(paramVo: PotRtmtWorkComVo){
    return this.cmmGateway.post('pot/rtmt/workcom/insertWorkCom.do', paramVo);
  }

  //   /**
  //    */
  public cancelWorkCom(paramVo: PotRtmtWorkComIdVo) {
    return this.cmmGateway.post('pot/rtmt/workcom/cancelWorkCom.do', paramVo);
  }

//   /**
//    */
  public updateWorkCom(paramVo: PotRtmtWorkComVo){
    return this.cmmGateway.post('pot/rtmt/workcom/updateWorkCom.do', paramVo);
  }

//   /**
//    */
  public deleteWorkCom(paramVo:PotRtmtWorkComVo){
    return this.cmmGateway.post('pot/rtmt/workcom/deleteWorkCom.do', paramVo);
  }


}
