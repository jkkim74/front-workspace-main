import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { PotMymenuVo } from '../model/pot-mymenu-vo';

@Injectable({
  providedIn: 'root'
})
export class PotMymenuService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * 로그인 사용자 메뉴 목록 조회
   */
  public selectMymenuList(searchVO: PotMymenuVo) {
    return this.cmmGateway.post('pot/mypt/mypage/selectMymenuList.do', searchVO);
  }

  /**
   * 나의 메뉴 등록
   */
  public saveMymenu(paramList: Array<PotMymenuVo>) {
    return this.cmmGateway.post('pot/mypt/mypage/saveMymenu.do', paramList);
  }

}
