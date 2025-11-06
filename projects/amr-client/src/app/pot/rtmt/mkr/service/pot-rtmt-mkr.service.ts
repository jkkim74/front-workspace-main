import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { PotRtmtMkrVo } from '../model/pot-rtmt-mkr-vo';

/**
 * 게시판 서비스
 *
 * jsj
 */
@Injectable({
  providedIn: 'root'
})
export class PotRtmtMkrService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * 게시물 목록 조회
   */
  public selectMkrList(searchVo: PotRtmtMkrVo){
    return this.cmmGateway.post('pot/rtmt/mkr/selectMkrList.do', searchVo);
  }

  /**
   * 게시물 조회
   */
  public selectMkr(searchVo: PotRtmtMkrVo){
    return this.cmmGateway.post('pot/rtmt/mkr/selectMkr.do', searchVo);
  }

  /**
   * 게시물 등록
   */
  public insertMkr(paramVo: PotRtmtMkrVo){
    return this.cmmGateway.post('pot/rtmt/mkr/insertMkr.do', paramVo);
  }

  /**
   * 게시물 수정
   */
  public updateMkr(paramVo: PotRtmtMkrVo){
    return this.cmmGateway.post('pot/rtmt/mkr/updateMkr.do', paramVo);
  }

  /**
   * 게시물 삭제
   */
  public deleteMkr(paramVo:PotRtmtMkrVo){
    return this.cmmGateway.post('pot/rtmt/mkr/deleteMkr.do', paramVo);
  }

  /**
   * 제조사 여부 체크
   */
  public isExist(paramVo: PotRtmtMkrVo) {
    return this.cmmGateway.post('pot/rtmt/mkr/isExist.do', paramVo);
  }

}
