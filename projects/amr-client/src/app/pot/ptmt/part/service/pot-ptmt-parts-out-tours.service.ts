import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { PotPtmtPartsOutVo } from '../model/pot-ptmt-part-out-vo';

/**
 * 게시판 서비스
 *
 * jsj
 */
@Injectable({
  providedIn: 'root'
})
export class PotPtmtPartsOutToursService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * 교육 목록 조회
   */
  public selectPartOutList(searchVo: PotPtmtPartsOutVo){
    return this.cmmGateway.post('pot/prmt/partouttours/selectPartOutList.do', searchVo);
  }

  public isPartsOutList(searchVo: PotPtmtPartsOutVo) {
    return this.cmmGateway.post('pot/prmt/partouttours/isPartsOutList.do', searchVo);
  }

  /**
   * 교육 조회
   */
  public selectPartOut(searchVo: PotPtmtPartsOutVo){
    return this.cmmGateway.post('pot/prmt/partouttours/selectPartOut.do', searchVo);
  }

  /**
   * 교육 등록
   */
  public insertPartOut(paramVo: PotPtmtPartsOutVo){
    return this.cmmGateway.post('pot/prmt/partouttours/insertPartOut.do', paramVo);
  }

  /**
   * 교육 수정
   */
  public updatePartOut(paramVo: PotPtmtPartsOutVo){
    return this.cmmGateway.post('pot/prmt/partouttours/updatePartOut.do', paramVo);
  }

  /**
   * 교육 삭제
   */
  public deletePartOut(paramVo: PotPtmtPartsOutVo){
    return this.cmmGateway.post('pot/prmt/partouttours/deletePartOut.do', paramVo);
  }
  /**
   * 수불정보
   */
  public selectPartOutListSub(reprRcptId: number) {
    return this.cmmGateway.post('pot/prmt/partouttours/selectPartOutListSub.do', reprRcptId);
  }

  public applyDeleteAll(reprRcptId: string) {
    let url = 'pot/prmt/partouttours/applyDelSubList.do';
    return this.cmmGateway.post(url, reprRcptId);
  }

  public applyAll(list: any[]) {
    console.log(list);
    let url = 'pot/prmt/partouttours/applySubList.do';
    return this.cmmGateway.post(url, list);
  }

}
