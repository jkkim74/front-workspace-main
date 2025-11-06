import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';

import { SmpComCodeVo } from './../model/smp-com-code-vo';
import { SmpComDetailCodeVo } from './../model/smp-com-detail-code-vo';
import { ItemInf } from 'cmm-lib';

/**
 * Service de code commun <!==서비스 주석은 번역의뢰대상이니 한글만 기재하셔도 됩니다.
 * !==SMP 공통코드 서비스==!
 *
 * Jeong SeungJin <= 담당자명 기재
 */
@Injectable({
  providedIn: 'root'
})
export class SmpComCodeService {

  /** Liste de codes commune !==공통 코드 목록==! <= 번역의뢰대상 아님 */
  public codeList: Map<string, any> = new Map<string, any>();
  /** Liste des codes de devise !==통화코드목록==! */
  public currCdList: Array<ItemInf> = new Array<ItemInf>();
  // Liste des codes de pays !==국가코드==! */
  public cntyCdList: Array<ItemInf> = new Array<ItemInf>();
  // Liste des codes de pays !==항구코드==! */
  public portCdList: Array<ItemInf> = new Array<ItemInf>();
  // Liste des codes de pays !==공항코드==! */
  public airptCdList: Array<ItemInf> = new Array<ItemInf>();
  // Liste des codes de pays !==은행코드==! */
  public bnkCdList: Array<ItemInf> = new Array<ItemInf>();
  // Liste des codes de pays !==은행지점코드==! */
  public bnkBrnkCdList: Array<ItemInf> = new Array<ItemInf>();
  // Liste des codes de pays !==처리상태코드==! */
  public prcsSttsCdList: Array<ItemInf> = new Array<ItemInf>();
  // Liste des codes de pays !==조직관리코드==! */
  public orgnMgmtCdList: Array<ItemInf> = new Array<ItemInf>();
  // 번역필요 !==지역코드==! */
  public regnCdList: Array<ItemInf> = new Array<ItemInf>();


  constructor(public cmmGateway: CmmGatewayService) { }

   /**
   * Voir la liste des codes <= 번역의뢰대상
   * !==코드목록조회==!
   */
  public selectListCode(searchVO: SmpComCodeVo){
    return this.cmmGateway.post('smp/code/selectListCode.do', searchVO);
  }

  /**
   * 코드 등록
   */
  public insertCode(searchVO: SmpComCodeVo){
    return this.cmmGateway.post('smp/code/insertCode.do', searchVO);
  }

  /**
   * 코드 수정
   */
  public updateCode(searchVO: SmpComCodeVo){
    return this.cmmGateway.post('smp/code/updateCode.do', searchVO);
  }

  /**
   * 코드 삭제
   */
  public deleteCode(searchVO: SmpComCodeVo){
    return this.cmmGateway.post('smp/code/deleteCode.do', searchVO);
  }

  /**
   * 코드상세목록 조회
   */
  public selectListDetailCode(searchVO: SmpComDetailCodeVo){
    return this.cmmGateway.post('smp/code/selectListDetailCode.do', searchVO);
  }

}
