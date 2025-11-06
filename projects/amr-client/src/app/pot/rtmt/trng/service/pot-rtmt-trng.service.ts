import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { PotRtmtTrngVo } from '../model/pot-rtmt-trng-vo';

/**
 * 게시판 서비스
 *
 * jsj
 */
@Injectable({
  providedIn: 'root'
})
export class PotRtmtTrngService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * 교육 목록 조회
   */
  public selectTrngList(searchVo: PotRtmtTrngVo){
    return this.cmmGateway.post('pot/rtmt/trng/selectTrngList.do', searchVo);
  }

  /**
   * 교육 조회
   */
  public selectTrng(searchVo: PotRtmtTrngVo){
    return this.cmmGateway.post('pot/rtmt/trng/selectTrng.do', searchVo);
  }

  /**
   * 교육 등록
   */
  public insertTrng(paramVo: PotRtmtTrngVo){
    return this.cmmGateway.post('pot/rtmt/trng/insertTrng.do', paramVo);
  }

  /**
   * 교육 수정
   */
  public updateTrng(paramVo: PotRtmtTrngVo){
    return this.cmmGateway.post('pot/rtmt/trng/updateTrng.do', paramVo);
  }

  /**
   * 교육 삭제
   */
  public deleteTrng(paramVo: PotRtmtTrngVo){
    return this.cmmGateway.post('pot/rtmt/trng/deleteTrng.do', paramVo);
  }


  public selectInsrList(trnCrsId: number) {
    return this.cmmGateway.post('pot/rtmt/trng/selectInsrList.do', trnCrsId);
  }

  public applyDelMachList(trnCrsId: number) {
    return this.cmmGateway.post("pot/rtmt/trng/applyDelMachList.do", trnCrsId);
  }

  public applyMachList(list: any[]) {
    return this.cmmGateway.post("pot/rtmt/trng/applyMachList.do", list);
  }

  public selectMemberTrngList(ycgNo: number) {
    return this.cmmGateway.post("pot/rtmt/trng/selectMemberTrngList.do", ycgNo);
  }

  public selectMemberTrngListAll(ycgNo: number) {
    return this.cmmGateway.post("pot/rtmt/trng/selectMemberTrngListAll.do", ycgNo);
  }


}
