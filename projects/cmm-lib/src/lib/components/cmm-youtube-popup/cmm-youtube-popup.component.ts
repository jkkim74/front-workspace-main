import { Component, OnInit, AfterViewInit, OnDestroy, Output, EventEmitter, ElementRef } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';

import { FormUtil } from '../../utils/FormUtil';
import { CmmLocaleService } from '../../services/cmm-locale.service';

/**
 * Youtube Popup
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'cmm-youtube-popup',
  templateUrl: './cmm-youtube-popup.component.html',
  styleUrls: ['./cmm-youtube-popup.component.css']
})
export class CmmYoutubePopupComponent implements OnInit, AfterViewInit, OnDestroy {
  /** Popup Title */
  public title = 'Youtube';
  /** Popup Title - screen ID */
  public scrnId = '';
  public subTitle = '';
  /** Form Util */
  public formUtil: FormUtil;
  /** inputParameter */
  public inputParam: any;
  /** outputParameter */
  public outputParam: any;

  public contentHeight = '300px';

  public apiLoaded = false;
  public zoom = 15;

  public videoId = '';
  public suggestedQuality: YT.SuggestedVideoQuality = 'highres'; // default, small, medium, large, hd720, hd1080, highres
  public startSeconds = 0;
  public endSeconds = 100000;
  public videoSize = 'Default';
  public videoHeight = 300;
  public videoWidth = 600;
  
  @Output() outputEvent = new EventEmitter<any>();

  constructor(
    public httpClient: HttpClient,
    public bsModalRef: BsModalRef,
    public toastr: ToastrService,
    public localeService: CmmLocaleService,
    public modalService: BsModalService,
    public elRef: ElementRef
  ) {
    this.formUtil = new FormUtil(this.toastr, this.localeService, this.modalService);
    
  }

  ngOnInit() {
    this.scrnId = this.elRef.nativeElement.tagName.toUpperCase();
    if(this.videoSize === 'Large'){
      this.videoHeight = 450;
      this.videoWidth = 900;
    }

    if (!this.apiLoaded) {
      // This code loads the IFrame Player API code asynchronously, according to the instructions at
      // https://developers.google.com/youtube/iframe_api_reference#Getting_Started
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      document.body.appendChild(tag);
      this.apiLoaded = true;
    }
  }

  ngAfterViewInit() {
    this.contentHeight = (window.innerHeight - 150)+'px';
    
  }

  ngOnDestroy(){
    this.bsModalRef.content.closePopup = this.scrnId;
  }

  /**
   * fermer modal
   */
  public click_Close(event: any){
    this.bsModalRef.hide();
  }

}
