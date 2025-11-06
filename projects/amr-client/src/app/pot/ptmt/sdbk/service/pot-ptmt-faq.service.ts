import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { PotPtmtFaqVo } from '../model/pot-ptmt-faq-vo';

/**
 * FAQ관리 서비스
 *
 * jsj
 */
@Injectable({
  providedIn: 'root'
})
export class PotPtmtFaqService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /*********************
       FAQ관리 서비스
  *********************/

  /**
   * FAQ관리 목록 조회
   */
  public selectFaqList(searchVo: PotPtmtFaqVo){
    return this.cmmGateway.post('pot/ptmt/sdbk/selectFaqList.do', searchVo);
  }

  /**
   * FAQ관리 게시글 조회
   */
  public selectFaq(searchVo: PotPtmtFaqVo){
    return this.cmmGateway.post('pot/ptmt/sdbk/selectFaq.do', searchVo);
  }

  /**
   * FAQ관리 등록
   */
  public insertFaq(paramVo: PotPtmtFaqVo){
    return this.cmmGateway.post('pot/ptmt/sdbk/insertFaq.do', paramVo);
  }

  /**
   * FAQ관리 수정
   */
  public updateFaq(paramVo: PotPtmtFaqVo){
    return this.cmmGateway.post('pot/ptmt/sdbk/updateFaq.do', paramVo);
  }

  /**
   * FAQ관리 삭제
   */
  public deleteFaq(paramVo: PotPtmtFaqVo){
    return this.cmmGateway.post('pot/ptmt/sdbk/deleteFaq.do', paramVo);
  }

}
