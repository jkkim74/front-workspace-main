
import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { PotPtmtManlVo } from '../model/pot-ptmt-manl-vo';

/**
 * 번역필요
 * !==매뉴얼 관리 서비스==!
 *
 * Lee HyoEun
 */
@Injectable({
  providedIn: 'root'
})
export class PotPtmtManlService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /*********************
     *  번역필요 !==매뉴얼관리 서비스==!   *
  *********************/

  /**
   * 번역필요
   * !==매뉴얼관리 목록 조회==!
   */
  public selectManlList(paramVO: PotPtmtManlVo) {
    return this.cmmGateway.post('pot/ptmt/manl/selectManlList.do', paramVO);
  }

  /**
   * 번역필요
   * !==매뉴얼관리 조회==!
   */
  public selectManl(paramVO: PotPtmtManlVo) {
    return this.cmmGateway.post('pot/ptmt/manl/selectManl.do', paramVO);
  }

  /**
   * 번역필요
   * !==매뉴얼관리 수정==!
   */
  public updateManl(paramVO: PotPtmtManlVo) {
    return this.cmmGateway.post('pot/ptmt/manl/updateManl.do', paramVO);
  }

  /**
   * 번역필요
   * !==매뉴얼관리 삭제==!
   */
  public deleteManl(paramVO: PotPtmtManlVo) {
    return this.cmmGateway.post('pot/ptmt/manl/deleteManl.do', paramVO);
  }

}
