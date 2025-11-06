import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { PotComVrfcBaseDtlVo } from '../model/pot-com-vrfc-base-dtl-vo';
import { PotComLblVo } from '../model/pot-com-lbl-vo';
import { PotComVrfcBaseVo } from '../model/pot-com-vrfc-base-vo';
import { PotDocPrcsSttsVo } from '../model/pot-doc-prcs-stts-vo';
import { PotComMrktPrcCdVo } from '../model/pot-com-mrkt-prc-cd-vo';

/**
 * 포탈 팝업 서비스
 *
 * Jeong SeungJin
 */
@Injectable({
  providedIn: 'root'
})
export class PotPopupService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   *  @번역필요
   * !==라벨 목록 조회: 라벨 팝업==!
   */
  public selectComLblNmList(searchVO: PotComLblVo){
    return this.cmmGateway.post('poti/pm/dcshmgmt/selectComLblNmList.do', searchVO);
  }

  /**
   *  @번역필요
   * !==라벨명을 조회한다.==!
   */
  public selectComLblNmInfo(searchVO: PotComLblVo){
    return this.cmmGateway.post('poti/pm/dcshmgmt/selectComLblNmInfo.do', searchVO);
  }
  
}
