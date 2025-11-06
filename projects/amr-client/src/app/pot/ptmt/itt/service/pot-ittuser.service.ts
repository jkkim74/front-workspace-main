import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';

import { PotIttuserVo } from '../model/pot-ittuser-vo';

/**
 * 기관 사용자 서비스
 *
 * Jeong SeungJin
 */
@Injectable({
  providedIn: 'root'
})
export class PotIttuserService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * 기관 사용자 목록 조회
   */
  public selectIttUserList(searchVo: PotIttuserVo){
    return this.cmmGateway.post('pot/ptmt/itt/selectIttUserList.do', searchVo);
  }

  /**
   * 기관 사용자 등록
   */
  public insertIttUser(paramVo: PotIttuserVo){
    return this.cmmGateway.post('pot/ptmt/itt/insertIttUser.do', paramVo);
  }

  /**
   * 기관 사용자 수정
   */
  public updateIttUser(paramVo: PotIttuserVo){
    return this.cmmGateway.post('pot/ptmt/itt/updateIttUser.do', paramVo);
  }

  /**
   * 기관 사용자 삭제
   */
  public deleteIttUser(paramVo: PotIttuserVo){
    return this.cmmGateway.post('pot/ptmt/itt/deleteIttUser.do', paramVo);
  }

}
