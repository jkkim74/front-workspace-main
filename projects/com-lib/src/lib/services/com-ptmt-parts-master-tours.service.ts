import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { ComPtmtPartsMasterVo } from '../model/com-ptmt-part-master-vo';

/**
 * 게시판 서비스
 *
 * jsj
 */
@Injectable({
  providedIn: 'root'
})
export class ComPtmtPartsMasterToursService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * 부품 마스터 목록 조회
   */
  public selectPartMasterList(searchVo: ComPtmtPartsMasterVo){
    return this.cmmGateway.post('pot/prmt/parttours/selectPartMasterToursList.do', searchVo);
  }

  /**
   * 부품 마스터 조회
   */
  public selectPartMaster(searchVo: ComPtmtPartsMasterVo){
    return this.cmmGateway.post('pot/prmt/parttours/selectPartMasterTours.do', searchVo);
  }

  /**
   * 부품 마스터 등록
   */
  public insertPartMaster(paramVo: ComPtmtPartsMasterVo){
    return this.cmmGateway.post('pot/prmt/parttours/insertPartMasterTours.do', paramVo);
  }

  /**
   * 부품 마스터 수정
   */
  public updatePartMaster(paramVo: ComPtmtPartsMasterVo){
    return this.cmmGateway.post('pot/prmt/parttours/updatePartMasterTours.do', paramVo);
  }

  /**
   * 부품 마스터 삭제
   */
  public deletePartMaster(paramVo: ComPtmtPartsMasterVo){
    return this.cmmGateway.post('pot/prmt/parttours/deletePartMasterTours.do', paramVo);
  }


}
