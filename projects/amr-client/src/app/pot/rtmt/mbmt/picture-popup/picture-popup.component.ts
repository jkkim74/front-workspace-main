import { BsModalRef } from 'ngx-bootstrap/modal';
import { BsModalService } from 'ngx-bootstrap/modal';
import { Component, OnInit, ViewChild, ElementRef, OnDestroy, AfterViewInit, Injectable } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';

import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import { KeyAction } from '@grapecity/wijmo.grid';

import { CmmPagingComponent, LocaleConstants, PipeUtil, WijmoUtil } from 'cmm-lib';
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
export class PicturePopupResolveService {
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
  selector: 'picture-popup',
  templateUrl: './picture-popup.component.html',
  styleUrls: ['./picture-popup.component.css']
})
export class PicturePopupComponent implements OnInit, AfterViewInit, OnDestroy {
  public title = '사진촬영';
  public scrnId = '';
  private formUtil: FormUtil;

  /** inputParameter */
  public userId: any;
  public userNm: any;
  public tinTpCd: any;
  public coNm: any;
  public inputParam: any;
  /** outputParameter */
  public outputParam: any;

  public value: any;
  public valueNm: any;

  /** Grid List */
  public gridList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  /** VO, FROM */
  public searchForm!: FormGroup;
  public searchVo: PotMbmtMemberVo = new PotMbmtMemberVo();
  // public searchVo: ComCoVo = new ComCoVo();

  /** select, checkbox */
  public tinTpCdList: Array<ItemInf> = new Array<ItemInf>();
  @ViewChild('video') video!: ElementRef<HTMLVideoElement>;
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
    public bsModalRef: BsModalRef,
    public elRef: ElementRef,
    public cookieService: CookieService
  ) {
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.scrnId = this.elRef.nativeElement.tagName.toUpperCase();
    this.getCameras();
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
  // 사용 가능한 카메라 장치 목록 가져오기
  getCameras(): void {
    if (!navigator.mediaDevices || !navigator.mediaDevices.enumerateDevices) {
      this.showError('현재 브라우저에서는 카메라 사용이 지원되지 않습니다.');
      return;
    }

    navigator.mediaDevices.enumerateDevices()
      .then(devices => {
        this.cameras = devices.filter(device => device.kind === 'videoinput');
        if (this.cameras.length > 0) {
          this.selectedCameraIndex = 0;
          this.startWebcam();  // 기본 카메라로 웹캠 시작
        } else {
          this.showError('사용 가능한 카메라가 없습니다.');
        }
      })
      .catch(error => {
        console.error('카메라 장치 검색 중 오류 발생:', error);
        this.showError('카메라 장치를 검색하는 중 오류가 발생했습니다.');
      });
  }

  // 웹캠 시작하기
  async startWebcam(): Promise<void> {
    if (this.mediaStream) {
      console.warn('이미 웹캠이 시작된 상태입니다.');
      return;
    }
    if (location.protocol !== 'https:') {
      this.showError('웹캠을 사용하려면 HTTPS 환경에서 실행해야 합니다.');
      return;
    }
  
    const selectedCamera = this.cameras[this.selectedCameraIndex];
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          deviceId: selectedCamera.deviceId ? { exact: selectedCamera.deviceId } : undefined,
          width: { ideal: 640 },
          height: { ideal: 480 },
          aspectRatio: 4 / 3
        }
      });
      this.mediaStream = stream;
      this.video.nativeElement.srcObject = stream;
    } catch (error: any) {
      console.error('getUserMedia() 오류:', error);
      let message = '웹캠을 사용할 수 없습니다.';
      switch (error.name) {
        case 'NotAllowedError':
          message = '카메라 사용 권한이 거부되었습니다.';
          break;
        case 'NotFoundError':
          message = '사용 가능한 카메라가 없습니다.';
          break;
        case 'OverconstrainedError':
          message = '요구한 해상도/장비를 사용할 수 없습니다.';
          break;
      }
      this.showError(message);
    }
  }

  // 카메라 스위치
  public switchCamera(): void {
    if (this.cameras.length > 1) {
      this.stopWebcam();
      this.selectedCameraIndex = (this.selectedCameraIndex + 1) % this.cameras.length;
      this.startWebcam();
    } else {
      this.showError('변경할 카메라가 없습니다.');
    }
  }

  // 웹캠 종료
  stopWebcam(): void {
    if (this.mediaStream) {
      this.mediaStream.getTracks().forEach(track => track.stop());
      this.mediaStream = null;
      console.log('웹캠 종료됨');
    }
    if (this.video.nativeElement.srcObject) {
      this.video.nativeElement.srcObject = null;
    }
  }

  // 오류 메시지 표시 함수
  private showError(message: string): void {
    this.formUtil.modalMessage('warning', message, 'T_INFO');
    console.error(message);
    this.bsModalRef.hide();
  }

  /**
   * 모달창을 닫는다.
   */
  public click_Close(event: any) {
    this.stopWebcam();
    this.bsModalRef.hide();
  }

  /**
   * Parent Component로 보낼 값을 세팅한 후 모달창을 닫는다.
   */
  public click_Confirm(event: any): void {
    const canvas = document.createElement('canvas');
    canvas.width = this.video.nativeElement.videoWidth;
    canvas.height = this.video.nativeElement.videoHeight;
    const context = canvas.getContext('2d');
  
    if (!context) {
      this.showError('캔버스 컨텍스트를 초기화할 수 없습니다.');
      return;
    }
  
    context.drawImage(this.video.nativeElement, 0, 0, canvas.width, canvas.height);
  
    canvas.toBlob((blob) => {
      if (!blob) {
        this.showError('이미지 변환에 실패했습니다.');
        return;
      }
  
      const reader = new FileReader();
      reader.onloadend = () => {  
        try {
          this.capturedImage = reader.result as string;
          this.bsModalRef.content.file = this.capturedImage;
          this.bsModalRef.content.confirm = true;
          this.stopWebcam();
          this.bsModalRef.hide();
        } catch (e) {
          console.error('이미지 처리 오류:', e);
          this.showError('이미지를 처리하는 중 오류가 발생했습니다.');
        }
      };
      reader.readAsDataURL(blob);
    }, 'image/jpeg', 0.7);
  }
}
