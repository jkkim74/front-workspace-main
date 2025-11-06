import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { PotRtmtTrngVo } from '../model/pot-prtmt-bupa-vo';

/**
 * 게시판 서비스
 *
 * jsj
 */
@Injectable({
  providedIn: 'root'
})
export class PotRtmtTrngService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * 게시물 목록 조회
   */
  public selectTrngList(searchVo: PotRtmtTrngVo){
    return this.cmmGateway.post('pot/rtmt/trng/selectTrngList.do', searchVo);
  }

  /**
   * 게시물 조회
   */
  public selectTrng(searchVo: PotRtmtTrngVo){
    return this.cmmGateway.post('pot/rtmt/trng/selectTrng.do', searchVo);
  }

  /**
   * 게시물 등록
   */
  public insertTrng(paramVo: PotRtmtTrngVo){
    return this.cmmGateway.post('pot/rtmt/trng/insertTrng.do', paramVo);
  }

  /**
   * 게시물 수정
   */
  public updateTrng(paramVo: PotRtmtTrngVo){
    return this.cmmGateway.post('pot/rtmt/trng/updateTrng.do', paramVo);
  }

  /**
   * 게시물 삭제
   */
  public deleteTrng(paramVo: PotRtmtTrngVo){
    return this.cmmGateway.post('pot/rtmt/trng/deleteTrng.do', paramVo);
  }


}
