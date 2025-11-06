import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { PotPtmtMchnVo } from '../model/pot-ptmt-mchn-vo';
import { PotPtmtMchnInfoVo } from '../model/pot-ptmt-mchn-info-vo';
import { PotPtmtMchnCdAmdVo } from '../model/pot-ptmt-mchn-code-amd-vo';

/**
 * 게시판 서비스
 *
 * jsj
 */
@Injectable({
  providedIn: 'root'
})
export class PotPtmtMchnService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * 게시물 목록 조회
   */
  public selectMchnMgrList(searchVo: PotPtmtMchnVo){
    return this.cmmGateway.post('pot/ptmt/mchn/selectMchnMgrList.do', searchVo);
  }

  public selectMchnMgrListNoImg(searchVo: PotPtmtMchnVo) {
    return this.cmmGateway.post('pot/ptmt/mchn/selectMchnMgrListNoImg.do', searchVo);
  }

  public selectMchnMgrListPopup(searchVo: PotPtmtMchnVo) {
    return this.cmmGateway.post('pot/ptmt/mchn/selectMchnMgrListPopup.do', searchVo);
  }

  public selectMchnMgrListModPopup(searchVo: PotPtmtMchnVo) {
    return this.cmmGateway.post('pot/ptmt/mchn/selectMchnMgrListModPopup.do', searchVo);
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

  public selectDupliacteMchn(searchVo: PotPtmtMchnVo) {
    return this.cmmGateway.post('pot/ptmt/mchn/selectDupliacteMchn.do', searchVo);
  }

  public selectCountList(searchVo: PotPtmtMchnVo){
    return this.cmmGateway.post('pot/ptmt/mchn/selectcountList.do', searchVo);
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

//   /**
//    * 게시물 복원
//    */
  public restoreTrng(paramVo:PotPtmtMchnVo){
    return this.cmmGateway.post('pot/ptmt/mchn/restoreMchn.do', paramVo);
  }

  /**
   * @param ycgNo 
   * @returns 
   */
  public selectInsrList(ycgNo: number) {
    return this.cmmGateway.post('pot/ptmt/mchn/selectInsrList.do', ycgNo);
  }

  public selectInsrListParam(paramVo: PotPtmtMchnVo){
    return this.cmmGateway.post('pot/ptmt/mchn/selectInsrListParam.do', paramVo);
  }

  public applyDeleteAll(ycgNo: number) {
    return this.cmmGateway.post("pot/ptmt/mchn/applyDelInsrList.do", ycgNo);
  }

  public applyAll(list: any[]) {
    return this.cmmGateway.post("pot/ptmt/mchn/applyInsrList.do", list);
  }


  public selectMchnWorkListPopup(searchVo: PotPtmtMchnVo) {
    return this.cmmGateway.post('pot/ptmt/mchn/selectMchnWorkListPopup.do', searchVo);
  }

  public selectMchnGroupListPopup(searchVo: PotPtmtMchnVo) {
    return this.cmmGateway.post('pot/ptmt/mchn/selectMchnGroupListPopup.do', searchVo);
  }

}
