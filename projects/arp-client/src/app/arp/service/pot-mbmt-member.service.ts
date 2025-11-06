import { Injectable } from '@angular/core';
import { CmmGatewayService, CmmGatewayServiceArp } from 'cmm-lib';
import { PotMbmtMemberVo } from '../model/pot-mbmt-member-vo';

/**
 * 게시판 서비스
 *
 * jsj
 */
@Injectable({
  providedIn: 'root'
})
export class PotMbmtMemberService {

  constructor(public cmmGateway: CmmGatewayServiceArp) { }

  /**
   * 사용자 목록 조회
   */
  public selectMemberList(searchVo: PotMbmtMemberVo){
    return this.cmmGateway.post('pot/rtmt/mbmt/selectMemberListArp.do', searchVo);
  }

  /**
   * 사용자 조회
   */
  public selectMember(searchVo: PotMbmtMemberVo){
    return this.cmmGateway.post('pot/rtmt/mbmt/selectMemberArp.do', searchVo);
  }

  /**
   * 사용자 등록
   */
  public insertMember(paramVo: PotMbmtMemberVo){
    return this.cmmGateway.post('pot/rtmt/mbmt/insertMemberArp.do', paramVo);
  }

  /**
   * 사용자 수정
   */
  public updateMember(paramVo: PotMbmtMemberVo){
    return this.cmmGateway.post('pot/rtmt/mbmt/updateMemberArp.do', paramVo);
  }

  /**
   * 사용자 삭제
   */
  public deleteMember(paramVo: PotMbmtMemberVo){
    return this.cmmGateway.post('pot/rtmt/mbmt/deleteMemberArp.do', paramVo);
  }

  /**
   * 사용자 중복 여부 체크
   */
  public isMemberExist(paramVo: PotMbmtMemberVo){
    return this.cmmGateway.post('pot/rtmt/mbmt/isMemberExistArp.do', paramVo);
  }

  /**
   * 보험 정보
   * @param ycgNo 
   * @returns 
   */
  public selectInsrList(ycgNo: string){
    return this.cmmGateway.post('pot/rtmt/mbmt/selectInsrListArp.do', ycgNo);
  }

  public selectCertList(ycgNo: string){
    return this.cmmGateway.post('pot/rtmt/mbmt/selectCertListArp.do', ycgNo);
  }

  public selectTrnList(ycgNo: string){
    return this.cmmGateway.post('pot/rtmt/mbmt/selectTrnListArp.do', ycgNo);
  }

  public selectRest(ycgNo: string){
    return this.cmmGateway.post('pot/rtmt/mbmt/selectRestUseArp.do', ycgNo);
  }

  public selectHistoryList(paramVo: PotMbmtMemberVo) {
    return this.cmmGateway.post('pot/rtmt/mbmt/selectHistoryListArp.do', paramVo);
  }

  public applyDeleteAll(ycgNo:string, type: string){
    let url='';
    switch (type){
      case 'insr' :
        url = 'pot/rtmt/mbmt/applyDelInsrListArp.do';
        break;
      case 'cert':
        url = 'pot/rtmt/mbmt/applyDelCertListArp.do';
        break;
      case 'trn':
        url = 'pot/rtmt/mbmt/applyDelTrnListArp.do';
        break;
      case '신청내역':

        break;
    }
    return this.cmmGateway.post(url, ycgNo);
  }

  public applyAll(list:any[], type: string){
    console.log(list);
    //return this.cmmGateway.post('pot/rtmt/mbmt/selectTrnList.do', userId);
    let url='';
    switch (type){
      case 'insr' :
        url = 'pot/rtmt/mbmt/applyInsrListArp.do';
        break;
      case 'cert':
        url = 'pot/rtmt/mbmt/applyCertListArp.do';
        break;
      case 'trn':
        url = 'pot/rtmt/mbmt/applyTrnListArp.do';
        break;
      case '신청내역':

        break;
    }
    return this.cmmGateway.post(url, list);
  }


}
