import { Component, OnInit, ViewChild, ElementRef, Output, EventEmitter, AfterViewInit } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';

import { CmmCheckynComponent } from 'cmm-lib';
import { CmmFileMultiUploadComponent } from 'cmm-lib';
import { CmmFileService } from 'cmm-lib';
import { FileVo } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { StringUtil } from 'cmm-lib';
import { ComNtcMtrVo } from '../../model/com-ntc-mtr-vo';

@Component({
  selector: 'com-emrg-mtr-qpopup',
  templateUrl: './com-emrg-mtr-qpopup.component.html',
  styleUrls: ['./com-emrg-mtr-qpopup.component.css']
})
export class ComEmrgMtrQpopupComponent implements OnInit, AfterViewInit {

  public title = 'T_EMRG_NTC'; // 'T_IMPV_OPIN';
  public scrnId = '';
  private formUtil: FormUtil;
  /** inputParameter */
  public inputParam: any;
  /** outputParameter */
  public outputParam: any;
  public dataParameter:ComNtcMtrVo = new ComNtcMtrVo();
  public ntcVo:ComNtcMtrVo = new ComNtcMtrVo();
  
  public componentRef: any;
  public checkedStts = 'N';
  @Output() outputEvent = new EventEmitter<any>();

  @ViewChild('chk') chk!: CmmCheckynComponent;
  @ViewChild('fileuploader') uploader!: CmmFileMultiUploadComponent;

  constructor(
    private toastr: ToastrService, 
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmFileService: CmmFileService,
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

  /**
   * 첨부파일 조회
   */
  private selectFileInfo(){
    const fileList: Array<FileVo> = [];
    if ( StringUtil.isNotBlank(this.dataParameter.atchFileId)){
      this.cmmFileService.selectFilesEx(this.dataParameter.atchFileId).subscribe(res => {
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
    if(this.checkedStts === 'Y'){
      this.outputEvent.emit('CLOSE_' + this.dataParameter.ntcMtrSrno);
    }else{
      this.outputEvent.emit('CLOSE');
    }
  }
}
