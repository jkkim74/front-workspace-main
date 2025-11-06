import { Component, OnInit, AfterViewInit, ElementRef } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';

import { PageHeaderVo } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';

declare var window: Window; //  && {getToken : () => any};

@Component({
  selector: 'smp-popup001',
  templateUrl: './smp-popup001.component.html',
  styleUrls: ['./smp-popup001.component.css']
})
export class SmpPopup001Component extends CmmBase implements OnInit, AfterViewInit {

  public pageHeader: PageHeaderVo = new PageHeaderVo();
  public formUtil: FormUtil;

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
    this.pageHeader.title = 'Simple Message Popup';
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
    
  }

  public click_basicToastr() {
    this.toastr.info('This is Toastr Message!!', 'Title');
  }

  public click_infoToastr() {
    this.formUtil.toastrMessage('info', 'msg.00002', 'T_INFO');
  }

  public click_successToastr() {
    this.formUtil.toastrMessage('success', 'this is Success Message!!', '[SUCCESS TITLE]');
  }

  public click_warningToastr() {
    this.formUtil.toastrMessage('warning', 'msg.00014', 'T_WARN');
  }

  public click_errorToastr() {
    this.formUtil.toastrMessage('error', 'msg.00018', 'T_ERR');
  }

  public click_optionToastr() {
    const option = {
      positionClass: 'toast-top-center', // position은 페이지 로딩시 결정되기 때문에 진행중에 옵션설정되지 않음
      showCloseButton: false,
      toastLife: 10000
    };
    const title = '[Toastr Option]';
    const message = 'this is Success Message!!';
    this.toastr.success(message, title, option);
  }

  public click_delToastr() {
    this.toastr.clear();
  }

  public newWindow () {
    const windowRef: Window|null = window.open('_blank');
    /*window.getToken = () => {
        window.getToken = () => null;
        return TOKEN;
     };*/
    // other stuff...
  }

}
