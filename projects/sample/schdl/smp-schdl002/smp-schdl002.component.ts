import { Component, OnInit, AfterViewInit, ElementRef } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';
import { BsModalRef } from 'ngx-bootstrap/modal';

import { PageHeaderVo } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { ArrayUtil } from 'cmm-lib';
import { DateUtil } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { SchdlVo } from '../../model/schdl-vo';
import { SmpSchdlPopupComponent } from '../../com/popup/smp-schdl-popup/smp-schdl-popup.component';

@Component({
  selector: 'smp-schdl002',
  templateUrl: './smp-schdl002.component.html',
  styleUrls: ['./smp-schdl002.component.css']
})
export class SmpSchdl002Component extends CmmBase implements OnInit, AfterViewInit {

  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;

  /** Detail Form */
  public detlVo: SchdlVo = new SchdlVo();

  public schdDate = '';
  public schdlList: Array<any> = [];

  public popupRef?: BsModalRef;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmCodeService: CmmCodeService,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  /**
   * Screen Initialize : 초기값 설정
   */
  ngOnInit() {
    this.pageHeader.title = 'Monthly Schedule: Read';
    this.pageHeader.scrnId = this.scrnId;
    this.pageHeader.pageGuide = [
      
    ];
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
    this.schdlList = [];
  }

  public click_Search(){
    const schdl001 = new SchdlVo();
    schdl001.schdlId = 'schdl001';
    schdl001.title = 'Schedule Title';
    schdl001.startDt = DateUtil.getToday();
    schdl001.endDt = DateUtil.getToday(1);
    schdl001.schdlDetl = '[12:00] Schedule Detail';
    this.schdlList.push(schdl001);
    this.schdlList = [...this.schdlList]; // update trigger
  }

  public event_dayClick(event){
    console.log(event);
  }

  public event_eventClick(event){
    console.log(event);

    this.detlVo = ArrayUtil.findBy(this.schdlList, 'schdlId', event.event.id);

    if(event.action === 'View'){
      const initParam = {
        detlVo : this.detlVo
      };
      this.popupRef = this.modalService.show(SmpSchdlPopupComponent, {class: 'modal-lg', initialState: initParam});
      const subscription = this.modalService.onHidden.subscribe((reason: string) => {
        if(this.formUtil.checkClosePopup(this.popupRef)){
          subscription.unsubscribe();
        }
      });
    }
  }

}
