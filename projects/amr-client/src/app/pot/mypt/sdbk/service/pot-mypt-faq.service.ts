import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { PotMyptFaqVo } from '../model/pot-mypt-faq-vo';

/**
 * FAQ 조회 서비스
 *
 * jsj
 */
@Injectable({
  providedIn: 'root'
})
export class PotMyptFaqService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /*********************
        FAQ 서비스
  *********************/

  /**
   * FAQ 목록 조회
   */
  public selectFaqList(searchVo: PotMyptFaqVo){
    return this.cmmGateway.post('pot/mypt/sdbk/selectFaqList.do', searchVo);
  }

  /**
   * FAQ 게시글 조회
   */
  public selectFaq(searchVo: PotMyptFaqVo){
    return this.cmmGateway.post('pot/mypt/sdbk/selectFaq.do', searchVo);
  }

}
