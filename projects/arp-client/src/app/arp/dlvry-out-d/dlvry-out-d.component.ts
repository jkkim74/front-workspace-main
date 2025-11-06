import { ChangeDetectorRef, Component, ElementRef, Injectable, OnInit, ViewChild } from '@angular/core';
import { CmmLoginService } from '../../cmm/services/cmm-login.service';
import { ArrayUtil, CmmCodeService, CmmFileBaseComponentArp, CmmFileMultiUploadArpComponent, CmmFileMultiUploadComponent, CmmFileService, CmmLocaleService, CmmPagingComponent, CmmWjFlexGridComponent, ColumnProvider, DateUtil, FileVo, FormUtil, ObjectUtil, PageHeaderVo, PipeUtil, StringUtil, WijmoUtil } from 'cmm-lib';
import { LoginVo } from '../../cmm/model/LoginVo';
import { LoginUserInfoVo } from '../../cmm/model/login-user-info-vo';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';
import { WjMultiRow } from '@grapecity/wijmo.angular2.grid.multirow';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import { PotRtmtMkrVo } from 'projects/amr-client/src/app/pot/rtmt/mkr/model/pot-rtmt-mkr-vo';
import { ActivatedRoute, ActivatedRouteSnapshot, Router, RouterStateSnapshot } from '@angular/router';
import { PotMbmtMemberService } from '../service/pot-mbmt-member.service';
import { PotMbmtMemberVo } from '../model/pot-mbmt-member-vo';
import { PotRtmtTrngService } from '../service/pot-rtmt-trng.service';
import { PotRtmtTrngVo } from '../model/pot-rtmt-trng-vo';
import { PotRtmtNtcMgrService } from '../service/pot-rtmt-ntcmgr.service';
import { PotRtmtNtcMgrVo } from '../model/pot-rtmt-ntcmgr-vo';
import { PotRtmtReceService } from '../service/pot-rtmt-rece.service';
import { PotRtmtReceVo } from '../model/pot-rtmt-rece-vo';
import SignaturePad from "signature_pad";
import { PlatformLocation } from '@angular/common';
import { DlvryOutMapDComponent } from '../dlvry-out-map-d/dlvry-out-map-d.component';
import { FlexGrid, FormatItemEventArgs } from '@grapecity/wijmo.grid';

@Injectable()
export class DlvryOutDResolveService {
  constructor(
    private comCodeService?: CmmCodeService
  ) { }
  // COM_0027 성별코드 POT_0065 회원등급 COM_0016   , POT_0067 농기계 보험 코드
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return Promise.all([
      this.comCodeService.setComCodeList('COM_0027,COM_0016,POT_0065,POT_0067,POT_0072, COM_0105, POT_0070')
    ]);
  }
}


@Component({
  selector: 'dlvry-out-d',
  templateUrl: './dlvry-out-d.component.html',
  styleUrls: ['./dlvry-out-d.component.css'],
  host: {
    '(keyup.ctrl.k)': 'clear()'
  }
})
  
export class DlvryOutDComponent implements OnInit {
  id: number;
  public signaturePad;
  public loginVo: LoginVo = new LoginVo();
  public searchVo: PotRtmtMkrVo = new PotRtmtMkrVo();
  public detlVo: PotRtmtReceVo = new PotRtmtReceVo();
  public loginUserInfoVo: LoginUserInfoVo = new LoginUserInfoVo();
  public detlForm: FormGroup;
  private formUtil: FormUtil;
  public chkLogin = false;
  public hisList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  public searchVoBefore1: PotRtmtReceVo = new PotRtmtReceVo();
  @ViewChild('fileUploader') uploader: CmmFileMultiUploadArpComponent;
  @ViewChild('paging') private paging: CmmPagingComponent;
  @ViewChild("canvas", { static: true }) canvas: ElementRef;
  @ViewChild('flexGrid') private flexGrid: CmmWjFlexGridComponent;
  sig: SignaturePad;
  // @ViewChild('flexGrid4') private flexGrid4: CmmWjFlexGridComponent;

  public isApp = false;
  public isPos = false;
  public detlEdit = false; // 상세영역 수정상태
  public isImPos = false;

  public loginForm: FormGroup;
  public mngrLoginForm: FormGroup;
  public mngrLgnVo: LoginVo = new LoginVo();
  public popupRef: BsModalRef;
  public selectId = 0;
  
  

  constructor(
    public cmmLoginService: CmmLoginService,
    private toastr: ToastrService,
    private potSymtMemberService: PotMbmtMemberService,
    private potRtmtTrngService: PotRtmtTrngService,
    private localeService: CmmLocaleService,
    private potRtmtReceService: PotRtmtReceService,
    private cmmFileService: CmmFileService,
    private cmmCodeService: CmmCodeService,
    private modalService: BsModalService,
    private router: Router,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef,
    private PlatformLocation: PlatformLocation,
  ) {
    this.formUtil = new FormUtil(toastr, localeService, modalService);
    this.cmmLoginService.checkLogin().subscribe(res => {
      console.log("checkLogin");
      console.log(res);
      if (ObjectUtil.hasNoValue(res) || ObjectUtil.hasNoValue(res.loginVo)) {
        this.loginVo = new LoginVo();
      } else {
        this.loginVo = res.loginVo;
        this.loginUserInfoVo = res.loginUserInfoVo;
      }

      if (StringUtil.isNotBlank(this.loginVo.id)) {
        this.chkLogin = true;
      } else {
        this.chkLogin = false;
      }
      this.cmmLoginService.isLogin = this.chkLogin;
      this.cmmLoginService.loginVo = this.loginVo;
      this.cmmLoginService.loginUserInfoVo = this.loginUserInfoVo;

      this.route.params.subscribe(params => {
        this.id = params['id'];
        this.detlVo.rcptSeq = this.id.toString();
      });


      if (this.chkLogin) { // 기 로그인 상태인 경우
        this.selectDetail();
      } else {
        this.selectDetail();
      }
    });
  }

  ngOnInit() {

    // this.detlForm = this.formUtil.getFormGroup(this.detlVo);

    // this.loginForm = this.formUtil.getFormGroup(this.loginVo, this.loginVo.loginValid);
    this.detlForm = this.formUtil.getFormGroup(this.detlVo, this.detlVo.inputValid);
    // this.detlForm = new FormGroup({
    // });
  }

  public click_editMember() {
    this.sig = new SignaturePad(this.canvas.nativeElement);
    this.cmmLoginService.confirmPwdChk(this.loginUserInfoVo).subscribe(res => {
      if (ObjectUtil.hasNoValue(res) || ObjectUtil.hasNoValue(res.loginVo)) {
        if (res.rsltData === 'msg.00186') {
          this.formUtil.modalMessage('warning', 'msg.00186', 'T_CFRM_RSLT'); // 현재 비밀번호가 일치하지 않습니다.
          return;
        } else {
          this.router.navigate(['/arp/req-member-mod']);
        }
      } else {

      }
    });
  }

  /**
   * 세부정보 불러오기
   */
  private selectDetail(): void {
    // this.signaturePad = document.getElementById('signature-pad');
    var canvas = document.querySelector("canvas");
    this.signaturePad = new SignaturePad(canvas);

    // Returns signature image as data URL (see https://mdn.io/todataurl for the list of possible parameters)
    this.signaturePad.toDataURL(); // save image as PNG
    this.signaturePad.toDataURL("image/jpeg"); // save image as JPEG
    this.signaturePad.toDataURL("image/svg+xml"); // save image as SVG

    // Draws signature image from data URL.
    // NOTE: This method does not populate internal data structure that represents drawn signature. Thus, after using #fromDataURL, #toData won't work properly.
    this.signaturePad.fromDataURL("data:image/png;base64,iVBORw0K...");

    // Returns signature image as an array of point groups
    const data = this.signaturePad.toData();

    // Draws signature image from an array of point groups
    this.signaturePad.fromData(data);

    // Clears the canvas
    this.signaturePad.clear();

    // Returns true if canvas is empty, otherwise returns false
    this.signaturePad.isEmpty();

    // Unbinds all event handlers
    this.signaturePad.off();

    // Rebinds all event handlers
    this.signaturePad.on();


    
    this.potRtmtReceService.selectRcecDlvryOutDetailArp(this.detlVo).subscribe(res => {
      if (StringUtil.isNotEmpty(res.resultVo)) {
        console.log("res = " + res.resultList);
        this.detlVo = res.resultVo;
        this.detlVo.mobileNumber = this.mobileFormatter(this.detlVo);
        this.detlVo.rentlOffCd = this.cmmCodeService.getCode('POT_0070', this.detlVo.rentlOffCd);
        // this.selectFileInfo();
        // this.selectFileInfo(this.detlVo.atchFileId, this.uploader);
      } else {
        this.formUtil.modalMessage('warning', 'msg.01867', 'T_CFRM_RSLT');
      }
    });
  }


  /**
 * 첨부파일 조회
 */
  private selectFileInfo(atchFileId: string, uploader: CmmFileBaseComponentArp): void {
    const fileList = [];
    if (atchFileId) {
      this.cmmFileService.selectFilesArpEx(atchFileId).subscribe(res => {
        const resItems = res.result;
        console.log(resItems);
        for (const item of resItems) {
          const fileVo = <FileVo>item;
          fileList.push(fileVo);
        }
        uploader.setDownloader(fileList);
      });
    } else {
      uploader.setDownloader(fileList);
    }
  }

public save = function () {
    //toDataUrl로 이미지를 Base64로 인코딩 된 문자열로 가져온다.
    //data:image/png;base64,ewVBORwaaGzzzoAAAANQsietgAAArwAAAH0.....
    //위 문자열을 img src속성에 넣어주면 이미지 출력함
    var data = atob(this.signaturePad.toDataURL('image/png').split(",")[1]);

    var array = [];
    for (var i = 0; i < data.length; i++) {
      //문자열을 아스키코드로 변환하여 array배열에 저장
      array.push(data.charCodeAt(i));
    }

    //Blop를 image/png Type으로 생성.
    //Blop은 이미지, 사운드, 비디오와 같은 멀티미디어 데이터를 다룰때 사용
    var file = new Blob([new Uint8Array(array)], { type: 'image/png' });

    //서버로 보낼 파라미터에 Blop으로 생성한 file 추가
    var params = {
      'signImage': file
    }

    //request header 설정
    var request_header = {
      'header': 'header'
    }

    //자신의 요청 server의 url 작성
    var serverUrl = "서버URL";

    //앵귤러의 Upload 지시자를 사용하여 서버통신
    //앵귤러가 아닐 시 ajax와 같은 것으로 통신
  }

  public clear() {
    //Canvas 초기화
    this.sig.clear();
  }


  public click_Out() {
    var canvas = document.querySelector("canvas");
    // this.signaturePad = new SignaturePad(canvas);
    // var canvas = document.getElementById('canvas');
    // var canvasValue = canvas.toDataURL();
    this.detlVo.userSign = canvas.toDataURL();
    // console.log(canvasValue);
    this.potRtmtReceService.cancelRcecOutArp(this.detlVo).subscribe(res => {
      if (ObjectUtil.isNotEmpty(res.resultVo)) {
        this.formUtil.toastrMessage('info', '운송이 완료되었습니다.', 'T_INFO');
        this.router.navigate(['/arp/dlvry-out']);
      } else {
        this.formUtil.toastrMessage('warning', 'msg.01424', 'T_WARN');
        // this.paging.init();
      }
    });
  }


  private mobileFormatter(outputParam: any): string {
    var formatValue = '';
    
    formatValue = outputParam.celPhFst + '-' + outputParam.celPhMdl + '-' + outputParam.celPhLst;
    if (formatValue === '--') formatValue = '';
    console.log(formatValue);
    return formatValue;
  }

  public click_mapPopUp() {
    // 1. 현재페이지에 부를때
    // onclick = "location.href='링크 주소'"

    // 1 - 1. 새 창에 열때
    // onclick = "window.open('링크 주소')"

    // 2. 상위 프레임에 부를때
    // onclick = "parent.location.href='링크 주소'"

    // 3. 팝업
    // onclick = "OpenWin_variety('링크url','창이름',width,height,출력좌표X,출력위치Y)"
    // window.open('https://dev.nongcall.com/control/' + this.flexGrid.selectedRows[0].dataItem.nongcallId);
    const initParam = {
      dataItem: JSON.parse(JSON.stringify(this.detlVo)),
    };
    // console.log("deltVo = " + this.detlVo);
    this.popupRef = this.modalService.show(DlvryOutMapDComponent, { class: 'modal-xlg', ignoreBackdropClick: true, initialState: initParam });
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if (this.formUtil.checkClosePopup(this.popupRef)) {
        if (this.popupRef.content.confirm) {
          const outputParam: any = this.popupRef.content.outputParam;
          // this.reloadSerch(this.selectId);
        };
      };
    });

    subscription.unsubscribe();

  }


}
