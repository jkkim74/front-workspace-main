import { Injectable } from '@angular/core';
import { CmmGatewayService, CmmGatewayServiceArp } from 'cmm-lib';
import { PotPtmtMchnVo } from '../model/pot-ptmt-mchn-vo';
import { PotRtmtReceVo } from '../model/pot-rtmt-rece-vo';
import { PotRtmtReceService } from './pot-rtmt-rece.service';

/**
 * 게시판 서비스
 *
 * jsj
 */
@Injectable({
  providedIn: 'root'
})
export class PotPtmtMchnService {

  constructor(public cmmGateway: CmmGatewayServiceArp) { }

  /**
   * 게시물 목록 조회
   */
  public selectTrngList(searchVo: PotPtmtMchnVo){
    return this.cmmGateway.post('pot/ptmt/mchn/selectMchnMgrList.do', searchVo);
  }

  public selectMchnMgrListPopup(searchVo: PotPtmtMchnVo) {
    return this.cmmGateway.post('pot/ptmt/mchn/selectMchnMgrListPopup.do', searchVo);
  }

  public selectMchnGroupList(searchVo: PotPtmtMchnVo) {
    return this.cmmGateway.post('pot/ptmt/mchn/selectMchnGroupList.do', searchVo);
  }

//   /**
//    * 게시물 조회
//    */
  public selectTrng(searchVo: PotPtmtMchnVo){
    return this.cmmGateway.post('pot/ptmt/mchn/selectMchn.do', searchVo);
  }

  public selectLastMchn(searchVo: PotPtmtMchnVo) {
    return this.cmmGateway.post('pot/ptmt/mchn/selectLastMchn.do', searchVo);
  }

//   /**
//    * 게시물 등록
//    */
  public insertTrng(paramVo: PotPtmtMchnVo){
    return this.cmmGateway.post('pot/ptmt/mchn/insertMchn.do', paramVo);
  }

//   /**
//    * 게시물 수정
//    */
  public updateTrng(paramVo: PotPtmtMchnVo){
    return this.cmmGateway.post('pot/ptmt/mchn/updateMchn.do', paramVo);
  }

//   /**
//    * 게시물 삭제
//    */
  public deleteTrng(paramVo:PotPtmtMchnVo){
    return this.cmmGateway.post('pot/ptmt/mchn/deleteMchn.do', paramVo);
  }

  /**
   * @param ycgNo 
   * @returns 
   */
  public selectInsrList(ycgNo: number) {
    return this.cmmGateway.post('pot/ptmt/mchn/selectInsrList.do', ycgNo);
  }

  public applyDeleteAll(ycgNo: number) {
    return this.cmmGateway.post("pot/ptmt/mchn/applyDelInsrList.do", ycgNo);
  }

  public applyAll(list: any[]) {
    return this.cmmGateway.post("pot/ptmt/mchn/applyInsrList.do", list);
  }


  public selectCostEx(paramVo: PotPtmtMchnVo) {
    return this.cmmGateway.post('pot/ptmt/mchn/selectCostArp_ex.do', paramVo);
  }

  public selectMchnMajorListArpEx(paramVo: PotPtmtMchnVo) {
    return this.cmmGateway.post('pot/ptmt/mchn/selectMchnMajorListArp_ex.do', paramVo);
  }

  public selectMchnMajorListArpEx1(paramVo: PotPtmtMchnVo) {
    return this.cmmGateway.post('pot/ptmt/mchn/selectMchnMajorListArp1_ex.do', paramVo);
  }

  public selectMchnMajorGroupListArpEx(paramVo: PotPtmtMchnVo) {
    return this.cmmGateway.post('pot/ptmt/mchn/selectMchnMajorGroupListArp_ex.do', paramVo);
  }

  public selectMchnArp(paramVo: PotRtmtReceVo) {
    return this.cmmGateway.post('pot/ptmt/mchn/selectMchnArp.do', paramVo);
  }

  public selectMchnMgrListPopupArpEx(paramVo: PotRtmtReceVo) {
    return this.cmmGateway.post('pot/ptmt/mchn/selectMchnMgrListPopupArp_ex.do', paramVo);
  }

  public selectMchnCountArpEx(paramVo: PotPtmtMchnVo) {
    return this.cmmGateway.post('pot/ptmt/mchn/selectMchnCountArp_ex.do', paramVo);
  }

}
