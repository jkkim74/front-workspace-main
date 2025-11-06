import { Component, OnInit, AfterViewInit, ViewChild, ElementRef } from '@angular/core';
import { ToastrService } from 'ngx-toastr';

import { PageHeaderVo } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { BsModalService } from 'ngx-bootstrap/modal';
import { FormUtil } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { CmmRecaptchaComponent } from 'cmm-lib';

@Component({
  selector: 'smp-form013',
  templateUrl: './smp-form013.component.html',
  styleUrls: ['./smp-form013.component.css']
})
export class SmpForm013Component extends CmmBase implements OnInit, AfterViewInit {
  // google reCaptchar : https://www.google.com/recaptcha/admin#site/339349714?setup
  // label, domain : cupia.asuscomm.com
  // Site Key : 6LfSEDoUAAAAALjpxnboyScwkNrZN4vxk39V1ju7
  // Secret Key : 6LfSEDoUAAAAADrYQTHKx2V9PNfmnaer43Id0ctx
  // https://www.google.com/recaptcha/api/siteverify
  // owner : lanseo4@gmail.com
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;
  /** Regist State */
  public isRegist = false;
  
  @ViewChild('reCaptcha') captcha?: CmmRecaptchaComponent;

  public userTp = [
    {item: 'P', itemNm: '개인'},
    {item: 'C', itemNm: '업체대표'}
  ];

  public sexTp = [
    {item: 'M', itemNm: '남자'},
    {item: 'F', itemNm: '여자'}
  ];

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
    this.pageHeader.title = '보안문자 (Captcha)';
    this.pageHeader.scrnId = this.scrnId;
    this.pageHeader.pageGuide = [
      
    ];
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_Reset();
    }); 
  }

  public click_Reset(){
    this.captcha?.reset();
    this.isRegist = false;
  }

  public event_resolved(captchaResponse: string) {
    this.isRegist = true; // 버튼활성화여부 처리
    const response = `Resolved captcha with response ${captchaResponse}`;
    this.formUtil.toastrMessage('info', response, 'T_INFO');
  }

  public click_Regist() {

  }

  public click_Update() {

  }


}
