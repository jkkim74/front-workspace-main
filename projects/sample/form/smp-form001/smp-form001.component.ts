import { Component, OnInit, AfterViewInit, ElementRef } from '@angular/core';
import { BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';

import { FormUtil } from 'cmm-lib';
import { PageHeaderVo } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';

@Component({
  selector: 'smp-form001',
  templateUrl: './smp-form001.component.html',
  styleUrls: ['./smp-form001.component.css']
})
export class SmpForm001Component extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit(): void {
    this.pageHeader.title = 'Label';
    this.pageHeader.scrnId = this.scrnId;
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_Reset();
    });
  }

  /**
   * Search Form Initialize : 조회영역 초기화
   */
  public click_Reset(){
    
  }

  /**
   * Search Form Send : 목록 조회
   */
  public click_Search(){
    
  }

}
