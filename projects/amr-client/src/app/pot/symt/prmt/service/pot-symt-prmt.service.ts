import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { PotSymtPrmtVo } from '../model/pot-symt-prmt-vo';

@Injectable({
  providedIn: 'root'
})
export class PotSymtPrmtService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * 파라미터 목록 조회 
   */
  public selectPrmtList(searchVo: PotSymtPrmtVo){
    return this.cmmGateway.post('pot/symt/prmt/selectPrmtList.do', searchVo);
  }

  /**
   * 파라미터 등록 
   */
  public insertPrmt(paramVo: PotSymtPrmtVo){
    return this.cmmGateway.post('pot/symt/prmt/insertPrmt.do', paramVo);
  }

  /**
   * 파라미터 수정 
   */
  public updatePrmt(paramVo: PotSymtPrmtVo){
    return this.cmmGateway.post('pot/symt/prmt/updatePrmt.do', paramVo);
  }

  /**
   * 파라미터 삭제 
   */
  public deletePrmt(paramVo: PotSymtPrmtVo){
    return this.cmmGateway.post('pot/symt/prmt/deletePrmt.do', paramVo);
  }

}
