import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { PotPtmtNtarVo } from '../model/pot-ptmt-ntar-vo';
import { PotPtmtNtarScmiVo } from '../model/pot-ptmt-ntar-scmi-vo';

/**
 * 게시판 관리 서비스
 *
 * jsj
 */
@Injectable({
  providedIn: 'root'
})
export class PotPtmtNtarService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * 게시판 관리 목록 조회
   */
  public selectNtarList(searchVo: PotPtmtNtarVo){
    return this.cmmGateway.post('pot/ptmt/cmmn/selectNtarList.do', searchVo);
  }

  /**
   * 게시판 관리 조회
   */
  public selectNtar(searchVo: PotPtmtNtarVo){
    return this.cmmGateway.post('pot/ptmt/cmmn/selectNtar.do', searchVo);
  }

  /**
   * 게시판 관리 게시물 삭제
   */
  public deleteNtar(paramVo: PotPtmtNtarVo){
    return this.cmmGateway.post('pot/ptmt/cmmn/deleteNtar.do', paramVo);
  }

  /**
   * 게시물 댓글 삭제
   */
  public deleteNtarScmi(paramVo: PotPtmtNtarScmiVo){
    return this.cmmGateway.post('pot/ptmt/cmmn/deleteNtarScmi.do', paramVo);
  }

}
