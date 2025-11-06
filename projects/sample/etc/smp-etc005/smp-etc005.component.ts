import { Component, ElementRef, OnInit } from '@angular/core';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';

import { PageHeaderVo } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { CmmYoutubePopupComponent } from 'cmm-lib';

@Component({
  selector: 'smp-etc005',
  templateUrl: './smp-etc005.component.html',
  styleUrls: ['./smp-etc005.component.css']
})
export class SmpEtc005Component extends CmmBase implements OnInit {

  public pageHeader: PageHeaderVo = new PageHeaderVo();
  public formUtil: FormUtil;

  public popupRef?: BsModalRef;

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
    this.pageHeader.title = 'Youtube Popup';
    this.pageHeader.scrnId = this.scrnId;
  }

  public click_defaultSizePopup() {
    const initParam = {
      subTitle: 'Default Size Video',
      videoId: '06ewAbf3PuE' // 'tx87tHg6N1E'
    };
    this.popupRef = this.modalService.show(CmmYoutubePopupComponent, {class: 'modal-md', initialState: initParam});
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if(this.formUtil.checkClosePopup(this.popupRef)){
        subscription.unsubscribe();
      }
    });
  }

  public click_largeSizePopup() {
    const initParam = {
      subTitle: 'Large Size Video',
      videoId: '06ewAbf3PuE',
      videoSize: 'Large'
    };
    this.popupRef = this.modalService.show(CmmYoutubePopupComponent, {class: 'modal-lg', initialState: initParam});
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if(this.formUtil.checkClosePopup(this.popupRef)){
        subscription.unsubscribe();
      }
    });
  }

  public click_getPosPopup() {
    
  }

}