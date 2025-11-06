import { Component, OnInit, Input, Output, EventEmitter, ElementRef, Injector, ViewChild } from '@angular/core';
import { LocationStrategy } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import remove from 'lodash/remove';

import { CmmFileUploader } from '../cmm-file-uploader/cmm-file-uploader';
import { CmmSpinnerService } from '../../services/cmm-spinner.service';
import { CmmFileBaseComponent } from '../cmm-file-base/cmm-file-base';
import { ArrayUtil } from '../../utils/ArrayUtil';
import { LocalStorageUtil } from '../../utils/LocalStorageUtil';
import { CookieService } from 'ngx-cookie-service';
import { CmmFileBaseComponentArp } from '../cmm-file-base-arp/cmm-file-base-arp';

/**
 * CmmFileUpload
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'cmm-file-singleupload-arp',
  templateUrl: './cmm-file-singleupload-arp.component.html',
  styleUrls: ['./cmm-file-singleupload-arp.component.css'],
  providers: [HttpClient]
})
export class CmmFileSingleUploadArpComponent extends CmmFileBaseComponentArp implements OnInit {
  @ViewChild('inputFile') public inputFile?: ElementRef;
  @Input() public width = '200px';
  @Input() public addButton = '';
  @Input() public triggerEvents?: EventEmitter<any>;
  @Output() public addClick = new EventEmitter<any>();
  @Output() public delClick = new EventEmitter<any>();

  constructor(
    public override http: HttpClient,
    public override elRef: ElementRef,
    public override injector: Injector,
    public override spinner: CmmSpinnerService,
    public override location: LocationStrategy,
    public override cookieService: CookieService
  ) {
    super(http, elRef, injector, spinner, location, cookieService);
  }

  override ngOnInit() {
    super.ngOnInit();
    this.uploader = new CmmFileUploader(this.uploaderOptions, true);

    this.uploader.evtBeforeUploadItem.subscribe(() => {
      this.doBeforeUploadItem();
    });

    this.uploader.evtErrorItem.subscribe(e => {
      this.doEvtErrorItem(e);
    });

    this.uploader.evtRemoveItem.subscribe(e => {
      this.doEvtRemoveItem(e);
    });

    this.uploader.evtSuccessItem.subscribe(e => {
      this.doEvtSuccessItem(e.response);
    });

    const dicesToken = this.cookieService.get('ARP-Token');
    const refreshToken = this.cookieService.get('ARP-Refresh-Token');

    this.uploader.options.headers = [
      { name: 'X-Cupia-Api-Token', value: 'angular-http-transfer' },
      { name: 'X-Requested-With', value: 'XMLHttpRequest' },
      { name: 'ARP-Token', value: dicesToken ? dicesToken : '-' },
      { name: 'ARP-Refresh-Token', value: refreshToken ? refreshToken : '-' },
    ];

    if (this.triggerEvents) {
      this.triggerEvents.subscribe(e => {
        if (e === 'openBrowser') {
          this.inputFile?.nativeElement.click();
        }
      });
    }
  }

  public delTest() {
    console.log('removed?');
    this.delClick.emit({ type: 'removed' });
    return;
  }

  public doBeforeUploadItem() {
    this.downloader.forEach(e => this.deleteDownItem(e));
  }

  public override doEvtSuccessItem(resInfo: any) {
    // console.log('==doEvtSuccessItem==');
    const progressDivs = this.elRef.nativeElement.querySelectorAll('.progress');
    progressDivs.forEach(e => e.style.display = 'none');
    const cc = JSON.parse(resInfo);
    const tempAtchFileId = cc.result.tempAtchFileId;
    if (this._uploadedFilesObj.length > 0) {
      if (this._uploadedFilesObj[0].flag === 'D') {
        if (this._uploadedFilesObj.length > 1) {
          this._uploadedFilesObj.pop();
        }
      } else {
        this._uploadedFilesObj = [];
      }
    }
    this._uploadedFilesObj.push({ 'tempAtchFileId': tempAtchFileId, 'flag': 'C' });
    this.downloader.forEach(e => this.deleteDownItem(e));
    this.fileChanged.emit({ type: 'uploaded', uploadedFilesObj: this._uploadedFilesObj });
  }

  public override doEvtRemoveItem(resInfo) {
    const progressDivs = this.elRef.nativeElement.querySelectorAll('.progress');
    progressDivs.forEach(e => e.style.display = 'block');
    console.log('resInfo='+resInfo);
    remove(this._uploadedFilesObj, n => resInfo.tempAtchFileId === n.tempAtchFileId);
    this.fileChanged.emit({ type: 'removed', uploadedFilesObj: this._uploadedFilesObj });
    if (this.inputFile) {
      console.log('this.inputFile.nativeElement.value.length='+this.inputFile.nativeElement.value.length);
      if (this.inputFile.nativeElement.value.length > 0) {
        this.inputFile.nativeElement.value = '';
      }
    }
  }

  public click_addButton() {
    if (this.downloader.length > 0) { // 첨부파일이 로딩된 경우
      this.addClick.emit(this.downloader[0]);
    } else if (this.uploadedFilesObj.length > 0) { // 임시파일이 로딩된 경우
      if (this.uploadedFilesObj[0].flag !== 'D') {
        this.addClick.emit(this.uploadedFilesObj[0]);
      } else if (this.uploadedFilesObj.length > 1) {
        this.addClick.emit(this.uploadedFilesObj[1]);
      } else {
        return;
      }
    } else {
      return;
    }
  }

  public getAtchFileId() {
    if (ArrayUtil.isEmpty(this.uploadedFilesObj)) {
      return '';
    } else {
      return this.uploadedFilesObj[0].tempAtchFileId;
    }
  }

  /**
   * 파일이 없는 상태인지 체크
   */
  public isEmpty(): boolean {
    // downloader: 기존 등록한 파일
    // uploadedFilesObj: 새로 등록할 파일
    if (ArrayUtil.isEmpty(this.downloader)) {
      if (ArrayUtil.isEmpty(this.uploadedFilesObj)) {
        return true;
      } else {
        const newFies = this.uploadedFilesObj.filter(item => item.flag !== 'D'); // 삭제건이 아닌 파일 추출
        if (ArrayUtil.isEmpty(newFies)) { // 등록파일이 없는 경우
          return true;
        }
      }
    }
    return false;
  }
}
