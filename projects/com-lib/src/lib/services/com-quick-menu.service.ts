import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { ComPrcsSttsCdVo } from '../model/com-prcs-stts-cd-vo';
import { ComFxrtVo } from '../model/com-fxrt-vo';
import { ComHldyVo } from '../model/com-hldy-vo';
import { ComCntyittVo } from '../model/com-cntyitt-vo';
import { ComCstmacVo } from '../model/com-cstmac-vo';
import { LocaleConstants } from 'cmm-lib';
import { ComTinVo } from '../model/com-tin-vo';
import { ComWrhsVo } from '../model/com-wrhs-vo';

@Injectable({
  providedIn: 'root'
})
export class ComQuickMenuService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * 처리상태코드 목록 조회
   */
  public selectPrcsSttsCdList(searchVO: ComPrcsSttsCdVo){
    let requestUrl = 'com/etc/selectPrcsSttsCdList.do';
    if(LocaleConstants.contextRoot === '/ept'){
      requestUrl = 'com/etc/selectPrcsSttsCdList_ex.do';
    }
    return this.cmmGateway.post(requestUrl, searchVO);
  }

  /**
   * 환율 목록 조회
   */
  public selectFxrtList(searchVO: ComFxrtVo){
    return this.cmmGateway.post('com/etc/selectFxrtList_ex.do', searchVO);
  }

  /**
   * 공휴일 목록 조회
   */
  public selectHldyList(searchVO: ComHldyVo){
    return this.cmmGateway.post('com/etc/selectHldyList_ex.do', searchVO);
  }

  /**
   * 국가기관 목록 조회
   */
  public selectCntyittList(searchVO: ComCntyittVo){
    return this.cmmGateway.post('com/etc/selectCntyittList_ex.do', searchVO);
  }

  /**
   * 세관계좌 목록 조회
   */
  public selectCstmacList(searchVO: ComCstmacVo){
    return this.cmmGateway.post('com/etc/selectCstmacList_ex.do', searchVO);
  }

  /**
   * !==업체 조회==!
   */
  public selectTinList(searchVO: ComTinVo){
    return this.cmmGateway.post('com/etc/selectTinList_ex.do', searchVO);
  }

  /**
   * !==창고 조회==!
   */
  public selectWrhsList(searchVO: ComWrhsVo){
    searchVO.locale = LocaleConstants.locale;
    return this.cmmGateway.post('pote/ii/baseinfo/selectWrshList_ex.do', searchVO);
  }
}
