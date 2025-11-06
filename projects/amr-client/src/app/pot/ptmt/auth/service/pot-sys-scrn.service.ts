import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';

import { PotSysScrnVo } from '../model/pot-sys-scrn-vo';

/**
 * 시스템 화면 서비스
 *
 * Jeong SeungJin
 */
@Injectable({
  providedIn: 'root'
})
export class PotSysScrnService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * 시스템화면 목록 조회
   */
  public selectSysScrnList(searchVo: PotSysScrnVo){
    return this.cmmGateway.post('pot/ptmt/auth/selectSysScrnList.do', searchVo);
  }

  /**
   * 시스템화면 등록
   */
  public insertSysScrn(paramVo: PotSysScrnVo){
    return this.cmmGateway.post('pot/ptmt/auth/insertSysScrn.do', paramVo);
  }

  /**
   * 시스템화면 수정
   */
  public updateSysScrn(paramVo: PotSysScrnVo){
    return this.cmmGateway.post('pot/ptmt/auth/updateSysScrn.do', paramVo);
  }

  /**
   * 시스템화면 삭제
   */
  public deleteSysScrn(paramVo: PotSysScrnVo){
    return this.cmmGateway.post('pot/ptmt/auth/deleteSysScrn.do', paramVo);
  }
}
