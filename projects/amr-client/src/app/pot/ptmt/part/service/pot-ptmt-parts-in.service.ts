import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { PotPtmtPartsInVo } from '../model/pot-ptmt-part-in-vo';
import { PotPtmtPartOverallVo } from '../model/pot-ptmt-part-overall-vo';

/**
 * 게시판 서비스
 *
 * jsj
 */
@Injectable({
  providedIn: 'root'
})
export class PotPtmtPartsInService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * 교육 목록 조회
   */
  public selectPartInList(searchVo: PotPtmtPartsInVo){
    return this.cmmGateway.post('pot/prmt/partin/selectPartInList.do', searchVo);
  }

  public selectPartsInPopupList(searchVo: PotPtmtPartsInVo) {
    return this.cmmGateway.post('pot/prmt/partin/selectPartsInPopupList.do', searchVo);
  }

  public selectPartsInPopupListAll(searchVo: PotPtmtPartsInVo) {
    return this.cmmGateway.post('pot/prmt/partin/selectPartsInPopupListAll.do', searchVo);
  }

  public isPartsInList(searchVo: PotPtmtPartsInVo) {
    return this.cmmGateway.post('pot/prmt/partin/isPartsInList.do', searchVo);
  }

  public selectPartsState(searchVo: PotPtmtPartsInVo) {
    return this.cmmGateway.post('pot/prmt/partin/selectPartsState.do', searchVo);
  }

  public selectPartOverall2(searchVo: PotPtmtPartOverallVo) {
    return this.cmmGateway.post('pot/prmt/partin/selectPartOverall2.do', searchVo);
  }

  public selectPartOverall(searchVo: PotPtmtPartOverallVo) {
    return this.cmmGateway.post('pot/prmt/partin/selectPartOverall.do', searchVo);
  }

  public selectPartsToursState(searchVo: PotPtmtPartsInVo) {
    return this.cmmGateway.post('pot/prmt/partinTours/selectPartsToursState.do', searchVo);
  }

  /**
   * 교육 조회
   */
  public selectPartIn(searchVo: PotPtmtPartsInVo){
    return this.cmmGateway.post('pot/prmt/partin/selectPartIn.do', searchVo);
  }

  /**
   * 교육 등록
   */
  public insertPartIn(paramVo: PotPtmtPartsInVo){
    return this.cmmGateway.post('pot/prmt/partin/insertPartIn.do', paramVo);
  }

  /**
   * 교육 수정
   */
  public updatePartIn(paramVo: PotPtmtPartsInVo){
    return this.cmmGateway.post('pot/prmt/partin/updatePartIn.do', paramVo);
  }

  /**
   * 교육 삭제
   */
  public deletePartIn(paramVo: PotPtmtPartsInVo){
    return this.cmmGateway.post('pot/prmt/partin/deletePartIn.do', paramVo);
  }


}
