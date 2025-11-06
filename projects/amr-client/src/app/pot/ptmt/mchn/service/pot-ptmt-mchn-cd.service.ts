import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { PotPtmtMchnVo } from '../model/pot-ptmt-mchn-vo';
import { PotPtmtMchnInfoVo } from '../model/pot-ptmt-mchn-info-vo';
import { PotPtmtMchnCdVo } from '../model/pot-ptmt-mchn-cd-vo';
import { PotPtmtMchnCdAmdVo } from '../model/pot-ptmt-mchn-code-amd-vo';
import { PotPtmtMchnCdWorkVo } from '../model/pot-ptmt-mchn-code-work-vo';
import { PotPtmtMchnCdFormVo } from '../model/pot-ptmt-mchn-code-form-vo';
import { PotPtmtMchnCdGrp1Vo } from '../model/pot-ptmt-mchn-code-group1-vo';
import { PotPtmtMchnCdGrp2Vo } from '../model/pot-ptmt-mchn-code-group2-vo';
import { PotPtmtGrpMchnCdVo } from '../model/pot-ptmt-group-mchn-cd-vo';

/**
 * 게시판 서비스
 *
 * jsj
 */
@Injectable({
  providedIn: 'root'
})
export class PotPtmtMchnCdService {

  constructor(public cmmGateway: CmmGatewayService) { }

  /**
   */
  public selectTrngList(searchVo: PotPtmtMchnCdVo) {
    return this.cmmGateway.post('pot/ptmt/MachineCd/selectMachineCdList.do', searchVo);
  }

  //   /**
  //    */
  public selectTrng(searchVo: PotPtmtMchnCdVo) {
    return this.cmmGateway.post('pot/ptmt/MachineCd/selectMchn.do', searchVo);
  }

  //   /**
  //    */
  public insertTrng(paramVo: PotPtmtMchnCdVo) {
    return this.cmmGateway.post('pot/ptmt/MachineCd/insertMchn.do', paramVo);
  }

  //   /**
  //    */
  public updateTrng(paramVo: PotPtmtMchnCdVo) {
    return this.cmmGateway.post('pot/ptmt/MachineCd/updateMchn.do', paramVo);
  }

  //   /**
  //    */
  public deleteTrng(paramVo: PotPtmtMchnCdVo) {
    return this.cmmGateway.post('pot/ptmt/MachineCd/deleteMchn.do', paramVo);
  }

  /**
 * 동력기 목록 조회
 */
  public selectAmdList(paramVo: PotPtmtMchnCdAmdVo) {
    return this.cmmGateway.post('pot/ptmt/MachineCd/selectAmdList.do', paramVo);
  }

  public deleteMchnAmd(ycgNo: number) {
    return this.cmmGateway.post("pot/ptmt/MachineCd/deleteMchnAmd.do", ycgNo);
  }

  public inserMchntAmd(list: any[]) {
    return this.cmmGateway.post("pot/ptmt/MachineCd/inserMchntAmd.do", list);
  }

  /**
 * 작업기 목록 조회
 */
  public selectWorkList(paramVo: PotPtmtMchnCdWorkVo) {
    return this.cmmGateway.post('pot/ptmt/MachineCd/selectWorkList.do', paramVo);
  }

  public deleteMchnWork(amdCd: number) {
    return this.cmmGateway.post("pot/ptmt/MachineCd/deleteMchnWork.do", amdCd);
  }

  public inserMchntWork(list: any[]) {
    return this.cmmGateway.post("pot/ptmt/MachineCd/inserMchntWork.do", list);
  }

  /**
 * 형식/규격 목록 조회
 */
  public selectFormList(paramVo: PotPtmtMchnCdFormVo) {
    return this.cmmGateway.post('pot/ptmt/MachineCd/selectFormList.do', paramVo);
  }

  public deleteMchnForm(list: any[]) {
    return this.cmmGateway.post("pot/ptmt/MachineCd/deleteMchnForm.do", list);
  }

  public inserMchntForm(list: any[]) {
    return this.cmmGateway.post("pot/ptmt/MachineCd/inserMchntForm.do", list);
  }

  /**
 * 부품마스터 목록 조회
 */
  public selectMchnCdList(paramVo: PotPtmtMchnCdVo) {
    return this.cmmGateway.post('pot/ptmt/MachineCd/selectMchnCdList.do', paramVo);
  }

  public deleteMachineCd(list: any[]) {
    return this.cmmGateway.post("pot/ptmt/MachineCd/deleteMachineCd.do", list);
  }

  public insertMachineCd(list: any[]) {
    return this.cmmGateway.post("pot/ptmt/MachineCd/insertMachineCd.do", list);
  }

  /**
* 농기계 그룹1 목록 조회
*/
  public selectMchnFstGrpCdList(paramVo: PotPtmtMchnCdGrp1Vo) {
    return this.cmmGateway.post('pot/ptmt/MachineCd/selectFstGrpList.do', paramVo);
  }

  public deleteMchnAFstGrp(ycgNo: number) {
    return this.cmmGateway.post("pot/ptmt/MachineCd/deleteMchnAFstGrp.do", ycgNo);
  }

  public inserMchntFstGrp(list: any[]) {
    return this.cmmGateway.post("pot/ptmt/MachineCd/inserMchntFstGrp.do", list);
  }

    /**
* 농기계 그룹2 목록 조회
*/
  public selectMchnSndGrpCdList(paramVo: PotPtmtMchnCdGrp2Vo) {
    return this.cmmGateway.post('pot/ptmt/MachineCd/selectSndGrpList.do', paramVo);
  }

  public deleteMchnSndGrp(ycgNo: number) {
    return this.cmmGateway.post("pot/ptmt/MachineCd/deleteMchnASndGrp.do", ycgNo);
  }

  public inserMchntSndGrp(list: any[]) {
    return this.cmmGateway.post("pot/ptmt/MachineCd/inserMchntSndGrp.do", list);
  }

    /**
 * 부품마스터 목록 조회
 */
  public selectGrpMchnCdList(paramVo: PotPtmtGrpMchnCdVo) {
    return this.cmmGateway.post('pot/ptmt/MachineCd/selectGrpMchnCdList.do', paramVo);
  }

  public deleteGrpMachineCd(list: any[]) {
    return this.cmmGateway.post("pot/ptmt/MachineCd/deleteGrpMachineCd.do", list);
  }

  public updateGrpMachineCd(list: any[]) {
    return this.cmmGateway.post("pot/ptmt/MachineCd/updateGrpMachineCd.do", list);
  }

}
