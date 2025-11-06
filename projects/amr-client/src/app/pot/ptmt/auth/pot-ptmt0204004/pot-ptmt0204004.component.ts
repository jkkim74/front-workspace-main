import { Component, Injectable, OnInit, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { FormArray, FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { BsModalService } from 'ngx-bootstrap/modal';
import { TabsetComponent } from 'ngx-bootstrap/tabs';

import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import * as wjcCore from '@grapecity/wijmo';

import { ObjectUtil } from 'cmm-lib';
import { ArrayUtil } from 'cmm-lib';
import { StringUtil } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { WijmoUtil } from 'cmm-lib';
import { ItemInf } from 'cmm-lib';
import { PageHeaderVo } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { CmmLangVo } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
import { CmmModalSelectComponent } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { CmmPagingComponent } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { ComCntyittPopupComponent } from 'com-lib';
import { ComCntyittVo } from 'com-lib';
import { ComPopupService } from 'com-lib';

import { PotUserRoleVo } from '../model/pot-user-role-vo';
import { PotUserRoleService } from '../service/pot-user-role.service';

@Injectable()
export class PotPtmt0204004ResolveService {
  constructor(
    private comCodeService: CmmCodeService
  ) { }
  /*
  COM_0012: 기관상세구분코드
  COM_0022: 업무분류코드
  COM_0023: 기관사용자구분코드
  COM_0030: 업체신고유형코드
  COM_0031: 업체사용자구분코드
  COM_0033: 응용분류코드
  COM_0057: 언어코드
  POT_0015: 역할유형코드
  */
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return this.comCodeService.setCodeList('COM_0012,COM_0016,COM_0022,COM_0023,COM_0030,COM_0031,COM_0033,COM_0057,POT_0015');
  }
}

/**
 * 사용자역할 관리
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'pot-ptmt0204004',
  templateUrl: './pot-ptmt0204004.component.html',
  styleUrls: ['./pot-ptmt0204004.component.css']
})
export class PotPtmt0204004Component extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;

  public searchVo: PotUserRoleVo = new PotUserRoleVo();
  public searchForm: FormGroup;
  public userSearchVo: PotUserRoleVo = new PotUserRoleVo();

  public detlVo: PotUserRoleVo = new PotUserRoleVo();
  public detlForm: FormGroup;
  public comLangVo: CmmLangVo = new CmmLangVo();

  public gridList: wjcCore.CollectionView;
  public userList: wjcCore.CollectionView;

  public codeRoleUserTp: Array<ItemInf>;    // 역할사용자구분
  public codeRoleBsopTp: Array<ItemInf>;    // 역할업무구분

  public popupRef: BsModalRef;
  public isRegist = false;
  public detlEdit = false;
  public dmscLangCd: string;

  @ViewChild('paging') private paging: CmmPagingComponent;
  @ViewChild('tabSet') public tabSet: TabsetComponent;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmCodeService: CmmCodeService,
    private comPopupService: ComPopupService,
    private potUserRoleService: PotUserRoleService,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.pageHeader.title = 'T_USER_ROLE';
    this.pageHeader.scrnId = this.scrnId;

    this.searchForm = this.formUtil.getFormGroup(this.searchVo, this.searchVo.searchValid);
    this.detlForm = this.formUtil.getMultiFormGroup(this.detlVo, [
      {field:'langList', validator:this.comLangVo.inputValid, formVo: this.comLangVo}
      ], this.detlVo.inputValid);
    this.dmscLangCd = this.cmmCodeService.getParam('P_DMSC_LANG_CD');
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_Reset();
      this.click_Search();
    });
  }

  /**
   * 조회영역 초기화
   */
  public click_Reset(){
    this.searchVo = new PotUserRoleVo();

    this.gridList = new wjcCore.CollectionView();
    this.paging.init();

    this.detl_Reset();
  }

  private detl_Reset(){
    this.detlVo = new PotUserRoleVo();
    this.initLangList();
    
    this.userSearchVo = new PotUserRoleVo();
    this.userList = new wjcCore.CollectionView();
    
    this.codeRoleUserTp = [];
    this.codeRoleBsopTp = [];
    this.isRegist = false;
    this.detlEdit = false;
  }

  /**
   * initLangList
   */
  public initLangList(){
    const control = <FormArray>this.detlForm.controls['langList'];
    if(control.length>0){
      const len = control.length;
      for(let i = 0; i < len ; i++){
        control.removeAt(0);
      }
    }

    // 언어목록을 공통코드 기준으로 초기화
    const com0057 = this.cmmCodeService.codeList.get('COM_0057');
    for ( let i = 0; i < com0057.length; i++ ) {
      const langTempVo = new CmmLangVo();
      langTempVo.langCd = com0057[i].item;
      langTempVo.langCn = '';
      control.push(this.initCmmLangVo(langTempVo));
    }
  }

  /**
   * 언어코드 추가
   */
  public initCmmLangVo(vo: CmmLangVo){
    this.detlVo.langList.push(vo);
    return this.formUtil.getFormGroup(vo, vo.inputValid);
  }

  /**
   * 그리드 초기화
   */
  public event_initGrid(flex: WjFlexGrid){
    const gridLayout = [
      {header: 'L_ROLE_ID',     binding: 'roleId',    width: '*', align: 'center'}, // 역할ID
      {header: 'L_APP_CLSF_CD', binding: 'appClsfCd', width: '*', align: 'left', dataMap: WijmoUtil.buildDataMap('COM_0033')}, // 응용분류코드
      {header: 'L_BSOP_CLSF_CD',binding: 'bsopClsfCd',width: '*', align: 'left', dataMap: WijmoUtil.buildDataMap('COM_0022')}, // 업무분류코드
      {header: 'L_ROLE_NM',     binding: 'roleNm',    width: '2*',align: 'left'}, // ROLE_NM
      {header: 'L_USE_YN',      binding: 'useYn',     width: '*', align: 'center', dataMap: WijmoUtil.buildDataMap('COM_0016')} // 사용여부
    ];
    const grid = new ColumnProvider(flex, gridLayout);
    WijmoUtil.setTooltip(flex, [1, 3]);
  }

  /**
   * 역할사용자 그리드 초기화
   */
  public event_user_initGrid(userGrid: WjFlexGrid){
    const gridLayout = [
      {header: '',            binding: 'chkSel',     width: 40},
      {header: 'L_USER_ID',   binding: 'pbsrNo',     width: '3*', align: 'left'}, // 사용자ID
      {header: 'L_USER_NM',   binding: 'empNm',      width: '2*', align: 'left'}, // 직원 명
      {header: 'L_ORGN_CO_NM',binding: 'orgnNm',     width: '3*', align: 'left'}, // 기관명
      {header: 'L_ATHZ_DT',   binding: 'lastChgDttm',width: '2*', align: 'center'} // 부여일시
    ];
    const grid2 = new ColumnProvider(userGrid, gridLayout);
    WijmoUtil.setTooltip(userGrid, [1]);
  }

  /**
   * 목록 조회
   */
  public click_Search(){
    const validResult = this.formUtil.formValidMessage(this.searchForm, this.searchVo);
    if(validResult === 'true'){ 
      this.potUserRoleService_selectUserRoleList(0);
    }else{
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * 역할 목록 조회
   */
  public potUserRoleService_selectUserRoleList(pageIndex: number){
    this.searchVo.pageIndex = pageIndex;
    this.potUserRoleService.selectUserRoleList(this.searchVo).subscribe(res => {
       if(ArrayUtil.isNotEmpty(res.resultList)) {
        this.gridList = new wjcCore.CollectionView(res.resultList);
        this.paging.pagingInfo = res.paginationInfo;
      }else{
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.gridList = new wjcCore.CollectionView<any>([]);
        this.paging.init();
      }
      this.gridList.currentPosition = -1;
      this.detl_Reset();
    });
  }

  /**
   * 페이징 변경
   */
  public event_changedPagingInfo(pagingInfo: PaginationInfoVo){
    this.formUtil.pagingToVo(this.searchVo, pagingInfo);
    if(pagingInfo.totalRecordCount > 0){ 
      this.potUserRoleService_selectUserRoleList(this.searchVo.pageIndex);
    }
  }

  /**
   * 그리드 선택
   */
  public event_selectGrid(value:any){
    this.isRegist = false;
    if(value.row >= 0){
      this.detlVo = ObjectUtil.copy(this.gridList.currentItem);
      this.potUserRoleService.selectRoleNmList(this.detlVo).subscribe((res)=>{
        this.detlVo.langList = res.resultList;
      });

      this.event_changeAppClsfCd(this.detlVo.appClsfCd);
      this.detlEdit = true;

      const tabIndex = this.tabSet.tabs.findIndex(item => item.active);
      if(tabIndex === 1) {
        this.potUserRoleService_selectRgsrRoleList(0);
      }
    }
  }

  /**
   * Tab 선택시 이벤트
   */
  public event_selectTab(tabIndex: number, event: any){
    if(!event.hasOwnProperty('tabset')){
      return;
    }
    if(tabIndex === 1) {
      this.potUserRoleService_selectRgsrRoleList(0);
    }
  }

  /**
   * 등록 역활 목록 조회
   */
  public potUserRoleService_selectRgsrRoleList(pageIndex: number){
    // 역할등록 사용자 목록 조회
    /*this.userSearchVo.pageIndex = pageIndex;
    this.userSearchVo.roleId = this.detlVo.roleId;
    this.potUserRoleService.selectRgsrRoleList(this.userSearchVo).subscribe(res => {
       if(ArrayUtil.isNotEmpty(res.resultList)) {
        this.userList = new wjcCore.CollectionView(res.resultList);
        this.userPaging.pagingInfo = res.paginationInfo;
      }else{
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
      }
      this.userList.currentPosition = -1;
    });*/
  }

  /**
   * 페이징 변경
   */
  public event_user_changedPagingInfo(pagingInfo: PaginationInfoVo){
    this.formUtil.pagingToVo(this.userSearchVo, pagingInfo);
    if(pagingInfo.totalRecordCount > 0){ 
      this.potUserRoleService_selectRgsrRoleList(this.userSearchVo.pageIndex);
    }
  }

  /**
   * 등록작업 준비
   */
  public click_New(){
    this.detlVo = new PotUserRoleVo();
    this.initLangList();
    this.detlVo.useYn = 'Y';
    this.detlVo.rolePtCd = '01';
    // this.detlBsopClsfCd = [];
    
    this.isRegist = true;
    this.detlEdit = true;
  }

  /**
   * 등록 버튼 click
   */
  public click_Regist(){
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if(validResult === 'true'){
      if(this.potUserRoleService.businessValidation(this.detlVo, this.dmscLangCd)){
        this.potUserRoleService.insertUserRole(this.detlVo).subscribe(res => {
          this.formUtil.toastrMessage('info', 'msg.00084', 'T_INFO');
          this.potUserRoleService_selectUserRoleList(0); 
        });
      }
    }else{
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * 수정 버튼 click
   */
  public click_Update(){
    if(StringUtil.isBlank(this.detlVo.roleId)){
      this.formUtil.modalMessage('warning', 'msg.00098', 'T_WARN');
      return;
    }

    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if(validResult === 'true'){
      if(this.potUserRoleService.businessValidation(this.detlVo, this.dmscLangCd)){
        this.potUserRoleService.updateUserRole(this.detlVo).subscribe(res => {
          this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
          this.potUserRoleService_selectUserRoleList(this.searchVo.pageIndex);
        });
      }
    }else{
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * 삭제 버튼 click
   */
  public click_Delete(){
    if(StringUtil.isBlank(this.detlVo.roleId)){
      this.formUtil.modalMessage('warning', 'msg.00087', 'T_WARN');
      return;
    }
    this.formUtil.confirmMessage((confirmResult)=>{
      if(confirmResult){
        this.potUserRoleService.deleteUserRole(this.detlVo).subscribe(res => {
          this.formUtil.modalMessage('info', 'msg.00086', 'T_INFO');
          this.potUserRoleService_selectUserRoleList(0);
        });
      }
    }, 'msg.00004', 'L_CFRM');
  }

  /**
   * 회수 버튼 click
   */
  public click_wdrw(){
    if(ObjectUtil.isEmpty(this.userList)) {
      return;
    }
    const chkList = this.userList.items.filter(item => item.chkSel);
    if(ArrayUtil.isEmpty(chkList)){
      const msg = this.localeService.messageformat('msg.00146', [this.localeService.translate('T_CSTM_EMP')]);
      this.formUtil.modalMessage('warning', msg, 'T_WARN');
      return;
    }

    /*const regEmpVo = new PotUserRoleVo();
    regEmpVo.roleId = this.detlVo.roleId;
    chkList.forEach(item => {
      regEmpVo.pbsrNos.push(item.pbsrNo);
      regEmpVo.appClsfCds.push(item.appClsfCd);
    });
    this.potUserRoleService.deleteUserRoleWdrw(regEmpVo).subscribe(res => {
      if(res.resultVo.resultNm === 'success'){
        const str = this.localeService.translate('B_WDRW');
        const msg = this.localeService.messageformat('msg.00609', [str]);
        this.formUtil.modalMessage('warning', msg, 'T_INFO');
        this.potUserRoleService_selectRgsrRoleList(0); // !== 첫번째 페이지 조회 ==!
      }
    });*/
  }

  /**
   * History icon 클릭시 이력정보 표시
   */
  public click_History(){
    this.formUtil.showHistory(this.detlVo);
  }

  /**
   * 역할구분코드변경
   */
  public event_changeRolePtCd(value){
    this.detlVo.roleBsopTpCd = '';
    this.detlVo.roleUserTpCd = '';
    this.detlVo.ittCd = '';

    const appClsfCd = this.detlVo.appClsfCd;
    if(appClsfCd === 'EPT') {
      if(value !== '03') {
        this.detlVo.coDclrTpCd = '';
      }
    }
  }

  /**
   * 기관 조회 popup 이벤트 처리
   */
  public click_popupComItt(cmp: CmmModalSelectComponent){
    this.popupRef = this.modalService.show(ComCntyittPopupComponent, {class: 'modal-lg'});
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if(this.formUtil.checkClosePopup(this.popupRef)){
        if(this.popupRef.content.confirm){
          const outputParam: any = this.popupRef.content.outputParam;
          cmp.value = outputParam.cntyIttCd; // 국가기관코드 세팅
          cmp.valueNm = outputParam.cntyIttNm; // 국가기관명 세팅
        }
        subscription.unsubscribe();
      }
    });
  }
  /**
   * 기관 조회 valueChange 이벤트 처리
   */
  public event_changeComItt(cmp: CmmModalSelectComponent, minLen: number){
    if(StringUtil.isBlank(cmp.value)) {
      cmp.valueNm = '';
      return;
    }
    if(cmp.value.length >= minLen) {
      const comCntyittVo:ComCntyittVo = new ComCntyittVo();
      comCntyittVo.cntyIttCd = cmp.value;
      this.comPopupService.selectCntyittNm(comCntyittVo).subscribe(res => {
        if(StringUtil.isNotBlank(res.cntyIttNm)) {
          cmp.valueNm = res.cntyIttNm;
        } else {
          cmp.valueNm = this.localeService.translate('L_NOT_FIND');
        }
      });
    } else {
      cmp.valueNm = '';
    }
  }

  /**
   * 응용분류코드 변경
   */
  /*public event_changeSearchAppClsfCd(value){
    const com0022 = this.cmmCodeService.codeList.get('COM_0022');
    this.searchBsopClsfCd = com0022.filter((item: ItemInf)=>{
      if(value === 'IPT'){
        if(StringUtil.splitEqual('POT, CLR, COL, LIM, PEM, CAG, PSA, MMT, RSM, KLM, PSC, SUR', item.item)){
          return true;
        }
      }else if(value === 'EPT'){
        if(StringUtil.splitEqual('POT, CLR, COL, LIM, PEM, CAG, PSA, MMT', item.item)){
          return true;
        }
      }else if(value === 'ECG'){
        if(StringUtil.splitEqual('POT, CLR, COL, LIM, PEM, PSC', item.item)){
          return true;
        }
      }
      return false;
    });
  }*/

  /**
   * 응용분류코드상세 변경
   */
  public event_changeAppClsfCd(value){
    /*const com0022 = this.cmmCodeService.codeList.get('COM_0022');
    this.detlBsopClsfCd = com0022.filter((item: ItemInf)=>{
      if(value === 'IPT'){
        if(StringUtil.splitEqual('POT, CLR, COL, LIM, PEM, CAG, PSA, MMT, RSM, KLM, PSC, SUR', item.item)){
          return true;
        }
      }else if(value === 'EPT'){
        if(StringUtil.splitEqual('POT, CLR, COL, LIM, PEM, CAG, PSA, MMT', item.item)){
          return true;
        }
      }else if(value === 'ECG'){
        if(StringUtil.splitEqual('POT, CLR, COL, LIM, PEM, PSC', item.item)){
          return true;
        }
      }
      return false;
    });*/

    this.codeRoleBsopTp =  Array<ItemInf>();
    this.codeRoleUserTp =  Array<ItemInf>();
    if(value === 'IPT') {
      if(this.isRegist){
        this.detlVo.rolePtCd = '';
        this.detlVo.roleBsopTpCd = '';
        this.detlVo.roleUserTpCd = '';
        this.detlVo.rolePtCd = '04'; // 해당없음
        this.detlVo.ittCd = '';
      }
    } else if(value === 'TRD') {
      this.codeRoleBsopTp = this.cmmCodeService.codeList.get('COM_0030');
      this.codeRoleUserTp = this.cmmCodeService.codeList.get('COM_0031');
      if(this.isRegist){
        this.detlVo.roleBsopTpCd = '';
        this.detlVo.roleUserTpCd = '';
        this.detlVo.rolePtCd = '01'; // 기본역할
        this.detlVo.ittCd = '';
      }
    } else if(value === 'OGA') {
      this.codeRoleBsopTp = this.cmmCodeService.codeList.get('COM_0012');
      this.codeRoleUserTp = this.cmmCodeService.codeList.get('COM_0023');
      if(this.isRegist){
        this.detlVo.roleBsopTpCd = '';
        this.detlVo.roleUserTpCd = '';
        this.detlVo.rolePtCd = '01'; // 기본역할
      }
    }
  }

  /**
   * 역할업무구분코드 변경
   */
  public event_changeRoleBsopTpCd(value: string){
    const appClsfCd = this.detlVo.appClsfCd;
    if(appClsfCd === 'OGA') {
      if(value !== '01') {
        this.detlVo.ittCd = '';
      }
    } else {
      if(appClsfCd === 'TRD') {
        this.detlVo.coDclrTpCd = this.detlVo.roleBsopTpCd;
      }
      this.detlVo.ittCd = '';
    }
  }
}
