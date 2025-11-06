import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { PotSymtMemberVo } from '../model/pot-symt-member-vo';

/**
 * 게시판 서비스
 *
 * jsj
 */
@Injectable({
  providedIn: 'root'
})
export class PotSymtMemberService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * 사용자 목록 조회
   */
  public selectMemberList(searchVo: PotSymtMemberVo){
    return this.cmmGateway.post('pot/symt/mbmt/selectMemberList.do', searchVo);
  }

  /**
   * 사용자 조회
   */
  public selectMember(searchVo: PotSymtMemberVo){
    return this.cmmGateway.post('pot/symt/mbmt/selectMember.do', searchVo);
  }

  /**
   * 사용자 등록
   */
  public insertMember(paramVo: PotSymtMemberVo){
    return this.cmmGateway.post('pot/symt/mbmt/insertMember.do', paramVo);
  }

  /**
   * 사용자 수정
   */
  public updateMember(paramVo: PotSymtMemberVo){
    return this.cmmGateway.post('pot/symt/mbmt/updateMember.do', paramVo);
  }

  /**
   * 사용자 삭제
   */
  public deleteMember(paramVo: PotSymtMemberVo){
    return this.cmmGateway.post('pot/symt/mbmt/deleteMember.do', paramVo);
  }

  /**
   * 사용자 중복 여부 체크
   */
  public isMemberExist(paramVo: PotSymtMemberVo){
    return this.cmmGateway.post('pot/symt/mbmt/isMemberExist.do', paramVo);
  }

  /**
   * 보험 정보
   * @param userId 
   * @returns 
   */
  public selectInsrList(userId: string){
    return this.cmmGateway.post('pot/symt/mbmt/selectInsrList.do', userId);
  }

  public selectCertList(userId: string){
    return this.cmmGateway.post('pot/symt/mbmt/selectCertList.do', userId);
  }

  public selectTrnList(userId: string){
    return this.cmmGateway.post('pot/symt/mbmt/selectTrnList.do', userId);
  }

  public applyDeleteAll(userId:string, type: string){
    let url='';
    switch (type){
      case 'insr' :
        url = 'pot/symt/mbmt/applyDelInsrList.do';
        break;
      case 'cert':
        url = 'pot/symt/mbmt/applyDelCertList.do';
        break;
      case 'trn':
        url = 'pot/symt/mbmt/applyDelTrnList.do';
        break;
      case '신청내역':

        break;
    }
    return this.cmmGateway.post(url, userId);
  }

  public applyAll(list:any[], type: string){
    console.log(list);
    //return this.cmmGateway.post('pot/symt/mbmt/selectTrnList.do', userId);
    let url='';
    switch (type){
      case 'insr' :
        url = 'pot/symt/mbmt/applyInsrList.do';
        break;
      case 'cert':
        url = 'pot/symt/mbmt/applyCertList.do';
        break;
      case 'trn':
        url = 'pot/symt/mbmt/applyTrnList.do';
        break;
      case '신청내역':

        break;
    }
    return this.cmmGateway.post(url, list);
  }
}
