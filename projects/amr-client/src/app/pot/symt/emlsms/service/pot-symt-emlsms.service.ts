import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { PotSymtEmlSmsMsgVo } from '../model/pot-symt-emlsms-msg-vo';
import { PotSymtEmlSmsEmlVo } from '../model/pot-symt-emlsms-eml-vo';

@Injectable({
  providedIn: 'root'
})
export class PotSymtEmlSmsService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * 메일목록조회
   */
  public selectEmlList(searchVo: PotSymtEmlSmsEmlVo){
    return this.cmmGateway.post('pot/symt/emlsms/selectEmlList.do', searchVo);
  }

  /**
   * 메일 재전송
   */
  public updateEmlSend(searchVo: PotSymtEmlSmsEmlVo){
    return this.cmmGateway.post('pot/symt/emlsms/updateEmlSend.do', searchVo);
  }

  /**
   * 메일/SMS메시지 목록조회
   */
  public selectEmlSmsMsgList(searchVo: PotSymtEmlSmsMsgVo){
    return this.cmmGateway.post('pot/symt/emlsms/selectEmlSmsMsgList.do', searchVo);
  }

  /**
   * 메일/SMS메시지 등록
   */
  public insertEmlSmsMsg(paramVo: PotSymtEmlSmsMsgVo){
    return this.cmmGateway.post('pot/symt/emlsms/insertEmlSmsMsg.do', paramVo);
  }

  /**
   * 메일/SMS메시지 수정
   */
  public updateEmlSmsMsg(paramVo: PotSymtEmlSmsMsgVo){
    return this.cmmGateway.post('pot/symt/emlsms/updateEmlSmsMsg.do', paramVo);
  }

  /**
   * 메일/SMS메시지 삭제
   */
  public deleteEmlSmsMsg(paramVo: PotSymtEmlSmsMsgVo){
    return this.cmmGateway.post('pot/symt/emlsms/deleteEmlSmsMsg.do', paramVo);
  }

  /**
   * 메일메시지 ID 조회
   */
  // public selectNtceMsgIdCreate(searchVo: PotSymtEmlSmsMsgVo){
  //   return this.cmmGateway.post('pot/symt/emlsms/selectNtceMsgIdCreate.do', searchVo);
  // }

}
