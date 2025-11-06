import { Component, OnInit, AfterViewInit, ViewChild, ElementRef, Injector } from '@angular/core';
import { LocationStrategy } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';
import { NgxExtendedPdfViewerComponent, pdfDefaultOptions } from 'ngx-extended-pdf-viewer';

import { ArrayUtil } from '../../utils/ArrayUtil';
import { StringUtil } from '../../utils/StringUtil';
import { FormUtil } from '../../utils/FormUtil';
import { LocaleConstants } from '../../utils/LocaleConstants';
import { FileVo } from '../../model/FileVo';
import { CmmFileService } from '../../services/cmm-file.service';
import { CmmLocaleService } from '../../services/cmm-locale.service';
import { CmmSpinnerService } from '../../services/cmm-spinner.service';
import { CmmFileBaseComponent } from '../cmm-file-base/cmm-file-base';
import { CookieService } from 'ngx-cookie-service';

/**
 * Composant Help popup
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'cmm-help-popup',
  templateUrl: './cmm-help-popup.component.html',
  styleUrls: ['./cmm-help-popup.component.css']
})
export class CmmHelpPopupComponent extends CmmFileBaseComponent implements OnInit, AfterViewInit {
  public scrnId = 'help pdf';
  public formUtil: FormUtil;
  /** inputParameter */
  public inputParam: any;
  /** outputParameter */
  public outputParam: any;

  /** PDF source path */
  public pdfSrc:any;
  /** PDF file load */
  public isLoad = false;
  public loadStat = 'Ready';
  public fileVo = new FileVo();

  @ViewChild('pdfViewer') pdfViewer?: NgxExtendedPdfViewerComponent;

  constructor(
    public override http: HttpClient,
    public override elRef: ElementRef,
    public override injector: Injector,
    public override spinner: CmmSpinnerService,
    public override location: LocationStrategy,
    public override cookieService: CookieService,
    public bsModalRef: BsModalRef,
    public toastr: ToastrService,
    public localeService: CmmLocaleService,
    public modalService: BsModalService,
    public cmmFileService: CmmFileService
  ) {
    super(http, elRef, injector, spinner, location, cookieService);
    // pdfDefaultOptions.assetsFolder = LocaleConstants.contextRoot + '/angular/bleeding-edge';
    pdfDefaultOptions.assetsFolder = 'bleeding-edge';
    this.formUtil = new FormUtil(this.toastr, this.localeService, this.modalService);
  }

  override ngOnInit() {
    this.title = 'Help popup';
    this.selectFileInfo(this.scrnId);
    this.fileLoaded.subscribe((file)=>{
      this.event_fileLoaded(file);
    });
  }

  override ngAfterViewInit() {

  }

  /**
   * 첨부파일 조회
   */
  private selectFileInfo(scrnId: string){
    if(StringUtil.isNotBlank(scrnId)){
      this.loadStat = this.localeService.messageformat('msg.01643'); // Waiting
      const sysScrnId = 'UI-' + scrnId;
      this.cmmFileService.selectManlFile(sysScrnId).subscribe(res => {
        const resItems = res.result;
        if(ArrayUtil.isNotEmpty(resItems)){
          this.loadStat = this.localeService.messageformat('msg.01644'); // Loading
          const item = resItems[0];
          this.fileVo = <FileVo>item;
          this.itemReturn(this.fileVo);
        }else{
          this.isLoad = false;
          this.loadStat = this.localeService.messageformat('msg.00141'); // Fine not found
        }
      });
    }
  }

  public event_fileLoaded(file){
    this.pdfSrc = file;
    this.isLoad = true;
  }

  /**
   * close PDF popup
   */
  public click_Close(event: MouseEvent){
    this.bsModalRef.hide();
  }

}
