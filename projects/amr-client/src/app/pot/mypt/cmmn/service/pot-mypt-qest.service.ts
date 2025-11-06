import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { PotMyptQestVo } from '../model/pot-mypt-qest-vo';
import { PotMyptQestAnswVo } from '../model/pot-mypt-qest-answ-vo';

/**
 * Q&A 서비스
 *
 * jsj
 */
@Injectable({
  providedIn: 'root'
})
export class PotMyptQestService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * Q&A 목록 조회
   */
  public selectQestList(searchVo: PotMyptQestVo){
    return this.cmmGateway.post('pot/mypt/cmmn/selectQestList.do', searchVo);
  }

  /**
   * Q&A 조회
   */
  public selectQest(searchVo: PotMyptQestVo){
    return this.cmmGateway.post('pot/mypt/cmmn/selectQest.do', searchVo);
  }

  /**
   * Q&A 등록
   */
  public insertQest(paramVo: PotMyptQestVo){
    return this.cmmGateway.post('pot/mypt/cmmn/insertQest.do', paramVo);
  }

  /**
   * Q&A 수정
   */
  public updateQest(paramVo: PotMyptQestVo){
    return this.cmmGateway.post('pot/mypt/cmmn/updateQest.do', paramVo);
  }

  /**
   * Q&A 삭제
   */
  public deleteQest(paramVo: PotMyptQestVo){
    return this.cmmGateway.post('pot/mypt/cmmn/deleteQest.do', paramVo);
  }

  /**
   * Q&A 답변 등록
   */
  public insertQestAnsw(paramVo: PotMyptQestAnswVo){
    return this.cmmGateway.post('pot/mypt/cmmn/insertQestAnsw.do', paramVo);
  }

  /**
   * Q&A 답변 수정
   */
  public updateQestAnsw(paramVo: PotMyptQestAnswVo){
    return this.cmmGateway.post('pot/mypt/cmmn/updateQestAnsw.do', paramVo);
  }

  /**
   * Q&A 답변 삭제
   */
  public deleteQestAnsw(paramVo: PotMyptQestAnswVo){
    return this.cmmGateway.post('pot/mypt/cmmn/deleteQestAnsw.do', paramVo);
  }

}
