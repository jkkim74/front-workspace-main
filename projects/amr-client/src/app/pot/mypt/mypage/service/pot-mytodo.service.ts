import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { PotMytodoVo } from '../model/pot-mytodo-vo';

/**
 * !==My TODO Service==!
 *
 * Jeong SeungJin
 */
@Injectable({
  providedIn: 'root'
})
export class PotMytodoService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * Consulter la liste de Mon To do
   * !==나의 할일 조회==!
   */
  public selectTodoList(searchVo: PotMytodoVo){
    return this.cmmGateway.post('pot/mypt/mypage/selectTodoList.do', searchVo);
  }

  /**
   * Consulter un contenu de la liste de Mon To do choisie
   * !==나의 할일 내용 조회==!
   */
  public selectTodoData(searchVo: PotMytodoVo){
    return this.cmmGateway.post('pot/mypt/mypage/selectTodoData.do', searchVo);
  }
  
}
