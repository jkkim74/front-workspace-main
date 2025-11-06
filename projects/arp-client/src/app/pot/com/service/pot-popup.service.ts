import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { PotComVrfcBaseDtlVo } from '../model/pot-com-vrfc-base-dtl-vo';
import { PotComLblVo } from '../model/pot-com-lbl-vo';
import { PotComVrfcBaseVo } from '../model/pot-com-vrfc-base-vo';
import { PotDocPrcsSttsVo } from '../model/pot-doc-prcs-stts-vo';
import { PotComMrktPrcCdVo } from '../model/pot-com-mrkt-prc-cd-vo';

/**
 * 포탈 팝업 서비스
 *
 * Jeong SeungJin
 */
@Injectable({
  providedIn: 'root'
})
export class PotPopupService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   *  @번역필요
   * !==라벨 목록 조회: 라벨 팝업==!
   */
  public selectComLblNmList(searchVO: PotComLblVo){
    return this.cmmGateway.post('poti/pm/dcshmgmt/selectComLblNmList.do', searchVO);
  }

  /**
   *  @번역필요
   * !==라벨명을 조회한다.==!
   */
  public selectComLblNmInfo(searchVO: PotComLblVo){
    return this.cmmGateway.post('poti/pm/dcshmgmt/selectComLblNmInfo.do', searchVO);
  }

  /**
   * 테이블목록 조회
   */
  public selectListComVrfcTgtTblList(searchVO: PotComVrfcBaseDtlVo){
    return this.cmmGateway.post('poti/pm/dcshmgmt/selectListComVrfcTgtTblList.do', searchVO);
  }

  /**
   * 컬럼목록 조회
   */
  public selectListComVrfcTgtColList(searchVO: PotComVrfcBaseDtlVo){
    return this.cmmGateway.post('poti/pm/dcshmgmt/selectListComVrfcTgtColList.do', searchVO);
  }

  /**
   *  @번역필요
   * !==공통검증기준목록 조회==!
   */
  public selectListComVrfcBaseDtl(searchVO: PotComVrfcBaseDtlVo){
    return this.cmmGateway.post('poti/pm/dcshmgmt/selectListComVrfcBaseDtl.do', searchVO);
  }

  /**
   *  @번역필요
   * !==공통검증기준정보 등록: 일괄등록 팝업==!
   */
  public insertComVrfcBaseDtlInfoMulti(insertVO: PotComVrfcBaseVo){
    return this.cmmGateway.post('poti/pm/dcshmgmt/insertComVrfcBaseDtlInfoMulti.do', insertVO);
  }

  /**
   *  @번역필요
   * !==문서처리상태 생성 XML을 조회한다.: 문서파일 조회 팝업==!
   */
  public getFileContents(serchVO: PotDocPrcsSttsVo){
    return this.cmmGateway.post('poti/pm/dcshmgmt/getFileContents.do', serchVO);
  }

  /**
   * 시장 가격 코드 목록 조회
   */
  public selectMrktPrcCdList(searchVo: PotComMrktPrcCdVo){
    return this.cmmGateway.post('pot/ptmt/cd/selectMrktPrcCdList.do', searchVo);
  }

  /**
   * 시장 가격 코드 명칭 조회
   */
  public selectMrktPrcCdByMrktPrcNm(searchVo: PotComMrktPrcCdVo){
    return this.cmmGateway.post('pot/ptmt/cd/selectMrktPrcCdByMrktPrcNm.do', searchVo);
  } 
  
}
