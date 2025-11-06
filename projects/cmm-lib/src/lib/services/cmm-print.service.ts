import { Injectable } from '@angular/core';
import { CmmGatewayService } from '../services/cmm-gateway.service';
import { CmmPrtmPblsVo } from '../model/cmm-prtm-pbls-vo';

/**
 * Services d'impression
 * !==인쇄서비스==!
 *
 * Jeong SeungJin
 */
@Injectable({
  providedIn: 'root'
})
export class CmmPrintService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
	 * Demander le numéro de l'émission
   * !==발행번호를 채번한다.==!
	 */
  public selectPblsNo(searchVO: CmmPrtmPblsVo){
    return this.cmmGateway.post('com/print/selectPblsNo.do', searchVO);
  }

  /**
	 * Enregistrez l'historique de la publication imprimée.
   * !==인쇄물 발행내역을 등록한다.==!
	 */
  public insertPrtmPbls(insertVO: CmmPrtmPblsVo){
    return this.cmmGateway.post('com/print/insertPrtmPbls.do', insertVO);
  }

  /**
	 * Et imprime l'historique des publications imprimées.
   * !==인쇄물 발행내역을 조회한다.==!
	 */
  public selectPrtmPbls(searchVO: CmmPrtmPblsVo){
    return this.cmmGateway.post('com/print/selectPrtmPbls.do', searchVO);
  }

  /**
	 * Et imprime l'historique des publications imprimées.
   * !==인쇄물 발행내역을 조회한다.(비로그인 조회)==!
	 */
   public selectPrtmPblsEx(searchVO: CmmPrtmPblsVo){
    return this.cmmGateway.post('com/print/selectPrtmPbls_ex.do', searchVO);
  }

  /**
	 * Le numéro de l'édition finale est demandé.
   * !==최종 발행번호를 조회한다.==!
	 */
  public selectLastPblsNo(searchVO: CmmPrtmPblsVo){
    return this.cmmGateway.post('com/print/selectLastPblsNo.do', searchVO);
  }

  /**
	 * Annulation de l'émission.
   * !==발행을 취소한다.==!
	 */
  public deletePrtmPbls(searchVO: CmmPrtmPblsVo){
    return this.cmmGateway.post('com/print/deletePrtmPbls.do', searchVO);
  }

  /**
	 * Voir la liste des problèmes
   * !==발행목록을 조회한다.==!
	 */
  public selectListPrtmPbls(searchVO: CmmPrtmPblsVo){
    return this.cmmGateway.post('com/print/selectListPrtmPbls.do', searchVO);
  }

}
