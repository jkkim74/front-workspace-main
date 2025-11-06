import { Component, OnInit, AfterViewInit, ElementRef } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';

import { PageHeaderVo } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';

// Quick Menu
import { ComCodeDetlQpopupComponent } from 'com-lib';
import { ComHldyQpopupComponent } from 'com-lib';
import { ComAiQpopupComponent } from 'com-lib';

@Component({
  selector: 'smp-popup004',
  templateUrl: './smp-popup004.component.html',
  styleUrls: ['./smp-popup004.component.css']
})
export class SmpPopup004Component extends CmmBase implements OnInit, AfterViewInit {

  public pageHeader: PageHeaderVo = new PageHeaderVo();
  public formUtil: FormUtil;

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

  ngOnInit(): void {
    this.pageHeader.title = 'Quick Popup';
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

  public click_quickPopup(popupName:string){
    let popup:any;
    let size: string = 'modal-lg';
    switch(popupName){
      case 'comn': popup = ComCodeDetlQpopupComponent; break;
      case 'hldy': popup = ComHldyQpopupComponent; break;
      case 'aiChat': popup = ComAiQpopupComponent; break;
      default: break;
    }

    if(popupName === 'wrhs'){
      const codeSet = 'COM_0016, CAG_0055, CAG_0056';
      Promise.all([
        this.cmmCodeService.setComCodeList(codeSet)
      ]).then(()=>{
        this.openQpopup(popup, size);
      });
    }else {
      this.openQpopup(popup, size);
    }
  }

  /**
   * open QuickPopup
   */
  private openQpopup(popup:any, size:string){
    const initParam = {
      
    };
    this.popupRef = this.modalService.show(popup, {class: size, initialState: initParam});
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if(this.formUtil.checkClosePopup(this.popupRef)){
        subscription.unsubscribe();
      }
    });
  }

}
