import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { PotPtmtPartsInVo } from '../model/pot-ptmt-part-in-vo';

/**
 * 게시판 서비스
 *
 * jsj
 */
@Injectable({
  providedIn: 'root'
})
export class PotPtmtPartsInToursService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * 교육 목록 조회
   */
  public selectPartInList(searchVo: PotPtmtPartsInVo){
    return this.cmmGateway.post('pot/prmt/partinTours/selectPartInList.do', searchVo);
  }

  public selectPartsInPopupList(searchVo: PotPtmtPartsInVo) {
    return this.cmmGateway.post('pot/prmt/partinTours/selectPartsInPopupList.do', searchVo);
  }

  public selectPartsInPopupListAll(searchVo: PotPtmtPartsInVo) {
    return this.cmmGateway.post('pot/prmt/partinTours/selectPartsInPopupListAll.do', searchVo);
  }

  public isPartsInList(searchVo: PotPtmtPartsInVo) {
    return this.cmmGateway.post('pot/prmt/partinTours/isPartsInList.do', searchVo);
  }

  public selectPartsState(searchVo: PotPtmtPartsInVo) {
    return this.cmmGateway.post('pot/prmt/partinTours/selectPartsState.do', searchVo);
  }

  /**
   * 교육 조회
   */
  public selectPartIn(searchVo: PotPtmtPartsInVo){
    return this.cmmGateway.post('pot/prmt/partinTours/selectPartIn.do', searchVo);
  }

  /**
   * 교육 등록
   */
  public insertPartIn(paramVo: PotPtmtPartsInVo){
    return this.cmmGateway.post('pot/prmt/partinTours/insertPartIn.do', paramVo);
  }

  /**
   * 교육 수정
   */
  public updatePartIn(paramVo: PotPtmtPartsInVo){
    return this.cmmGateway.post('pot/prmt/partinTours/updatePartIn.do', paramVo);
  }

  /**
   * 교육 삭제
   */
  public deletePartIn(paramVo: PotPtmtPartsInVo){
    return this.cmmGateway.post('pot/prmt/partinTours/deletePartIn.do', paramVo);
  }


}
