import { Component, OnInit, ElementRef, AfterViewInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';

import { PageHeaderVo } from 'cmm-lib';
import { CmmCodeVo } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { TextareaVo } from '../../model/textarea-vo';

@Component({
  selector: 'smp-form008',
  templateUrl: './smp-form008.component.html',
  styleUrls: ['./smp-form008.component.css']
})
export class SmpForm008Component extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;

  public detlVo: TextareaVo = new TextareaVo();
  public detlForm!: FormGroup;
  
  
  // public mdfyYn = true;
  public mentionStrItems = ['Noah', 'Liam', 'Mason', 'One', 'Two', 'Two way', 'two strike'];
  public mentionObjItems = [
    {label: 'AD', value: 'Andora'},
    {label: 'AE', value: 'Arab Emirates'},
    {label: 'AM', value: 'Armenia'}
  ];

  constructor(
    private toastr: ToastrService, // Simple Message
    private localeService: CmmLocaleService, // 다국어 처리
    private modalService: BsModalService, // 모달 메세지
    public elRef: ElementRef
  ) {
    super(elRef);
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.pageHeader.title = 'Textarea';
    this.pageHeader.scrnId = this.scrnId;
    this.pageHeader.pageGuide = [
      
    ];

    this.detlForm = this.formUtil.getFormGroup(this.detlVo, this.detlVo.inputValid);
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_Reset();
    });
  }

  public click_Reset(){
    this.detlVo.textarea = 'The <textarea> tag defines a multi-line text input control. The <textarea> element is often used in a form, to collect user inputs like comments or reviews.';
    this.detlVo.readOnly = 'The <textarea> tag defines a multi-line text input control. The <textarea> element is often used in a form, to collect user inputs like comments or reviews.';
    this.detlVo.maxLength = 'abcdefghijklmnopqrstuvwxyz\nABCDEFGHIJKLMNOPQRSTUVW';
    this.detlVo.maxByte = 'abcdefghijklmnopqrstuvwxyz\nABCDEFGHIJKLMNOPQRSTUVW';
    this.detlVo.readArea = 'The <textarea> tag defines a multi-line text input control. The <textarea> element is often used in a form, to collect user inputs like comments or reviews.';
  }

  public click_checkValid(){
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if(validResult === 'true'){ // Form Validation 결과 이상이 없는 경우
      this.formUtil.toastrMessage('info', 'Vaidation 결과 이상이 없습니다.', 'EVENT');
    }else{ // 이상이 있는 경우
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  public event_link(event){
    this.formUtil.modalMessage('info', 'LINK CALL', 'T_INFO');
  }

}
