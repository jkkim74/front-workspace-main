import { Component, OnInit, AfterViewInit, ElementRef, OnDestroy } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { BsModalService } from 'ngx-bootstrap/modal';

import { FormUtil } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { SchdlVo } from '../../../model/schdl-vo';

@Component({
  selector: 'smp-schdl-popup',
  templateUrl: './smp-schdl-popup.component.html',
  styleUrls: ['./smp-schdl-popup.component.css']
})
export class SmpSchdlPopupComponent implements OnInit, AfterViewInit, OnDestroy {

  public title = 'Schedule Detail';
  public scrnId = '';

  private formUtil: FormUtil;
  /** inputParameter */
  public inputParam: any;
  /** outputParameter */
  public outputParam: any;

  public detlVo: SchdlVo = new SchdlVo();

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    public bsModalRef: BsModalRef,
    public elRef: ElementRef
  ) {
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  /**
   * Screen Initialize : 초기값 설정
   */
  ngOnInit() {
    this.scrnId = this.elRef.nativeElement.tagName.toUpperCase();
  }

  ngAfterViewInit(){
    
  }

  /**
   * Popup Closed
   */
  ngOnDestroy(){
    this.bsModalRef.content.closePopup = this.scrnId;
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

  /**
   * 모달창을 닫는다.
   */
  public click_Close($event){
    this.bsModalRef.hide();
  }

}
