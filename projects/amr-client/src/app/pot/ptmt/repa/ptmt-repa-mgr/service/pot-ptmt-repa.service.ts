import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { PotPtmtRepaVo } from '../model/pot-ptmt-repa-vo';

/**
 * 게시판 서비스
 *
 * jsj
 */
@Injectable({
  providedIn: 'root'
})
export class PotPtmtRepaService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * 게시물 목록 조회
   */
  public selectTrngList(searchVo: PotPtmtRepaVo){
    return this.cmmGateway.post('pot/ptmt/repa/selectRepaList.do', searchVo);
  }
  
  public selectTrngList2(searchVo: PotPtmtRepaVo) {
    return this.cmmGateway.postNoSpin('pot/ptmt/repa/selectRepaList_ex.do', searchVo);
  }
//   /**
//    * 게시물 조회
//    */
  public selectTrng(searchVo: PotPtmtRepaVo){
    return this.cmmGateway.post('pot/ptmt/repa/selectRepa.do', searchVo);
  }

//   /**
//    * 게시물 등록
//    */
  public insertTrng(paramVo: PotPtmtRepaVo){
    return this.cmmGateway.post('pot/ptmt/repa/insertRepa.do', paramVo);
  }

//   /**
//    * 게시물 수정
//    */
  public updateTrng(paramVo: PotPtmtRepaVo){
    return this.cmmGateway.post('pot/ptmt/repa/updateRepa.do', paramVo);
  }

//   /**
//    * 게시물 삭제
//    */
  public deleteTrng(paramVo:PotPtmtRepaVo){
    return this.cmmGateway.post('pot/ptmt/repa/deleteRepa.do', paramVo);
  }

  public sumAmt(paramVo:PotPtmtRepaVo){
    return this.cmmGateway.post('pot/ptmt/repa/sumAmt.do', paramVo);
  }


}
