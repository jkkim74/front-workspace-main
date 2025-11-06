import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { ComPrtmtBupaVo } from '../model/com-prtmt-bupa-vo';

/**
 * 게시판 서비스
 *
 * jsj
 */
@Injectable({
  providedIn: 'root'
})
export class ComPrtmtBupaService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * 게시물 목록 조회
   */
  public selectTrngList(searchVo: ComPrtmtBupaVo){
    return this.cmmGateway.post('pot/prtmt/bupa/selectBupaList.do', searchVo);
  }

  /**
   * 게시물 조회
   */
  public selectTrng(searchVo: ComPrtmtBupaVo){
    return this.cmmGateway.post('pot/prtmt/bupa/selectBupa.do', searchVo);
  }

  /**
   * 게시물 등록
   */
  public insertTrng(paramVo: ComPrtmtBupaVo){
    return this.cmmGateway.post('pot/prtmt/bupa/insertBupa.do', paramVo);
  }

  /**
   * 게시물 수정
   */
  public updateTrng(paramVo: ComPrtmtBupaVo){
    return this.cmmGateway.post('pot/prtmt/bupa/updateBupa.do', paramVo);
  }

  /**
   * 게시물 삭제
   */
  public deleteTrng(paramVo:ComPrtmtBupaVo){
    return this.cmmGateway.post('pot/prtmt/bupa/deleteBupa.do', paramVo);
  }


}
