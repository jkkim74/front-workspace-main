import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { PotPtmtPartsMasterVo } from '../model/pot-ptmt-part-master-vo';

/**
 * 게시판 서비스
 *
 * jsj
 */
@Injectable({
  providedIn: 'root'
})
export class PotPtmtPartsToursMasterService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * 교육 목록 조회
   */
  public selectPartMasterToursList(searchVo: PotPtmtPartsMasterVo){
    return this.cmmGateway.post('pot/prmt/parttours/selectPartMasterToursList.do', searchVo);
  }

  /**
   * 교육 조회
   */
  public selectPartMasterTours(searchVo: PotPtmtPartsMasterVo){
    return this.cmmGateway.post('pot/prmt/parttours/selectPartMasterTours.do', searchVo);
  }

  /**
   * 교육 등록
   */
  public insertPartMasterTours(paramVo: PotPtmtPartsMasterVo){
    return this.cmmGateway.post('pot/prmt/parttours/insertPartMasterTours.do', paramVo);
  }

  /**
   * 교육 수정
   */
  public updatePartMasterTours(paramVo: PotPtmtPartsMasterVo){
    return this.cmmGateway.post('pot/prmt/parttours/updatePartMasterTours.do', paramVo);
  }

  /**
   * 교육 삭제
   */
  public deletePartMasterTours(paramVo: PotPtmtPartsMasterVo){
    return this.cmmGateway.post('pot/prmt/parttours/deletePartMasterTours.do', paramVo);
  }


}
