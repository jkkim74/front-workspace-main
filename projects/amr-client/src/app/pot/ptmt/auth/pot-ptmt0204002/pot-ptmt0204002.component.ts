import { Component, Injectable, OnInit, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { FormArray, FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';

import * as wjcNav from '@grapecity/wijmo.nav'; // tree view

import { ObjectUtil } from 'cmm-lib';
import { ArrayUtil } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { PageHeaderVo } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
import { CmmLangVo, CmmSelectboxComponent } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';

import { PotSysMenuVo } from '../model/pot-sys-menu-vo';
import { PotSysMenuService } from '../service/pot-sys-menu.service';

@Injectable()
export class PotPtmt0204002ResolveService {
  constructor(
    private cmmCodeService: CmmCodeService
  ) { }
  /*
  COM_0022: 업무분류코드
  COM_0032: 화면등급코드
  COM_0033: 응용분류코드
  COM_0057: 언어코드
  */
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return this.cmmCodeService.setCodeList('COM_0016, COM_0022, COM_0032, COM_0033, COM_0057');
  }
}

/**
 * !==시스템메뉴 관리==!
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'pot-ptmt0204002',
  templateUrl: './pot-ptmt0204002.component.html',
  styleUrls: ['./pot-ptmt0204002.component.css']
})
export class PotPtmt0204002Component extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;

  public searchVo: PotSysMenuVo = new PotSysMenuVo();
  public searchForm: FormGroup;

  public detlVo: PotSysMenuVo = new PotSysMenuVo();
  public detlForm: FormGroup;
  public comLangVo: CmmLangVo = new CmmLangVo();

  public treeSource = [];

  public isRegist = false;
  public detlEdit = false;
  public dmscLangCd: string;
  private insertedMenuSrno = '';

  @ViewChild('treeView') private treeView: wjcNav.TreeView;
  @ViewChild('bsopClsfCd') private bsopClsfCd: CmmSelectboxComponent;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmCodeService: CmmCodeService,
    private potSysMenuService: PotSysMenuService,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.pageHeader.title = 'T_SYS_MENU';
    this.pageHeader.scrnId = this.scrnId;

    this.searchForm = this.formUtil.getFormGroup(this.searchVo, this.searchVo.searchMenuValid);
    this.detlForm = this.formUtil.getMultiFormGroup(this.detlVo
      , [{field:'langList', validator:this.comLangVo.inputValid, formVo: this.comLangVo}]
      , this.detlVo.insertValid);

    this.dmscLangCd = this.cmmCodeService.getParam('P_DMSC_LANG_CD');
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_Reset();
    });
  }

  /**
   * 조회영역 초기화
   */
  public click_Reset(){
    this.searchVo = new PotSysMenuVo();
    this.searchVo.appClsfCd = 'AMR';

    this.treeSource = [];
    this.detlVo = new PotSysMenuVo();

    this.isRegist = false;
    this.detlEdit = false;

    this.initLangList();
    this.click_Search();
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
   * 메뉴 목록 조회
   */
  public click_Search(){
    const validResult = this.formUtil.formValidMessage(this.searchForm, this.searchVo);
    if(validResult === 'true'){
      this.potSysMenuService_selectSysMenuList();
    }else{
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * 메뉴와표시순서 목록 트리조회
   */
  public potSysMenuService_selectSysMenuList(){
    this.potSysMenuService.selectSysMenuList(this.searchVo).subscribe(res => {
      if(ArrayUtil.isNotEmpty(res.resultList)) {
        this.treeSource = ArrayUtil.arrayToTree(res.resultList, {parentProperty: 'uprMenuSrno', customID: 'menuSrno'});
      }else{
        this.treeSource = [];
      }
      this.detlVo = new PotSysMenuVo();
      this.initLangList();
      this.isRegist = false;
      this.detlEdit = false;
    });
  }

  /**
   * Tree click
   */
  public navTo() {
    this.detlVo = ObjectUtil.copy(this.treeView.selectedItem);
    if(this.detlVo.menuSrno === 10000){ // 최상위 가상 메뉴
      this.detlEdit = false;
      return;
    }
    this.potSysMenuService.selectSysMenuNmList(this.detlVo).subscribe((res)=>{
      this.detlVo.langList = res.resultList;
    });
    this.isRegist = false;
    this.detlEdit = true;
    this.bsopClsfCd.readOnly = true;
  }

  public treeLoadedItems(e){
    if(this.insertedMenuSrno!==''){
      this.treeView.selectedItem = this.findItem(this.treeSource, this.insertedMenuSrno);
    }
    this.insertedMenuSrno = '';
  }

  private findItem(items, text) {
    for (var i = 0; i < items.length; i++) {
        var item = items[i];
        if (item.menuSrno == text) {
            return item;
        }
        if (item.children) {
            item = this.findItem(item.children, text);
            if (item) {
                return item;
            }
        }
    }
    return null; //  not found
  }

  /**
   * [New]Button 처리 : 등록작업 준비
   */
   public click_New(){
    if(ObjectUtil.isEmpty(this.treeView.selectedItem)) {
      const str = this.localeService.translate('L_MENU');
      const msg = this.localeService.messageformat('msg.00146', [str]);
      this.formUtil.modalMessage('warning', msg, 'T_WARN');
      return;
    }

    this.detlEdit = true;
    this.isRegist = true;
    this.detlVo = new PotSysMenuVo();
    this.detlVo.uprMenuSrno = this.treeView.selectedItem.menuSrno;
    this.detlVo.uprMenuNm = this.treeView.selectedItem.menuNm;
    this.detlVo.appClsfCd = this.treeView.selectedItem.appClsfCd;
    this.detlVo.bsopClsfCd = this.treeView.selectedItem.bsopClsfCd;

    if(this.treeView.selectedItem['children']) {
      const children = this.treeView.selectedItem['children'];
      const maxOrdr = children.reduce(function(max: number, r: any) {
        return r.menuIndcOrdr > max ? r.menuIndcOrdr : max;
      }, children[0].menuIndcOrdr)
      this.detlVo.menuIndcOrdr = (maxOrdr ?? 0) + 1;
    } else {
      this.detlVo.menuIndcOrdr = 1;
    }

    this.initLangList();

    if(this.treeView.selectedItem.menuSrno === 10000) {
      this.detlVo.hsrkMenuYn = 'Y';
      this.detlVo.uprMenuSrno = null;
      this.bsopClsfCd.readOnly = false;
    } else {
      this.detlVo.hsrkMenuYn = 'N';
      this.bsopClsfCd.readOnly = true;
    }

    this.detlVo.useYn = 'Y';
    this.detlVo.oppbMenuYn = 'N';
  }

  /**
   * 등록 버튼 click
   */
  public click_Regist(){
    // 자국어 필수 체크
    for(let i = 0 ; i < this.detlVo.langList.length; i++){
      if( this.detlVo.langList[i].langCd === this.dmscLangCd &&
          this.detlVo.langList[i].langCn === '' ){
        // 자국어는 필수 입력 항목입니다.
        this.formUtil.toastrMessage('warning', 'msg.03576', 'T_WARN');
        return;
      }
    }

    if(this.detlVo.uprMenuSrno === 10000) { // 가상 최상위 노드
      this.detlVo.uprMenuSrno = null;
    }
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if(validResult === 'true'){
      // this.detlVo.frstRgsrDttm = DateUtil.getToday();
      this.potSysMenuService.insertSysMenu(this.detlVo).subscribe(res => {
        if(res.resultVo.resultNm === 'DUPL'){
          const str = this.localeService.translate('L_MENU_INDC_ORDR');
          const msg = this.localeService.messageformat('msg.01376', [str]);
          this.formUtil.modalMessage('warning', msg, 'T_WARN');
        }else{
          this.insertedMenuSrno = res.resultVo.menuSrno;
          this.formUtil.toastrMessage('info', 'msg.00084', 'T_INFO');
          this.potSysMenuService_selectSysMenuList();
        }
      });
    }else{
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * 수정 버튼 click
   */
  public click_Update(){
    if(ObjectUtil.isEmpty(this.treeView.selectedItem)) {
      const str = this.localeService.translate('L_MENU');
      const msg = this.localeService.messageformat('msg.00146', [str]);
      this.formUtil.modalMessage('warning', msg, 'T_WARN');
      return;
    }

    // 자국어 필수 체크
    for(let i = 0 ; i < this.detlVo.langList.length; i++){
      if( this.detlVo.langList[i].langCd === this.dmscLangCd &&
          this.detlVo.langList[i].langCn === '' ){
        // 자국어는 필수 입력 항목입니다.
        this.formUtil.toastrMessage('warning', 'msg.03576', 'T_WARN');
        return;
      }
    }

    if(this.detlVo.uprMenuSrno === 10000) { // 가상 최상위 노드
      this.detlVo.uprMenuSrno = null;
    }
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if(validResult === 'true'){
      this.potSysMenuService.updateSysMenu(this.detlVo).subscribe(res => {
        if(res.resultVo.resultNm === 'DUPL'){
          const str = this.localeService.translate('L_MENU_INDC_ORDR');
          const msg = this.localeService.messageformat('msg.01376', [str]);
          this.formUtil.modalMessage('warning', msg, 'T_WARN');
        }else{
          this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
//          this.potSysMenuService_selectSysMenuList();
        }
      });
    }else{
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * 삭제 버튼 click
   */
  public click_Delete(){
    if(ObjectUtil.isEmpty(this.treeView.selectedItem)) {
      const str = this.localeService.translate('L_MENU');
      const msg = this.localeService.messageformat('msg.00146', [str]);
      this.formUtil.modalMessage('warning', msg, 'T_WARN');
      return;
    }

    this.formUtil.confirmMessage((confirmResult: any)=>{
      if(confirmResult){
        let validResult = false;
        if(this.detlVo.menuSrno){
          validResult = true;
        }
        if(validResult){
          this.potSysMenuService.deleteSysMenu(this.detlVo).subscribe(res => {
            this.formUtil.modalMessage('info', 'msg.00086', 'T_INFO');
            this.potSysMenuService_selectSysMenuList();
          });
        }else{
          this.formUtil.modalMessage('warning', 'msg.00087', 'T_WARN'); // 삭제대상을 확인할 수 없습니다.
        }
      }
    }, 'msg.00004', 'L_CFRM');
  }
  
}
