import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { COmRtmtMkrVo } from '../model/com-rtmt-mkr-vo';

/**
 * 게시판 서비스
 *
 * jsj
 */
@Injectable({
  providedIn: 'root'
})
export class ComRtmtMkrService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * 게시물 목록 조회
   */
  public selectMkrList(searchVo: COmRtmtMkrVo){
    return this.cmmGateway.post('pot/rtmt/mkr/selectMkrList.do', searchVo);
  }

  /**
   * 게시물 조회
   */
  public selectMkr(searchVo: COmRtmtMkrVo){
    return this.cmmGateway.post('pot/rtmt/mkr/selectMkr.do', searchVo);
  }

  /**
   * 게시물 등록
   */
  public insertMkr(paramVo: COmRtmtMkrVo){
    return this.cmmGateway.post('pot/rtmt/mkr/insertMkr.do', paramVo);
  }

  /**
   * 게시물 수정
   */
  public updateMkr(paramVo: COmRtmtMkrVo){
    return this.cmmGateway.post('pot/rtmt/mkr/updateMkr.do', paramVo);
  }

  /**
   * 게시물 삭제
   */
  public deleteMkr(paramVo:COmRtmtMkrVo){
    return this.cmmGateway.post('pot/rtmt/mkr/deleteMkr.do', paramVo);
  }

  /**
   * 제조사 여부 체크
   */
  public isExist(paramVo: COmRtmtMkrVo) {
    return this.cmmGateway.post('pot/rtmt/mkr/isExist.do', paramVo);
  }

}
