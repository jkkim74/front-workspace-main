import { OnDestroy, Output, EventEmitter, ElementRef, Directive, Component, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { FileUploaderOptions } from 'ng2-file-upload';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import * as wjcPdf from '@grapecity/wijmo.pdf';

import { FileVo } from '../../model/FileVo';
import { LocaleConstants } from '../../utils/LocaleConstants';
import { ObjectUtil } from '../../utils/ObjectUtil';
import { StringUtil } from '../../utils/StringUtil';
import { PipeUtil } from '../../utils/PipeUtil';
import { CmmCodeService } from '../../services/cmm-code.service';
import { CmmLocaleService } from '../../services/cmm-locale.service';
import { CmmFileUploader } from '../cmm-file-uploader/cmm-file-uploader';
import { CmmPdfPopupComponent } from '../cmm-pdf-popup/cmm-pdf-popup.component';
import { CmmPrtmPblsVo } from '../../model/cmm-prtm-pbls-vo';
import { CmmPrintService } from '../../services/cmm-print.service';

/**
 * Composant de base
 *
 * Jeong SeungJin
 */
@Component({
  template: ''
})
export class CmmPdfBase implements OnInit, OnDestroy{
  public sub?: Subscription;
  public reportTitle = 'PDF Report';
  /** screen id */
  public scrnId = '';
  public pblsNo = ''; // 발행번호
  public qrText = LocaleConstants.eptLocation + 'pbls?';
  public pdfFileId = 'fileId'; // pdf file id
  public dclrReffNo = '';
  
  public doc?: wjcPdf.PdfDocument;
  public file?: File;
  public popupRef?: BsModalRef;
  
  private fontFamily = 'malgun'; // malgun
  public title = new wjcPdf.PdfFont(this.fontFamily, 18, 'normal', 'bold'); // 글씨체
  public bold = new wjcPdf.PdfFont(this.fontFamily, 7, 'normal', 'bold'); // 글씨체
  public normal = new wjcPdf.PdfFont(this.fontFamily, 7, 'normal', 'normal'); // 글씨체
  public thinPen = new wjcPdf.PdfPen('#000000', 0.5); // 기본선
  public dashPen = new wjcPdf.PdfPen('#000000', 0.5, new wjcPdf.PdfDashPattern(2, 2)); // 점선

  public preY = 0; // 변경전 Y좌표
  public posY = 0; // 변경후 Y좌표 max: 540
  public arrY: Array<number> = [];
  public posX = 0; // max: 672

  public alignCenter = wjcPdf.PdfTextHorizontalAlign.Center;
  public alignJustify = wjcPdf.PdfTextHorizontalAlign.Justify;
  public alignLeft = wjcPdf.PdfTextHorizontalAlign.Left;
  public alignRight = wjcPdf.PdfTextHorizontalAlign.Right;

  /** component output event */
  @Output() outputEvent = new EventEmitter<any>();

  constructor(
    public _localeService: CmmLocaleService,
    public _cmmCodeService: CmmCodeService,
    public _cmmPrintService: CmmPrintService,
    public _modalService: BsModalService, // 모달 메세지
    public _elRef: ElementRef
  ) {
    this.scrnId = this._elRef.nativeElement.tagName.toUpperCase();
  }

  ngOnInit(){
    
  }

  public async init(codeSet: string) {
    // 코드로딩
    await this._cmmCodeService.setComCodeList(codeSet).then(()=>{
      this.published(this.pblsNo); // 발행번호로 QRCode 생성
    });

    // 문서기본 설정
    // const pdfTitle = '[ PDF Document Title ]';
    this.doc = new wjcPdf.PdfDocument({
      /*header: {
        declarative: {
          // text: 'Expense Report\t&[Page]\\&[Pages]',
          text: '\t' + pdfTitle + '\t&[Page]\\&[Pages]',
          font: new wjcPdf.PdfFont('times', 12),
          brush: '#bfc1c2'
        }
      },*/
      lineGap: 1,
      pageSettings: {
        margins: {
          left: 25,
          right: 25,
          top: 5,
          bottom: 20
        }
      },
      ended: (sender, args: wjcPdf.PdfDocumentEndedEventArgs) => {
        // wjcPdf.saveBlob(args.blob, 'FlexGrid.pdf');
        this.file = new File([args.blob], "FlexGrid.pdf");
      }
    });

    /*this.doc.registerFont({
      source: LocaleConstants.contextRoot + "/angular/assets/font/malgun.ttf",
      name: "malgun",
      style: "normal",
      weight: "normal",
      sansSerif: true
    });

    this.doc.registerFont({
      source: LocaleConstants.contextRoot + "/angular/assets/font/malgunbd.ttf",
      name: "malgun",
      style: "normal",
      weight: "bold",
      sansSerif: true
    });*/

    
  }

  public exportPDF(){
    this.doc?.end(); // 문서 종료
    setTimeout(()=>{
      if(StringUtil.isNotBlank(this.pblsNo)){ // 발행번호가 발급된 경우
        this.fileUpload(); // PDF파일 업로드
      }

      const pdfSrc = this.file;
      const initParam = {
        title: this.reportTitle,
        scrnId: this.scrnId,
        pdfSrc: pdfSrc,
        // renderText: false,
        // showAll: true
      };
      this.popupRef = this._modalService.show(
        CmmPdfPopupComponent,
        {class: 'modal-pdf', initialState: initParam}
      );

      const subscription = this._modalService.onHidden.subscribe((reason: string) => {
        subscription.unsubscribe();
      });
    });
  }

  /** fileUpload */
  public fileUpload(){
    let uploaderOptions:FileUploaderOptions = {url:''};
    uploaderOptions['url'] = LocaleConstants.contextRoot+'/cmm/insertFiles_ex.do' + '?bsopClsfCd=PDF'; // 비로그인 공개영역으로 파일등록
    
    const fileVo = new FileVo();
    fileVo.srbkFileNm = this.file!.name;
    fileVo.fileSize = this.file!.size;

    let uploader = new CmmFileUploader(uploaderOptions, true);
    uploader.options.headers = [
      { name: 'X-Cupia-Api-Token', value : 'angular-http-transfer' },
      { name: 'X-Requested-With', value : 'XMLHttpRequest' },
    ];
    uploader.options.additionalParameter = { 'FileVo': JSON.stringify(fileVo) };
    uploader.addToQueue([this.file!], uploaderOptions);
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
    this._cmmPrintService.insertPrtmPbls(cmmPrtmPblsVo).subscribe((resHtml)=>{
      this.outputEvent.emit(pdfFileId); // 발행번호 저장 후 pdfFileId반환
    });
  }

  /** PDF Border */
  public drawPdfBorder(){
    this.doc?.paths.rect(0, 0, this.doc.width, this.doc.height).stroke(this.thinPen);
  }

  /** cusor Y position move */
  public movY(num:number){
    if(num === 0) {
      this.posY = 0;
      this.preY = 0;
    }
    this.preY = this.posY;
    this.arrY.push(this.preY+1);
    return this.posY += num;
  }

  /** cusor X position move */
  public movX(num:number){
    if(num === 0) this.posX = 0;
    return this.posX += num;
  }

  /** label translate */
  public label(...label: string[]){
    let rtnVal = '';
    label.forEach(element => {
      rtnVal += this._localeService.translate(element);
    });
    return rtnVal;
  }

  /** common code get */
  public comCode(codeSet: string, code: string, type?: string){
    const codeList = this._cmmCodeService.codeList.get(codeSet);
    let rtnValue: string|null = '';
    if(type === 'CL'){
      rtnValue = PipeUtil.code(code, codeList, 'codeLabel');
    }else{
      rtnValue = PipeUtil.code(code, codeList);
    }
    return rtnValue;
  }

  /** published No */
  public published(pblsNo: String):void{
    const param = 'pblsNo=' + pblsNo + '&title=' + this.reportTitle;
    this.qrText = LocaleConstants.eptLocation + 'pbls?' + param; // btoa(param); // Base64 encode, ->atob
  }

  ngOnDestroy() {
    if(ObjectUtil.hasValue(this.sub)){
      this.sub?.unsubscribe();
    }
  }
}
