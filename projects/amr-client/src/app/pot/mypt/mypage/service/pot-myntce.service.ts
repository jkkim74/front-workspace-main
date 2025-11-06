import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { PotEmlSmsNtceVo } from '../model/pot-eml-sms-ntce-vo';

@Injectable({
  providedIn: 'root'
})
export class PotMyntceService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * 이메일/SMS 수신이력 조회
   */
  public selectMyntceList(searchVo: PotEmlSmsNtceVo){
    return this.cmmGateway.post('pot/mypt/mypage/selectMyntceList.do', searchVo);
  }

  /**
   * 이메일/SMS 확인여부 저장
   */
  public updateEmlSmsRcpnCfrmYn(paramVo: PotEmlSmsNtceVo){
    return this.cmmGateway.post('pot/mypt/mypage/updateEmlSmsRcpnCfrmYn.do', paramVo);
  }

  /**
   * Consulter les informations de la réception des e-mails/SMS
   * !==이메일/SMS 수신정보 조회==!
   */
   public selectEmlSmsInfo(searchVo: PotEmlSmsNtceVo){
    return this.cmmGateway.post('pot/mypt/mypage/selectEmlSmsInfo.do', searchVo);
  }  
}
