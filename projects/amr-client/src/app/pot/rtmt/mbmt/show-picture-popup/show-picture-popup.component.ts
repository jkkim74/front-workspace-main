import { BsModalRef } from 'ngx-bootstrap/modal';
import { BsModalService } from 'ngx-bootstrap/modal';
import { Component, OnInit, ViewChild, ElementRef, OnDestroy, AfterViewInit, Injectable } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';

import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import { KeyAction } from '@grapecity/wijmo.grid';

import { CmmFileBaseComponent, CmmFileMultiUploadComponent, CmmFileService, CmmPagingComponent, FileVo, LocaleConstants, PipeUtil, WijmoUtil } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
// import { ComCoVo } from '../../model/com-co-vo';
import { FormUtil } from 'cmm-lib';
import { ItemInf } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { PageHeaderVo } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { ComPopupService } from 'com-lib';
import { PotMbmtMemberVo } from '../model/pot-mbmt-member-vo';
import { CmmFileSingleUploadComponent } from 'cmm-lib';
import { FileItem, FileUploader, FileUploaderOptions } from 'ng2-file-upload';
import { CookieService } from 'ngx-cookie-service';

@Injectable()
export class ShowPicturePopupResolveService {
  constructor(
    private cmmCodeService: CmmCodeService
  ) { }

  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return Promise.all([
      this.cmmCodeService.setComCodeList('COM_0027, POT_0065, COM_0082, COM_0016')
    ]);
  }
}
@Component({
  selector: 'show-picture-popup',
  templateUrl: './show-picture-popup.component.html',
  styleUrls: ['./show-picture-popup.component.css']
})
export class ShowPicturePopupComponent implements OnInit, AfterViewInit, OnDestroy {
  public title = '사진조회';
  public scrnId = '';
  private formUtil: FormUtil;
  public uploader: FileUploader;


  /** inputParameter */
  public picFilePath: any;
  public inputParam: any;
  /** outputParameter */
  public outputParam: any;

  public value: any;
  public valueNm: any;
  public fileObj: any;
  public imgArr: Array<any> = [];
  public downloader: Array<FileVo> = [];

  /** Grid List */
  public gridList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  /** VO, FROM */
  public searchForm!: FormGroup;
  public imgSrc: any;
  public searchVo: PotMbmtMemberVo = new PotMbmtMemberVo();
  // public searchVo: ComCoVo = new ComCoVo();

  /** select, checkbox */
  public tinTpCdList: Array<ItemInf> = new Array<ItemInf>();
  capturedImage: string | null = null;
  public mediaStream: MediaStream | null = null;
  public cameras: MediaDeviceInfo[] = [];  // 사용 가능한 카메라 목록
  public selectedCameraIndex: number = 0;  // 현재 선택된 카메라의 인덱스


  constructor(
    public toastr: ToastrService,
    public localeService: CmmLocaleService,
    public modalService: BsModalService,
    public cmmCodeService: CmmCodeService,
    public comPopupService: ComPopupService,
    private cmmFileService: CmmFileService,
    public bsModalRef: BsModalRef,
    public elRef: ElementRef,
    public cookieService: CookieService
  ) {
    this.formUtil = new FormUtil(toastr, localeService, modalService);
    // this.cmmCodeService.setCode('COM_0027, POT_0065, COM_0082, COM_0016').subscribe(data => this.tinTpCdList = data);
    const dicesToken = this.cookieService.get('INPLAB-Token');
    const refreshToken = this.cookieService.get('INPLAB-Refresh-Token');

    // FileUploaderOptions 생성 시 headers 포함
    const uploaderOptions: FileUploaderOptions = {
      url: LocaleConstants.contextRoot + '/com/file/insertTempAtchFile.do' + '?bsopClsfCd=POT&elctDocYn=N',
      headers: [
        { name: 'X-Cupia-Api-Token', value: 'angular-http-transfer' },
        { name: 'X-Requested-With', value: 'XMLHttpRequest' },
        { name: 'INPLAB-Token', value: dicesToken ? dicesToken : '-' },
        { name: 'INPLAB-Refresh-Token', value: refreshToken ? refreshToken : '-' },
      ],
    };
  }

  ngOnInit() {
    this.scrnId = this.elRef.nativeElement.tagName.toUpperCase();
    this.selectFileInfo(this.picFilePath);
  }

  ngAfterViewInit(): void {
  }

  ngOnDestroy() {
    if (this.bsModalRef.content) {
      this.bsModalRef.content.closePopup = this.scrnId;
    }
  }

  /**
   * Search Form Initialize : 조회영역 초기화
   */
  public click_Reset() {
  }

  /**
   * Search Form Send : 목록 조회
   */
  public click_Search() {
  }


  private selectFileInfo(atchFileId: string): void {
    const fileList = [];
    if (atchFileId) {
      this.cmmFileService.selectFiles(atchFileId).subscribe(res => {
        const resItems = res.result;
        for (const item of resItems) {
          const fileVo = <FileVo>item;
          fileList.push(fileVo);
        }
        this.downloader = fileList;

        this.imageLoad();

      });
    } else {
      this.downloader = fileList;
    }
  }

  public imageLoad() {
    try {
      this.fileObj = this.downloader[0];
      if (this.fileObj.atchFileId) { // 첨부파일 조회의 경우
        this.fileLoad(this.fileObj.atchFileId, this.fileObj.atchFileSrno);
      } else { // 임시파일 조회의 경우
        this.imgSrc = `/cmm/tempImgView.do?tempAtchFileId=${this.fileObj.tempAtchFileId}`;
        this.imgArr.push(LocaleConstants.contextRoot + this.imgSrc);
        // this.imgLoaded = true;
      }
    } catch (error) {

    }
  }

  public fileLoad(atchFileId: string, atchFileSrno: string) {
    this.cmmFileService.imgView(atchFileId, atchFileSrno).subscribe((resp: any) => {
      const file: File = resp;
      const mimeType = file.type;
      console.log('mimeType' + mimeType);
      if (mimeType.match(/image\/*/) == null) {
        console.log('Only images are supported.');
        return;
      }
      const reader = new FileReader();
      reader.readAsDataURL(file);

      reader.onload = (event) => {
        this.imgSrc = reader.result;
        this.imgArr.push(this.imgSrc);
        // this.imgLoaded = true;
      }
    });
  }


  /**
   * 모달창을 닫는다.
   */
  public click_Close(event: any) {
    this.bsModalRef.hide();
  }

  /**
   * Parent Component로 보낼 값을 세팅한 후 모달창을 닫는다.
   */
  public click_Confirm(event: any) {
    this.bsModalRef.hide();
  }

}
