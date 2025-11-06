import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { PotMyinfoVo } from '../model/pot-myinfo-vo';
import { PotEmlSmsNtceVo } from '../model/pot-eml-sms-ntce-vo';

/**
 * My Info Service
 *
 * Jeong SeungJin
 */
@Injectable({
  providedIn: 'root'
})
export class PotMyinfoService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * 개인정보(인적사항) 조회
   */
  public selectMyInfo(searchVo: PotMyinfoVo){
    return this.cmmGateway.post('pot/mypt/mypage/selectMyInfo.do', searchVo);
  }
  /**
   * 개인정보(인적사항) 수정
   */
  public updateMyInfo(paramVo: PotMyinfoVo){
    return this.cmmGateway.post('pot/mypt/mypage/updateMyInfo.do', paramVo);
  }
  
  /**
   * 공인인증서 삭제
   */
  public deleteCert(paramVo: PotMyinfoVo){
    return this.cmmGateway.post('potg/mp/mypage/deleteCert.do', paramVo);
  }

  /**
   * E-mail 알림 메시지 목록 조회
   */
  public selectEmlRcpnList(searchVo: PotEmlSmsNtceVo){
    return this.cmmGateway.post('pot/mypt/mypage/selectEmlRcpnList.do', searchVo);
  }

  /**
   * SMS 알림 메시지 목록 조회
   */
  public selectSmsRcpnList(searchVo: PotEmlSmsNtceVo){
    return this.cmmGateway.post('pot/mypt/mypage/selectSmsRcpnList.do', searchVo);
  }

  /**
   * E-mail / SMS 알림 메시지 수신거부 저장
   */
  public saveRcpnYn(paramVo: PotEmlSmsNtceVo){
    return this.cmmGateway.post('pot/mypt/mypage/saveRcpnYn.do', paramVo);
  }

  /**
   * 나의 이미지정보 조회
   */
   public selectMyImage(paramVo: PotMyinfoVo){
    return this.cmmGateway.post('pot/mypt/mypage/selectMyImage.do', paramVo);
  }  
}
