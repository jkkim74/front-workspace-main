import { Component, OnInit, AfterViewInit, OnDestroy, Output, EventEmitter, ElementRef, ViewChild } from '@angular/core';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';

import { FormUtil } from '../../utils/FormUtil';
import { LocaleConstants } from '../../utils/LocaleConstants';
import { CmmFileService } from '../../services/cmm-file.service';
import { CmmLocaleService } from '../../services/cmm-locale.service';
import { CustomEvent } from '../../image-viewer/image-viewer-config.model';

/**
 * Image Preview Popup
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'cmm-image-popup',
  templateUrl: './cmm-image-popup.component.html',
  styleUrls: ['./cmm-image-popup.component.css']
})
export class CmmImagePopupComponent implements OnInit, AfterViewInit, OnDestroy {
  /** Popup Title */
  public title = 'Image Preview';
  /** Popup Title - screen ID */
  public scrnId = '';
  public subTitle = '';
  /** Form Util */
  public formUtil: FormUtil;
  /** inputParameter */
  public inputParam: any;
  /** outputParameter */
  public outputParam: any;

  public contentHeight = '400px';
  public popupHeight = '400px';

  public fileObj: any;
  public imgLoaded = false;
  public imgArr: Array<any> = [];
  public imgSrc: any;
  public imgUrl = '';
  
  @Output() outputEvent = new EventEmitter<any>();

  public viewConfig = {
    btnClass: 'default', // The CSS class(es) that will apply to the buttons
    zoomFactor: 0.1, // The amount that the scale will be increased by
    containerBackgroundColor: '#e4dede', // The color to use for the background. This can provided in hex, or rgb(a).
    primaryColor: '', // Color to use for all buttons image.
    wheelZoom: true, // If true, the mouse wheel can be used to zoom in
    allowFullscreen: true, // If true, the fullscreen button will be shown, allowing the user to enter fullscreen mode
    allowKeyboardNavigation: false, // If true, the left / right arrow keys can be used for navigation
    btnIcons: { // The icon classes that will apply to the buttons. By default, font-awesome is used.
      zoomIn: 'fa fa-plus',
      zoomOut: 'fa fa-minus',
      rotateClockwise: 'fa fa-repeat',
      rotateCounterClockwise: 'fa fa-undo',
      next: 'fa fa-arrow-right',
      prev: 'fa fa-arrow-left',
      fullscreen: 'fa fa-arrows-alt',
    },
    btnShow: {
      zoomIn: true,
      zoomOut: true,
      rotateClockwise: true,
      rotateCounterClockwise: true,
      next: false,
      prev: false,
      fullscreen: true
    }
  };

  constructor(
    public bsModalRef: BsModalRef,
    public toastr: ToastrService,
    public localeService: CmmLocaleService,
    public modalService: BsModalService,
    public cmmFileService: CmmFileService,
    public elRef: ElementRef
  ) {
    this.formUtil = new FormUtil(this.toastr, this.localeService, this.modalService);
  }

  ngOnInit() {
    this.scrnId = this.elRef.nativeElement.tagName.toUpperCase();
    
    this.imageLoad();
  }

  ngAfterViewInit() {
    this.contentHeight = (window.innerHeight - 150)+'px';
  }

  ngOnDestroy(){
    this.bsModalRef.content.closePopup = this.scrnId;
  }

  public imageLoad(){
    if(this.fileObj.atchFileId){ // 첨부파일 조회의 경우
      this.fileLoad(this.fileObj.atchFileId, this.fileObj.atchFileSrno);
    }else{ // 임시파일 조회의 경우
      this.imgUrl = `/cmm/tempImgView.do?tempAtchFileId=${this.fileObj.tempAtchFileId}`;
      this.imgArr.push(LocaleConstants.contextRoot + this.imgUrl);
      this.imgLoaded = true;
    }
  }

  public fileLoad(atchFileId: string, atchFileSrno: string){
    this.cmmFileService.imgView(atchFileId, atchFileSrno).subscribe((resp: any) => {
      const file: File = resp;
      const mimeType = file.type;
      console.log('mimeType' + mimeType);
      if (mimeType.match(/image\/*/) == null) {
        console.log('Only images are supported.');
        return;
      }

      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (event) => { 
        this.imgSrc = reader.result;
        console.log(this.imgSrc);
        this.imgArr.push(this.imgSrc);
        this.imgLoaded = true;
      }
    });
  }

  public handleEvent(event: CustomEvent) {
    console.log(`${event.name} has been click on img ${event.imageIndex + 1}`);

    switch (event.name) {
      case 'print':
        console.log('run print logic');
        break;
    }
  }

  /**
   * fermer modal
   */
  public click_Close(event: MouseEvent){
    this.bsModalRef.hide();
  }

}
