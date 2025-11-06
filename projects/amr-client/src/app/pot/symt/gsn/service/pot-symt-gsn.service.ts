import { CmmGatewayService } from 'cmm-lib';
import { Injectable } from '@angular/core';
import { PotSymtGsnVo } from '../model/pot-symt-gsn-vo';

@Injectable({
  providedIn: 'root'
})
export class PotSymtGsnService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * 채번목록조회
   */
  public selectGsnList(searchVo: PotSymtGsnVo){
    return this.cmmGateway.post('pot/symt/gsn/selectGsnList.do', searchVo);
  }

  /**
   * 채번이력목록조회
   */
  public selectGsnHistList(searchVo: PotSymtGsnVo){
    return this.cmmGateway.post('pot/symt/gsn/selectGsnHistList.do', searchVo);
  }

  /**
   * 채번 등록
   */
  public insertGsn(paramVo: PotSymtGsnVo){
    return this.cmmGateway.post('pot/symt/gsn/insertGsn.do', paramVo);
  }

  /**
   * 채번 수정
   */
  public updateGsn(paramVo: PotSymtGsnVo){
    return this.cmmGateway.post('pot/symt/gsn/updateGsn.do', paramVo);
  }

  /**
   * 채번 삭제
   */
  public deleteGsn(paramVo: PotSymtGsnVo){
    return this.cmmGateway.post('pot/symt/gsn/deleteGsn.do', paramVo);
  }

  /**
   * 채번코드 생성
   */
  public selectGsnCdCreate(searchVo: PotSymtGsnVo){
    return this.cmmGateway.post('pot/symt/gsn/selectGsnCdCreate.do', searchVo);
  }
}
