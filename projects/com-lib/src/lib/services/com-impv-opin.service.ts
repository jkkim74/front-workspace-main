import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { ComImpvOpinVo } from '../model/com-impv-opin-vo';
import { ComImpvOpinAnswVo } from '../model/com-impv-opin-answ-vo.';

/**
 * Avis d'amélioration
 * !==개선의견==!
 *
 * Jeong SeungJin
 */
@Injectable({
  providedIn: 'root'
})
export class ComImpvOpinService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * Voir le nombre d'améliorations apportées.
   * !==개선의견 진행 개수를 조회한다.==!
   */
  public selectImpvOpinCnt(searchVo: ComImpvOpinVo){
    return this.cmmGateway.post('com/etc/selectImpvOpinCnt.do', searchVo);
  }

  /**
   * Voir la liste des commentaires d'amélioration.
   * !==개선의견 목록을 조회한다.==!
   */
  public selectListImpvOpin(searchVo: ComImpvOpinVo){
    return this.cmmGateway.post('com/etc/selectListImpvOpin.do', searchVo);
  }

  /**
   * Enregistrez l'opinion d'amélioration.
   * !==개선의견을 등록한다.==!
   */
  public insertImpvOpin(paramVo: ComImpvOpinVo){
    return this.cmmGateway.post('com/etc/insertImpvOpin.do', paramVo);
  }

  /**
   * Modifier l'opinion d'amélioration.
   * !==개선의견을 수정한다.==!
   */
  public updateImpvOpin(paramVo: ComImpvOpinVo){
    return this.cmmGateway.post('com/etc/updateImpvOpin.do', paramVo);
  }

  /**
   * Supprimer les commentaires
   * !==개선의견을 삭제한다.==!
   */
  public deleteImpvOpin(paramVo: ComImpvOpinVo){
    return this.cmmGateway.post('com/etc/deleteImpvOpin.do', paramVo);
  }

  /**
   * Voir les commentaires pour les commentaires d'amélioration.
   * !==개선의견 답변을 조회한다.==!
   */
  public selectListImpvOpinAnsw(searchVo: ComImpvOpinVo){
    return this.cmmGateway.post('com/etc/selectListImpvOpinAnsw.do', searchVo);
  }

  /**
   * Améliorer la rétroaction Les commentaires sont enregistrés.
   * !==개선의견 답변을 등록한다.==!
   */
  public insertImpvOpinAnsw(paramVo: ComImpvOpinAnswVo){
    return this.cmmGateway.post('com/etc/insertImpvOpinAnsw.do', paramVo);
  }

  /**
   * Corrigez la réponse.
   * !==개선의견 답변을 수정한다.==!
   */
  public updateImpvOpinAnsw(paramVo: ComImpvOpinAnswVo){
    return this.cmmGateway.post('com/etc/updateImpvOpinAnsw.do', paramVo);
  }

  /**
   * Supprimez la réponse au commentaire de commentaires.
   * !==개선의견 답변을 삭제한다.==!
   */
  public deleteImpvOpinAnsw(paramVo: ComImpvOpinAnswVo){
    return this.cmmGateway.post('com/etc/deleteImpvOpinAnsw.do', paramVo);
  }

}
