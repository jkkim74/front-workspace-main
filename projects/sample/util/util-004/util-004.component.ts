import { Component, OnInit, ElementRef } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';

import { PageHeaderVo } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';

@Component({
  selector: 'sample-util-004',
  templateUrl: './util-004.component.html',
  styleUrls: ['./util-004.component.css']
})
export class Util004Component extends CmmBase implements OnInit {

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
    this.pageHeader.title = 'DateUtil';
    this.pageHeader.scrnId = this.scrnId;
  }

  public click_Reset(){
  }

  public click_Search(){
  }

}
