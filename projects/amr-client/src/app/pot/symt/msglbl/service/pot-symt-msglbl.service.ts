import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { PotMsglblMsgVo } from '../model/pot-msglbl-msg-vo';
import { PotMsglblLblVo } from '../model/pot-msglbl-lbl-vo';

@Injectable({
  providedIn: 'root'
})
export class PotSymtMsglblService {

  constructor(public cmmGateway: CmmGatewayService) { }

    /**
   * Consulter la liste des messages
   * !== 메시지 목록 조회 ==!
   */
    public selectMsgList(searchVo: PotMsglblMsgVo){
      return this.cmmGateway.post('pot/symt/msglbl/selectMsgList.do', searchVo);
    }
  
    /**
     * Enregistrer un message
     * !== 메시지 등록 ==!
     */
    public insertMsg(paramVo: PotMsglblMsgVo){
      return this.cmmGateway.post('pot/symt/msglbl/insertMsg.do', paramVo);
    }
  
    /**
     * Modifier un message
     * !== 메시지 수정 ==!
     */
    public updateMsg(paramVo: PotMsglblMsgVo){
      return this.cmmGateway.post('pot/symt/msglbl/updateMsg.do', paramVo);
    }
  
    /**
     * Supprimer un message
     * !== 메시지 삭제 ==!
     */
    public deleteMsg(paramVo: PotMsglblMsgVo){
      return this.cmmGateway.post('pot/symt/msglbl/deleteMsg.do', paramVo);
    }
  
    /**
     * Consulter la liste des libellés
     * !== 라벨 목록 조회 ==!
     */
    public selectLblList(searchVo: PotMsglblLblVo){
      return this.cmmGateway.post('pot/symt/msglbl/selectLblList.do', searchVo);
    }
  
    /**
     * Enregistrer un libellé
     * !== 라벨 등록 ==!
     */
    public insertLbl(paramVo: PotMsglblLblVo){
      return this.cmmGateway.post('pot/symt/msglbl/insertLbl.do', paramVo);
    }
  
    /**
     * Modifier un libellé
     * !== 라벨 수정 ==!
     */
    public updateLbl(paramVo: PotMsglblLblVo){
      return this.cmmGateway.post('pot/symt/msglbl/updateLbl.do', paramVo);
    }
  
    /**
     * Supprimer un libellé
     * !== 라벨 삭제 ==!
     */
    public deleteLbl(paramVo: PotMsglblLblVo){
      return this.cmmGateway.post('pot/symt/msglbl/deleteLbl.do', paramVo);
    }
  
    /**
     * Créer un ID de message
     * !== 메시지ID 생성 ==!
     */
    /*public selectMsgIdCreate(){
      return this.cmmGateway.post('pot/symt/msglbl/selectMsgIdCreate.do', null);
    }*/
}
