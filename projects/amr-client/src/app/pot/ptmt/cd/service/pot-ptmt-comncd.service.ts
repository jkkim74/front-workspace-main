import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { PotPtmtComnCdVo } from '../model/pot-ptmt-comncd-vo';
import { PotPtmtComnCdDetlVo } from '../model/pot-ptmt-comncd-detl-vo';

/**
 * 공통코드 서비스
 *
 * jsj
 */
@Injectable({
  providedIn: 'root'
})
export class PotPtmtComnCdService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * 공통 코드목록 조회
   */
   public selectComnCdList(searchVo: PotPtmtComnCdVo){
    return this.cmmGateway.post('pot/ptmt/cd/selectComnCdList.do', searchVo);
  }

  /**
   * 공통 코드 등록
   */
  public insertComnCd(paramVo: PotPtmtComnCdVo){
    return this.cmmGateway.post('pot/ptmt/cd/insertComnCd.do', paramVo);
  }

  /**
   * 공통 코드 수정
   */
  public updateComnCd(paramVo: PotPtmtComnCdVo){
    return this.cmmGateway.post('pot/ptmt/cd/updateComnCd.do', paramVo);
  }

  /**
   * 공통 코드 삭제
   */
  public deleteComnCd(paramVo: PotPtmtComnCdVo){
    return this.cmmGateway.post('pot/ptmt/cd/deleteComnCd.do', paramVo);
  }

  /**
   * 공통 코드 상세 목록 조회
   */
  public selectComnCdDetlList(searchVo: PotPtmtComnCdDetlVo){
    return this.cmmGateway.post('pot/ptmt/cd/selectComnCdDetlList.do', searchVo);
  }

  /**
   * 공통 코드 상세 등록
   */
  public insertComnCdDetl(paramVo: PotPtmtComnCdDetlVo){
    return this.cmmGateway.post('pot/ptmt/cd/insertComnCdDetl.do', paramVo);
  }

  /**
   * 공통 코드 상세 수정
   */
  public updateComnCdDetl(paramVo: PotPtmtComnCdDetlVo){
    return this.cmmGateway.post('pot/ptmt/cd/updateComnCdDetl.do', paramVo);
  }

  /**
   * 공통 코드 상세 삭제
   */
  public deleteComnCdDetl(paramVo: PotPtmtComnCdDetlVo){
    return this.cmmGateway.post('pot/ptmt/cd/deleteComnCdDetl.do', paramVo);
  }

  /**
   * 코드목록 조회(by 업무분류코드)
   */
  public selectComnCdNms(searchVo: PotPtmtComnCdVo){
    return this.cmmGateway.post('pot/ptmt/cd/selectComnCdNms.do', searchVo);
  }

  /**
   * 상위코드 유효값 조회
   */
  public selectComnCdVdvalNms(searchVo: PotPtmtComnCdVo){
    return this.cmmGateway.post('pot/ptmt/cd/selectComnCdVdvalNms.do', searchVo);
  }

}
