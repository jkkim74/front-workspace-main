import { Component, OnInit, AfterViewInit, ElementRef } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';
import { BsModalRef } from 'ngx-bootstrap/modal';

import { PageHeaderVo } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { DateUtil } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { CmmCodeVo } from 'cmm-lib';
import { CmmViewPopupComponent } from 'cmm-lib';
// import { Grid002Component } from '../../grid/grid-002/grid-002.component';
import { SmpCompImportService } from '../../services/smp-comp-import.service';

@Component({
  selector: 'smp-popup005',
  templateUrl: './smp-popup005.component.html',
  styleUrls: ['./smp-popup005.component.css']
})
export class SmpPopup005Component extends CmmBase implements OnInit, AfterViewInit {

  public pageHeader: PageHeaderVo = new PageHeaderVo();
  public formUtil: FormUtil;

  public popupRef?: BsModalRef;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private smpCompImportService: SmpCompImportService,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit(): void {
    this.pageHeader.title = 'View Popup';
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

  public async click_viewPopup(){
    const viewComp = await this.smpCompImportService.importComponent('SmpGrid002Component');

    const searchVo: CmmCodeVo = new CmmCodeVo();
    searchVo.searchKeywordFrom = DateUtil.getToday(-7);
    searchVo.searchKeywordTo = DateUtil.getToday();
    searchVo.useYn = 'Y';

    const initParam = {
      viewComponent : viewComp,
      title: 'Choisir le numéro de voyage pour modification de manifeste',
      readOnly: true,
      dataParam: {'searchVo': searchVo}
    };
    
    this.popupRef = this.modalService.show(CmmViewPopupComponent, {class: 'modal-xlg', initialState: initParam});
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      this.formUtil.unsubscribe(subscription);
    });
  }

}
