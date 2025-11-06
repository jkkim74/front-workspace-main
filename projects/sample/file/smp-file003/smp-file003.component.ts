import { AfterViewInit, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';

import { FormUtil } from 'cmm-lib';
import { FileVo } from 'cmm-lib';
import { PageHeaderVo } from 'cmm-lib';
import { CmmFileService } from 'cmm-lib';
import { CmmFileSingleUploadComponent } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { CmmImagePopupComponent } from 'cmm-lib';

@Component({
  selector: 'smp-file003',
  templateUrl: './smp-file003.component.html',
  styleUrls: ['./smp-file003.component.css']
})
export class SmpFile003Component extends CmmBase implements OnInit, AfterViewInit {

  public pageHeader: PageHeaderVo = new PageHeaderVo();
  public formUtil: FormUtil;

  public tempAtchFileId = '';
  public imgSrc: any;
  public allowedFileTypes: Array<string> = ['png', 'jpg', 'jpeg'];

  public popupRef?: BsModalRef;
  @ViewChild('fileUploader') uploader!: CmmFileSingleUploadComponent;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    public  cmmFileService: CmmFileService,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.pageHeader.title = 'Image Preview Popup';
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
    this.selectFileInfo('POT20230000000218');
  }

  private selectFileInfo(atchFileId: string) {
    const fileList: Array<any> = [];
    if (atchFileId !== '') {
      this.cmmFileService.selectFiles(atchFileId).subscribe(res => {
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

  public click_previewPopup(filesObj:any) {
    const initParam = {
      subTitle: 'Test Image',
      fileObj: filesObj,
      // popupHeight: '400px'
    };
    this.popupRef = this.modalService.show(CmmImagePopupComponent, {class: 'modal-md', initialState: initParam});
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if(this.formUtil.checkClosePopup(this.popupRef)){
        subscription.unsubscribe();
      }
    });
  }

  public click_getPosPopup() {
    
  }

}
