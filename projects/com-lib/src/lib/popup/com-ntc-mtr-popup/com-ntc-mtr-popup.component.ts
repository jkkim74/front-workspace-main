import { Component, OnInit, AfterViewInit, OnDestroy, ViewChild, ElementRef } from '@angular/core';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';

import { StringUtil } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { FileVo } from 'cmm-lib';
import { CmmFileService } from 'cmm-lib';
import { CmmFileMultiUploadComponent } from 'cmm-lib';
import { ComNtcMtrVo } from '../../model/com-ntc-mtr-vo';

@Component({
  selector: 'com-ntc-mtr-popup',
  templateUrl: './com-ntc-mtr-popup.component.html',
  styleUrls: ['./com-ntc-mtr-popup.component.css']
})
export class ComNtcMtrPopupComponent implements OnInit, AfterViewInit, OnDestroy {
  public title = 'T_NTC'; 
  public scrnId = '';
  private formUtil: FormUtil;

  /** inputParameter */
  public inputParam: any;
  /** outputParameter */
  public outputParam: any;
  public ntcVo:ComNtcMtrVo = new ComNtcMtrVo();

  @ViewChild('fileuploader') uploader!: CmmFileMultiUploadComponent;

  constructor(
    public toastr: ToastrService,
    public localeService: CmmLocaleService,
    public modalService: BsModalService,
    public cmmFileService: CmmFileService,
    public bsModalRef: BsModalRef,
    public elRef: ElementRef
  ) {
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.scrnId = this.elRef.nativeElement.tagName.toUpperCase();
  }

  ngAfterViewInit(){
    this.selectFileInfo();
  }

  ngOnDestroy(){
    if(this.bsModalRef.content){
      this.bsModalRef.content.closePopup = this.scrnId;
    }
  }

  /**
   * 첨부파일 조회
   */
  private selectFileInfo(){
    const fileList: Array<FileVo> = [];
    if ( StringUtil.isNotBlank(this.ntcVo.atchFileId)){
      this.cmmFileService.selectFilesEx(this.ntcVo.atchFileId).subscribe(res => {
        const resItems = res.result;
        for (const item of resItems) {
          const fileVo = <FileVo>item;
          fileList.push(fileVo);
        }
        this.uploader.setDownloader(fileList);
      });
    }else {
      this.uploader.setDownloader(fileList);
    }
  }

  /**
   * 모달창을 닫는다.
   */
  public click_Close(event: any){
    this.bsModalRef.hide();
  }

}
