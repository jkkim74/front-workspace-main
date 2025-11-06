import { Injectable } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';

import { CmmLangVo, FormUtil, StringUtil } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { CmmGatewayService } from 'cmm-lib';

import { PotUserRoleVo } from '../model/pot-user-role-vo';

/**
 * 사용자 역할 서비스
 *
 * Jeong SeungJin
 */
@Injectable({
  providedIn: 'root'
})
export class PotUserRoleService {
  private formUtil: FormUtil;

  constructor(
    public cmmGateway: CmmGatewayService,
    public toastr: ToastrService,
    public localeService: CmmLocaleService,
    public modalService: BsModalService
  ) { 
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  /**
   * 역활 목록 조회
   */
  public selectUserRoleList(searchVo: PotUserRoleVo){
    return this.cmmGateway.post('pot/ptmt/auth/selectUserRoleList.do', searchVo);
  }

  /**
   * 역할명 언어별 상세 조회
   */
  public selectRoleNmList(searchVo: PotUserRoleVo){
    return this.cmmGateway.post('pot/ptmt/auth/selectRoleNmList.do', searchVo);
  }

  /**
   * 역활 등록
   */
  public insertUserRole(paramVo: PotUserRoleVo){
    return this.cmmGateway.post('pot/ptmt/auth/insertUserRole.do', paramVo);
  }

  /**
   * 역활 수정
   */
  public updateUserRole(paramVo: PotUserRoleVo){
    return this.cmmGateway.post('pot/ptmt/auth/updateUserRole.do', paramVo);
  }

  /**
   * 역활 삭제
   */
  public deleteUserRole(paramVo: PotUserRoleVo){
    return this.cmmGateway.post('pot/ptmt/auth/deleteUserRole.do', paramVo);
  }

  /**
   * 등록 역활 목록 조회
   */
  /*public selectRgsrRoleList(searchVo: PotUserRoleVo){
    return this.cmmGateway.post('poti/pm/authmgmt/selectRgsrRoleList.do', searchVo);
  }*/

  /**
   * 역활ID 조회
   */
  /*public selectRoleIdCreate(searchVo: PotUserRoleVo){
    return this.cmmGateway.post('poti/pm/authmgmt/selectRoleIdCreate.do', searchVo);
  }*/

  /**
   * 사용자 역할 회수
   */
  /*public deleteUserRoleWdrw(searchVo: PotUserRoleVo){
    return this.cmmGateway.post('poti/pm/authmgmt/deleteUserRoleWdrw.do', searchVo);
  }*/

  /**
   * 역할등록 Validation
   */
  public businessValidation(detlVo: PotUserRoleVo, dmscLangCd: string){
    // 자국어 필수 체크
    const langVo: CmmLangVo = detlVo.langList.find(item => item.langCd === dmscLangCd);
    if(!langVo?.langCn){
      // 자국어는 필수 입력 항목입니다.
      this.formUtil.toastrMessage('warning', 'msg.03576', 'T_WARN');
      return false;
    }

    if(detlVo.rolePtCd === '02' && StringUtil.isBlank(detlVo.roleUserTpCd)) {
      this.formUtil.modalMessage('warning', 'msg.01458', 'T_WARN');
      return false;
    } else if(detlVo.rolePtCd === '03' && StringUtil.isBlank(detlVo.roleBsopTpCd)) {
      this.formUtil.modalMessage('warning', 'msg.01459', 'T_WARN');
      return false;
    }

    if(detlVo.appClsfCd === 'OGA' && detlVo.rolePtCd === '03' && detlVo.roleBsopTpCd === '01' && StringUtil.isBlank(detlVo.ittCd)) {
      this.formUtil.modalMessage('warning', 'msg.01912', 'T_WARN');
      return false;
    }

    return true;
  }

  
}
