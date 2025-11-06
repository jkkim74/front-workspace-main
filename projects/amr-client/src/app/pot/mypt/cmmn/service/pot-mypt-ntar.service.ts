import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { PotMyptNtarScmiVo } from '../model/pot-mypt-ntar-scmi-vo';
import { PotMyptNtarVo } from '../model/pot-mypt-ntar-vo';
import { PotMyptNtarRcogVo } from '../model/pot-mypt-ntar-rcog-vo';

/**
 * 게시판 서비스
 *
 * jsj
 */
@Injectable({
  providedIn: 'root'
})
export class PotMyptNtarService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * 게시물 목록 조회
   */
  public selectNtarList(searchVo: PotMyptNtarVo){
    return this.cmmGateway.post('pot/mypt/cmmn/selectNtarList.do', searchVo);
  }

  /**
   * 게시물 조회
   */
  public selectNtar(searchVo: PotMyptNtarVo){
    return this.cmmGateway.post('pot/mypt/cmmn/selectNtar.do', searchVo);
  }

  /**
   * 게시물 등록
   */
  public insertNtar(paramVo: PotMyptNtarVo){
    return this.cmmGateway.post('pot/mypt/cmmn/insertNtar.do', paramVo);
  }

  /**
   * 게시물 수정
   */
  public updateNtar(paramVo: PotMyptNtarVo){
    return this.cmmGateway.post('pot/mypt/cmmn/updateNtar.do', paramVo);
  }

  /**
   * 게시물 삭제
   */
  public deleteNtar(paramVo: PotMyptNtarVo){
    return this.cmmGateway.post('pot/mypt/cmmn/deleteNtar.do', paramVo);
  }

  /**
   * 게시물 댓글 등록
   */
  public insertNtarScmi(paramVo: PotMyptNtarScmiVo){
    return this.cmmGateway.post('pot/mypt/cmmn/insertNtarScmi.do', paramVo);
  }

  /**
   * 게시물 댓글 수정
   */
  public updateNtarScmi(paramVo: PotMyptNtarScmiVo){
    return this.cmmGateway.post('pot/mypt/cmmn/updateNtarScmi.do', paramVo);
  }

  /**
   * 게시물 댓글 삭제
   */
  public deleteNtarScmi(paramVo: PotMyptNtarScmiVo){
    return this.cmmGateway.post('pot/mypt/cmmn/deleteNtarScmi.do', paramVo);
  }

  /**
   * 게시물 추천
   */
  public rcogNtar(paramVo: PotMyptNtarRcogVo){
    return this.cmmGateway.post('pot/mypt/cmmn/rcogNtar.do', paramVo);
  }

}
