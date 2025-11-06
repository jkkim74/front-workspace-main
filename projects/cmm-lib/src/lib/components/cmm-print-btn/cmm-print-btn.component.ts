import { Component, OnInit, Input, Output, EventEmitter, AfterViewInit } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { Subscription } from 'rxjs';

import { StringUtil } from '../../utils/StringUtil';
import { FormUtil } from '../../utils/FormUtil';
import { CmmLocaleService } from '../../services/cmm-locale.service';
import { CmmPrintPopupComponent } from '../cmm-print-popup/cmm-print-popup.component';
import { CmmPrintPdfPopupComponent } from '../cmm-print-pdf-popup/cmm-print-pdf-popup.component';

/**
 * Composant Print button
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'cmm-print-btn',
  templateUrl: './cmm-print-btn.component.html',
  styleUrls: ['./cmm-print-btn.component.css']
})
export class CmmPrintBtnComponent implements OnInit, AfterViewInit {

  /** Popup Reference */
  public popupRef?: BsModalRef;
  /** Form Util */
  private formUtil: FormUtil;
  @Input() public label = 'Print'; // Print Button Label
  @Input() public compClick = true; // manual popup
  @Input() public enabled = true;

  @Input() public printComponent:any; // Print target Component
  @Input() public printParam: any;
  @Input() public title = 'Print'; // Print Popup Title
  @Input() public direction = 'vertical'; // vertical, horizontal
  @Input() public pblsYn = 'N';
  @Input() public autoClose = false;
  @Input() public publishAtPrint = false;

  @Input() public pblsNo = '';
  @Input() public rpdcId = ''; // reportId
  @Input() public dclrReffNo = '';
  @Input() public dataItem: any;
  
  @Output() published: EventEmitter<any> = new EventEmitter();

  constructor(
    private toastr: ToastrService, // Simple Message
    private localeService: CmmLocaleService,
    private modalService: BsModalService
  ) {
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  /**
   * Screen Initialize
   */
  ngOnInit() {
    
  }

  ngAfterViewInit() {
    if(StringUtil.isBlank(this.rpdcId) && this.printComponent){
      this.rpdcId = StringUtil.getScrnId(this.printComponent.name).toUpperCase();
    }
  }

  /**
   * print button click event
   */
  public click_popupPrint(){
    if(!this.compClick){
      return;
    }
    if(this.pblsYn === 'Y' && StringUtil.isBlank(this.dclrReffNo)){
      const msg = this.localeService.messageformat('msg.00563');
      this.formUtil.modalMessage('warning', msg, 'T_CFRM_RSLT');
    }else{
      this.popup_printComponent(this.printParam);
    }
  }

  /**
   * popup print component
   */
  public popup_printComponent(printParam:any){
    let modalCss = 'modal-print';
    if(printParam){
      printParam.pblsNo = this.pblsNo;
    }
    const initParam = {
      title: this.title,
      scrnId: StringUtil.getScrnId(this.printComponent.name).toUpperCase(),
      direction: this.direction, 
      printComponent : this.printComponent,
      pblsNo : this.pblsNo,
      pblsYn : this.pblsYn,
      rpdcId : this.rpdcId,
      dclrReffNo: this.dclrReffNo,
      printParam: printParam,
      autoClose: this.autoClose,
      publishAtPrint: this.publishAtPrint,
      dataItem: this.dataItem,
    };
    if(this.direction === 'horizontal'){
      modalCss = 'modal-horizontal-print';
    }
    // this.popupRef = this.modalService.show(CmmPrintPopupComponent, {class: modalCss, initialState: initParam});
    this.popupRef = this.modalService.show(CmmPrintPdfPopupComponent, {class: modalCss, initialState: initParam});

    if(this.publishAtPrint){
      this.popupRef.content.published.subscribe((pblsNo: string) => {
        if(StringUtil.isNotBlank(pblsNo)){
          // this.pblsNo = this.popupRef.content.outputParam;
          this.published.emit(pblsNo);
        }
      });
    }else{
      const subscription = this.modalService.onHidden.subscribe((reason: string) => {
        if(this.formUtil.checkClosePopup(this.popupRef)){
          const pblsNo = this.popupRef?.content.outputParam;
          if(StringUtil.isNotBlank(pblsNo)){
            this.pblsNo = this.popupRef?.content.outputParam;
            this.published.emit(pblsNo);
          }
          subscription.unsubscribe();
        }
      });
    }
  }

}
