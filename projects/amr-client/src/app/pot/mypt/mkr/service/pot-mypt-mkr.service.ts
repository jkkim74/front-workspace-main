import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { PotMyptMkrVo } from '../model/pot-mypt-mkr-vo';

/**
 * 게시판 서비스
 *
 * jsj
 */
@Injectable({
  providedIn: 'root'
})
export class PotMyptMkrService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * 게시물 목록 조회
   */
  public selectMkrList(searchVo: PotMyptMkrVo){
    return this.cmmGateway.post('pot/mypt/mkr/selectMkrList.do', searchVo);
  }

  /**
   * 게시물 조회
   */
  public selectMkr(searchVo: PotMyptMkrVo){
    return this.cmmGateway.post('pot/mypt/mkr/selectMkr.do', searchVo);
  }

  /**
   * 게시물 등록
   */
  public insertMkr(paramVo: PotMyptMkrVo){
    return this.cmmGateway.post('pot/mypt/mkr/insertMkr.do', paramVo);
  }

  /**
   * 게시물 수정
   */
  public updateMkr(paramVo: PotMyptMkrVo){
    return this.cmmGateway.post('pot/mypt/mkr/updateMkr.do', paramVo);
  }

  /**
   * 게시물 삭제
   */
  public deleteMkr(paramVo:PotMyptMkrVo){
    return this.cmmGateway.post('pot/mypt/mkr/deleteMkr.do', paramVo);
  }


}
