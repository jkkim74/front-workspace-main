import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { SymtReliPeimVo } from '../model/symt-reli-peim-vo';

@Injectable({
  providedIn: 'root'
})
export class SymtPeimService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * 파라미터 목록 조회 
   */
  public selectPeimList1(searchVo: SymtReliPeimVo){
    return this.cmmGateway.post('pot/symt/reli/selectPeimlist1.do', searchVo);
  }

  public selectPeimList2(searchVo: SymtReliPeimVo){
    return this.cmmGateway.post('pot/symt/reli/selectPeimlist2.do', searchVo);
  }

  public selectPeimList3(searchVo: SymtReliPeimVo){
    return this.cmmGateway.post('pot/symt/reli/selectPeimlist3.do', searchVo);
  }

  public selectPeimList4(searchVo: SymtReliPeimVo){
    return this.cmmGateway.post('pot/symt/reli/selectPeimlist4.do', searchVo);
  }

  public selectPeimList5(searchVo: SymtReliPeimVo){
    return this.cmmGateway.post('pot/symt/reli/selectPeimlist5.do', searchVo);
  }

  public selectPeimList6(searchVo: SymtReliPeimVo){
    return this.cmmGateway.post('pot/symt/reli/selectPeimlist6.do', searchVo);
  }

  public selectPeimList7(searchVo: SymtReliPeimVo){
    return this.cmmGateway.post('pot/symt/reli/selectPeimlist7.do', searchVo);
  }

  // public selectAcc(searchVo: SymtReliPeimVo){
  //   return this.cmmGateway.post('pot/samt/stsa/selectAcc.do', searchVo);
  // }

  // /**
  //  * 파라미터 등록 
  //  */
  // public insertAcc(paramVo: SymtReliPeimVo){
  //   return this.cmmGateway.post('pot/samt/stsa/insertAcc.do', paramVo);
  // }

  // /**
  //  * 파라미터 수정 
  //  */
  // public updateAcc(paramVo: SymtReliPeimVo){
  //   return this.cmmGateway.post('pot/samt/stsa/updateAcc.do', paramVo);
  // }

  // /**
  //  * 파라미터 삭제 
  //  */
  // public deleteAcc(paramVo: SymtReliPeimVo){
  //   return this.cmmGateway.post('pot/samt/stsa/deleteAcc.do', paramVo);
  // }

}