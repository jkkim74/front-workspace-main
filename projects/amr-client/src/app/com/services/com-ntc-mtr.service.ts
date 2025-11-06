import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
import { CmmGatewayService } from 'cmm-lib';
import { ComNtcMtrVo } from '../model/com-ntc-mtr-vo';
import { ComMainCntVo } from '../model/com-main-cnt-vo';
import { CmmCodeVo } from 'cmm-lib';

/**
 * 공지사항
 *
 * Jeong SeungJin
 */
@Injectable({
  providedIn: 'root'
})
export class ComNtcMtrService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * 공지사항 목록을 조회한다.
   */
   public selectNtcMtrList(searchVo: ComNtcMtrVo){
    return this.cmmGateway.post('com/main/selectNtcMtrList.do', searchVo);
  }

  /**
   * 공지사항을 조회한다.
   */
  public selectNtcMtr(searchVo: ComNtcMtrVo){
    return this.cmmGateway.post('com/main/selectNtcMtr.do', searchVo);
  }

  /**
   * 메인화면 목록갯수를 조회한다. <Main에 노출시킬 목록에 따라 수정 필요>
   */
  public selectMainCnt(searchVo: ComMainCntVo){
    return this.cmmGateway.postNoSpin('com/etc/selectMainCnt.do', searchVo);
    // return this.cmmGateway.postNoSpin('com/main/selectMainCnt.do', searchVo);
  }    

  /**
   * 공지사항 목록을 조회한다. <for.모바일>
   */
  public selectListNtcEmrgPopup(searchVo: ComNtcMtrVo){
    return this.cmmGateway.post('com/etc/selectListNtcEmrgPopup.do', searchVo);
  }
}
