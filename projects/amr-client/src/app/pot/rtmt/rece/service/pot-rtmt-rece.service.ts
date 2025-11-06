import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { PotRtmtReceVo } from '../model/pot-rtmt-rece-vo';
import { PotRtmtReceMaintDayVo } from '../model/pot-rtmt-rece-maint-date-vo';
import { PotPtmtMaintVo } from '../../../ptmt/mchn/model/pot-ptmt-mchn-main-vo';
import { PotRtmtReceDeliveryVo } from '../model/pot-rtmt-rece-delivery-vo';
import { PotRtmtReceCardVo } from '../model/pot-rtmt-rece-card-vo';

/**
 * 게시판 서비스
 *
 * jsj
 */
@Injectable({
  providedIn: 'root'
})
export class PotRtmtReceService {

  constructor(public cmmGateway: CmmGatewayService) { }


  public selectMember(searchVo: PotRtmtReceVo) {
    return this.cmmGateway.post('pot/rtmt/mbmt/selectMember.do', searchVo);
  }
  
  /**
   * 임대현황 목록 조회
   */
  public selectRcecList(searchVo: PotRtmtReceVo){
    return this.cmmGateway.post('pot/rtmt/rece/selectRcecList.do', searchVo);
  }

   /**
   * 임대현황 목록 조회(월별임대현황)
   */
   public selectMonthRcecList(searchVo: PotRtmtReceVo){
    return this.cmmGateway.post('pot/rtmt/rece/selectMonthRcecList.do', searchVo);
  }

   /**
   * 임대현황 목록 조회(프린트용)
   */
   public selectRcecPrintList(searchVo: PotRtmtReceVo){
    return this.cmmGateway.post('pot/rtmt/rece/selectRcecPrintList.do', searchVo);
  }

  public selectRcecListReserv(searchVo: PotRtmtReceVo) {
    return this.cmmGateway.post('pot/rtmt/rece/selectRcecListReserv.do', searchVo);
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
   * 내일 출고예정
   */
  public selectRcecListAfterTomorrowOut(searchVo: PotRtmtReceVo) {
    return this.cmmGateway.post('pot/rtmt/rece/selectRcecListAfterTomorrowOut.do', searchVo);
  }

  /**
   * 내일 출고예정
   */
  public selectRcecListShipping(searchVo: PotRtmtReceVo) {
    return this.cmmGateway.post('pot/rtmt/rece/selectRcecListShipping.do', searchVo);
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
    return this.cmmGateway.postNoSpin('pot/rtmt/rece/selectAllListCount_ex.do', searchVo);
  }

  public selectRcptSeq(searchVo: PotRtmtReceVo){
    return this.cmmGateway.post('pot/rtmt/rece/selectRcptSeq.do', searchVo);
  }

  public selectRcptSeqEnd(searchVo: PotRtmtReceVo){
    return this.cmmGateway.post('pot/rtmt/rece/selectRcptSeqEnd.do', searchVo);
  }


  /**
   * 신규 임대신청
   * @param searchVo 
   * @returns 
   */
  public insertRece(searchVo: PotRtmtReceVo) {
    return this.cmmGateway.post('pot/rtmt/rece/insertRece.do', searchVo);
  }


   /**
   * 임대연장
   * @param searchVo 
   * @returns 
   */
  public extensionRece(searchVo: PotRtmtReceVo) {
    return this.cmmGateway.post('pot/rtmt/rece/extensionRece.do', searchVo);
  }

  /**
   * 임대신청일괄 취소
   * @param searchVo 
   * @returns 
   */
  public cancelRcecAll(searchVo: PotRtmtReceVo) {
    return this.cmmGateway.post('pot/rtmt/rece/cancelRcecAll.do', searchVo);
  }

  /**
   * 임대신청 취소
   * @param searchVo 
   * @returns 
   */
  public cancelRcec(searchVo: PotRtmtReceVo) {
    return this.cmmGateway.post('pot/rtmt/rece/cancelRcec.do', searchVo);
  }

  /**
   * 출고
   * @param searchVo 
   * @returns 
   */
  public cancelRcecOut(searchVo: PotRtmtReceVo) {
    return this.cmmGateway.post('pot/rtmt/rece/cancelRcecOut.do', searchVo);
  }

  /**
   * 출고
   * @param searchVo 
   * @returns 
   */
  public cancelRcecOutDeferred(searchVo: PotRtmtReceVo) {
    return this.cmmGateway.post('pot/rtmt/rece/cancelRcecOutDeferred.do', searchVo);
  }

  /**
   * 카드 출고
   * @param searchVo 
   * @returns 
   */
  public cancelRcecOutCard(searchVo: PotRtmtReceVo) {
    return this.cmmGateway.post('pot/rtmt/rece/cancelRcecOutCard.do', searchVo);
  }

  /**
 * 운송출고
 * @param searchVo 
 * @returns 
 */
  public cancelRcecDelOut(searchVo: PotRtmtReceVo) {
    return this.cmmGateway.post('pot/rtmt/rece/cancelRcecDelOut.do', searchVo);
  }

  /**
 * 운송출고
 * @param searchVo 
 * @returns 
 */
  public cancelRcecDelOutDeferred(searchVo: PotRtmtReceVo) {
    return this.cmmGateway.post('pot/rtmt/rece/cancelRcecDelOutDeferred.do', searchVo);
  }

  /**
   * 카드 운송출고
   * @param searchVo
   * @returns 
   */
  public cancelRcecDelOutCard(searchVo: PotRtmtReceVo) {
    return this.cmmGateway.post('pot/rtmt/rece/cancelRcecDelOutCard.do', searchVo);
  }

  /**
   * 일괄출고
   * @param searchVo 
   * @returns 
   */
  public cancelRcecOutAll(searchVo: PotRtmtReceVo) {
    return this.cmmGateway.post('pot/rtmt/rece/cancelRcecOutAll.do', searchVo);
  }

  /**
   * 일괄출고(후불)
   * @param searchVo 
   * @returns 
   */
  public cancelRcecOutAllDeferred(searchVo: PotRtmtReceVo) {
    return this.cmmGateway.post('pot/rtmt/rece/cancelRcecOutAllDeferred.do', searchVo);
  }

  /**
   * 카드 일괄출고
   * @param searchVo
   * @returns 
   */
  public cancelRcecOutCardAll(searchVo: PotRtmtReceVo) {
    return this.cmmGateway.post('pot/rtmt/rece/cancelRcecOutCardAll.do', searchVo);
  }

  /**
   * 출고 취소
   * @param searchVo 
   * @returns 
   */
  public cancelRcecOutCancelAll(searchVo: PotRtmtReceVo) {
    return this.cmmGateway.post('pot/rtmt/rece/cancelRcecOutCancelAll.do', searchVo);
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
   * 입고
   * @param searchVo 
   * @returns 
   */
  public cancelRcecInAll(searchVo: PotRtmtReceVo) {
    return this.cmmGateway.post('pot/rtmt/rece/cancelRcecInAll.do', searchVo);
  }

  /**
   * 일괄 입고 취소
   * @param searchVo 
   * @returns 
   */
  public cancelRcecInCancelAll(searchVo: PotRtmtReceVo) {
    return this.cmmGateway.post('pot/rtmt/rece/cancelRcecInCancelAll.do', searchVo);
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
   * 카드 결제
   * @param searchVo 
   * @returns 
   */
  public cancelRcecPayCard(searchVo: PotRtmtReceCardVo) {
    return this.cmmGateway.post('pot/rtmt/rece/cancelRcecPayCard.do', searchVo);
  }

    /**
   * 카드 결제 ALL
   * @param searchVo 
   * @returns 
   */
  public cancelRcecPayCardAll(searchVo: PotRtmtReceCardVo) {
    return this.cmmGateway.post('pot/rtmt/rece/cancelRcecPayCardAll.do', searchVo);
  }

  /**
   * 카드 결제 취소
   * @param searchVo 
   * @returns 
   */
  public cancelRcecPayCancelCard(searchVo: PotRtmtReceCardVo) {
    return this.cmmGateway.post('pot/rtmt/rece/cancelRcecPayCancelCard.do', searchVo);
  }

  public selectRecePayTotal(searchVo: PotRtmtReceCardVo) {
    return this.cmmGateway.post('pot/rtmt/rece/selectRecePayTotal.do', searchVo);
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
  public calSelectMainDate(searchVo: PotRtmtReceVo) {
    return this.cmmGateway.post('pot/rtmt/rece/calSelectMainDate.do', searchVo);
  }

  // 작업종류 조회
  public selectWkType(searchVo: PotRtmtReceVo) {
    return this.cmmGateway.postNoSpin('pot/rtmt/wktype/selectWktypeList.do', searchVo);
  }

  /**
   * 보류일 추가
   * @param searchVo 
   * @returns 
   */
  public insertMchnMainTain(searchVo: PotRtmtReceVo) {
    return this.cmmGateway.post('pot/rtmt/rece/insertMchnMainTain.do', searchVo);
  }

    /**
   * 메모 수정
   * @param searchVo 
   * @returns 
   */
  public cancelRcecMm(searchVo: PotRtmtReceVo) {
    return this.cmmGateway.post('pot/rtmt/rece/cancelRcecMm.do', searchVo);
  }

  public selectGps(pid: String) {
    return this.cmmGateway.post('pot/rtmt/rece/selectGps.do', pid);
  }


  public deleteMaint(searchVo: PotPtmtMaintVo) {
    return this.cmmGateway.post('pot/rtmt/rece/deleteMaint.do', searchVo);
  }

  public selectDlvryService(searchVo: PotRtmtReceVo) {
    return this.cmmGateway.postNoSpin('pot/rtmt/rece/selectDlvryService.do', searchVo);
  }

  public selectStorService(searchVo: PotRtmtReceVo) {
    return this.cmmGateway.postNoSpin('pot/rtmt/rece/selectStorService.do', searchVo);
  }

  public updateDlvryService(searchVo: PotRtmtReceVo) {
    return this.cmmGateway.post('pot/rtmt/rece/updateDlvryService.do', searchVo);
  }

  public updateStorService(searchVo: PotRtmtReceVo) {
    return this.cmmGateway.post('pot/rtmt/rece/updateStorService.do', searchVo);
  }



  /*
  운송업체 관리 조회
  
  
  
  */ 
  public selectDeliService(searchVo: PotRtmtReceDeliveryVo) {
    return this.cmmGateway.post('pot/rtmt/rece/selectDeliList.do', searchVo);
  }
  public selectDelivary(searchVo: PotRtmtReceDeliveryVo) {
    return this.cmmGateway.post('pot/rtmt/rece/selectDelivary.do', searchVo);
  }
  public insertDelivary(searchVo: PotRtmtReceDeliveryVo) {
    return this.cmmGateway.post('pot/rtmt/rece/insertDelivary.do', searchVo);
  }
  public updateDelivary(searchVo: PotRtmtReceDeliveryVo) {
    return this.cmmGateway.post('pot/rtmt/rece/updateDelivary.do', searchVo);
  }
  public updateNm(searchVo: PotRtmtReceDeliveryVo) {
    return this.cmmGateway.post('pot/rtmt/rece/updateNm.do', searchVo);
  }
  public deleteDelivary(searchVo: PotRtmtReceDeliveryVo) {
    return this.cmmGateway.post('pot/rtmt/rece/deleteDelivary.do', searchVo);
  }
  public isExist(searchVo: PotRtmtReceDeliveryVo){
    return this.cmmGateway.post('pot/rtmt/rece/isExist.do', searchVo);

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
