import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { PotPtmtMchnCdVo } from '../model/com-ptmt-mchn-cd-vo';

/**
 * 게시판 서비스
 *
 * jsj
 */
@Injectable({
  providedIn: 'root'
})
export class PotPtmtMchnCdService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * 게시물 목록 조회
   */
  public selectTrngList(searchVo: PotPtmtMchnCdVo){
    return this.cmmGateway.post('pot/ptmt/MachineCd/selectMachineCdList.do', searchVo);
  }

//   /**
//    * 게시물 조회
//    */
  public selectTrng(searchVo: PotPtmtMchnCdVo){
    return this.cmmGateway.post('pot/ptmt/MachineCd/selectMchn.do', searchVo);
  }

//   /**
//    * 게시물 등록
//    */
  public insertTrng(paramVo: PotPtmtMchnCdVo){
    return this.cmmGateway.post('pot/ptmt/MachineCd/insertMchn.do', paramVo);
  }

//   /**
//    * 게시물 수정
//    */
  public updateTrng(paramVo: PotPtmtMchnCdVo){
    return this.cmmGateway.post('pot/ptmt/MachineCd/updateMchn.do', paramVo);
  }

//   /**
//    * 게시물 삭제
//    */
  public deleteTrng(paramVo: PotPtmtMchnCdVo){
    return this.cmmGateway.post('pot/ptmt/MachineCd/deleteMchn.do', paramVo);
  }


}
