import { Component, OnInit, AfterViewInit, OnDestroy, ViewChild, ElementRef, Injector, ViewContainerRef } from '@angular/core';
import { EventEmitter, Input, Output } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { LocationStrategy } from '@angular/common';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';
import { NgxExtendedPdfViewerComponent, pdfDefaultOptions } from 'ngx-extended-pdf-viewer';
// import html2pdf from 'html2pdf.js';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

import { FileVo } from '../../model/FileVo';
import { StringUtil } from '../../utils/StringUtil';
import { FormUtil } from '../../utils/FormUtil';
import { CmmLocaleService } from '../../services/cmm-locale.service';
import { CmmPrintService } from '../../services/cmm-print.service';
import { CmmPrtmPblsVo } from '../../model/cmm-prtm-pbls-vo';
import { CmmPrintBase } from '../../components/cmm-print-base/cmm-print-base.component';
import { CmmLoadingSpinnerComponent } from '../../components/cmm-loading-spinner/cmm-loading-spinner.component';

import { LocaleConstants } from '../../utils/LocaleConstants';
import { CmmFileUploader } from '../cmm-file-uploader/cmm-file-uploader';
import { CmmFileService } from '../../services/cmm-file.service';
import { CmmFileBaseComponent } from '../cmm-file-base/cmm-file-base';
import { CmmSpinnerService } from '../../services/cmm-spinner.service';
import { FileUploaderOptions } from 'ng2-file-upload';
import { CookieService } from 'ngx-cookie-service';

declare var html2pdf: any;
/**
 * Composant Print popup
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'cmm-print-pdf-popup',
  templateUrl: './cmm-print-pdf-popup.component.html',
  styleUrls: ['./cmm-print-pdf-popup.component.css']
})
export class CmmPrintPdfPopupComponent extends CmmFileBaseComponent implements OnInit, AfterViewInit, OnDestroy {

  // public title = 'Print';
  public scrnId = 'sample print';
  public formUtil: FormUtil;
  
  public printComponent:any;
  public printParam: any;
  public pblsYn = 'N'; // 신규발행 여부
  public publishAtPrint = false; // 인쇄완료시 발행번호를 인쇄요청화면으로 전달할지 여부
  public autoClose = true; // 인쇄완료시 팝업닫기 여부  
  
  public pblsNo = ''; // publish Number
  public rpdcId = ''; // reportId = scrnId
  public dclrReffNo = ''; // 참조번호: 인쇄데이터의 업무상 키값
  
  @Output() published: EventEmitter<any> = new EventEmitter();
  
  /* PDF Print */
  public printRef: any;
  public pdfSrc: Blob = new Blob(['PDF'], {type: 'application/pdf'});
  public pdfFile?: File;
  public isLoad = false;
  public loadStat = 'Ready';
  public fileVo = new FileVo();
  public pdfFileId = '';
  public viewHeight = '100%';
  public zoom = 'auto'; // 'auto', 'page-actual', 'page-fit', 'page-width', or '50' (or any other percentage)
  public direction = 'vertical'; // vertical, horizontal

  @ViewChild('pdfViewer') pdfViewer?: NgxExtendedPdfViewerComponent;
  @ViewChild('htmlEle') htmlEle?: ElementRef;
  @ViewChild('spinnerLoader', {read: ViewContainerRef}) spinnerLoader?: ViewContainerRef;
  @ViewChild('printLoader', {read: ViewContainerRef}) printLoader?: ViewContainerRef;

  constructor(
    public override http: HttpClient,
    public override elRef: ElementRef,
    public override injector: Injector,
    public override spinner: CmmSpinnerService,
    public override location: LocationStrategy,
    public override cookieService: CookieService,
    public toastr: ToastrService,
    public localeService: CmmLocaleService,
    public modalService: BsModalService,
    public bsModalRef: BsModalRef,
    public cmmPrintService: CmmPrintService,
    public cmmFileService: CmmFileService
  ) {
    super(http, elRef, injector, spinner, location, cookieService);
    pdfDefaultOptions.assetsFolder = 'bleeding-edge';
    this.formUtil = new FormUtil(this.toastr, this.localeService, this.modalService);
  }

  override ngOnInit() {
    this.title = 'Print';
    if(LocaleConstants.contextRoot === '/ept'){
      this.viewHeight = '75%'; // pdfView의 높이가 늘어나는 이유를 못찾음. ipt와의 css차이로 추측됨
    }else{
      this.viewHeight = '100%';
    }

    // this.fileLoaded.subscribe((file)=>{
    //   this.event_fileLoaded(file);
    // });
  }

  override ngAfterViewInit() {
    this.loadSpinner();
    this.loadComponent();
  }

  ngOnDestroy(){
    this.bsModalRef.content.closePopup = this.scrnId;
  }

  public loadSpinner() {
    this.spinnerLoader?.clear();
    this.spinnerLoader?.createComponent(CmmLoadingSpinnerComponent);
    setTimeout(()=>{
      this.spinner.start();
    }, 100);
  }

  public loadComponent() {
    this.printLoader?.clear();
    this.printRef = this.printLoader?.createComponent(this.printComponent).instance;

    if(StringUtil.isBlank(this.pblsNo) || ! this.pblsNo.startsWith('COM')){
      this.pblsNo = '';
    }

    
    if(this.pblsYn === 'N' && StringUtil.isNotBlank(this.pblsNo)){ // publish number exist
      this.viewPublish(this.pblsNo);
      (<CmmPrintBase>this.printRef).printParam = {};
      (<CmmPrintBase>this.printRef).loadYn = true;
    }else{
      (<CmmPrintBase>this.printRef).printParam = this.printParam;
      
      // 발행번호가 발급된 경우, 인쇄물 컴포넌트에 발행번호를 보내 QR코드를 생성
      if(StringUtil.isNotBlank(this.pblsNo)){
        (<CmmPrintBase>this.printRef).published(this.pblsNo);
      }

      this.printRef.outputEvent.subscribe((event: any)=>{
        if(event === 'LOADED'){
          setTimeout(()=>{
            // this.html2Pdf(this.htmlEle?.nativeElement);
            this.html2Canvas(this.htmlEle?.nativeElement);
          }, 1000);
        }
      });
    }
  }

  public event_pagesLoaded(event: any){
    this.elRef.nativeElement.querySelector('.zoom').style = 'height: 700px';
  }

  public async event_beforePrint(event: any, viewer: any) {
    // before print
  }

  /**
   * 인쇄 완료 후 발행건인 경우, 발행정보 등록 및 PDF파일 서버 업로드
   */
  public async event_afterPrint(event: any, viewer: any) {
    this.spinner.start();
    if (this.pblsYn === 'Y') {
      this.spinner.stop();
      // this.fileUpload();
    }else{
      if(this.publishAtPrint){
        if(StringUtil.isNotBlank(this.pblsNo)){
          this.published.emit(this.pblsNo);
        }else{
          this.published.emit('printClose');
        }
      }
      this.spinner.stop();

      if(this.autoClose){
        this.click_Close();
      }
    }
  }

  /**
   * fermer modal
   */
  public click_Close(event?: any){
    if(StringUtil.isNotBlank(this.pblsNo)){
      this.bsModalRef.content.outputParam = this.pblsNo;
    }else{
      this.bsModalRef.content.outputParam = 'printClose';
    }
    this.bsModalRef.hide();
  }

  public async html2Pdf(htmlData: HTMLElement): Promise<void> {
    console.log(10 + '_' + new Date());
    const direction = this.direction === 'horizontal' ? 'l' : 'p';
    console.log(11 + '_' + new Date());
    const opt = {
      margin:       [5, 10, 5, 10], // [top, left, bottom, right]
      // filename:     'output.pdf',
      image:        { type: 'jpeg', quality: 1 },
      html2canvas:  { scale: 4, letterRendering: true, useCORS: true, scrollY:0 },
      jsPDF:        { orientation: direction, unit: 'mm', format: 'a4', compress: true }
    };
    console.log(12 + '_' + new Date());
    this.pdfSrc = await html2pdf().set(opt).from(htmlData).toPdf().output('blob');
    // this.pdfFile = new File([this.pdfSrc!], this.pblsNo+'.pdf', { type: "application/pdf" });
    console.log(13 + '_' + new Date());
    this.isLoad = true;

    console.log(14 + '_' + new Date());
    this.spinner.stop();
    console.log(15 + '_' + new Date());
  }

  public async html2Canvas(htmlData: HTMLElement): Promise<void> {
    console.log(1 + '_' + new Date());
    const direction = this.direction==='horizontal'? 'l':'p';
    html2canvas(htmlData, { scale: 4 }).then(canvas => {
      console.log(20 + '_' + new Date());
      const pageHeight = 290;
      let fileWidth = 190;
      let fileHeight = canvas.height * fileWidth / canvas.width;
      let heightLeft = fileHeight;

      console.log(2 + '_' + new Date());
      const FILEURI = canvas.toDataURL('image/png')
      console.log(2_1 + '_' + new Date());
      let PDF = new jsPDF(direction, 'mm', 'a4');
      console.log(2_2 + '_' + new Date());
      let position = 5;
      PDF.addImage(FILEURI, 'PNG', 10, position, fileWidth, fileHeight, '', 'FAST');
      heightLeft -= pageHeight;
      console.log(2_3 + '_' + new Date());

      console.log(3 + '_' + new Date());
      while (heightLeft >= 0) {
        position = heightLeft - fileHeight;
        PDF.addPage();
        PDF.addImage(FILEURI, 'PNG', 10, position, fileWidth, fileHeight, '', 'FAST');
        heightLeft -= pageHeight;
      }

      console.log(4 + '_' + new Date());
      // PDF.save('angular-demo.pdf'); // PDF Download
      this.pdfSrc = PDF.output('blob');
      this.pdfFile = new File([this.pdfSrc], this.pblsNo+'.pdf', { type: "application/pdf" });
      this.isLoad = true;

      console.log(5 + '_' + new Date());
      this.spinner.stop();
    });    
  }

  /** fileUpload */
  public fileUpload(){
    let uploaderOptions:FileUploaderOptions = {url:''};
    uploaderOptions['url'] = LocaleConstants.contextRoot+'/cmm/insertFiles_ex.do' + '?bsopClsfCd=PDF'; // 비로그인 공개영역으로 파일등록
    
    const fileVo = new FileVo();
    fileVo.srbkFileNm = this.pdfFile!.name;
    fileVo.fileSize = this.pdfFile!.size;

    let uploader = new CmmFileUploader(uploaderOptions, true);
    uploader.options.headers = [
      { name: 'X-Cupia-Api-Token', value : 'angular-http-transfer' },
      { name: 'X-Requested-With', value : 'XMLHttpRequest' },
    ];
    uploader.options.additionalParameter = { 'FileVo': JSON.stringify(fileVo) };
    uploader.addToQueue([this.pdfFile!], uploaderOptions);
    uploader.uploadAll();
    uploader.evtSuccessItem.subscribe((response)=>{
      const res = JSON.parse(response.response);
      this.pdfFileId = res.result.atchFileId;
      this.insertPublishNo(this.pdfFileId);
    });
  }

  /** 발행번호 저장 */
  public insertPublishNo(pdfFileId: string){
    const cmmPrtmPblsVo: CmmPrtmPblsVo = new CmmPrtmPblsVo();
    cmmPrtmPblsVo.pblsNo = this.pblsNo;
    cmmPrtmPblsVo.rpdcId = this.scrnId;
    cmmPrtmPblsVo.dclrReffNo = this.dclrReffNo;
    cmmPrtmPblsVo.pblsCn = pdfFileId;
    this.cmmPrintService.insertPrtmPbls(cmmPrtmPblsVo).subscribe((resHtml)=>{
      this.pblsYn = 'N'; // !==발행된 건은 인쇄시 재발행 하지 않음==!
      if(this.publishAtPrint){
        this.published.emit(this.pblsNo);
      }
      if(this.autoClose){
        this.click_Close();
      }
      this.spinner.stop();
    });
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

  public event_fileLoaded(file){
    this.pdfSrc = file;
    this.isLoad = true;

    this.spinner.stop();
  }

}
