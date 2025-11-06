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
export class PotPtmtPartsMasterService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * 교육 목록 조회
   */
  public selectPartMasterList(searchVo: PotPtmtPartsMasterVo){
    return this.cmmGateway.post('pot/prmt/part/selectPartMasterList.do', searchVo);
  }

  /**
   * 교육 조회
   */
  public selectPartMaster(searchVo: PotPtmtPartsMasterVo){
    return this.cmmGateway.post('pot/prmt/part/selectPartMaster.do', searchVo);
  }

  /**
   * 교육 등록
   */
  public insertPartMaster(paramVo: PotPtmtPartsMasterVo){
    return this.cmmGateway.post('pot/prmt/part/insertPartMaster.do', paramVo);
  }

  /**
   * 교육 수정
   */
  public updatePartMaster(paramVo: PotPtmtPartsMasterVo){
    return this.cmmGateway.post('pot/prmt/part/updatePartMaster.do', paramVo);
  }

  /**
   * 교육 삭제
   */
  public deletePartMaster(paramVo: PotPtmtPartsMasterVo){
    return this.cmmGateway.post('pot/prmt/part/deletePartMaster.do', paramVo);
  }


}
