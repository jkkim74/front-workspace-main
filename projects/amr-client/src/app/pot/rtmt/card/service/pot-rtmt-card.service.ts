import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { PotRtmtReceComListVo } from '../../rece/model/pot-rtmt-rece-com-list-vo';
import { PotRtmtCardVo } from '../model/pot-rtmt-card-vo';

/**
 *
 * jsj
 */
@Injectable({
  providedIn: 'root'
})
export class PotRtmtCardService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * 카드결제 목록 조회
   */
  public selectCardList(searchVo: PotRtmtCardVo){
    return this.cmmGateway.post('pot/rtmt/card/selectCardList.do', searchVo);
  }

    /**
   * 카드승인 취소
   */
  public cardCancel(searchVo: PotRtmtCardVo){
    return this.cmmGateway.post('pot/rtmt/card/cardCancel.do', searchVo);
  }

}
