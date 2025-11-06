import { Component, OnInit, ElementRef } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';

import { PageHeaderVo } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { StringUtil } from 'cmm-lib';

@Component({
  selector: 'sample-util-003',
  templateUrl: './util-003.component.html',
  styleUrls: ['./util-003.component.css']
})
export class Util003Component extends CmmBase implements OnInit {

  public pageHeader: PageHeaderVo = new PageHeaderVo();

  constructor(
    private toastr: ToastrService, // Simple Message
    private localeService: CmmLocaleService, // !==다국어 처리==!
    private modalService: BsModalService, // !==모달 메세지==!
    public elRef: ElementRef
  ) {
    super(elRef);
  }

  ngOnInit() {
    this.pageHeader.title = 'StringUtil';
    this.pageHeader.scrnId = this.scrnId;
  }

  public click_Reset(){
  }

  public click_Search(){
  }

  public getLength(value: string){
    return value.length;
  }

  public getByteLength(value: string){
    return StringUtil.getByteLength(value);
  }

}
