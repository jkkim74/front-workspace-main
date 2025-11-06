import { Input, Output, OnInit, Component, ElementRef, Injector, AfterViewInit, EventEmitter, ErrorHandler } from '@angular/core';
import { LocationStrategy } from '@angular/common';
import { HttpClient, HttpRequest, HttpEventType, HttpResponse, HttpHeaders } from '@angular/common/http';
import { FileUploaderOptions, FileItem } from 'ng2-file-upload';
import * as FileSaver from 'file-saver';
import remove from 'lodash/remove';

import { CmmFileUploader } from '../cmm-file-uploader/cmm-file-uploader';
import { CmmUploadInf } from '../../model/cmm-upload-inf';
import { FileVo } from '../../model/FileVo';
import { CmmSpinnerService } from '../../services/cmm-spinner.service';
import { LocaleConstants } from '../../utils/LocaleConstants';
import { CmmShareService } from '../../services/cmm-share.service';
import { LocalStorageUtil } from '../../utils/LocalStorageUtil';
import { CookieService } from 'ngx-cookie-service';

/**
 * composant de fichier de base
 *
 * Jeong Seungjin
 */
@Component({
  template: ''
})
export class CmmFileBaseComponent implements OnInit, AfterViewInit{
  @Input() public title = '';
  @Input() public isSingle = false;
  @Input() public allowedFileType?:Array<string>;
  @Input() public maxFileSize:number = 10 * 1024 * 1024; // !==기본 최대 사이즈는 10MB 로 설정==!
  @Input() public readOnly = false;
  @Input() public bsopClsfCd; // 업무구분
  @Input() public isComp = false; // 부조리신고(true). 공개여부 Y와 처리결과는 같지만 비로그인 등록 가능
  @Input() public oppbYn = 'N'; // 공개여부
  @Input() public elctDocYn = 'N'; // 전자문서여부
  @Input() public manualYn = 'N'; // 매뉴얼여부
  @Output() fileLoaded: EventEmitter<any> = new EventEmitter();
  @Output() fileChanged: EventEmitter<any> = new EventEmitter();
  @Output() fileRemove: EventEmitter<any> = new EventEmitter();
  public downloader: Array<FileVo> = [];
  public uploader!: CmmFileUploader;
  protected uploaderOptions:FileUploaderOptions = {url:''};
  protected inputs:string[] = ['allowedFileType',
      'maxFileSize',
      'url',
      'autoUpload'
  ];
  private autoUpload = true;
  // protected http: HttpClient;
  protected _uploadedFilesObj: Array<CmmUploadInf> = new Array<CmmUploadInf>();
  public hasBaseDropZoneOver = false;
  protected fileCnt = 0;
  // protected spinner: CmmSpinnerService;
  // protected location: LocationStrategy;
  // protected injector: Injector;
  
  constructor(
    public http: HttpClient,
    public elRef: ElementRef,
    public injector: Injector,
    public spinner: CmmSpinnerService,
    public location: LocationStrategy,
    public cookieService: CookieService
  ){
    /*this.http = http;
    this.spinner = spinner;
    this.injector = injector;
    this.location = location;*/
  }

  ngOnInit() {
    for (const input of this.inputs) {
      if (this[input]) {
        this.uploaderOptions[input] = this[input];
      }
    }
    if(this.oppbYn==='N'){
      this.uploaderOptions['url'] = LocaleConstants.contextRoot+'/com/file/insertTempAtchFile.do' + '?bsopClsfCd='+this.bsopClsfCd+'&elctDocYn='+this.elctDocYn;
    }else if(this.oppbYn==='Y'){
      if(this.isComp){
        this.uploaderOptions['url'] = LocaleConstants.contextRoot+'/com/file/insertTempAtchFile_ex.do' + '?bsopClsfCd='+this.bsopClsfCd;
      }else{
        this.uploaderOptions['url'] = LocaleConstants.contextRoot+'/com/file/insertTempAtchFile_ex.do' + '?bsopClsfCd='+this.bsopClsfCd;
      }
    }
  }

  ngAfterViewInit() {
    if(this.bsopClsfCd==='' || this.bsopClsfCd===undefined){
      throw new Error('[FileUploader ERROR] bsopClsfCd is Required!');
    }
  }

  get uploadedFilesObj(): Array<CmmUploadInf>{
    return this._uploadedFilesObj;
  }

  public doEvtSuccessItem(resInfo: any){
    const cc = JSON.parse(resInfo);
    const tempAtchFileId = cc.result.tempAtchFileId;
    this._uploadedFilesObj.push({'tempAtchFileId':tempAtchFileId, 'flag':'C'});
    this.fileChanged.emit({type: 'uploaded', uploadedFilesObj: this._uploadedFilesObj});
  }

  public doEvtErrorItem(status: number){
    this.setDownloader([]);
    if(status === 907){
      throw new Error('msg.00515'); // 로그인 후에 이용 가능합니다.
    }else{
      throw new Error('msg.00018'); // 서버에서 오류가 발생하였습니다. 관리자에게 문의하십시오.
    }
  }

  public doEvtRemoveItem(resInfo){
    console.log('doEvtRemoveItem resInfo='+resInfo);
    remove(this._uploadedFilesObj, n => resInfo.tempAtchFileId === n.tempAtchFileId);
    // this._uploadedFilesObj = ArrayUtil.remove(this._uploadedFilesObj, resInfo.tempAtchFileId);
    this.fileChanged.emit({type: 'removed', uploadedFilesObj: this._uploadedFilesObj});
  }

  protected deleteDownItem(f: FileVo) {
    this.fileRemove.emit({ type: 'removed', uploadedFilesObj: this._uploadedFilesObj });
    this._uploadedFilesObj.push({'atchFileId':f.atchFileId, 'atchFileSrno':f.atchFileSrno, 'flag':'D'});
    remove(this.downloader, n => f.atchFileId === n.atchFileId && f.atchFileSrno === n.atchFileSrno);
  }

  public setDownloader(fileArray: Array<FileVo>) {
    this.downloader = fileArray;
    this._uploadedFilesObj = new Array<CmmUploadInf>();
    this.setUploaderClear();
  }

  public setUploaderClear() {
    if(this.uploader){
      this.uploader.clearQueue();
    }
  }

  public fileOverBase(e: any): void {
    this.hasBaseDropZoneOver = e;
    let uploaderCnt = 0;
    if(this.uploader && this.uploader.queue){
      uploaderCnt = this.uploader.queue.length;
    }
    this.fileCnt = this.downloader.length + uploaderCnt;
  }

  public itemUpload(item: FileItem) {
    console.log('==file Base itemUpload==');
    const fileVo = this.setUploadFileVo(item);
    this.uploader!.options.additionalParameter = { 'FileVo': JSON.stringify(fileVo) };

    item.upload();
  }

  public getCurrentFileCnt(){
    let uploaderCnt = 0;
    if(this.uploader && this.uploader.queue){
      uploaderCnt = this.uploader.queue.length;
    }
    return this.downloader.length ? this.downloader.length+uploaderCnt : uploaderCnt;
  }

  private setUploadFileVo(item: FileItem): FileVo {
    const fileVo = new FileVo();
    fileVo.srbkFileNm = item.file.name as string;
    fileVo.fileSize = item.file.size;

    return fileVo;
  }

  protected itemDownload(downItem: FileVo) {
    this.spinner.start();
    const fileName = downItem.srbkFileNm;
    const searchInfo: any = {};
    searchInfo.fileInfo = {'atchFileId':downItem.atchFileId, 'atchFileSrno':downItem.atchFileSrno};
    
    const dicesToken = this.cookieService.get('INPLAB-Token');
    const refreshToken = this.cookieService.get('INPLAB-Refresh-Token');

    const httpHeaders: HttpHeaders = new HttpHeaders({
        'X-Cupia-Api-Token': 'angular-http-transfer'
        ,'X-Requested-With': 'XMLHttpRequest'
        ,'INPLAB-Token':dicesToken? dicesToken : '-'
        ,'INPLAB-Refresh-Token': refreshToken? refreshToken : '-'
    });
    let downloadUrl = '';
    if(this.oppbYn==='N'){
      downloadUrl = LocaleConstants.contextRoot+'/com/file/downloadAtchFile.do'+'?elctDocYn='+this.elctDocYn + '&manualYn=' + this.manualYn;
    }else if(this.oppbYn==='Y'){
      downloadUrl = LocaleConstants.contextRoot+'/com/file/downloadAtchFile_ex.do';
    }
    const req = new HttpRequest('POST', downloadUrl, searchInfo, {
        headers: httpHeaders,
        reportProgress: true,
        responseType: 'blob'
    });
    this.http.request(req).subscribe(event => {
      if (event.type === HttpEventType.DownloadProgress) {
        downItem.procRate = Math.round(event.total ? event.loaded * 100 / event.total : 0);

        // const percentDone = Math.round(100 * event.loaded / event.total);
        // console.log(`File is ${percentDone}% downloaded.`);
      }
      if (event instanceof HttpResponse) {
        FileSaver.saveAs(event.body as Blob, fileName);
        downItem.procStat = 'success';
        // console.log('File is completely downloaded!');
      }
      }, error => {
        downItem.procStat = 'error';
        downItem.procRate = 0;
        const cmmShareService = <CmmShareService>this.injector.get(CmmShareService);
        cmmShareService.cmmErrorEvent.next(error);
        this.spinner.stop();
      },
      () =>{
        // console.log('Completed file download.');
        this.spinner.stop();
      }
    );
  }

  public itemReturn(downItem: FileVo) {
    const searchInfo: any = {};
    searchInfo.fileInfo = {'atchFileId':downItem.atchFileId, 'atchFileSrno':downItem.atchFileSrno};
    const dicesToken = this.cookieService.get('INPLAB-Token');
    const refreshToken = this.cookieService.get('INPLAB-Refresh-Token');
    const httpHeaders: HttpHeaders = new HttpHeaders({
        'X-Cupia-Api-Token': 'angular-http-transfer'
        ,'X-Requested-With': 'XMLHttpRequest'
        ,'INPLAB-Token':dicesToken? dicesToken : '-'
        ,'INPLAB-Refresh-Token': refreshToken? refreshToken : '-'
    });
    let downloadUrl = '';
    downloadUrl = LocaleConstants.contextRoot+'/com/file/downloadAtchFile_ex.do?manualYn=Y';
    const req = new HttpRequest('POST', downloadUrl, searchInfo, {
        headers: httpHeaders,
        reportProgress: true,
        responseType: 'blob'
    });
    this.http.request(req).subscribe(event => {
      if (event.type === HttpEventType.DownloadProgress) {
          downItem.procRate = Math.round(event.total ? event.loaded * 100 / event.total : 0);

          // const percentDone = Math.round(100 * event.loaded / event.total);
          // console.log(`File is ${percentDone}% downloaded.`);
      }
      if (event instanceof HttpResponse) {
        // saveAs(event.body, fileName);
        downItem.procStat = 'success';
        // console.log('File is completely downloaded!');
        this.fileLoaded.emit(event.body);
      }
      }, error => {
          downItem.procStat = 'error';
          downItem.procRate = 0;
          const cErrHandler: ErrorHandler = new ErrorHandler();
          cErrHandler.handleError(error);
      },
      () =>{
          // console.log('Completed file download.');
      }
    );
  }
}
