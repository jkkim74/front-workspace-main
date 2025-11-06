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
export class ArpMemberService {

  constructor(public cmmGateway: CmmGatewayServiceArp) { }

  /**
   * 사용자 목록 조회
   */
  public selectMemberList(searchVo: PotMbmtMemberVo){
    return this.cmmGateway.post('/pot/rtmt/mbmt/selectMemberListArp.do', searchVo);
  }

  /**
   * 사용자 조회
   */
  public selectMember(searchVo: PotMbmtMemberVo){
    return this.cmmGateway.post('/pot/rtmt/mbmt/selectMemberArp.do', searchVo);
  }

  /**
   * 사용자 등록
   */
  public insertMember(paramVo: PotMbmtMemberVo){
    return this.cmmGateway.post('/pot/rtmt/mbmt/insertMemberArp_ex.do', paramVo);
  }

  /**
   * 사용자 중복 여부 체크
   */
  public isMemberExist(paramVo: PotMbmtMemberVo){
    return this.cmmGateway.post('/pot/rtmt/mbmt/isMemberExistArp_ex.do', paramVo);
  }

  /**
   * 사용자 수정
   */
  public updateMember(paramVo: PotMbmtMemberVo){
    return this.cmmGateway.post('/pot/rtmt/mbmt/updateMemberArp.do', paramVo);
  }


  /**
   * 보험 정보
   * @param userId 
   * @returns 
   */
  public selectInsrList(userId: string){
    return this.cmmGateway.post('/pot/rtmt/mbmt/selectInsrListArp.do', userId);
  }

  
  public applyDeleteAll(userId:string, type: string){
    let url='';
    switch (type){
      case 'insr' :
        url = '/pot/rtmt/mbmt/applyDelInsrListArp.do';
        break;
    }
    return this.cmmGateway.post(url, userId);
  }

  public applyAll(list:any[], type: string){
    console.log(list);
    let url='';
    switch (type){
      case 'insr' :
        url = '/pot/rtmt/mbmt/applyInsrListArp.do';
        break;
    }
    return this.cmmGateway.post(url, list);
  }

}
