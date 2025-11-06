import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { PotMyptImpvopinVo } from '../model/pot-mypt-impvopin-vo';

/**
 * 개선의견 서비스
 *
 * jsj
 */
@Injectable({
  providedIn: 'root'
})
export class PotMyptImpvopinService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * 개선의견 목록 조회
   */
  public selectImpvOpinList(searchVo: PotMyptImpvopinVo){
    return this.cmmGateway.post('pot/mypt/cmmn/selectImpvOpinList.do', searchVo);
  }

  /**
   * 개선의견 조회
   */
  public selectImpvOpin(searchVo: PotMyptImpvopinVo){
    return this.cmmGateway.post('pot/mypt/cmmn/selectImpvOpin.do', searchVo);
  }

  /**
   * 개선의견 등록
   */
  public insertImpvOpin(paramVo: PotMyptImpvopinVo){
    return this.cmmGateway.post('pot/mypt/cmmn/insertImpvOpin.do', paramVo);
  }

  /**
   * 개선의견 수정
   */
  public updateImpvOpin(paramVo: PotMyptImpvopinVo){
    return this.cmmGateway.post('pot/mypt/cmmn/updateImpvOpin.do', paramVo);
  }

  /**
   * 개선의견 삭제
   */
  public deleteImpvOpin(paramVo: PotMyptImpvopinVo){
    return this.cmmGateway.post('pot/mypt/cmmn/deleteImpvOpin.do', paramVo);
  }

}
