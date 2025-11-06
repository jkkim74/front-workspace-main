import { Injectable } from '@angular/core';
import { CmmGatewayService, CmmGatewayServiceArp } from 'cmm-lib';
import { PotRtmtNtcMgrVo } from '../model/pot-rtmt-ntcmgr-vo';

/**
 * 공지사항 관리 서비스
 *
 * jsj
 */
@Injectable({
  providedIn: 'root'
})
export class PotRtmtNtcMgrService {
  readonly basePath:string = 'pot/rtmt/comu/';

  constructor(public cmmGateway: CmmGatewayServiceArp) { }

  /**
   * 공지사항 관리 목록 조회
   */
  public selectNtcmtrListEx(searchVo: PotRtmtNtcMgrVo){
    return this.cmmGateway.post(this.basePath+'selectNtcMgrListArp_ex.do', searchVo);
  }

  public selectNtcMgrPopupListEx(searchVo: PotRtmtNtcMgrVo) {
    return this.cmmGateway.post(this.basePath + 'selectNtcMgrLPopupistArp_ex.do', searchVo);
  }

  /**
   * 공지사항 관리 조회
   */
  public selectNtcmtrEx(searchVo: PotRtmtNtcMgrVo){
    return this.cmmGateway.post(this.basePath+'selectNtcMgrArp_ex.do', searchVo);
  }

  /**
   * 공지사항 관리 등록
   */
  public insertNtcmtr(paramVo: PotRtmtNtcMgrVo){
    return this.cmmGateway.post(this.basePath+'insertNtcMgr.do', paramVo);
  }

  /**
   * 공지사항 관리 수정
   */
  public updateNtcmtr(paramVo: PotRtmtNtcMgrVo){
    return this.cmmGateway.post(this.basePath+'updateNtcMgr.do', paramVo);
  }

  /**
   * 공지사항 관리 삭제
   */
  public deleteNtcmtr(paramVo: PotRtmtNtcMgrVo){
    return this.cmmGateway.post(this.basePath+'deleteNtcMgr.do', paramVo);
  }


}
