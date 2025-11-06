import { Component, OnInit, AfterViewInit, ViewChild, ElementRef, Injector } from '@angular/core';
import { LocationStrategy } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';
import { NgxExtendedPdfViewerComponent, pdfDefaultOptions } from 'ngx-extended-pdf-viewer';

import { FileVo } from '../../model/FileVo';
import { FormUtil } from '../../utils/FormUtil';
import { StringUtil } from '../../utils/StringUtil';
import { LocaleConstants } from '../../utils/LocaleConstants';
import { CmmFileService } from '../../services/cmm-file.service';
import { CmmLocaleService } from '../../services/cmm-locale.service';
import { CmmSpinnerService } from '../../services/cmm-spinner.service';
import { CmmFileBaseComponent } from '../cmm-file-base/cmm-file-base';
import { CmmPrtmPblsVo } from '../../model/cmm-prtm-pbls-vo';
import { CmmPrintService } from '../../services/cmm-print.service';
import { CookieService } from 'ngx-cookie-service';

/**
 * Composant PDF popup
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'cmm-pdf-popup',
  templateUrl: './cmm-pdf-popup.component.html',
  styleUrls: ['./cmm-pdf-popup.component.css']
})
export class CmmPdfPopupComponent extends CmmFileBaseComponent implements OnInit, AfterViewInit {

  // public title = 'PDF popup';
  public scrnId = '';
  public formUtil: FormUtil;

  public pdfSrc:any;
  public isLoad = false;
  public loadStat = 'Ready';
  public fileVo = new FileVo();
  public pdfFileId = '';
  public pblsNo = '';
  public viewHeight = '100%';
  public zoom = 'auto'; // 'auto', 'page-actual', 'page-fit', 'page-width', or '50' (or any other percentage)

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
    public cmmFileService: CmmFileService,
    public cmmPrintService: CmmPrintService
  ) {
    super(http, elRef, injector, spinner, location, cookieService);
    // pdfDefaultOptions.assetsFolder = LocaleConstants.contextRoot+'/angular/bleeding-edge';
    pdfDefaultOptions.assetsFolder = 'bleeding-edge';
    this.formUtil = new FormUtil(this.toastr, this.localeService, this.modalService);
  }

  override ngOnInit() {
    this.title = 'PDF popup';
    this.scrnId = this.elRef.nativeElement.tagName.toUpperCase();

    if(LocaleConstants.contextRoot === '/ept'){
      this.viewHeight = '75%'; // pdfView의 높이가 늘어나는 이유를 못찾음. ipt와의 css차이로 추측됨
    }else{
      this.viewHeight = '100%';
    }
    
    if(this.pdfSrc){
      // PDF file binary가 매핑된 경우
      console.log('pdf-popup', this.pdfSrc);
    }else if(StringUtil.isNotBlank(this.pblsNo)){ // 발행번호가 있는 경우
      this.viewPublish(this.pblsNo);  
    }else{ // 발행번호가 없는 경우, 파일ID로 조회
      this.viewFile(this.pdfFileId);
    }
    this.fileLoaded.subscribe((file)=>{
      this.event_fileLoaded(file);
    });
    
    // this.pdfSrc = URL.createObjectURL(this.pdfSrc);
    this.isLoad = true;
  }

  override ngAfterViewInit() {
    
  }

  /**
   * 첨부파일 조회
   */
  private viewFile(atchFileId: string){
    const fileList: Array<FileVo> = [];
    if (StringUtil.isNotEmpty(atchFileId)) {
      this.cmmFileService.selectFilesEx(atchFileId).subscribe(res => {
        const resItems = res.result;
        for (const item of resItems) {
          const fileVo = <FileVo>item;
          fileList.push(fileVo);
        }
        this.itemReturn(fileList[0]);
      });
    }
  }

  /**
   * 발행번호 조회
   */
  private viewPublish(pblsNo: string){
    const searchVo: CmmPrtmPblsVo = new CmmPrtmPblsVo();
    searchVo.pblsNo = pblsNo;
    this.cmmPrintService.selectPrtmPbls(searchVo).subscribe((res)=>{
      const resultVo = res.resultVo as CmmPrtmPblsVo;
      this.viewFile(resultVo.pblsCn); // 발행번호내역에 pdfFileId 저장됨
    });
  }

  public event_fileLoaded(file){
    this.pdfSrc = file;
    this.isLoad = true;
  }

  public event_pagesLoaded(event){
    this.elRef.nativeElement.querySelector('.zoom').style = 'height: 700px';
  }

  /**
   * close PDF popup
   */
  public click_Close(event: MouseEvent){
    this.bsModalRef.hide();
  }

}
