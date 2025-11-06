import { Component, OnInit, AfterViewInit, ElementRef } from '@angular/core';
import { FormArray, FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';

import { PageHeaderVo } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { CmmLangVo } from 'cmm-lib';
import { MultiFormVo } from '../../model/multi-form-vo';

@Component({
  selector: 'smp-form014',
  templateUrl: './smp-form014.component.html',
  styleUrls: ['./smp-form014.component.css']
})
export class SmpForm014Component extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;

  public detlVo = new MultiFormVo();
  public detlForm!: FormGroup;

  public cmmLangVo: CmmLangVo = new CmmLangVo();
  
  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.pageHeader.title = 'MultiForm';
    this.pageHeader.scrnId = this.scrnId;
    this.pageHeader.pageGuide = [
      'childVo를 Form설정하기 위해서는 MultiFormGroup을 지정함',
      'listVo를 validation하기 위해서는 formArrValidMessage를 호출하고 formGroupId를 설정함'
    ];

    this.detlForm = this.formUtil.getMultiFormGroup(this.detlVo,[
        {field:'codeVo', validator:this.detlVo.codeVo.inputValid, formVo: this.detlVo.codeVo},
        {field:'langList', validator:this.cmmLangVo.inputValid, formVo: this.cmmLangVo}
      ], this.detlVo.inputValid
    );
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_Reset();
    }); 
  }

  public click_Reset(){
    this.detlVo = new MultiFormVo();
    this.initLangList();
  }

  public initLangList(){
    const control = <FormArray>this.detlForm.controls['langList'];
    if(control.length>0){
      for(let i = 0; i < control.length ; i++){
        control.removeAt(0); // 초기화
      }
    }

    for ( let i = 0; i < 3; i++ ) {
      const langVo = new CmmLangVo();
      this.detlVo.langList.push(langVo);
      control.push( this.formUtil.getFormGroup(langVo, langVo.inputValid) ); // validation이 설정된 formGroup을 추가
    }
  }

  public click_checkValid(){
    const validResult1 = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    const validResult2 = this.formUtil.formValidMessage(<FormGroup>this.detlForm.controls['codeVo'], this.detlVo.codeVo);
    const validResult3 = this.formUtil.formArrValidMessage(<FormArray>this.detlForm.get('langList'), this.detlVo.langList, 'langList');

    if(validResult1 === 'true' && validResult2 === 'true' && validResult3 === 'true'){ // Form Validation 결과 이상이 없는 경우
      this.formUtil.toastrMessage('info', 'Vaidation 결과 이상이 없습니다.', 'EVENT');
    }else{ // 이상이 있는 경우
      this.formUtil.modalMessage('warning', validResult1+validResult2+validResult3, 'T_CFRM_RSLT');
    }
  }
}
