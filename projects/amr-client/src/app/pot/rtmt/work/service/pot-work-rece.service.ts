import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { PotRtmtWorkVo } from '../model/pot-rtmt-work-vo';
// import { PotRtmtReceMaintDayVo } from '../model/pot-rtmt-work-maint-date-vo';
import { PotPtmtMaintVo } from '../../../ptmt/mchn/model/pot-ptmt-mchn-main-vo';
// import { PotRtmtReceDeliveryVo } from '../model/pot-rtmt-work-delivery-vo';

/**
 * 게시판 서비스
 *
 * jsj
 */
@Injectable({
  providedIn: 'root'
})
export class PotRtmtWorkService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * 임대현황 목록 조회
   */
  public selectWorkList(searchVo: PotRtmtWorkVo){
    return this.cmmGateway.post('pot/rtmt/work/selectWorkList.do', searchVo);
  }

  public selectWorkListReserv(searchVo: PotRtmtWorkVo) {
    return this.cmmGateway.post('pot/rtmt/work/selectWorkListReserv.do', searchVo);
  }

  /**
   * 오늘 출고예정
   */
  public selectWorkListTodayOut(searchVo: PotRtmtWorkVo) {
    return this.cmmGateway.post('pot/rtmt/work/selectWorkListTodayOut.do', searchVo);
  }

  /**
   * 내일 출고예정
   */
  public selectWorkListTomorrowOut(searchVo: PotRtmtWorkVo) {
    return this.cmmGateway.post('pot/rtmt/work/selectWorkListTomorrowOut.do', searchVo);
  }
  /**
   * 내일 출고예정
   */
  public selectWorkListAfterTomorrowOut(searchVo: PotRtmtWorkVo) {
    return this.cmmGateway.post('pot/rtmt/work/selectWorkListAfterTomorrowOut.do', searchVo);
  }

  /**
   * 내일 출고예정
   */
  public selectWorkListShipping(searchVo: PotRtmtWorkVo) {
    return this.cmmGateway.post('pot/rtmt/work/selectWorkListShipping.do', searchVo);
  }

  /**
   * 오늘 입고예정
   */
  public selectWorkListTodayIn(searchVo: PotRtmtWorkVo) {
    return this.cmmGateway.post('pot/rtmt/work/selectWorkListTodayIn.do', searchVo);
  }

  /**
   * 전일 미출고
   */
  public selectWorkListYesterdayNonOut(searchVo: PotRtmtWorkVo) {
    return this.cmmGateway.post('pot/rtmt/work/selectWorkListYesterdayNonOut.do', searchVo);
  }

  /**
   * 전일 미입고
   */
  public selectWorkListYesterdayNonIn(searchVo: PotRtmtWorkVo) {
    return this.cmmGateway.post('pot/rtmt/work/selectWorkListYesterdayNonIn.do', searchVo);
  }

  public selectAllListCount(searchVo: PotRtmtWorkVo) {
    return this.cmmGateway.postNoSpin('pot/rtmt/work/selectAllListCount.do', searchVo);
  }


  /**
   * 신규 임대신청
   * @param searchVo 
   * @returns 
   */
  public insertWork(searchVo: PotRtmtWorkVo) {
    return this.cmmGateway.post('pot/rtmt/work/insertWork.do', searchVo);
  }

  /**
   * 임대신청 취소
   * @param searchVo 
   * @returns 
   */
  public cancelWork(searchVo: PotRtmtWorkVo) {
    return this.cmmGateway.post('pot/rtmt/work/cancelWork.do', searchVo);
  }

  /**
   * 출고
   * @param searchVo 
   * @returns 
   */
  public cancelWorkOut(searchVo: PotRtmtWorkVo) {
    return this.cmmGateway.post('pot/rtmt/work/cancelWorkOut.do', searchVo);
  }

  /**
 * 운송출고
 * @param searchVo 
 * @returns 
 */
  public cancelWorkDelOut(searchVo: PotRtmtWorkVo) {
    return this.cmmGateway.post('pot/rtmt/work/cancelWorkDelOut.do', searchVo);
  }

  /**
   * 일괄출고
   * @param searchVo 
   * @returns 
   */
  public cancelWorkOutAll(searchVo: PotRtmtWorkVo) {
    return this.cmmGateway.post('pot/rtmt/work/cancelWorkOutAll.do', searchVo);
  }

  /**
   * 출고 취소
   * @param searchVo 
   * @returns 
   */
  public cancelWorkOutCancel(searchVo: PotRtmtWorkVo) {
    return this.cmmGateway.post('pot/rtmt/work/cancelWorkOutCancel.do', searchVo);
  }

  /**
   * 입고
   * @param searchVo 
   * @returns 
   */
  public cancelWorkIn(searchVo: PotRtmtWorkVo) {
    return this.cmmGateway.post('pot/rtmt/work/cancelWorkIn.do', searchVo);
  }

  /**
   * 입고
   * @param searchVo 
   * @returns 
   */
  public cancelWorkInAll(searchVo: PotRtmtWorkVo) {
    return this.cmmGateway.post('pot/rtmt/work/cancelWorkInAll.do', searchVo);
  }

  /**
   * 입고 취소
   * @param searchVo 
   * @returns 
   */
  public cancelWorkInCancel(searchVo: PotRtmtWorkVo) {
    return this.cmmGateway.post('pot/rtmt/work/cancelWorkInCancel.do', searchVo);
  }

  /**
   * 결제
   * @param searchVo 
   * @returns 
   */
  public cancelWorkPay(searchVo: PotRtmtWorkVo) {
    return this.cmmGateway.post('pot/rtmt/work/cancelWorkPay.do', searchVo);
  }

  /**
   * 결제 취소
   * @param searchVo 
   * @returns 
   */
  public cancelWorkPayCancel(searchVo: PotRtmtWorkVo) {
    return this.cmmGateway.post('pot/rtmt/work/cancelWorkPayCancel.do', searchVo);
  }

  /**
   * 임대정보 수정
   * @param searchVo 
   * @returns 
   */
  public updateWork(searchVo: PotRtmtWorkVo) {
    return this.cmmGateway.post('pot/rtmt/work/updateWork.do', searchVo);
  }

  /**
   * 장비 임대가능일 조회
   * @param searchVo 
   * @returns 
   */
  public calSelectMainDate(searchVo: PotRtmtWorkVo) {
    return this.cmmGateway.post('pot/rtmt/work/calSelectMainDate.do', searchVo);
  }

  // 작업종류 조회
  public selectWkType(searchVo: PotRtmtWorkVo) {
    return this.cmmGateway.postNoSpin('pot/rtmt/work/selectWkType.do', searchVo);
  }

  /**
   * 보류일 추가
   * @param searchVo 
   * @returns 
   */
  public insertMchnMainTain(searchVo: PotRtmtWorkVo) {
    return this.cmmGateway.post('pot/rtmt/work/insertMchnMainTain.do', searchVo);
  }


  public deleteMaint(searchVo: PotPtmtMaintVo) {
    return this.cmmGateway.post('pot/rtmt/work/deleteMaint.do', searchVo);
  }

  public selectDlvryService(searchVo: PotRtmtWorkVo) {
    return this.cmmGateway.postNoSpin('pot/rtmt/work/selectDlvryService.do', searchVo);
  }

  public selectStorService(searchVo: PotRtmtWorkVo) {
    return this.cmmGateway.postNoSpin('pot/rtmt/work/selectStorService.do', searchVo);
  }

  public updateDlvryService(searchVo: PotRtmtWorkVo) {
    return this.cmmGateway.post('pot/rtmt/work/updateDlvryService.do', searchVo);
  }

  public updateStorService(searchVo: PotRtmtWorkVo) {
    return this.cmmGateway.post('pot/rtmt/work/updateStorService.do', searchVo);
  }



  /*
  운송업체 관리 조회
  
  
  
  */ 
  // public selectDeliService(searchVo: PotRtmtWorkDeliveryVo) {
  //   return this.cmmGateway.post('pot/rtmt/work/selectDeliList.do', searchVo);
  // }
  // public selectDelivary(searchVo: PotRtmtWorkDeliveryVo) {
  //   return this.cmmGateway.post('pot/rtmt/work/selectDelivary.do', searchVo);
  // }
  // public insertDelivary(searchVo: PotRtmtWorkDeliveryVo) {
  //   return this.cmmGateway.post('pot/rtmt/work/insertDelivary.do', searchVo);
  // }
  // public updateDelivary(searchVo: PotRtmtWorkDeliveryVo) {
  //   return this.cmmGateway.post('pot/rtmt/work/updateDelivary.do', searchVo);
  // }
  // public updateNm(searchVo: PotRtmtWorkDeliveryVo) {
  //   return this.cmmGateway.post('pot/rtmt/work/updateNm.do', searchVo);
  // }
  // public deleteDelivary(searchVo: PotRtmtWorkDeliveryVo) {
  //   return this.cmmGateway.post('pot/rtmt/work/deleteDelivary.do', searchVo);
  // }
  // public isExist(searchVo: PotRtmtWorkDeliveryVo){
  //   return this.cmmGateway.post('pot/rtmt/work/isExist.do', searchVo);

  // }




// //   /**
// //    * 임대현황 조회
// //    */
//   public selectTrng(searchVo: PotRtmtWorkVo){
//     return this.cmmGateway.post('pot/rtmt/work/selectBupa.do', searchVo);
//   }

// //   /**
// //    * 임대현황 등록
// //    */
//   public insertTrng(paramVo: PotRtmtWorkVo){
//     return this.cmmGateway.post('pot/rtmt/work/insertBupa.do', paramVo);
//   }

// //   /**
// //    * 임대현황 수정
// //    */
//   public updateTrng(paramVo: PotRtmtWorkVo){
//     return this.cmmGateway.post('pot/rtmt/work/updateBupa.do', paramVo);
//   }

// //   /**
// //    * 임대현황 삭제
// //    */
//   public deleteTrng(paramVo:PotRtmtWorkVo){
//     return this.cmmGateway.post('pot/rtmt/work/deleteBupa.do', paramVo);
//   }


}
