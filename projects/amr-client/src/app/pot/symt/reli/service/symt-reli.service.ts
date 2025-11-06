import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { SymtReliStleVo } from '../model/symt-reli-stle-vo';

@Injectable({
  providedIn: 'root'
})
export class SymtReliService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * 파라미터 목록 조회 
   */
  public selectStleList(searchVo: SymtReliStleVo){
    return this.cmmGateway.post('pot/symt/reli/selectStle.do', searchVo);
  }

  public selectLtleList(searchVo: SymtReliStleVo){
    return this.cmmGateway.post('pot/symt/reli/selectLtle.do', searchVo);
  }
  
  //장기임대 그래프 데이터조회
  public selectGraphData(searchVo: SymtReliStleVo){
    return this.cmmGateway.post('pot/symt/reli/selectLtleGraph.do', searchVo);
  }

  
  public selectRentStleList(searchVo: SymtReliStleVo){
    return this.cmmGateway.post('pot/symt/reli/selectRentStleList.do', searchVo);
  }

  // /**
  //  * 파라미터 등록 
  //  */
  // public insertPrmt(paramVo: PotSymtPrmtVo){
  //   return this.cmmGateway.post('pot/symt/prmt/insertPrmt.do', paramVo);
  // }

  // /**
  //  * 파라미터 수정 
  //  */
  // public updatePrmt(paramVo: PotSymtPrmtVo){
  //   return this.cmmGateway.post('pot/symt/prmt/updatePrmt.do', paramVo);
  // }

  // /**
  //  * 파라미터 삭제 
  //  */
  // public deletePrmt(paramVo: PotSymtPrmtVo){
  //   return this.cmmGateway.post('pot/symt/prmt/deletePrmt.do', paramVo);
  // }

}
