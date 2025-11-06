import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { PotPtmtImpvOpinAnswVo } from '../model/pot-ptmt-impvopinansw-vo';
import { PotPtmtImpvopinVo } from '../model/pot-ptmt-impvopin-vo';
import { PotPtmtImpvOpinOrgnHVo } from '../model/pot-ptmt-impvopin-orgnh-vo';
import { ComOrgnInfoVo } from 'com-lib';

/**
 * 개선의견관리 서비스
 *
 * jsj
 */
@Injectable({
  providedIn: 'root'
})
export class PotPtmtImpvopinService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   * 개선의견관리 목록 조회
   */
  public selectImpvOpinList(searchVo: PotPtmtImpvopinVo){
    return this.cmmGateway.post('pot/ptmt/cmmn/selectImpvOpinList.do', searchVo);
  }

  /**
   * 개선의견관리 조회
   */
  public selectImpvOpin(searchVo: PotPtmtImpvopinVo){
    return this.cmmGateway.post('pot/ptmt/cmmn/selectImpvOpin.do', searchVo);
  }

  /**
   * 개선의견관리 답변 등록
   */
  public insertImpvOpinAnsw(paramVo: PotPtmtImpvOpinAnswVo){
    return this.cmmGateway.post('pot/ptmt/cmmn/insertImpvOpinAnsw.do', paramVo);
  }

  /**
   * 개선의견관리 답변 수정
   */
  public updateImpvOpinAnsw(paramVo: PotPtmtImpvOpinAnswVo){
    return this.cmmGateway.post('pot/ptmt/cmmn/updateImpvOpinAnsw.do', paramVo);
  }

  /**
   * 개선의견관리 답변 삭제
   */
  public deleteImpvOpinAnsw(paramVo: PotPtmtImpvOpinAnswVo){
    return this.cmmGateway.post('pot/ptmt/cmmn/deleteImpvOpinAnsw.do', paramVo);
  }
  /**
   * 조직코드조회
   */
  public selectComOrgnNm(searchVo: ComOrgnInfoVo){
    return this.cmmGateway.post('pot/ptmt/cmmn/selectComOrgnNm.do', searchVo);
  }
  /**
   * 개선의견을 특정 부서에 배부
   */
  public handOutImpvOpin(paramVo: PotPtmtImpvOpinOrgnHVo){
    return this.cmmGateway.post('pot/ptmt/cmmn/handOutImpvOpin.do', paramVo);
  }

  /**
   * 개선의견 수정(미사용)
   */
  public updateImpvOpin(paramVo: PotPtmtImpvopinVo){
    return this.cmmGateway.post('pot/ptmt/cmmn/updateImpvOpin.do', paramVo);
  }

}
