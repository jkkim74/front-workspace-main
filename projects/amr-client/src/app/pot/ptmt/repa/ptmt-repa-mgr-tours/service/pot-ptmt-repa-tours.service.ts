import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { PotPtmtRepaToursVo } from '../model/pot-ptmt-repa-tours-vo';

/**
 * 게시판 서비스
 *
 * jsj
 */
@Injectable({
  providedIn: 'root'
})
export class PotPtmtRepaToursService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * 게시물 목록 조회
   */
  public selectTrngList(searchVo: PotPtmtRepaToursVo) {
    return this.cmmGateway.post('pot/ptmt/repatours/selectRepaList.do', searchVo);
  }

  public selectTrngList2(searchVo: PotPtmtRepaToursVo) {
    return this.cmmGateway.postNoSpin('pot/ptmt/repatours/selectRepaList.do', searchVo);
  }

  public selectTrngCount(searchVo: PotPtmtRepaToursVo) {
    return this.cmmGateway.post('pot/ptmt/repatours/selectTrngCount.do', searchVo);
  }


  //   /**
  //    * 게시물 조회
  //    */
  public selectTrng(searchVo: PotPtmtRepaToursVo) {
    return this.cmmGateway.post('pot/ptmt/repatours/selectRepa.do', searchVo);
  }

  //   /**
  //    * 게시물 등록
  //    */
  public insertTrng(paramVo: PotPtmtRepaToursVo) {
    return this.cmmGateway.post('pot/ptmt/repatours/insertRepa.do', paramVo);
  }

  //   /**
  //    * 게시물 수정
  //    */
  public updateTrng(paramVo: PotPtmtRepaToursVo) {
    return this.cmmGateway.post('pot/ptmt/repatours/updateRepa.do', paramVo);
  }

  //   /**
  //    * 게시물 삭제
  //    */
  public deleteTrng(paramVo: PotPtmtRepaToursVo) {
    return this.cmmGateway.post('pot/ptmt/repatours/deleteRepa.do', paramVo);
  }

  //   /**
  //    * 결제
  //    */
  public reprPay(paramVo: PotPtmtRepaToursVo) {
    return this.cmmGateway.post('pot/ptmt/repatours/reprPay.do', paramVo);
  }

  //   /**
  //    * 결제취소
  //    */
  public reprPayCancel(paramVo: PotPtmtRepaToursVo) {
    return this.cmmGateway.post('pot/ptmt/repatours/reprPayCancel.do', paramVo);
  }

}
