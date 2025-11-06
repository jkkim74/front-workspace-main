import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { PotRtmtMkrVo } from '../model/pot-rtmt-mkr-vo';
import { PotRtmtReceComListVo } from '../../rece/model/pot-rtmt-rece-com-list-vo';

/**
 * 게시판 서비스
 *
 * jsj
 */
@Injectable({
  providedIn: 'root'
})
export class PotRtmtArService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * 미수금 목록 조회
   */
  public selectArList(searchVo: PotRtmtReceComListVo){
    return this.cmmGateway.post('pot/rtmt/rececom/selectArList.do', searchVo);
  }

}
