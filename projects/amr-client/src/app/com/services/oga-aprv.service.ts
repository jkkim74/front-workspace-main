import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { OgaAprlVo } from '../model/oga-aprl-vo';
import { OgaAprvPrcsVo } from '../model/oga-aprv-prcs-vo';
import { OgaAprvOrgnVo } from '../model/oga-aprv-orgn-vo';

@Injectable({
  providedIn: 'root'
})
export class OgaAprvService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * 결재선조회
   */
  public selectAplnList(searchVo: OgaAprlVo){
    return this.cmmGateway.post('pot/mypt/elctaprv/selectAplnList.do', searchVo);
  }

  /**
   * 결재선변경조회
   */
  public selectAplnChange(searchVo: OgaAprlVo){
    return this.cmmGateway.post('pot/mypt/elctaprv/selectAplnChange.do', searchVo);
  }

  /**
   * 결재선팝업에서 결재자 변경 처리
   */
  public updateAplnChange(insertVO: OgaAprlVo){
    return this.cmmGateway.post('pot/mypt/elctaprv/updateAplnChange.do', insertVO);
  }

  /**
   * 결재요청저장
   */
  public insertAprvRqst(insertVO: OgaAprvPrcsVo){
    return this.cmmGateway.post('pot/mypt/elctaprv/insertAprvRqst.do', insertVO);
  }

  /**
   * 결재선상세조회
   */
  public selectAplnDtlList(searchVo: OgaAprlVo){
    return this.cmmGateway.post('pot/mypt/elctaprv/selectAplnDtlList.do', searchVo);
  }

  /**
   * 결재조직도조회
   */
  public selectDeptTreeList(searchVo: OgaAprvOrgnVo){
    return this.cmmGateway.post('pot/mypt/elctaprv/selectDeptTreeList.do', searchVo);
  }

  /**
   * 조직에 속한 기관사용자 조회
   */
  public selectTreeIttUserList(searchVo: OgaAprvOrgnVo){
    return this.cmmGateway.post('pot/mypt/elctaprv/selectTreeIttUserList.do', searchVo);
  }

  /**
   * 결재이력조회
   */
  public selectAprvHistoryList(searchVo: OgaAprvPrcsVo){
    return this.cmmGateway.post('pot/mypt/elctaprv/selectAprvHistoryList.do', searchVo);
  }  

  /**
   * 결재자조회
   */
  public selectAprvOrdList(searchVo: OgaAprvPrcsVo){
    return this.cmmGateway.post('pot/mypt/elctaprv/selectAprvOrdList.do', searchVo);
  }

  /**
   * 조직도에서 결재자 수정 처리
   */
  public updateAprvOrdr(updateVo: OgaAprvPrcsVo){
    return this.cmmGateway.post('pot/mypt/elctaprv/updateAprvOrdr.do', updateVo);
  }
}
