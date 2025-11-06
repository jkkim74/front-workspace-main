import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { ComPtmtMchnMasterVo } from '../model/com-ptmt-mchn-master-vo';

/**
 * 게시판 서비스
 *
 * jsj
 */
@Injectable({
  providedIn: 'root'
})
export class ComPtmtMchnMasterService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * 농기계 마스터 목록 조회
   */
  public selectMachineMasterList(searchVo: ComPtmtMchnMasterVo){
    return this.cmmGateway.post('pot/prmt/machineMaster/selectMachineMasterList.do', searchVo);
  }

  public selectMchnGroupList(searchVo: ComPtmtMchnMasterVo) {
    return this.cmmGateway.post('pot/ptmt/mchn/selectMchnGroupList.do', searchVo);
  }

  public selectMchnGroupListPopup(searchVo: ComPtmtMchnMasterVo) {
    return this.cmmGateway.post('pot/ptmt/mchn/selectMchnGroupListPopup.do', searchVo);
  }

  // /**
  //  * 부품 마스터 조회
  //  */
  // public selectPartMaster(searchVo: ComPtmtMchnMasterVo){
  //   return this.cmmGateway.post('pot/prmt/machineMaster/selectPartMaster.do', searchVo);
  // }

  // /**
  //  * 부품 마스터 등록
  //  */
  // public insertPartMaster(paramVo: ComPtmtMchnMasterVo){
  //   return this.cmmGateway.post('pot/prmt/machineMaster/insertPartMaster.do', paramVo);
  // }

  // /**
  //  * 부품 마스터 수정
  //  */
  // public updatePartMaster(paramVo: ComPtmtMchnMasterVo){
  //   return this.cmmGateway.post('pot/prmt/machineMaster/updatePartMaster.do', paramVo);
  // }

  // /**
  //  * 부품 마스터 삭제
  //  */
  // public deletePartMaster(paramVo: ComPtmtMchnMasterVo){
  //   return this.cmmGateway.post('pot/prmt/machineMaster/deletePartMaster.do', paramVo);
  // }


}
