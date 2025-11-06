import { Injectable } from '@angular/core';
import { CmmGatewayService, CmmGatewayServiceArp } from 'cmm-lib';
import { PotRtmtTrngVo } from '../model/pot-rtmt-trng-vo';
import { PotMbmtMemberVo } from '../model/pot-mbmt-member-vo';

/**
 * 게시판 서비스
 *
 * jsj
 */
@Injectable({
  providedIn: 'root'
})
export class PotRtmtTrngService {

  constructor(public cmmGateway: CmmGatewayServiceArp) { }

  /**
   * 교육 목록 조회
   */
  public selectTrngList(searchVo: PotRtmtTrngVo){
    return this.cmmGateway.post('pot/rtmt/trng/selectTrngListArp.do', searchVo);
  }

  /**
   * 비로그인 교육 목록 조회
   * @param searchVo 
   * @returns 
   */
  public selectTrngListEx(searchVo: PotRtmtTrngVo) {
    return this.cmmGateway.post('pot/rtmt/trng/selectTrngListArp_ex.do', searchVo);
  }

  /**
   * 교육 조회
   */
  public selectTrng(searchVo: PotRtmtTrngVo){
    return this.cmmGateway.post('pot/rtmt/trng/selectTrngArp.do', searchVo);
  }

  /**
   * 비로그인 교육 조회
   * @param searchVo 
   * @returns 
   */
  public selectTrngEx(searchVo: PotRtmtTrngVo) {
    return this.cmmGateway.post('pot/rtmt/trng/selectTrngArp_ex.do', searchVo);
  }

  /**
   * 교육 등록
   */
  public insertTrng(paramVo: PotRtmtTrngVo){
    return this.cmmGateway.post('pot/rtmt/trng/insertTrngArp.do', paramVo);
  }

  /**
   * 교육 수정
   */
  public updateTrng(paramVo: PotRtmtTrngVo){
    return this.cmmGateway.post('pot/rtmt/trng/updateTrngArp.do', paramVo);
  }

  /**
   * 교육 삭제
   */
  public deleteTrng(paramVo: PotRtmtTrngVo){
    return this.cmmGateway.post('pot/rtmt/trng/deleteTrngArp.do', paramVo);
  }


  public selectInsrList(paramVo: PotRtmtTrngVo) {
    return this.cmmGateway.post('pot/rtmt/trng/selectInsrListArp.do', paramVo);
  }

  public applyDelMachList(trnCrsId: number) {
    return this.cmmGateway.post("pot/rtmt/trng/applyDelMachListArp.do", trnCrsId);
  }

  public applyMachList(paramVo: PotRtmtTrngVo) {
    return this.cmmGateway.post("pot/rtmt/trng/applyMachListArp.do", paramVo);
  }

  public selectMemberTrngList(paramVo: PotMbmtMemberVo) {
    return this.cmmGateway.post("pot/rtmt/trng/selectMemberTrngListArp.do", paramVo);
  }

  public selectMemberTrngListAll(ycgNo: number) {
    return this.cmmGateway.post("pot/rtmt/trng/selectMemberTrngListAllArp.do", ycgNo);
  }


}
