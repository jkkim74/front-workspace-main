import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { PotPtmtNtcMtrVo } from '../model/pot-ptmt-ntcmtr-vo';

/**
 * 공지사항 관리 서비스
 *
 * jsj
 */
@Injectable({
  providedIn: 'root'
})
export class PotPtmtNtcMtrService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * 공지사항 관리 목록 조회
   */
  public selectNtcmtrList(searchVo: PotPtmtNtcMtrVo){
    return this.cmmGateway.post('pot/ptmt/cmmn/selectNtcMtrList.do', searchVo);
  }

  /**
   * 공지사항 관리 조회
   */
  public selectNtcmtr(searchVo: PotPtmtNtcMtrVo){
    return this.cmmGateway.post('pot/ptmt/cmmn/selectNtcMtr.do', searchVo);
  }

  /**
   * 공지사항 관리 등록
   */
  public insertNtcmtr(paramVo: PotPtmtNtcMtrVo){
    return this.cmmGateway.post('pot/ptmt/cmmn/insertNtcMtr.do', paramVo);
  }

  /**
   * 공지사항 관리 수정
   */
  public updateNtcmtr(paramVo: PotPtmtNtcMtrVo){
    return this.cmmGateway.post('pot/ptmt/cmmn/updateNtcMtr.do', paramVo);
  }

  /**
   * 공지사항 관리 삭제
   */
  public deleteNtcmtr(paramVo: PotPtmtNtcMtrVo){
    return this.cmmGateway.post('pot/ptmt/cmmn/deleteNtcMtr.do', paramVo);
  }

  /**
   * 공지사항 관리 삭제
   */
  public updateNtcMtrEmrg(paramVo: PotPtmtNtcMtrVo){
    return this.cmmGateway.post('pot/ptmt/cmmn/updateNtcMtrEmrg.do', paramVo);
  }

  /**
   * 공지사항 관리 게시취소
   */
  public updateNtcMtrCncl(paramVo: PotPtmtNtcMtrVo){
    return this.cmmGateway.post('pot/ptmt/cmmn/updateNtcMtrCncl.do', paramVo);
  }

}
