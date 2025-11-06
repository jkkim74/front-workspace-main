import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { PotPrtmtBupaVo } from '../model/pot-prtmt-bupa-vo';

/**
 * 게시판 서비스
 *
 * jsj
 */
@Injectable({
  providedIn: 'root'
})
export class PotPrtmtBupaService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * 게시물 목록 조회
   */
  public selectTrngList(searchVo: PotPrtmtBupaVo){
    return this.cmmGateway.post('pot/prtmt/bupa/selectBupaList.do', searchVo);
  }

  /**
   * 게시물 조회
   */
  public selectTrng(searchVo: PotPrtmtBupaVo){
    return this.cmmGateway.post('pot/prtmt/bupa/selectBupa.do', searchVo);
  }

  /**
   * 게시물 등록
   */
  public insertTrng(paramVo: PotPrtmtBupaVo){
    return this.cmmGateway.post('pot/prtmt/bupa/insertBupa.do', paramVo);
  }

  /**
   * 게시물 수정
   */
  public updateTrng(paramVo: PotPrtmtBupaVo){
    return this.cmmGateway.post('pot/prtmt/bupa/updateBupa.do', paramVo);
  }

  public updateNm(paramVo: PotPrtmtBupaVo) {
    return this.cmmGateway.post('pot/prtmt/bupa/updateNm.do', paramVo);
  }

  /**
   * 게시물 삭제
   */
  public deleteTrng(paramVo:PotPrtmtBupaVo){
    return this.cmmGateway.post('pot/prtmt/bupa/deleteBupa.do', paramVo);
  }
  /**
   * 거래처 중복 여부 체크
   */
  public isExist(paramVo: PotPrtmtBupaVo) {
    return this.cmmGateway.post('pot/prtmt/bupa/isExist.do', paramVo);
  }
}
