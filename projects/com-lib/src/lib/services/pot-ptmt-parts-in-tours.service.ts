import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { ComPtmtPartsInVo } from '../model/com-ptmt-part-in-vo';

/**
 * 게시판 서비스
 *
 * jsj
 */
@Injectable({
  providedIn: 'root'
})
export class ComPtmtPartsInToursService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * 교육 목록 조회
   */
  public selectPartInList(searchVo: ComPtmtPartsInVo){
    return this.cmmGateway.post('pot/prmt/partinTours/selectPartInList.do', searchVo);
  }

  public selectPartsInPopupList(searchVo: ComPtmtPartsInVo) {
    return this.cmmGateway.post('pot/prmt/partinTours/selectPartsInPopupList.do', searchVo);
  }

  /**
   * 교육 조회
   */
  public selectPartIn(searchVo: ComPtmtPartsInVo){
    return this.cmmGateway.post('pot/prmt/partinTours/selectPartIn.do', searchVo);
  }

  /**
   * 교육 등록
   */
  public insertPartIn(paramVo: ComPtmtPartsInVo){
    return this.cmmGateway.post('pot/prmt/partinTours/insertPartIn.do', paramVo);
  }

  /**
   * 교육 수정
   */
  public updatePartIn(paramVo: ComPtmtPartsInVo){
    return this.cmmGateway.post('pot/prmt/partinTours/updatePartIn.do', paramVo);
  }

  /**
   * 교육 삭제
   */
  public deletePartIn(paramVo: ComPtmtPartsInVo){
    return this.cmmGateway.post('pot/prmt/partinTours/deletePartIn.do', paramVo);
  }


}
