import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { PotPtmtSrrmVo } from '../model/pot-ptmt-srrm-vo';

/**
 * 자료실관리 서비스
 *
 * jsj
 */
@Injectable({
  providedIn: 'root'
})
export class PotPtmtSrrmService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * 자료실관리 목록 조회
   */
  public selectSrrmList(searchVo: PotPtmtSrrmVo){
    return this.cmmGateway.post('pot/ptmt/cmmn/selectSrrmList.do', searchVo);
  }

  /**
   * 자료실관리 조회
   */
  public selectSrrm(searchVo: PotPtmtSrrmVo){
    return this.cmmGateway.post('pot/ptmt/cmmn/selectSrrm.do', searchVo);
  }

  /**
   * 자료실관리 등록
   */
  public insertUseinfoSrrm(paramVo: PotPtmtSrrmVo){
    return this.cmmGateway.post('pot/ptmt/cmmn/insertSrrm.do', paramVo);
  }

  /**
   * 자료실관리 수정
   */
  public updateUseinfoSrrm(paramVo: PotPtmtSrrmVo){
    return this.cmmGateway.post('pot/ptmt/cmmn/updateSrrm.do', paramVo);
  }

  /**
   * 자료실관리 삭제
   */
  public deleteUseinfoSrrm(paramVo: PotPtmtSrrmVo){
    return this.cmmGateway.post('pot/ptmt/cmmn/deleteSrrm.do', paramVo);
  }

}
