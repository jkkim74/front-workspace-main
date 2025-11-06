import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { PotPtmtQestVo } from '../model/pot-ptmt-qest-vo';
import { PotPtmtQestAnswVo } from '../model/pot-ptmt-qest-answ-vo';

/**
 * Q&A 관리 서비스
 *
 * jsj
 */
@Injectable({
  providedIn: 'root'
})
export class PotPtmtQestService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * Q&A 관리 목록 조회
   */
  public selectQestList(searchVo: PotPtmtQestVo){
    return this.cmmGateway.post('pot/ptmt/cmmn/selectQestList.do', searchVo);
  }

  /**
   * Q&A 관리 조회
   */
  public selectQest(searchVo: PotPtmtQestVo){
    return this.cmmGateway.post('pot/ptmt/cmmn/selectQest.do', searchVo);
  }

  /**
   * Q&A 관리 답변 등록
   */
  public insertQestAnsw(paramVo: PotPtmtQestAnswVo){
    return this.cmmGateway.post('pot/ptmt/cmmn/insertQestAnsw.do', paramVo);
  }

  /**
   * Q&A 관리 답변 수정
   */
  public updateQestAnsw(paramVo: PotPtmtQestAnswVo){
    return this.cmmGateway.post('pot/ptmt/cmmn/updateQestAnsw.do', paramVo);
  }

  /**
   * Q&A 관리 답변 삭제
   */
  public deleteQestAnsw(paramVo: PotPtmtQestAnswVo){
    return this.cmmGateway.post('pot/ptmt/cmmn/deleteQestAnsw.do', paramVo);
  }

}
