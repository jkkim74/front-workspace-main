import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { SamtStsaVo } from '../model/pot-samt-stsa-vo';

@Injectable({
  providedIn: 'root'
})
export class SamtStsaService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * 파라미터 목록 조회 
   */
  public selectAccList(searchVo: SamtStsaVo){
    return this.cmmGateway.post('pot/samt/stsa/selectAcclist.do', searchVo);
  }

  public selectAcc(searchVo: SamtStsaVo){
    return this.cmmGateway.post('pot/samt/stsa/selectAcc.do', searchVo);
  }

  /**
   * 파라미터 등록 
   */
  public insertAcc(paramVo: SamtStsaVo){
    return this.cmmGateway.post('pot/samt/stsa/insertAcc.do', paramVo);
  }

  /**
   * 파라미터 수정 
   */
  public updateAcc(paramVo: SamtStsaVo){
    return this.cmmGateway.post('pot/samt/stsa/updateAcc.do', paramVo);
  }

  /**
   * 파라미터 삭제 
   */
  public deleteAcc(paramVo: SamtStsaVo){
    return this.cmmGateway.post('pot/samt/stsa/deleteAcc.do', paramVo);
  }

}
