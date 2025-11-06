import { Component, OnInit, ElementRef, Injector } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { CmmFileUploader } from '../cmm-file-uploader/cmm-file-uploader';
import { CmmSpinnerService } from '../../services/cmm-spinner.service';
import { LocationStrategy } from '@angular/common';
import { CmmFileBaseComponent } from '../cmm-file-base/cmm-file-base';
import { ArrayUtil } from '../../utils/ArrayUtil';
import { LocalStorageUtil } from '../../utils/LocalStorageUtil';
import { CookieService } from 'ngx-cookie-service';
import { CmmFileBaseComponentArp } from '../cmm-file-base-arp/cmm-file-base-arp';

/**
 * CmmFileMultiUpload
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'cmm-file-multiupload-arp',
  templateUrl: './cmm-file-multiupload-arp.component.html',
  styleUrls: ['./cmm-file-multiupload-arp.component.css'],
  providers: [HttpClient]
})
export class CmmFileMultiUploadArpComponent extends CmmFileBaseComponentArp implements OnInit {

  constructor(
    public override http: HttpClient,
    public override elRef: ElementRef,
    public override injector: Injector,
    public override spinner: CmmSpinnerService,
    public override location: LocationStrategy,
    public override cookieService: CookieService
  ){
    super(http, elRef, injector, spinner, location, cookieService);
  }

  override ngOnInit() {
    super.ngOnInit();
    // console.log('===docType====' + JSON.stringify(this.docType));
    this.uploader = new CmmFileUploader(this.uploaderOptions, false);

    this.uploader.evtSuccessItem.subscribe(e => {
      this.doEvtSuccessItem(e.response);
    });

    this.uploader.evtErrorItem.subscribe(e => {
      this.doEvtErrorItem(e);
    });

    // this.uploader.evtRemoveItem.subscribe(e => {
    //   this.doEvtRemoveItem(e);
    // });

    const dicesToken = this.cookieService.get('ARP-Token');
    const refreshToken = this.cookieService.get('ARP-Refresh-Token');

    this.uploader.options.headers = [
      { name: 'X-Cupia-Api-Token', value : 'angular-http-transfer' },
      { name: 'X-Requested-With', value : 'XMLHttpRequest' },
      { name: 'ARP-Token', value: dicesToken? dicesToken : '-'},
      { name: 'ARP-Refresh-Token', value: refreshToken? refreshToken : '-'},
    ];
  }

  public getAtchFileId(){
    if(ArrayUtil.isEmpty(this.uploadedFilesObj)){
      return '';
    }else{
      return this.uploadedFilesObj[0].tempAtchFileId;
    }
  }

  /**
   * 파일이 없는 상태인지 체크
   */
  public isEmpty(): boolean{
    // downloader: 기존 등록한 파일
    // uploadedFilesObj: 새로 등록할 파일
    if(ArrayUtil.isEmpty(this.downloader)){
      if(ArrayUtil.isEmpty(this.uploadedFilesObj)){
        return true;
      }else{
        const newFies = this.uploadedFilesObj.filter(item => item.flag !== 'D'); // 삭제건이 아닌 파일 추출
        if(ArrayUtil.isEmpty(newFies)){ // 등록파일이 없는 경우
          return true;
        }
      }
    }
    return false;
  }

}
