import { Component, OnInit, Injectable, ElementRef, AfterViewInit } from '@angular/core';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';
import { BsModalRef } from 'ngx-bootstrap/modal';

import { ArrayUtil } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { ObjectUtil } from 'cmm-lib';
import { StringUtil } from 'cmm-lib';
import { ItemInf } from 'cmm-lib';
import { PageHeaderVo } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { CmmModalMultiComponent } from 'cmm-lib';
import { CmmModalSelectComponent } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
// import { CmmCodeVo } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
import { CmmDetailCodeVo } from 'cmm-lib';
import { CodeDetlPopupComponent, ComHsCdVo, ComRegnCdVo, ComTinVo, ComVhclMdlCdVo, ComVhclMnurCdVo, ComWrhsVo } from 'com-lib';
import { ComPopupService } from 'com-lib';
import { CodeDetlMltPopupComponent } from 'com-lib';
import { CodeDetlLoadPopupComponent } from 'com-lib';
import { ComCntyCdLangVo } from 'com-lib';
import { ComCurrCdVo } from 'com-lib';
import { ComBnkCdVo } from 'com-lib';
import { ComBnkBrnkCdVo } from 'com-lib';
import { ComOrgnPopupComponent } from 'com-lib';
import { ComOrgnInfoVo } from 'com-lib';
import { ComOrgnMltPopupComponent } from 'com-lib';
import { ComCoPopupComponent } from 'com-lib';
import { ComCoVo } from 'com-lib';
import { ComCoMltPopupComponent } from 'com-lib';
import { ComCoDetlPopupComponent } from 'com-lib';
import { ComCoTpPopupComponent } from 'com-lib';
import { ComCoDclrCdPopupComponent } from 'com-lib';
import { ComCoDclrCdVo } from 'com-lib';
import { ComCoDclrCdTpPopupComponent } from 'com-lib';
import { ComCoUserPopupComponent } from 'com-lib';
import { ComCoUserVo } from 'com-lib';
import { ComCntyittPopupComponent } from 'com-lib';
import { ComCntyittVo } from 'com-lib';
import { ComIttPopupComponent } from 'com-lib';
import { ComIttVo } from 'com-lib';
import { ComIttOrgnPopupComponent } from 'com-lib';
import { ComIttUserPopupComponent } from 'com-lib';
import { ComIttUserVo } from 'com-lib';
import { ComCntrScnImgePopupComponent } from 'com-lib';
import { ComEmpPopupComponent } from 'com-lib';
import { ComEmpInfoVo } from 'com-lib';


import { ComOrgnTpPopupComponent } from 'com-lib';
import { ComOrgnTpMltPopupComponent } from 'com-lib';
import { ComOrgnTreePopupComponent } from 'com-lib';
import { ComRolePopupComponent } from 'com-lib';
import { ComCoDclrCdMltPopupComponent } from 'com-lib';

import { ComIttOrgnVo } from 'com-lib';

@Injectable()
export class SmpPopup003ResolveService {
  constructor(
    private cmmCodeService: CmmCodeService
  ) { }

  public codeSet = 'COM_0018, COL_0014, CLR_0012, CAG_0012';

  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return Promise.all([
      this.cmmCodeService.setComCodeList(this.codeSet)
    ]);
  }
}

@Component({
  selector: 'smp-popup003',
  templateUrl: './smp-popup003.component.html',
  styleUrls: ['./smp-popup003.component.css']
})
export class SmpPopup003Component extends CmmBase implements OnInit, AfterViewInit {
  /** 페이지 헤더 */
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  /** Form Util */
  public formUtil: FormUtil;

  /** 팝업 레퍼런스(메세지창) */
  public popupRef!: BsModalRef;

  public inputObj:any = {};
  // Code Set
  private cag0012Cd: Array<ItemInf> = [];
  private cntyCdList: Array<ItemInf> = [];
  private currCdList: Array<ItemInf> = [];
  public cntrNo = 'PCIU2559636';

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmCodeService: CmmCodeService, // 처리대상 서비스
    private comPopupService: ComPopupService,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.pageHeader.title = 'Common Popup';
    this.pageHeader.scrnId = this.scrnId;

    this.cag0012Cd = this.cmmCodeService.codeList.get('CAG_0012');
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_Reset();
    });
  }

  public click_Reset(){
    this.inputObj.sglCd = '';
    this.inputObj.mltCd = 'LTR,NMB';
    this.inputObj.loadCd = '';

    this.inputObj.cntyCd = '';
    this.inputObj.cntyMltCd = '';
    this.inputObj.cntyLoadCd = '';
    this.inputObj.cntyLoadCd2 = '';

    this.inputObj.currCd = '';
    this.inputObj.currMltCd = '';
    this.inputObj.currLoadCd = '';

    this.inputObj.regnCd = '';
    this.inputObj.regnMltCd = '';
    this.inputObj.regnTpCd = '';

    this.inputObj.bnkCd = '';
    this.inputObj.bnkBrnkCd = '';

    this.inputObj.orgnCd = '';
    this.inputObj.orgnMltCd = '';
    this.inputObj.orgnTpCd = '';
    this.inputObj.orgnTpMltCd = '';
    this.inputObj.orgnTreeCd = '';

    this.inputObj.tin = '';
    this.inputObj.tins = '';
    this.inputObj.tpTin = '';
    this.inputObj.coDclrCd = '';
    this.inputObj.coDclrCdMlt = '';
    this.inputObj.coDclrCdTp = '';

    this.inputObj.pbsrNo = '';
    this.inputObj.reoleId = '';

    this.inputObj.vhclMnurCd = '';
    this.inputObj.vhclMdlCd = '';

    this.inputObj.prcsSttsCd = '';
    this.inputObj.hsCd = '';
    this.inputObj.ovbcCd = '';
  }

  public click_Search(){
  }

  /**
   * CodeDetlPopupComponent
   */
  public click_popupCodeDetlPopup(cmp: CmmModalSelectComponent){
  }

  public event_changeCodeDetlPopup(cmp: CmmModalSelectComponent){
    if(StringUtil.isBlank(cmp.value)) { // 빈값일 경우 리턴
      cmp.valueNm = '';
      return;
    }
    const minLen = 3; // 유효값 3자리
    if(cmp.value.length === minLen) {
      const searchVo: CmmDetailCodeVo = new CmmDetailCodeVo();
      searchVo.comnCd = 'COM_0018';
      searchVo.cdVdval = cmp.value;
      this.comPopupService.selectCdVdvalNm(searchVo).subscribe(res => {
        if(ObjectUtil.hasValue(res.cdVdvalNm)){
          cmp.valueNm = res.cdVdvalNm;
        }else{
          cmp.valueNm = this.localeService.translate('L_NOT_FIND');
        }
      });
    }else{
      cmp.valueNm = '';
    }
  }

  /**
   * CodeDetlMltPopupComponent
   */
  public click_popupCodeDetlMltPopup(cmp: CmmModalSelectComponent){
    const initParam = {
      comnCd: 'COM_0018',
      cdVdvals: this.inputObj.mltCd
    };
    this.popupRef = this.modalService.show(CodeDetlMltPopupComponent, {class: 'modal-md', initialState: initParam});
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if(this.formUtil.checkClosePopup(this.popupRef)){
        if(this.popupRef.content.confirm){
          const outputParam: any = this.popupRef.content.outputParam;
          cmp.value = outputParam.cdVdvals; // 코드 세팅
          cmp.valueNm = outputParam.cdVdvalNms; // 코드명 세팅
          const selectedItems = outputParam.itemArray;
        }
        subscription.unsubscribe();
      }
    });
  }

  /**
   * CodeDetlLoadPopupComponent: resolve에서 로드된 Code에서 처리
   */
  public click_popupCodeDetlLoadPopup(cmp: CmmModalSelectComponent){
    const initParam = {
      inputParam: this.cag0012Cd,
      title: this.cmmCodeService.getCodeNm('CAG_0012')
    };
    this.popupRef = this.modalService.show(CodeDetlLoadPopupComponent, {class: 'modal-md', initialState: initParam, ignoreBackdropClick: true});
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if(this.formUtil.checkClosePopup(this.popupRef)){
        if(this.popupRef.content.confirm){
          const outputParam: any = this.popupRef.content.outputParam;
          cmp.value = outputParam.cdVdval; // 코드 세팅
          cmp.valueNm = outputParam.cdVdvalNm; // 코드명 세팅
        }
        subscription.unsubscribe();
      }
    });
  }

  public event_changeCodeDetlLoadPopup(cmp: CmmModalSelectComponent){
    if(StringUtil.isBlank(cmp.value)) { // 빈값일 경우 리턴
      cmp.valueNm = '';
      return;
    }
    const minLen = 4; // 유효값 4자리
    if(cmp.value.length === minLen) {
      const code = ArrayUtil.findBy(this.cag0012Cd, 'item', cmp.value);
      if(ObjectUtil.hasValue(code)){
        cmp.valueNm = code!.itemNm;
      }else{
        cmp.valueNm = this.localeService.translate('L_NOT_FIND');
      }
    }else{
      cmp.valueNm = '';
    }
  }

  /**
   * ComCntyCdPopupComponent
   */
  public click_popupCntyCdPopup(cmp: CmmModalSelectComponent){
    
  }

  public event_changeCntyCdPopup(cmp: CmmModalSelectComponent){
    if(StringUtil.isBlank(cmp.value)) { // 빈값일 경우 리턴
      cmp.valueNm = '';
      return;
    }
    const minLen = 2; // 유효값 2자리
    if(cmp.value.length === minLen) {
      const searchVo: ComCntyCdLangVo = new ComCntyCdLangVo();
      searchVo.cntyCd = cmp.value;
      cmp.valueNm='기능 삭제';
      /*
      this.comPopupService.selectComCntyNm(searchVo).subscribe(res => {
        if(ObjectUtil.hasValue(res.cntyNm)){
          cmp.valueNm = res.cntyNm;
        }else{
          cmp.valueNm = this.localeService.translate('L_NOT_FIND');
        }
      });
      */
    }else{
      cmp.valueNm = '';
    }
  }

  /**
   * ComCntyCdMltPopupComponent
   */
  public click_popupCntyCdMltPopup(cmp: CmmModalSelectComponent){

  }

  /**
   * ComCntyCdLoadPopupComponent: resolve에서 로드된 Code에서 처리
   */
  public click_popupCntyCdLoadPopup(cmp: CmmModalSelectComponent){

  }

  public event_changeCntyCdLoadPopup(cmp: CmmModalSelectComponent){
    if(StringUtil.isBlank(cmp.value)) { // 빈값일 경우 리턴
      cmp.valueNm = '';
      return;
    }
    const minLen = 2; // 유효값 2자리
    if(cmp.value.length === minLen) {
      const code = ArrayUtil.findBy(this.cntyCdList, 'item', cmp.value);
      if(ObjectUtil.hasValue(code)){
        cmp.valueNm = code!.itemNm;
      }else{
        cmp.valueNm = this.localeService.translate('L_NOT_FIND');
      }
    }else{
      cmp.valueNm = '';
    }
  }

  /**
   * ComCurrCdPopupComponent
   */
  public click_popupCurrCdPopup(cmp: CmmModalSelectComponent){

  }

  public event_changeCurrCdPopup(cmp: CmmModalSelectComponent){
    if(StringUtil.isBlank(cmp.value)) { // 빈값일 경우 리턴
      cmp.valueNm = '';
      return;
    }
    const minLen = 3; // 유효값 3자리
    if(cmp.value.length === minLen) {
      const searchVo: ComCurrCdVo = new ComCurrCdVo();
      searchVo.currCd = cmp.value;
      cmp.valueNm ='기능 삭제';
      /*
      this.comPopupService.selectComCurrNm(searchVo).subscribe(res => {
        if(ObjectUtil.hasValue(res.currNm)){
          cmp.valueNm = res.currNm;
        }else{
          cmp.valueNm = this.localeService.translate('L_NOT_FIND');
        }
      });
      */
    }else{
      cmp.valueNm = '';
    }
  }

  /**
   * ComCurrCdMltPopupComponent
   */
  public click_popupCurrCdMltPopup(cmp: CmmModalSelectComponent){

  }

  /**
   * ComCurrCdLoadPopupComponent: resolve에서 로드된 Code에서 처리
   */
  public click_popupCurrCdLoadPopup(cmp: CmmModalSelectComponent){

  }

  public event_changeCurrCdLoadPopup(cmp: CmmModalSelectComponent){
    if(StringUtil.isBlank(cmp.value)) { // 빈값일 경우 리턴
      cmp.valueNm = '';
      return;
    }
    const minLen = 3; // 유효값 3자리
    if(cmp.value.length === minLen) {
      const code = ArrayUtil.findBy(this.currCdList, 'item', cmp.value);
      if(ObjectUtil.hasValue(code)){
        cmp.valueNm = code!.itemNm;
      }else{
        cmp.valueNm = this.localeService.translate('L_NOT_FIND');
      }
    }else{
      cmp.valueNm = '';
    }
  }

  /**
   * ComBnkCdPopupComponent: 은행, 금융기관, 카드사를 동시에 조회할 수는 없음
   */
  public click_popupBnkCdPopup(cmp: CmmModalSelectComponent){

  }

  public event_changeBnkCdPopup(cmp: CmmModalSelectComponent){
    if(StringUtil.isBlank(cmp.value)) { // 빈값일 경우 리턴
      cmp.valueNm = '';
      return;
    }
    const minLen = 5; // 유효값 5자리
    if(cmp.value.length === minLen) {
      const searchVo: ComBnkCdVo = new ComBnkCdVo();
      searchVo.bnkCd = cmp.value;
      this.comPopupService.selectComBnkNm(searchVo).subscribe(res => {
        if(ObjectUtil.hasValue(res.bnkNm)){
          cmp.valueNm = res.bnkNm;
        }else{
          cmp.valueNm = this.localeService.translate('L_NOT_FIND');
        }
      });
    }else{
      cmp.valueNm = '';
    }
  }

  /**
   * ComBnkBrnkCdPopupComponent
   */
  public click_popupBnkBrnkCdPopup(cmp: CmmModalSelectComponent){

  }

  public event_changeBnkBrnkCdPopup(cmp: CmmModalSelectComponent){
    if(StringUtil.isBlank(cmp.value)) { // 빈값일 경우 리턴
      cmp.valueNm = '';
      return;
    }
    if(cmp.value.length >= 5) {
      const searchVo: ComBnkBrnkCdVo = new ComBnkBrnkCdVo();
      searchVo.bnkBrnkCd = cmp.value;
      this.comPopupService.selectComBnkBrnkNm(searchVo).subscribe(res => {
        if(ObjectUtil.hasValue(res.bnkBrnkNm)){
          cmp.valueNm = res.bnkBrnkNm;
        }else{
          cmp.valueNm = this.localeService.translate('L_NOT_FIND');
        }
      });
    }else{
      cmp.valueNm = '';
    }
  }

  /**
   * ComOrgnPopupComponent
   */
  public click_popupOrgnPopup(cmp: CmmModalSelectComponent){
    const initParam = {
      orgnCds : ''
    };
    this.popupRef = this.modalService.show(ComOrgnPopupComponent, {class: 'modal-lg', initialState: initParam});
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if(this.formUtil.checkClosePopup(this.popupRef)){
        if(this.popupRef.content.confirm){
          const outputParam: any = this.popupRef.content.outputParam;
          cmp.value = outputParam.orgnCd; // 코드 세팅
          cmp.valueNm = outputParam.orgnNm; // 코드명 세팅
        }
        subscription.unsubscribe();
      }
    });
  }

  public event_changeOrgnPopup(cmp: CmmModalSelectComponent){
    if(StringUtil.isBlank(cmp.value)) { // 빈값일 경우 리턴
      cmp.valueNm = '';
      return;
    }
    const minLen = 5; // 유효값 5자리
    if(cmp.value.length === minLen) {
      const searchVo: ComOrgnInfoVo = new ComOrgnInfoVo();
      searchVo.orgnCd = cmp.value;
      this.comPopupService.selectComOrgnNm(searchVo).subscribe(res => {
        if(ObjectUtil.hasValue(res.orgnNm)){
          cmp.valueNm = res.orgnNm;
        }else{
          cmp.valueNm = this.localeService.translate('L_NOT_FIND');
        }
      });
    }else{
      cmp.valueNm = '';
    }
  }

  /**
   * ComOrgnMltPopupComponent
   */
  public click_popupOrgnMltPopup(cmp: CmmModalSelectComponent){
    const initParam = {
      inputParam : ''
    };
    this.popupRef = this.modalService.show(ComOrgnMltPopupComponent, {class: 'modal-lg', initialState: initParam});
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if(this.formUtil.checkClosePopup(this.popupRef)){
        if(this.popupRef.content.confirm){
          const outputParam: any = this.popupRef.content.outputParam;
          cmp.value = outputParam.orgnMgmtCds; // 코드 세팅
          cmp.valueNm = outputParam.orgnNms; // 코드명 세팅
          const selectedItems = outputParam.itemArray;
        }
        subscription.unsubscribe();
      }
    });
  }

  /**
   * ComCoPopupComponent
   */
  public click_popupCoPopup(cmp: CmmModalSelectComponent){
    const initParam = {
      tin : ''
    };
    this.popupRef = this.modalService.show(ComCoPopupComponent, {class: 'modal-lg', initialState: initParam});
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if(this.formUtil.checkClosePopup(this.popupRef)){
        if(this.popupRef.content.confirm){
          const outputParam: any = this.popupRef.content.outputParam;
          cmp.value = outputParam.tin; // 코드 세팅
          cmp.valueNm = outputParam.coNm; // 코드명 세팅
        }
        subscription.unsubscribe();
      }
    });
  }

  public event_changeCoPopup(cmp: CmmModalSelectComponent){
    if(StringUtil.isBlank(cmp.value)) { // 빈값일 경우 리턴
      cmp.valueNm = '';
      return;
    }
    const minLen = 13; // 유효값 14자리 이상
    if(cmp.value.length > minLen) {
      const searchVo: ComCoVo = new ComCoVo();
      searchVo.tin = cmp.value;
      this.comPopupService.selectComCoNm(searchVo).subscribe(res => {
        if(ObjectUtil.hasValue(res.coNm)){
          cmp.valueNm = res.coNm;
        }else{
          cmp.valueNm = this.localeService.translate('L_NOT_FIND');
        }
      });
    }else{
      cmp.valueNm = '';
    }
  }

  /**
   * ComCoMltPopupComponent
   */
  public click_popupCoMltPopup(cmp: CmmModalSelectComponent){
    const initParam = {
      inputParam : ''
    };
    this.popupRef = this.modalService.show(ComCoMltPopupComponent, {class: 'modal-lg', initialState: initParam});
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if(this.formUtil.checkClosePopup(this.popupRef)){
        if(this.popupRef.content.confirm){
          const outputParam: any = this.popupRef.content.outputParam;
          cmp.value = outputParam.tins; // 코드 세팅
          cmp.valueNm = outputParam.coNms; // 코드명 세팅
          const selectedItems = outputParam.itemArray;
        }
        subscription.unsubscribe();
      }
    });
  }

  /**
   * ComCoDetlPopupComponent
   */
  public click_popupCoDetlPopup(cmp: CmmModalSelectComponent){
    const initParam = {
      tin : this.inputObj.tin
    };
    this.popupRef = this.modalService.show(ComCoDetlPopupComponent, {class: 'modal-lg', initialState: initParam});
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if(this.formUtil.checkClosePopup(this.popupRef)){
        subscription.unsubscribe();
      }
    });
  }

  public event_changeCoDetlPopup(cmp: CmmModalSelectComponent){
    if(StringUtil.isBlank(cmp.value)) { // 빈값일 경우 리턴
      cmp.valueNm = '';
      return;
    }
    const minLen = 13; // 유효값 14자리 이상
    if(cmp.value.length > minLen) {
      const searchVo: ComCoVo = new ComCoVo();
      searchVo.tin = cmp.value;
      this.comPopupService.selectComCoNm(searchVo).subscribe(res => {
        if(ObjectUtil.hasValue(res.coNm)){
          cmp.valueNm = res.coNm;
        }else{
          cmp.valueNm = this.localeService.translate('L_NOT_FIND');
        }
      });
    }else{
      cmp.valueNm = '';
    }
  }

  /**
   * ComCoTpPopupComponent
   */
  public click_popupCoTpPopup(cmp: CmmModalSelectComponent){
    const initParam = {
      tinTpCd : 'C' // COM_0028(업체구분) : C(업체), P(개인)
    };
    this.popupRef = this.modalService.show(ComCoTpPopupComponent, {class: 'modal-lg', initialState: initParam});
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if(this.formUtil.checkClosePopup(this.popupRef)){
        if(this.popupRef.content.confirm){
          const outputParam: any = this.popupRef.content.outputParam;
          cmp.value = outputParam.tin; // 코드 세팅
          cmp.valueNm = outputParam.coNm; // 코드명 세팅
        }
        subscription.unsubscribe();
      }
    });
  }

  public event_changeCoTpPopup(cmp: CmmModalSelectComponent){
    if(StringUtil.isBlank(cmp.value)) { // 빈값일 경우 리턴
      cmp.valueNm = '';
      return;
    }
    const minLen = 13; // 유효값 14자리 이상
    if(cmp.value.length > minLen) {
      const searchVo: ComCoVo = new ComCoVo();
      searchVo.tin = cmp.value;
      searchVo.tinTpCd = 'C';
      this.comPopupService.selectComCoNm(searchVo).subscribe(res => {
        if(ObjectUtil.hasValue(res.coNm)){
          cmp.valueNm = res.coNm;
        }else{
          cmp.valueNm = this.localeService.translate('L_NOT_FIND');
        }
      });
    }else{
      cmp.valueNm = '';
    }
  }

  /**
   * ComCoDclrCdPopupComponent
   */
  public click_popupCoDclrCdPopup(cmp: CmmModalSelectComponent){
    this.popupRef = this.modalService.show(ComCoDclrCdPopupComponent, {class: 'modal-lg'});
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if(this.formUtil.checkClosePopup(this.popupRef)){
        if(this.popupRef.content.confirm){
          const outputParam: any = this.popupRef.content.outputParam;
          cmp.value = outputParam.coDclrCd; // 코드 세팅
          cmp.valueNm = outputParam.coNm; // 코드명 세팅
        }
        subscription.unsubscribe();
      }
    });
  }

  public event_changeCoDclrCdPopup(cmp: CmmModalSelectComponent){
    if(StringUtil.isBlank(cmp.value)) { // 빈값일 경우 리턴
      cmp.valueNm = '';
      return;
    }
    const minLen = 5; // 유효값 5자리
    if(cmp.value.length === minLen) {
      const searchVo: ComCoDclrCdVo = new ComCoDclrCdVo();
      searchVo.coDclrCd = cmp.value;
      this.comPopupService.selectComCoDclrCdNm(searchVo).subscribe(res => {
        if(ObjectUtil.hasValue(res.coNm)){
          cmp.valueNm = res.coNm;
        }else{
          cmp.valueNm = this.localeService.translate('L_NOT_FIND');
        }
      });
    }else{
      cmp.valueNm = '';
    }
  }

  /**
   * ComCoDclrCdTpPopupComponent
   */
  public click_popupCoDclrCdTpPopup(cmp: CmmModalSelectComponent){
    // COM_0030(업체신고유형)
    // - A(선사), B(항공사)
    // - C(육로운송업체), D(철로운송업체)
    // - E(포워더), F(창고)
    // - G(면세점), H(관세사)
    // - I(목재업체), J(적입업체)
    const initParam = {
      coDclrTpCd : 'A'
    };
    this.popupRef = this.modalService.show(ComCoDclrCdTpPopupComponent, {class: 'modal-lg', initialState: initParam});
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if(this.formUtil.checkClosePopup(this.popupRef)){
        if(this.popupRef.content.confirm){
          const outputParam: any = this.popupRef.content.outputParam;
          cmp.value = outputParam.coDclrCd; // 코드 세팅
          cmp.valueNm = outputParam.coNm; // 코드명 세팅
        }
        subscription.unsubscribe();
      }
    });
  }

  public event_changeCoDclrCdTpPopup(cmp: CmmModalSelectComponent){
    if(StringUtil.isBlank(cmp.value)) { // 빈값일 경우 리턴
      cmp.valueNm = '';
      return;
    }
    const minLen = 5; // 유효값 5자리
    if(cmp.value.length === minLen) {
      const searchVo: ComCoDclrCdVo = new ComCoDclrCdVo();
      searchVo.coDclrCd = cmp.value;
      searchVo.coDclrTpCd = 'A';
      this.comPopupService.selectComCoDclrCdNm(searchVo).subscribe(res => {
        if(ObjectUtil.hasValue(res.coNm)){
          cmp.valueNm = res.coNm;
        }else{
          cmp.valueNm = this.localeService.translate('L_NOT_FIND');
        }
      });
    }else{
      cmp.valueNm = '';
    }
  }

  /**
   * ComCoUserPopupComponent
   */
  public click_popupCoUserPopup(cmp: CmmModalSelectComponent){
    const initParam = {
      tin : ''
    };
    this.popupRef = this.modalService.show(ComCoUserPopupComponent, {class: 'modal-lg', initialState: initParam});
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if(this.formUtil.checkClosePopup(this.popupRef)){
        if(this.popupRef.content.confirm){
          const outputParam: any = this.popupRef.content.outputParam;
          cmp.value = outputParam.userId; // 코드 세팅
          cmp.valueNm = outputParam.userNm; // 코드명 세팅
        }
        subscription.unsubscribe();
      }
    });
  }

  public event_changeCoUserPopup(cmp: CmmModalSelectComponent){
    if(StringUtil.isBlank(cmp.value)) { // 빈값일 경우 리턴
      cmp.valueNm = '';
      return;
    }
    const minLen = 5; // 유효값 5자리
    if(cmp.value.length > minLen) {
      const searchVo: ComCoUserVo = new ComCoUserVo();
      searchVo.userId = cmp.value;
      this.comPopupService.selectComCoUserNm(searchVo).subscribe(res => {
        if(ObjectUtil.hasValue(res.userNm)){
          cmp.valueNm = res.userNm;
        }else{
          cmp.valueNm = this.localeService.translate('L_NOT_FIND');
        }
      });
    }else{
      cmp.valueNm = '';
    }
  }

  /**
   * ComEmpPopupComponent
   */
  public click_popupEmpPopup(cmp: CmmModalSelectComponent){
    this.popupRef = this.modalService.show(ComEmpPopupComponent, {class: 'modal-lg'});
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if(this.formUtil.checkClosePopup(this.popupRef)){
        if(this.popupRef.content.confirm){
          const outputParam: any = this.popupRef.content.outputParam;
          cmp.value = outputParam.pbsrNo; // 코드 세팅
          cmp.valueNm = outputParam.empNm; // 코드명 세팅
        }
        subscription.unsubscribe();
      }
    });
  }

  public event_changeEmpPopup(cmp: CmmModalSelectComponent){
    if(StringUtil.isBlank(cmp.value)) { // 빈값일 경우 리턴
      cmp.valueNm = '';
      return;
    }
    const minLen = 5; // 유효값 5자리
    if(cmp.value.length > minLen) {
      const searchVo: ComEmpInfoVo = new ComEmpInfoVo();
      searchVo.pbsrNo = cmp.value;
      this.comPopupService.selectComEmpNm(searchVo).subscribe(res => {
        if(ObjectUtil.hasValue(res.empNm)){
          cmp.valueNm = res.empNm;
        }else{
          cmp.valueNm = this.localeService.translate('L_NOT_FIND');
        }
      });
    }else{
      cmp.valueNm = '';
    }
  }

  /**
   * ComCntyittPopupComponent
   */
  public click_popupCntyittPopup(cmp: CmmModalSelectComponent){
    this.popupRef = this.modalService.show(ComCntyittPopupComponent, {class: 'modal-lg'});
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if(this.formUtil.checkClosePopup(this.popupRef)){
        if(this.popupRef.content.confirm){
          const outputParam: any = this.popupRef.content.outputParam;
          cmp.value = outputParam.cntyIttCd; // 코드 세팅
          cmp.valueNm = outputParam.cntyIttNm; // 코드명 세팅
        }
        subscription.unsubscribe();
      }
    });
  }

  public event_changeCntyittPopup(cmp: CmmModalSelectComponent){
    if(StringUtil.isBlank(cmp.value)) { // 빈값일 경우 리턴
      cmp.valueNm = '';
      return;
    }
    if(cmp.value.length === 5) {
      const searchVo: ComCntyittVo = new ComCntyittVo();
      searchVo.cntyIttCd = cmp.value;
      this.comPopupService.selectCntyittNm(searchVo).subscribe(res => {
        if(ObjectUtil.hasValue(res.cntyIttNm)){
          cmp.valueNm = res.cntyIttNm;
        }else{
          cmp.valueNm = this.localeService.translate('L_NOT_FIND');
        }
      });
    }else{
      cmp.valueNm = '';
    }
  }

  /**
   * ComIttPopupComponent
   */
  public click_popupIttPopup(cmp: CmmModalSelectComponent){
    this.popupRef = this.modalService.show(ComIttPopupComponent, {class: 'modal-lg'});
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if(this.formUtil.checkClosePopup(this.popupRef)){
        if(this.popupRef.content.confirm){
          const outputParam: any = this.popupRef.content.outputParam;
          cmp.value = outputParam.ittCd; // 코드 세팅
          cmp.valueNm = outputParam.ittNm; // 코드명 세팅
        }
        subscription.unsubscribe();
      }
    });
  }

  public event_changeIttPopup(cmp: CmmModalSelectComponent){
    if(StringUtil.isBlank(cmp.value)) { // 빈값일 경우 리턴
      cmp.valueNm = '';
      return;
    }
    const minLen = 5; // 유효값 5자리
    if(cmp.value.length === minLen) {
      const searchVo: ComIttVo = new ComIttVo();
      searchVo.ittCd = cmp.value;
      this.comPopupService.selectComIttNm(searchVo).subscribe(res => {
        if(ObjectUtil.hasValue(res.ittNm)){
          cmp.valueNm = res.ittNm;
        }else{
          cmp.valueNm = 'CANNOT FIND';
        }
      });
    }else{
      cmp.valueNm = '';
    }
  }

  /**
   * ComIttOrgnPopupComponent
   */
  public click_popupIttOrgnPopup(cmp: CmmModalSelectComponent){
    const initParam = {
      ittCd : 'CUPIA' // 기관코드 필수
    };
    this.popupRef = this.modalService.show(ComIttOrgnPopupComponent, {class: 'modal-lg', initialState: initParam});
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if(this.formUtil.checkClosePopup(this.popupRef)){
        if(this.popupRef.content.confirm){
          const outputParam: any = this.popupRef.content.outputParam;
          cmp.value = outputParam.orgnCd; // 코드 세팅
          cmp.valueNm = outputParam.orgnNm; // 코드명 세팅
        }
        subscription.unsubscribe();
      }
    });
  }

  public event_changeIttOrgnPopup(cmp: CmmModalSelectComponent){
    if(StringUtil.isBlank(cmp.value)) { // 빈값일 경우 리턴
      cmp.valueNm = '';
      return;
    }
    const minLen = 10; // 유효값 10자리
    if(cmp.value.length === minLen) {
      const comIttOrgnVo:ComIttOrgnVo = new ComIttOrgnVo();
      comIttOrgnVo.orgnCd = cmp.value;
      this.comPopupService.selectComIttOrgnNm(comIttOrgnVo).subscribe((res: { orgnNm: string; }) => {
        if(ObjectUtil.hasValue(res.orgnNm)){
          cmp.valueNm = res.orgnNm;
        }else{
          cmp.valueNm = 'CANNOT FIND';
        }
      });
    }else{
      cmp.valueNm = '';
    }
  }

  /**
   * ComIttUserPopupComponent
   */
  public click_popupIttUserPopup(cmp: CmmModalSelectComponent){
    const initParam = {
      ittCd : ''
    };
    this.popupRef = this.modalService.show(ComIttUserPopupComponent, {class: 'modal-lg', initialState: initParam});
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if(this.formUtil.checkClosePopup(this.popupRef)){
        if(this.popupRef.content.confirm){
          const outputParam: any = this.popupRef.content.outputParam;
          cmp.value = outputParam.userId; // 코드 세팅
          cmp.valueNm = outputParam.userNm; // 코드명 세팅
        }
        subscription.unsubscribe();
      }
    });
  }

  public event_changeIttUserPopup(cmp: CmmModalSelectComponent){
    if(StringUtil.isBlank(cmp.value)) { // 빈값일 경우 리턴
      cmp.valueNm = '';
      return;
    }
    const minLen = 5; // 유효값 5자리
    if(cmp.value.length > minLen) {
      const searchVo: ComIttUserVo = new ComIttUserVo();
      searchVo.userId = cmp.value;
      this.comPopupService.selectComIttUserNm(searchVo).subscribe(res => {
        if(ObjectUtil.hasValue(res.userNm)){
          cmp.valueNm = res.userNm;
        }else{
          cmp.valueNm = 'CANNOT FIND';
        }
      });
    }else{
      cmp.valueNm = '';
    }
  }

  public click_popupCntrScnImgePopup(){
    const initParam = {
      cntrNo: this.cntrNo
    };
    this.popupRef = this.modalService.show(ComCntrScnImgePopupComponent, {class: 'modal-lg', initialState: initParam});
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if(this.formUtil.checkClosePopup(this.popupRef)){
        subscription.unsubscribe();
      }
    });
  }

  /////////////////////// 추가대상 팝업 ////////////////////////

  /**
   * 지역코드 조회
   */
  public click_popupRegnCdPopup(cmp: CmmModalSelectComponent){

  }

  /**
   * Traitement d'événement pop-up (Aeroport de chargement)
   * !==popup 이벤트 처리 ( 적재공항 )==!
   */
  public event_changeRegnCd(cmp: CmmModalSelectComponent) {
    if (StringUtil.isBlank(cmp.value)) {
      cmp.valueNm = '';
      return;
    }
    if(cmp.value.length >= 3 && cmp.value.length <= 5) {
      const searchVo:ComRegnCdVo = new ComRegnCdVo();
      searchVo.regnCd = cmp.value;
      cmp.valueNm='기능 삭제';
      /*
      this.comPopupService.selectComRegnCdNm(searchVo).subscribe(res => {
        if(ObjectUtil.isNotEmpty(res.regnNm)) {
          cmp.valueNm = res.regnNm;
        } else {
          cmp.valueNm = this.localeService.translate('L_NOT_FIND');
        }
      });
      */
    } else {
      cmp.valueNm = '';
    }
  }

  public click_popupRegnCdMltPopup(cmp: CmmModalSelectComponent){

  }

  public click_popupRegnCdTpPopup(cmp: CmmModalSelectComponent){

  }

  /**
   * 조직코드 조회
   */
  public click_popupOrgnTpPopup(cmp: CmmModalSelectComponent){
    const initParam = {
      orgnTpCd : 'CO'
    };
    this.popupRef = this.modalService.show(ComOrgnTpPopupComponent, {class: 'modal-lg', initialState: initParam});
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if(this.formUtil.checkClosePopup(this.popupRef)){
        if(this.popupRef.content.confirm){
          const outputParam: any = this.popupRef.content.outputParam;
          cmp.value = outputParam.orgnCd; // 코드 세팅
          cmp.valueNm = outputParam.orgnNm; // 코드명 세팅
        }
        subscription.unsubscribe();
      }
    });
  }

  public click_popupOrgnTpMltPopup(cmp: CmmModalMultiComponent){
    const initParam = {
      orgnTpCd : 'CO',
      orgnMgmtCds: cmp.value
    };
    this.popupRef = this.modalService.show(ComOrgnTpMltPopupComponent, {class: 'modal-lg', initialState: initParam});
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if(this.formUtil.checkClosePopup(this.popupRef)){
        if(this.popupRef.content.confirm){
          const outputParam: any = this.popupRef.content.outputParam;
          cmp.value = outputParam.orgnCds; // 코드 세팅
          cmp.valueNm = outputParam.orgnNms; // 코드명 세팅
          cmp.displayValueList();
          const selectedItems = outputParam.itemArray;
        }
        subscription.unsubscribe();
      }
    });
  }

  public click_popupOrgnTreePopup(cmp: CmmModalSelectComponent){
    const initParam = {
      // orgnTpCd : 'HC'
    };
    this.popupRef = this.modalService.show(ComOrgnTreePopupComponent, {class: 'modal-lg', initialState: initParam});
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if(this.formUtil.checkClosePopup(this.popupRef)){
        if(this.popupRef.content.confirm){
          const outputParam: any = this.popupRef.content.outputParam;
          cmp.value = outputParam.orgnMgmtCd; // 코드 세팅
          cmp.valueNm = outputParam.orgnNm; // 코드명 세팅
        }
        subscription.unsubscribe();
      }
    });
  }

  public click_popupRolePopup(cmp: CmmModalSelectComponent){
    const initParam = {
      appClsfCd : 'IPT'
    };
    this.popupRef = this.modalService.show(ComRolePopupComponent, {class: 'modal-lg', initialState: initParam});
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if(this.formUtil.checkClosePopup(this.popupRef)){
        if(this.popupRef.content.confirm){
          const outputParam: any = this.popupRef.content.outputParam;
          cmp.value = outputParam.roleId; // 역할ID
          cmp.valueNm = outputParam.roleNm; // 역할명
        }
        subscription.unsubscribe();
      }
    });
  }

  /**
   * TIN번호 팝업
   */
  public click_popupTinPopup(cmp: CmmModalSelectComponent){

  }
  public event_changeTin(cmp: CmmModalSelectComponent) {
    if (StringUtil.isBlank(cmp.value)) {
      cmp.valueNm = '';
      return;
    }
    if(cmp.value.length >= Number(this.cmmCodeService.getParam('IDFY_NO_MIN_LEN'))) { // 식별번호 최소길이(9)
      const searchVo:ComTinVo = new ComTinVo();
      searchVo.tin = cmp.value;
      this.comPopupService.selectTin(searchVo).subscribe((res:any) => {
        if(ObjectUtil.hasValue(res.resultVo.coNm)){
          cmp.valueNm = res.resultVo.coNm;
        }else{
          cmp.valueNm = this.localeService.translate('L_NOT_FIND');
        }
      });
    } else {
      cmp.valueNm = '';
    }
  }

  public click_popupTinMltPopup(cmp: CmmModalSelectComponent){

  }

  public click_popupCoDclrCdMltPopup(cmp: CmmModalSelectComponent){
    const initParam = {
      inputParam : ''
    };
    this.popupRef = this.modalService.show(ComCoDclrCdMltPopupComponent, {class: 'modal-lg', initialState: initParam});
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if(this.formUtil.checkClosePopup(this.popupRef)){
        if(this.popupRef.content.confirm){
          const outputParam: any = this.popupRef.content.outputParam;
          cmp.value = outputParam.coDclrCds; // 코드 세팅
          cmp.valueNm = outputParam.coNms; // 코드명 세팅
          const selectedItems = outputParam.itemArray;
        }
        subscription.unsubscribe();
      }
    });
  }

  /**
   * 창고/보세구역 팝업
   */
  public click_popupWrhsPopup(cmp: CmmModalSelectComponent){

  }
  public event_changeWrhs(cmp: CmmModalSelectComponent) {
    if (StringUtil.isBlank(cmp.value)) {
      cmp.valueNm = '';
      return;
    }
    if(cmp.value.length >= 5) {
      const searchVo:ComWrhsVo = new ComWrhsVo();
      searchVo.coDclrCd = cmp.value;
      this.comPopupService.selectComWrhsNm(searchVo).subscribe((res:any) => {
        if(ObjectUtil.hasValue(res.wrhsNm)){
          cmp.valueNm = res.wrhsNm;
        }else{
          cmp.valueNm = this.localeService.translate('L_NOT_FIND');
        }
      });
    } else {
      cmp.valueNm = '';
    }
  }

  public click_popupWrhsTpPopup(cmp: CmmModalSelectComponent){

  }

  /**
   * 차량 제조업체 팝업
   */
  public click_popupVhclMnurCdPopup(cmp: CmmModalSelectComponent){

  }
  public event_changeVhclMnurCd(cmp: CmmModalSelectComponent) {
    if (StringUtil.isBlank(cmp.value)) {
      cmp.valueNm = '';
      return;
    }
    if(cmp.value.length === 4) {
      const searchVo:ComVhclMnurCdVo = new ComVhclMnurCdVo();
      searchVo.vhclMnurCd = cmp.value;
      this.comPopupService.selectComVhclMnurNm(searchVo).subscribe((res:any) => {
        if(ObjectUtil.hasValue(res.vhclMnurNm)){
          cmp.valueNm = res.vhclMnurNm;
        }else{
          cmp.valueNm = this.localeService.translate('L_NOT_FIND');
        }
      });
    } else {
      cmp.valueNm = '';
    }
  }

  /**
   * 차량모델 팝업
   */
  public click_popupVhclMdlCdPopup(cmp: CmmModalSelectComponent){

  }
  public event_changeVhclMdlCd(cmp: CmmModalSelectComponent) {
    if (StringUtil.isBlank(cmp.value)) {
      cmp.valueNm = '';
      return;
    }
    if(cmp.value.length === 9) {
      const searchVo:ComVhclMdlCdVo = new ComVhclMdlCdVo();
      searchVo.vhclMdlCd = cmp.value;
      this.comPopupService.selectComVhclMdlNm(searchVo).subscribe((res:any) => {
        if(ObjectUtil.hasValue(res.vhclMdlNm)){
          cmp.valueNm = res.vhclMdlNm;
        }else{
          cmp.valueNm = this.localeService.translate('L_NOT_FIND');
        }
      });
    } else {
      cmp.valueNm = '';
    }
  }

  /**
   * 처리상태코드 팝업
   */
  public click_popupPrcsSttsCdPopup(cmp: CmmModalSelectComponent){

  }

  /**
   * HS코드 팝업
   */
  public click_popupHsCdPopup(cmp: CmmModalSelectComponent){

  }
  public event_changeHsCd(cmp: CmmModalSelectComponent) {
    if (StringUtil.isBlank(cmp.value)) {
      cmp.valueNm = '';
      return;
    }
    if(cmp.value.length >= 2 && cmp.value.length <= 12) {
      const searchVo:ComHsCdVo = new ComHsCdVo();
      searchVo.hsCd = cmp.value;
      this.comPopupService.selectComHsDesc(searchVo).subscribe((res:any) => {
        if(ObjectUtil.hasValue(res.hsDesc)){
          cmp.valueNm = res.hsDesc;
        }else{
          cmp.valueNm = this.localeService.translate('L_NOT_FIND');
        }
      });
    } else {
      cmp.valueNm = '';
    }
  }

  /**
   * 해외거래처 팝업
   */
  public click_popupOvbcCdPopup(cmp: CmmModalSelectComponent){

  }
}
