import { Component, ElementRef, OnInit, AfterViewInit } from '@angular/core';
import { PageHeaderVo } from 'cmm-lib';
import { EditorVo } from '../../model/editor-vo';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';
import { FormGroup } from '@angular/forms';

import { CmmBase, CmmLocaleService, FormUtil, StringUtil } from 'cmm-lib';

@Component({
  selector: 'smp-form009',
  templateUrl: './smp-form009.component.html',
  styleUrls: ['./smp-form009.component.css']
})
export class SmpForm009Component extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;
  
  public detlVo: EditorVo = new EditorVo();
  public detlForm!: FormGroup;
  public contentByte = '0 byte';
  // public registedContent = ''; // 테스트용

  // public isRegist = false;
  // public detailReadOnly = true;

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
    this.pageHeader.title = 'Html Editor';
    this.pageHeader.scrnId = this.scrnId;

    this.detlForm = this.formUtil.getFormGroup(this.detlVo, this.detlVo.inputValid);
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_Reset();
    }); 
  }

  public click_Reset(){
    this.detlVo = new EditorVo(); 
  }

  public click_Search(){
    this.detlVo.readOnly = this.detlVo.htmlEdit;
  }

  public event_htmlBlured(value){
    this.contentByte = StringUtil.byteFormat( StringUtil.getByteLength(value) );
  }

  public click_checkValid(){
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if(validResult === 'true'){ // Form Validation 결과 이상이 없는 경우
      this.formUtil.toastrMessage('info', 'Vaidation 결과 이상이 없습니다.', 'EVENT');
    }else{ // 이상이 있는 경우
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }
}
