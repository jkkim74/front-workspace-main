import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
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

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * 사용자 목록 조회
   */
  public selectMemberList(searchVo: PotMbmtMemberVo) {
    return this.cmmGateway.post('pot/rtmt/mbmt/selectMemberList.do', searchVo);
  }

  /**
   * 사용자 목록 조회 (임대신청)
   */
  public searchMember(searchVo: PotMbmtMemberVo) {
    return this.cmmGateway.post('pot/rtmt/mbmt/searchMember.do', searchVo);
  }

  /**
   * 사용자 조회
   */
  public selectMember(searchVo: PotMbmtMemberVo) {
    return this.cmmGateway.post('pot/rtmt/mbmt/selectMember.do', searchVo);
  }

    /**
   * 사용자 조회
   */
  public selectMemberNospin(searchVo: PotMbmtMemberVo) {
    return this.cmmGateway.postNoSpin('pot/rtmt/mbmt/selectMember.do', searchVo);
  }

  /**
   * 사용자 등록
   */
  public insertMember(paramVo: PotMbmtMemberVo) {
    return this.cmmGateway.post('pot/rtmt/mbmt/insertMember.do', paramVo);
  }

  /**
   * 사용자 수정
   */
  public updateMember(paramVo: PotMbmtMemberVo) {
    return this.cmmGateway.post('pot/rtmt/mbmt/updateMember.do', paramVo);
  }

  public resetPw(paramVo: PotMbmtMemberVo) {
    return this.cmmGateway.post('pot/rtmt/mbmt/resetPw.do', paramVo);
  }

  /**
   * 사용자 삭제
   */
  public deleteMember(paramVo: PotMbmtMemberVo) {
    return this.cmmGateway.post('pot/rtmt/mbmt/deleteMember.do', paramVo);
  }

  /**
   * 사용자 중복 여부 체크
   */
  public isMemberExist(paramVo: PotMbmtMemberVo) {
    return this.cmmGateway.post('pot/rtmt/mbmt/isMemberExist.do', paramVo);
  }

  /**
   * 보험 정보
   * @param ycgNo 
   * @returns 
   */
  public selectInsrList(ycgNo: string) {
    return this.cmmGateway.post('pot/rtmt/mbmt/selectInsrList.do', ycgNo);
  }

  public selectCertList(ycgNo: string) {
    return this.cmmGateway.post('pot/rtmt/mbmt/selectCertList.do', ycgNo);
  }

  public selectTrnList(ycgNo: string) {
    return this.cmmGateway.post('pot/rtmt/mbmt/selectTrnList.do', ycgNo);
  }

  public selectRestList(ycgNo: string) {
    return this.cmmGateway.post('pot/rtmt/mbmt/selectRestList.do', ycgNo);
  }

  public selectHistoryList(ycgNo: string) {
    return this.cmmGateway.post('pot/rtmt/mbmt/selectHistoryList.do', ycgNo);
  }

  public applyDeleteAll(ycgNo: string, type: string) {
    let url = '';
    switch (type) {
      case 'insr':
        url = 'pot/rtmt/mbmt/applyDelInsrList.do';
        break;
      case 'cert':
        url = 'pot/rtmt/mbmt/applyDelCertList.do';
        break;
      case 'trn':
        url = 'pot/rtmt/mbmt/applyDelTrnList.do';
        break;
      case 'trn_2':
        url = 'pot/rtmt/mbmt/applyDelTrnList.do';
        break;
      case 'rest':
        url = 'pot/rtmt/mbmt/applyDelRestList.do';
        break;
      case '신청내역':
        break;
    }
    return this.cmmGateway.post(url, ycgNo);
  }

  public applyAll(list: any[], type: string) {
    console.log(list);
    //return this.cmmGateway.post('pot/rtmt/mbmt/selectTrnList.do', userId);
    let url = '';
    switch (type) {
      case 'insr':
        url = 'pot/rtmt/mbmt/applyInsrList.do';
        break;
      case 'cert':
        url = 'pot/rtmt/mbmt/applyCertList.do';
        break;
      case 'trn':
        url = 'pot/rtmt/mbmt/applyTrnList.do';
        break;
      case 'trn_2':
        url = 'pot/rtmt/mbmt/applyTrnList.do';
        break;
      case 'rest':
        url = 'pot/rtmt/mbmt/applyRestList.do';
        break;
      case '신청내역':
        break;
    }
    return this.cmmGateway.post(url, list);
  }
}
