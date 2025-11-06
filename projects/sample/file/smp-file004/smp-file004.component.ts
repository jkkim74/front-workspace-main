import { AfterViewInit, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';

import { PageHeaderVo } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { CmmGatewayService } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { CmmFileSingleUploadComponent } from 'cmm-lib';
import { CmmOcrPopupComponent } from 'cmm-lib';

@Component({
  selector: 'smp-file004',
  templateUrl: './smp-file004.component.html',
  styleUrls: ['./smp-file004.component.css']
})
export class SmpFile004Component extends CmmBase implements OnInit, AfterViewInit {

  public pageHeader: PageHeaderVo = new PageHeaderVo();
  public formUtil: FormUtil;

  public tempAtchFileId = 'PDF20210000000034E';

  public popupRef?: BsModalRef;
  @ViewChild('fileUploader') uploader!: CmmFileSingleUploadComponent;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    public cmmGateway: CmmGatewayService,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.pageHeader.title = 'OCR Decode Popup';
    this.pageHeader.scrnId = this.scrnId;
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_Reset();
    });
  }

  public click_Reset(){
    this.uploader.setDownloader([]);
  }

  public click_Search(){
    
  }

  public click_ocrPopup(uploadedFilesObj) {
    this.tempAtchFileId = uploadedFilesObj.tempAtchFileId;
    const initParam = {
      subTitle: 'FileID: ' + this.tempAtchFileId,
      atchFileId: this.tempAtchFileId
    };
    this.popupRef = this.modalService.show(CmmOcrPopupComponent, {class: 'modal-lg', initialState: initParam});
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if(this.formUtil.checkClosePopup(this.popupRef)){
        subscription.unsubscribe();
      }
    });
  }

}
