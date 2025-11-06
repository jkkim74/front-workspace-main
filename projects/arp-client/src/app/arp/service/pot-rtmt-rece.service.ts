import { Injectable } from '@angular/core';
import { CmmGatewayService, CmmGatewayServiceArp } from 'cmm-lib';
import { PotRtmtReceVo } from '../model/pot-rtmt-rece-vo';
import { PotRtmtReceMaintDayVo } from '../model/pot-rtmt-rece-maint-date-vo';

/**
 * 게시판 서비스
 *
 * jsj
 */
@Injectable({
  providedIn: 'root'
})
export class PotRtmtReceService {

  constructor(public cmmGateway: CmmGatewayServiceArp) { }

  /**
   * 임대현황 목록 조회
   */
  public selectRcecList(searchVo: PotRtmtReceVo){
    return this.cmmGateway.post('pot/rtmt/rece/selectRcecList.do', searchVo);
  }

  /**
   * 오늘 출고예정
   */
  public selectRcecListTodayOut(searchVo: PotRtmtReceVo) {
    return this.cmmGateway.post('pot/rtmt/rece/selectRcecListTodayOut.do', searchVo);
  }

  /**
   * 내일 출고예정
   */
  public selectRcecListTomorrowOut(searchVo: PotRtmtReceVo) {
    return this.cmmGateway.post('pot/rtmt/rece/selectRcecListTomorrowOut.do', searchVo);
  }

  /**
   * 오늘 입고예정
   */
  public selectRcecListTodayIn(searchVo: PotRtmtReceVo) {
    return this.cmmGateway.post('pot/rtmt/rece/selectRcecListTodayIn.do', searchVo);
  }

  /**
   * 전일 미출고
   */
  public selectRcecListYesterdayNonOut(searchVo: PotRtmtReceVo) {
    return this.cmmGateway.post('pot/rtmt/rece/selectRcecListYesterdayNonOut.do', searchVo);
  }

  /**
   * 전일 미입고
   */
  public selectRcecListYesterdayNonIn(searchVo: PotRtmtReceVo) {
    return this.cmmGateway.post('pot/rtmt/rece/selectRcecListYesterdayNonIn.do', searchVo);
  }

  public selectAllListCount(searchVo: PotRtmtReceVo) {
    return this.cmmGateway.postNoSpin('pot/rtmt/rece/selectAllListCount.do', searchVo);
  }

  /**
   * 임대현황 목록 조회
   */
  public selectRcecArp(searchVo: PotRtmtReceVo){
    return this.cmmGateway.post('pot/rtmt/rece/selectRcecArp.do', searchVo);
  }


  /**
   * 신규 임대신청
   * @param searchVo 
   * @returns 
   */
  public insertReceArp(searchVo: PotRtmtReceVo) {
    return this.cmmGateway.post('pot/rtmt/rece/insertReceArp.do', searchVo);
  }

  /**
   * 임대신청 취소
   * @param searchVo 
   * @returns 
   */
  public cancelRcecArp(searchVo: PotRtmtReceVo) {
    return this.cmmGateway.post('pot/rtmt/rece/cancelRcecArp.do', searchVo);
  }

  /**
   * 출고
   * @param searchVo 
   * @returns 
   */
  public cancelRcecOutArp(searchVo: PotRtmtReceVo) {
    return this.cmmGateway.post('pot/rtmt/rece/cancelRcecOutArp.do', searchVo);
  }

  /**
   * 출고 취소
   * @param searchVo 
   * @returns 
   */
  public cancelRcecOutCancel(searchVo: PotRtmtReceVo) {
    return this.cmmGateway.post('pot/rtmt/rece/cancelRcecOutCancel.do', searchVo);
  }

  /**
   * 입고
   * @param searchVo 
   * @returns 
   */
  public cancelRcecIn(searchVo: PotRtmtReceVo) {
    return this.cmmGateway.post('pot/rtmt/rece/cancelRcecIn.do', searchVo);
  }

  /**
   * 입고 취소
   * @param searchVo 
   * @returns 
   */
  public cancelRcecInCancel(searchVo: PotRtmtReceVo) {
    return this.cmmGateway.post('pot/rtmt/rece/cancelRcecInCancel.do', searchVo);
  }

  /**
   * 결제
   * @param searchVo 
   * @returns 
   */
  public cancelRcecPay(searchVo: PotRtmtReceVo) {
    return this.cmmGateway.post('pot/rtmt/rece/cancelRcecPay.do', searchVo);
  }

  /**
   * 결제 취소
   * @param searchVo 
   * @returns 
   */
  public cancelRcecPayCancel(searchVo: PotRtmtReceVo) {
    return this.cmmGateway.post('pot/rtmt/rece/cancelRcecPayCancel.do', searchVo);
  }

  /**
   * 임대정보 수정
   * @param searchVo 
   * @returns 
   */
  public updateRece(searchVo: PotRtmtReceVo) {
    return this.cmmGateway.post('pot/rtmt/rece/updateRece.do', searchVo);
  }

  /**
   * 장비 임대가능일 조회
   * @param searchVo 
   * @returns 
   */
  public calSelectMainDateArpEx(searchVo: PotRtmtReceVo) {
    return this.cmmGateway.post('pot/rtmt/rece/calSelectMainDateArp_ex.do', searchVo);
  }

  public selectWkTypeArp(searchVo: PotRtmtReceVo) {
    return this.cmmGateway.post('pot/rtmt/wktype/selectWktypeListArp.do', searchVo);
  }

  public selectRcecDlvryOutListArp(searchVo: PotRtmtReceVo) {
    return this.cmmGateway.post('pot/rtmt/rece/selectRcecDlvryOutListArp.do', searchVo);
  }

  public selectRcecDlvryOutDetailArp(searchVo: PotRtmtReceVo) {
    return this.cmmGateway.post('pot/rtmt/rece/selectRcecDlvryOutDetailArp.do', searchVo);
  }

  public selectRcecDlvryInListArp(searchVo: PotRtmtReceVo) {
    return this.cmmGateway.post('pot/rtmt/rece/selectRcecDlvryInListArp.do', searchVo);
  }

  public selectRcecDlvryInDetailArp(searchVo: PotRtmtReceVo) {
    return this.cmmGateway.post('pot/rtmt/rece/selectRcecDlvryInDetailArp.do', searchVo);
  }

  public cancelRcecInArp(searchVo: PotRtmtReceVo) {
    return this.cmmGateway.post('pot/rtmt/rece/cancelRcecInArp.do', searchVo);
  }

  

  

// //   /**
// //    * 임대현황 조회
// //    */
//   public selectTrng(searchVo: PotRtmtReceVo){
//     return this.cmmGateway.post('pot/rtmt/rece/selectBupa.do', searchVo);
//   }

// //   /**
// //    * 임대현황 등록
// //    */
//   public insertTrng(paramVo: PotRtmtReceVo){
//     return this.cmmGateway.post('pot/rtmt/rece/insertBupa.do', paramVo);
//   }

// //   /**
// //    * 임대현황 수정
// //    */
//   public updateTrng(paramVo: PotRtmtReceVo){
//     return this.cmmGateway.post('pot/rtmt/rece/updateBupa.do', paramVo);
//   }

// //   /**
// //    * 임대현황 삭제
// //    */
//   public deleteTrng(paramVo:PotRtmtReceVo){
//     return this.cmmGateway.post('pot/rtmt/rece/deleteBupa.do', paramVo);
//   }


}
