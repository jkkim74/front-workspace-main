import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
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

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * 공지사항 관리 목록 조회
   */
  public selectNtcmtrList(searchVo: PotRtmtNtcMgrVo){
    return this.cmmGateway.post(this.basePath+'selectNtcMgrList.do', searchVo);
  }

  /**
   * 공지사항 관리 조회
   */
  public selectNtcmtr(searchVo: PotRtmtNtcMgrVo){
    return this.cmmGateway.post(this.basePath+'selectNtcMgr.do', searchVo);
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
