import { Component, OnInit, Injectable, AfterViewInit, ElementRef } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { BsModalRef } from 'ngx-bootstrap/modal';

import { PageHeaderVo } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { BsModalService } from 'ngx-bootstrap/modal';
import { CmmCodeService } from 'cmm-lib';
import { ItemInf } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { ArrayUtil } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { CmmModalSelectComponent } from 'cmm-lib';
import { CmmDetailCodeVo } from 'cmm-lib';
import { StringUtil } from 'cmm-lib';
import { CodeDetlPopupComponent, ComPopupService } from 'com-lib';
import { SelectVo } from '../../model/select-vo';

@Injectable()
export class SmpForm007ResolveService {
  constructor(
    private cmmCodeService: CmmCodeService
  ) { }

  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    // 화면 컴포넌트에서 사용될 코드목록을 정의한다.
    return this.cmmCodeService.setCodeList('COM_0040, COM_0018');
  }
}

@Component({
  selector: 'smp-form007',
  templateUrl: './smp-form007.component.html',
  styleUrls: ['./smp-form007.component.css']
})
export class SmpForm007Component extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;

  public detlVo: SelectVo = new SelectVo();
  public detlForm!: FormGroup;

  public itemSource: Array<ItemInf> = [];
  
  public autoSource: Array<any> = [];
  // public multiValue:string = '';

  /** 팝업 레퍼런스(팝업창) */
  public popupRef?: BsModalRef;
  // public changeSource: Array<ItemInf> = [];

  /** 생성자 */
  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmCodeService: CmmCodeService, // 코드 서비스
    private comPopupService: ComPopupService,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.pageHeader.title = 'SelectBox';
    this.pageHeader.scrnId = this.scrnId;
    this.pageHeader.pageGuide = [
      '대상 컴포넌트: cmm-selectbox, cmm-selectbox2, cmm-multiselect, cmm-icon-select, cmm-modal-select, cmm-autocomplete',
      'cmm-modal-select에서 코드값 입력 후 enter시 blured이벤트 발생'
    ];

    // 하드코딩된 itemSource
    this.itemSource = [
      {item: '01', itemNm: 'ITEM01'},
      {item: '02', itemNm: 'ITEM02'},
      {item: '03', itemNm: 'ITEM03'}
    ];
    
    this.detlForm = this.formUtil.getFormGroup(this.detlVo, this.detlVo.inputValid);
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_Reset();
    });
  }

  public click_Reset(){
    this.detlVo = new SelectVo();
    this.detlVo.selectbox = '01'; // default
    this.detlVo.readOnly = '01'; // readOnly
    this.detlVo.typeCode = '01'; // codeLabel
    this.detlVo.typeCodeLabel = '01';

    this.detlVo.removeItem = '01';
    this.detlVo.searchable = '01';
    this.detlVo.itemSource = '01';
    this.detlVo.changed = '01';
    this.detlVo.multiselect = '01,02';

    this.detlVo.selectbox2 = '01';
    this.detlVo.readOnly2 = '01';
    
    const com0018 = this.cmmCodeService.codeList.get('COM_0018');
    this.autoSource = ArrayUtil.propertyArrFromList(com0018, 'itemNm');
  }

  public click_Search(){

  }

  /**
   * cmm-modal-select : popup 이벤트 처리
   */
  public click_popupModalSelect(cmp: CmmModalSelectComponent){
    const initParam = {
      inputParam : 'COM_0018'
    };
    this.popupRef = this.modalService.show(CodeDetlPopupComponent, {class: 'modal-md', initialState: initParam});

    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if(this.formUtil.checkClosePopup(this.popupRef)){
        if(this.popupRef?.content.confirm){
          const outputParam: CmmDetailCodeVo = this.popupRef.content.outputParam;
          cmp.value = outputParam.cdVdval; // 코드 세팅
          cmp.valueNm = outputParam.cdVdvalNm; // 코드명 세팅
        }
        subscription.unsubscribe();
      } 
    });
  }

  /**
   * cmm-modal-select : valueChange 이벤트 처리
   */
  public event_changeModalSelect(cmp: CmmModalSelectComponent){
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
        if(StringUtil.isNotBlank(res.cdVdvalNm)){
          cmp.valueNm = res.cdVdvalNm;
        }else{
          cmp.valueNm = this.localeService.translate('L_NOT_FIND');
        }
      });
    }else{
      cmp.valueNm = '';
    }
  }

  

  public event_changedSelectbox(value){
    this.formUtil.toastrMessage('info', 'changed: ' + value, 'T_INFO');
  }

  public event_changedMultiSelect(value){
    this.formUtil.toastrMessage('info', 'changed: ' + value, 'T_INFO');
  }

  public click_checkValid(){
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if(validResult === 'true'){ // Form Validation 결과 이상이 없는 경우
      this.formUtil.toastrMessage('info', 'Vaidation 결과 이상이 없습니다.', 'EVENT');
    }else{ // 이상이 있는 경우
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  public event_autoBlured(event: any){
    console.log('blured:' + event);
  }
}
