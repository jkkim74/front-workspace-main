import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, HostListener, Injectable, OnInit, ViewChild, OnDestroy } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ActivatedRoute, ActivatedRouteSnapshot, Router, RouterStateSnapshot } from '@angular/router';
import { ArrayUtil, CmmBase, CmmCodeService, CmmDatetimeComponent, CmmExcelExportComponent, CmmFileBaseComponent, CmmFileMultiUploadComponent, CmmFileService, CmmLocaleService, CmmPagingComponent, CmmSelectbox2Component, CmmSelectboxComponent, CmmTextareaComponent, CmmTextinputComponent, CmmWjFlexGridComponent, CmmYearinputComponent, ColumnProvider, DateUtil, FileVo, FormUtil, ItemInf, LocaleConstants, ObjectUtil, PageHeaderVo, PipeUtil, StringUtil, WijmoUtil } from 'cmm-lib';
import { BsModalService, BsModalRef } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';
import { LoginUserInfoVo } from 'projects/amr-client/src/app/cmm/model/login-user-info-vo';
import { CmmLoginService } from 'projects/amr-client/src/app/cmm/services/cmm-login.service';
import { PotMbmtMemberVo } from '../model/pot-mbmt-member-vo';
import { PotMbmtMemberService } from '../service/pot-mbmt-member.service';

import * as wjcCore from '@grapecity/wijmo';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import * as wjcGrid from '@grapecity/wijmo.grid';
import * as wjcGridPdf from '@grapecity/wijmo.grid.pdf';
import * as wjcPdf from '@grapecity/wijmo.pdf';
import { WijmoDateinputComponent, WijmoSelectboxComponent, WijmoDateinputCustomComponent } from 'com-lib';
import { TabsetComponent } from 'ngx-bootstrap/tabs';
import { HTMLIds } from 'projects/amr-client/src/app/sigcaptx/SigCaptX-Globals';
import { SessionControl } from 'projects/amr-client/src/app/sigcaptx/SigCaptX-SessionControl';
import { SigCapture } from 'projects/amr-client/src/app/sigcaptx/capture';
import { PotRtmtTrngService } from '../../trng/service/pot-rtmt-trng.service';
import { ComCertVo } from '../model/com-cert-vo';
import { ComInsrVo } from '../model/com-insr-vo';
import { ComTrnVo } from '../model/com-trn-vo';
import { ComTrnExVo } from '../model/com-trn-ex-vo';
import { PotRtmtReceService } from '../../rece/service/pot-rtmt-rece.service';
import { PotRtmtReceDeliveryVo } from '../../rece/model/pot-rtmt-rece-delivery-vo';
import { size } from 'lodash';
import { ComRestVo } from '../model/com-rest-vo';
import { PicturePopupComponent } from '../picture-popup/picture-popup.component';
import { cnfrmRntlPrintPopupComponent } from '../cnfrm-rntl-print-popup/cnfrm-rntl-print-popup.component';
import { PlatformLocation } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class MbmtMemberMgrDResolveService {
  constructor(
    private comCodeService?: CmmCodeService
  ) { }
  // COM_0027 성별코드 POT_0065 회원등급 COM_0016   , POT_0067 농기계 보험 코드,사이트구분코드 COM_0083 ,사용자상태 코드 COM_0082
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return Promise.all([
      this.comCodeService.setComCodeList('RTM_0002, COM_0027,COM_0016,POT_0065,COM_0088,POT_0068,COM_0082,COM_0083, POT_0070, COM_0088, POT_0078, RTM_0001, COM_0105, POT_0072, COM_0082, COM_0112, RTM_0003, COM_0065')
    ]);
  }
}

@Component({
  selector: 'mbmt-member-mgr-d',
  templateUrl: './mbmt-member-mgr-d.component.html',
  styleUrls: ['./mbmt-member-mgr-d.component.css']
})
export class MbmtMemberMgrDComponent extends CmmBase implements OnInit, AfterViewInit, OnDestroy {
  private id: string;
  public detlVo: PotMbmtMemberVo = new PotMbmtMemberVo();
  public searchVoBefore: PotMbmtMemberVo = new PotMbmtMemberVo();
  public searchVo: PotMbmtMemberVo = new PotMbmtMemberVo();
  public searchVo1: PotRtmtReceDeliveryVo = new PotRtmtReceDeliveryVo();

  public pageHeader: PageHeaderVo = new PageHeaderVo();
  public loginUserInfoVo: LoginUserInfoVo;
  public detlForm: FormGroup;
  private formUtil: FormUtil;

  public ycgNoList: Array<any> = [];
  dayList: ItemInf[] = [];



  public isList = true; // 등록인지
  public isRegist = false; // 등록인지
  public detlEdit = true; // 관리자 페이지므로 
  public userIdReadOnly = true; // User Id 읽기모드 여부
  public checkedDup = false; // 중복 체크 완료 여부
  public isDlvry = false;
  public isMbrLv = false;
  public beforeTab = 0;
  public isRead = true;
  public locationActive = false;
  public first = false;
  public end = false;
  public firstR = false;
  public imgSrc: any;
  public popupRef: BsModalRef;
  public imgArr: Array<any> = [];
  public beImg: any;
  public isCnfrm = this.cmmCodeService.getParam("P_CNFRM_RNTL_PRINT") === 'Y';

  public fileTypes: Array<string> = ['jpg', 'png', 'gif', 'pdf'];

  public itemSource2: Array<ItemInf> = [];
  public agentItemSource: Array<ItemInf> = [];
  public insrList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public oldInsrList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public certList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public oldCertList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public trnList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public trnList_2: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public oldTrnList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public restList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public oldRestList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public hisList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public gridList: wjcCore.CollectionView;

  public wijmoSelectboxComponent = WijmoSelectboxComponent;
  public wijmoDateinputComponent = WijmoDateinputComponent;
  public wijmoDateinputCustomComponent = WijmoDateinputCustomComponent;
  // public wijmoDateinputCompone = wijmocal;

  public com0088DataMap;
  public pot0068DataMap;
  public pot0078DataMap;
  public RTM0003DataMap;
  public COM0105DataMap;
  public COM0065DataMap;

  @ViewChild('fileUploader') uploader: CmmFileMultiUploadComponent;
  @ViewChild('fileUploader2') uploader2: CmmFileMultiUploadComponent;
  @ViewChild('textinputUserNm') public textinputUserNm?: CmmTextinputComponent;
  @ViewChild('widrwRsn') public widrwRsn?: CmmTextareaComponent;
  @ViewChild('widrwDt') public widrwDt?: CmmDatetimeComponent;
  @ViewChild('brthYmd') public brthYmd?: CmmYearinputComponent;
  @ViewChild('tabSet') public tabSet?: TabsetComponent;
  // @ViewChild('paging') private paging: CmmPagingComponent;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private potSymtMemberService: PotMbmtMemberService,
    private cmmLoginService: CmmLoginService,
    private potRtmtTrngService: PotRtmtTrngService,
    private cmmFileService: CmmFileService,
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cdr: ChangeDetectorRef,
    private potRtmtReceService: PotRtmtReceService,
    private potMbmtMemberService: PotMbmtMemberService,
    private cmmCodeService: CmmCodeService,
    private PlatformLocation: PlatformLocation,
    public elRef: ElementRef,
  ) {
    super(elRef, router, route);
    this.loginUserInfoVo = this.cmmLoginService.loginUserInfoVo;
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  @HostListener('window:message', ['$event'])
  onMessage(event: MessageEvent): void {
    // 팝업 창에서 전송한 데이터 수신
    console.log('event.data=' + event.data);
    const result = event.data;
    this.detlVo.zipCode = result.zipNo;
    this.detlVo.roadNoAddr = result.roadAddrPart1 + result.roadAddrPart2;
    this.detlVo.lotNoAddr = result.jibunAddr;
    this.detlVo.dtlAddr = result.addrDetail;
  }

  ngOnInit(): void {
    this.pageHeader.scrnId = this.scrnId;
    this.com0088DataMap = WijmoUtil.buildDataMap('COM_0088', 'LABEL', 'select');
    this.pot0068DataMap = WijmoUtil.buildDataMap('POT_0068', 'LABEL', 'select');
    this.pot0078DataMap = WijmoUtil.buildDataMap('POT_0078', 'LABEL', 'select');
    this.RTM0003DataMap = WijmoUtil.buildDataMap('RTM_0003', 'LABEL', 'select');
    this.COM0105DataMap = WijmoUtil.buildDataMap('COM_0105', 'LABEL', 'select');
    this.COM0065DataMap = WijmoUtil.buildDataMap('COM_0065', 'LABEL', 'select');
    this.potPrtmtBupaService_selectBupaList();
    if (this.dataParameter?.callTp === 'pop') { // !==callTp가
      this.pageHeader.title = 'T_MBMVER_DTL'; // 회원 상세정보
      this.isList = false;
      console.log(this.dataParameter);
      this.detlVo.ycgNo = this.dataParameter.ycgNo;
      this.detlForm = this.formUtil.getFormGroup(this.detlVo, this.detlVo.inputValid);
      this.selectDetail();
    } else {
      this.isList = true;
      this.route.params.subscribe(params => {
        if (this.firstR) location.reload();
        this.id = params['id'];
        const state = history.state;
        if (state?.searchVo) {
          this.searchVoBefore = state?.searchVo;
        }
        if (state?.ycgNoList) {
          this.locationActive = true;
          this.ycgNoList = state?.ycgNoList;
          console.log(this.ycgNoList);
          const currentIndex = this.ycgNoList.findIndex(item => item === Number(this.id));
          console.log(currentIndex);
          this.first = currentIndex == 0;
          this.end = currentIndex == this.ycgNoList.length - 1
          console.log(this.first, this.end);
        }
        //      console.log('id=' + this.id);

        // this.detlVo.siteTpCd = 'YCGARP';
        if (this.id === '_new') {
          this.pageHeader.title = 'T_MBMT_NEW'; // 회원 신규등록
          this.isRegist = true;
          this.userIdReadOnly = false;
          this.detlVo = new PotMbmtMemberVo(); // 입력폼 초기화

          this.detlVo.widrwYn = 'N';
          this.detlVo.gndrCd = 'M';
          this.detlVo.userSttsCd = 'A';
          this.detlVo.mbrLvlCd = 'ML0009';
          this.detlVo.rentlOffCd = 'OFF001';
          this.detlVo.memberTypeCd = 'MTP001';

          this.detlForm = this.formUtil.getFormGroup(this.detlVo, this.detlVo.inputValid);

          this.cdr.detectChanges();
          this.changed_widrwYn();
        } else {
          this.pageHeader.title = 'T_MBMVER_DTL'; // 회원 상세정보
          this.detlVo.ycgNo = this.id;
          this.detlForm = this.formUtil.getFormGroup(this.detlVo, this.detlVo.inputValid);
          this.selectDetail();
        }
      });
    }

    this.detlForm.get('brthMonth')?.valueChanges.subscribe(value => {
      this.updateDayList(value);
    });
    if (this.detlVo.brthMonth) {
      this.updateDayList(this.detlVo.brthMonth);
    }
      console.log("여긴가2", this.dayList)

    if (this.dataParameter?.callPg === 'trng') { // !==callTp가
      this.isRegist = true;
      this.isRead = false;
    }


  }

  ngAfterViewInit() {
    // this.brthYmd.fullDate = new Date('1960-01-01');
    // SigCapture.HTMLTagIds = new HTMLIds();
    // if (window.sdkPtr === undefined || window.sdkPtr.running === false) {
    //   SessionControl.actionWhenRestarted();
    // }
  }

  /**
   * 상세 내용 조회
   */
  private selectDetail(): void {
    this.potSymtMemberService.selectMember(this.detlVo).subscribe(res => {
      if (ObjectUtil.isNotEmpty(res.resultVo)) {
        if (ObjectUtil.isNotEmpty(res.resultVo.widrwDt)) {
          res.resultVo.widrwDt = PipeUtil.timestamp(res.resultVo.widrwDt);
        }
        this.detlVo = res.resultVo;
        let memberVo = new PotMbmtMemberVo();
        memberVo.ycgNo = res.resultVo.ycgNo;
        this.potMbmtMemberService.searchMember(memberVo).subscribe(res => {
          if (ArrayUtil.isNotEmpty(res.resultList)) {
            this.detlVo.dlvryCount = res.resultList[0].dlvryCount;
          }
        });
        this.detlVo.mobileNumber = atob(this.detlVo.mobileNumber);
        this.detlVo.phoneNumber = atob(this.detlVo.phoneNumber);
        this.imgSrc = this.detlVo.picFilepath;

        if (this.detlVo.memberTypeCd == 'MTP002') {
          this.isDlvry = true;
        } else {
          this.isDlvry = false;
        }

        if (this.detlVo.mbrLvlCd == 'ML0018' || this.detlVo.mbrLvlCd == 'ML0019') {
          this.isMbrLv = true;
        } else {
          this.isMbrLv = false;
          this.detlVo.mbrLvlExpYmd = '';
        }

        this.selectFileInfo(this.detlVo.mbspProfAtchFileId, this.uploader);
        this.selectFileInfo(this.detlVo.insrProfAtchFileId, this.uploader2);
        this.selectInsrsList(this.detlVo.ycgNo);
        this.selectCertList(this.detlVo.ycgNo);
        this.selectTrnList(this.detlVo.ycgNo);
        this.selectTrnExList(this.detlVo.ycgNo);
        this.selectRestsList(this.detlVo.ycgNo);

        this.cdr.detectChanges();
        this.changed_widrwYn();
      } else {
        this.formUtil.modalMessage('warning', 'msg.01867', 'T_CFRM_RSLT');
        this.detlVo = new PotMbmtMemberVo();
      }
    });
  }


  public potPrtmtBupaService_selectBupaList() {
    let itemSource = [];
    this.potRtmtReceService.selectDeliService(this.searchVo1).subscribe(resWkType => {
      if (StringUtil.isNotEmpty(resWkType.resultList)) {
        let elementWkType = resWkType.resultList;
        for (let index = 0; index < size(elementWkType); index++) {
          // elementWkType[index].wkType
          if (StringUtil.isNotBlank(elementWkType[index].daId)) {
            itemSource.push({ item: elementWkType[index].daId, itemNm: elementWkType[index].daNm });
          }
          // this.itemSource.push({ item: '직접입력', itemNm: '직접입력' });
        }
      }
      // itemSource.push({ item: '기타', itemNm: '기타' });
      // itemSource.push({ item: '직접입력', itemNm: '직접입력' });
      this.itemSource2 = itemSource;
    });
  }

  /**
   * 이력정보 표시
   */
  public click_History() {
    this.formUtil.showHistory(this.detlVo);
  }

  /**
   * 첨부파일 조회
   */
  private selectFileInfo(atchFileId: string, uploader: CmmFileBaseComponent): void {
    const fileList = [];
    if (atchFileId) {
      this.cmmFileService.selectFiles(atchFileId).subscribe(res => {
        const resItems = res.result;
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

  click_Regist() {
    // if (this.detlVo.widrwYn === 'Y' && StringUtil.isNotBlank(this.detlVo.widrwRsn)) {
    //   this.formUtil.modalMessage('info', 'msg.03602', 'T_INFO');
    //   return;
    // }
    // const signImg = SigCapture.HTMLTagIds.imageBox.firstChild;
    // this.detlVo.userSign = signImg === null ? '' : signImg.src;

    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if (validResult === 'true') {
      if (!this.checkedDup) { //아이디 중복확인이 안된 경우 처리
        const msg = this.localeService.messageformat('msg.03598');
        this.formUtil.modalMessage('warning', msg, 'T_WARN');
        return;
      }
      const isPwdChng = this.detlVo.pwd1.length + this.detlVo.pwd2.length;
      if (isPwdChng > 0 && this.pwdValidation(this.detlVo)) {// 유효성 체크 후
        this.detlVo.fileList = this.uploader.uploadedFilesObj;
        this.detlVo.fileList2 = this.uploader2.uploadedFilesObj;

        const name = '#tm_detlForm_widrwDt';
        const dt_name = '#dt_detlForm_widrwDt';
        this.detlVo.widrwDt = $(dt_name).val() + ' ' + $(name).val();
        this.searchVo = JSON.parse(JSON.stringify(this.detlVo));
        this.searchVo.widrwDt = new Date(this.searchVo.widrwDt);
        this.searchVo.mobileNumber = btoa(this.searchVo.mobileNumber);
        this.searchVo.phoneNumber = btoa(this.searchVo.phoneNumber);
        this.potSymtMemberService.insertMember(this.searchVo).subscribe(res => {
          this.formUtil.toastrMessage('info', 'msg.00084', 'T_INFO');
          if (this.dataParameter?.callTp === 'pop') {
            this.selectDetail();
          } else {
            this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
              this.router.navigate(['/pot/rtmt/mbmt/symt-member-mgr-d/d', res.resultVo.ycgNo], { replaceUrl: true });
            });
          }
        });
      } else {
        this.formUtil.modalMessage('warning', 'msg.00248', 'T_INFO');
      }

    } else {
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  click_Update() {
    if (this.detlVo.widrwYn === 'Y' && StringUtil.isBlank(this.detlVo.widrwRsn)) {
      this.formUtil.modalMessage('warning', 'msg.03602', 'T_INFO');
      return;
    }
    // const signImg = SigCapture.HTMLTagIds.imageBox.firstChild;
    // this.detlVo.userSign = signImg === null ? '' : signImg.src;

    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if (validResult === 'true') {
      this.detlVo.fileList = this.uploader.uploadedFilesObj;
      this.detlVo.fileList2 = this.uploader2.uploadedFilesObj;
      const isPwdChng = this.detlVo.pwd1.length + this.detlVo.pwd2.length;

      const name = '#tm_detlForm_widrwDt';
      const dt_name = '#dt_detlForm_widrwDt';
      this.detlVo.widrwDt = $(dt_name).val() + ' ' + $(name).val();
      this.searchVo = JSON.parse(JSON.stringify(this.detlVo));
      this.searchVo.widrwDt = new Date(this.searchVo.widrwDt);
      if (isPwdChng > 0) {
        if (this.pwdValidation(this.searchVo)) {
          this.searchVo.mobileNumber = btoa(this.searchVo.mobileNumber);
          this.searchVo.phoneNumber = btoa(this.searchVo.phoneNumber);
          this.potSymtMemberService.updateMember(this.searchVo).subscribe(res => {
            this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
            this.detlVo = new PotMbmtMemberVo(); // 입력폼 초기화
            this.detlVo.ycgNo = this.id;
            this.selectDetail();
          });
        }
      } else {
        this.searchVo.mobileNumber = btoa(this.searchVo.mobileNumber);
        this.searchVo.phoneNumber = btoa(this.searchVo.phoneNumber);
        this.potSymtMemberService.updateMember(this.searchVo).subscribe(res => {
          this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
          this.detlVo = new PotMbmtMemberVo(); // 입력폼 초기화

          if (this.dataParameter?.callTp === 'pop') {
            this.detlVo.ycgNo = this.dataParameter.ycgNo;
          } else {
            this.detlVo.ycgNo = this.id;
          }
          this.selectDetail();
        });
      }
      // if (isPwdChng > 0 && this.pwdValidation(this.detlVo)) {// 유효성 체크 후
      //   this.potSymtMemberService.updateMember(this.detlVo).subscribe(res => {
      //     this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
      //     this.selectDetail();
      //   });
      // } else {
      //   this.potSymtMemberService.updateMember(this.detlVo).subscribe(res => {
      //     this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
      //     this.selectDetail();
      //   });
      // }
    } else {
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  click_searchAddr() {
    window.open("/amr/jsp/jusoPopup", "jusoPop", "scrollbars=yes,width=600,height=400");
  }

  click_checkDupUserId() {
    if (StringUtil.isNotBlank(this.detlVo.userId)) {
      // 아이디 최소 최대길이 확인
      if (this.detlVo.userId.length < 2 || this.detlVo.userId.length > 50) {
        const msg = this.localeService.messageformat('msg.03615', [this.localeService.translate('L_USER_ID'), 2, 50]);
        this.formUtil.modalMessage('warning', msg, 'T_WARN');
        return;
      }
      this.potSymtMemberService.isMemberExist(this.detlVo).subscribe(res => {
        if (ObjectUtil.isNotEmpty(res.resultVo)) {
          const isExist: boolean = res.resultVo;
          if (isExist) {
            //const str = this.detlVo.userId;
            const msg = this.localeService.messageformat('msg.00605');
            this.formUtil.modalMessage('warning', msg, 'T_WARN');
          } else {
            this.checkedDup = true;
          }
        } else {
          this.formUtil.modalMessage('warning', 'msg.01867', 'T_CFRM_RSLT');
        }
      });
    } else {
      this.formUtil.modalMessage('warning', 'msg.03599', 'T_WARN');
    }
  }


  /**
   * 비밀번호 유효성 체크 
   */
  public pwdValidation(pwdChngVo: PotMbmtMemberVo) {
    // 입력된 신규비밀번호가 일치하지 않습니다.
    if (pwdChngVo.pwd1 !== pwdChngVo.pwd2) {
      this.formUtil.modalMessage('warning', 'msg.00097', 'T_CFRM_RSLT');
      return false;
    }

    // 비밀번호에 아이디가 포함되었습니다.
    if (pwdChngVo.pwd1.indexOf(pwdChngVo.userId) > -1) {
      this.formUtil.modalMessage('warning', 'msg.00044', 'T_CFRM_RSLT');
      return false;
    }
    /*
        // 숫자, 대문자, 소문자, 특수문자 조합으로 8~15자리를 사용해야 합니다.  // 이 부분은 회원 가입할 때만 처리하는 걸로?
        if(pwdChngVo.pwd1 && pwdChngVo.pwd1 === pwdChngVo.pwd2){
          if(!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#\$%\^&\*]).{8,15}$/.test(pwdChngVo.pwd1)){
            this.formUtil.modalMessage('warning', 'msg.00041', 'T_CFRM_RSLT'); 
            return false;
          }
        }
    */
    // 같은 문자를 4번 이상 사용하실 수 없습니다.
    if (/(\w)\1\1\1/.test(pwdChngVo.pwd1)) {
      this.formUtil.modalMessage('warning', 'msg.00043', 'T_CFRM_RSLT');
      return false;
    }
    return true;
  }

  public selectInsrsList(ycgNo: string) {
    this.potSymtMemberService.selectInsrList(ycgNo).subscribe(res => {
      this.insrList = new wjcCore.CollectionView(ArrayUtil.fill(res.resultList, 'chkSel', false)); // 조회결과 Grid세팅
      this.oldInsrList = JSON.parse(JSON.stringify(this.insrList));
      console.debug('res=' + res);
    });
  }

  private selectCertList(ycgNo: string) {
    this.potSymtMemberService.selectCertList(ycgNo).subscribe(res => {
      this.certList = new wjcCore.CollectionView(ArrayUtil.fill(res.resultList, 'chkSel', false)); // 조회결과 Grid세팅
      this.oldCertList = JSON.parse(JSON.stringify(this.certList));
      console.debug('res=' + res);
    });
  }

  private selectTrnList(ycgNo: string) {
    this.potRtmtTrngService.selectMemberTrngList(parseInt(ycgNo)).subscribe(res => {
      for (let index = 0; index < res.resultList.length; index++) {
        const element = res.resultList[index];
        if (element.trnTitleNm == '') {
          element.trnTitleNm = element.trnDtlNm;
        }
      }
      this.trnList = new wjcCore.CollectionView(ArrayUtil.fill(res.resultList, 'chkSel', false)); // 조회결과 Grid세팅
      console.debug('res=' + res);
    });
  }

  private selectTrnExList(ycgNo: string) {
    this.potSymtMemberService.selectTrnList(ycgNo).subscribe(res => {
      this.trnList_2 = new wjcCore.CollectionView(ArrayUtil.fill(res.resultList, 'chkSel', false)); // 조회결과 Grid세팅
      this.oldTrnList = JSON.parse(JSON.stringify(this.trnList_2));
      console.debug('res=' + res);
    });
  }

  selectRestsList(ycgNo: string) {
    this.potSymtMemberService.selectRestList(ycgNo).subscribe(res => {
      this.restList = new wjcCore.CollectionView(ArrayUtil.fill(res.resultList, 'chkSel', false)); // 조회결과 Grid세팅
      this.oldRestList = JSON.parse(JSON.stringify(this.restList));
      console.debug('res=' + res);
    });
  }

  private selectHistoryList(ycgNo: string) {
    this.potSymtMemberService.selectHistoryList(ycgNo).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        for (let index = 0; index < res.resultList.length; index++) {
          res.resultList[index].rcptDt = PipeUtil.timestamp(res.resultList[index].rcptDt);
          res.resultList[index].dlvryDt = PipeUtil.timestamp(res.resultList[index].dlvryDt);
          res.resultList[index].storDt = PipeUtil.timestamp(res.resultList[index].storDt);
        }
        // this.paging.pagingInfo.totalRecordCount = res.resultList.length;
        this.hisList = new wjcCore.CollectionView(ArrayUtil.fill(res.resultList, 'chkSel', false)); // 조회결과 Grid세팅
      }
    });
  }

  /**
   * Grid initailize : 그리드 초기화
   */
  public event_initGrid(flexGrid: WjFlexGrid, type: string) {
    let gridLayout = [];
    switch (type) {
      case 'insr':
        gridLayout = [
          { header: '', binding: 'chkSel', width: 40 },
          { header: 'L_INSR_NM', binding: 'insrCd', width: '*', align: 'left', dataMap: WijmoUtil.buildDataMap('COM_0088', 'LABEL'), cssClass: 'wijmo-cell-edit' },
          { header: 'L_VALD_STRT_DT', binding: 'valdStrYmd', width: 100, align: 'center' },
          { header: 'L_VALD_END_DT', binding: 'valdEndYmd', width: 100, align: 'center', format: 'n0' },
        ];
        break;
      case 'trn':
        gridLayout = [
          { header: '', binding: 'chkSel', width: 40 },
          { header: 'L_CRTFITE_NM', binding: 'comnCd', width: '*', align: 'left' },
          { header: 'L_VALD_STRT_DT', binding: 'comnCdNm', width: 100, align: 'center' },
          { header: 'L_VALD_END_DT', binding: 'pageSize', width: 100, align: 'center', format: 'n0' },
        ];
        break;
      case '신청내역':

        break;
    }
    WijmoUtil.setGridHeader(flexGrid);
  }

  public event_initGrid3(flexGrid: WjFlexGrid) {
    // var s = 'trnStrYmd'.concat('trnEndYmd');
    const gridLayout = [
      { header: this.localeService.translate('L_TRNG_ID'), binding: 'trnCrsId', width: 100, align: 'center' },
      { header: this.localeService.translate('L_TRNG_COUR'), binding: 'trnCrsCd', width: '*', align: 'center', dataMap: WijmoUtil.buildDataMap('COM_0105', 'LABEL') },
      { header: this.localeService.translate('L_TRNG_YEAR'), binding: 'trnTrsYr', width: '*', align: 'center' },
      { header: this.localeService.translate('L_TRNG_COUNT'), binding: 'trnCrsTm', width: '*', align: 'center' },
      { header: this.localeService.translate('L_TRNG_TITLE'), binding: 'trnTitleNm', width: '2*', align: 'left' },
      { header: this.localeService.translate('L_TRNG_COM'), binding: 'trnComStat', width: '*', align: 'center', dataMap: WijmoUtil.buildDataMap('POT_0072', 'LABEL') },
      { header: this.localeService.translate('L_TRNG_STR_YMD'), binding: 'trnStrYmd', width: '*', align: 'center' },
      { header: this.localeService.translate('L_TRNG_END_YMD'), binding: 'trnEndYmd', width: '*', align: 'center' },
      { header: this.localeService.translate('L_TRNG_EFF_STR_DATE'), binding: 'effStrYmd', width: '*', align: 'center' },
      { header: this.localeService.translate('L_TRNG_EFF_END_DATE'), binding: 'effEndYmd', width: '*', align: 'center' },
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
    // this.selectHistoryList(this.detlVo.ycgNo);
  }

  public event_initGrid4(flexGrid: WjFlexGrid) {
    // var s = 'trnStrYmd'.concat('trnEndYmd');
    const gridLayout = [
      { header: this.localeService.translate('L_RSRV_NO'), binding: 'rcptSeq', width: 80, align: 'center' },
      { header: this.localeService.translate('L_ACAP_DT'), binding: 'rcptDt', width: '2*', align: 'center' },
      { header: this.localeService.translate('L_FRM_MCHN_NM'), binding: 'mchnDtlNm', width: '3*', align: 'left' },
      { header: this.localeService.translate('형식'), binding: 'formNm', width: '*', align: 'left' },
      { header: this.localeService.translate('규격'), binding: 'amdType', width: '*', align: 'left' },
      { header: this.localeService.translate('L_RSRV_DT'), binding: 'rentBgnYmd', width: '*', align: 'center' },
      { header: this.localeService.translate('L_XPIR_DT_01'), binding: 'rentEndYmd', width: '*', align: 'center' },
      { header: this.localeService.translate('운송유형'), binding: 'dlvryType', width: '*', align: 'center', dataMap: WijmoUtil.buildDataMap('RTM_0002') },
      { header: this.localeService.translate('L_PRCS_STTS'), binding: 'odrStsCd', width: '*', align: 'center', dataMap: WijmoUtil.buildDataMap('POT_0078') },
      { header: this.localeService.translate('L_RNTL_FEE'), binding: 'rentlAmtTotal', width: '*', align: 'right' },
      { header: this.localeService.translate('L_OTSTD_AMT'), binding: 'payAmt', width: '*', align: 'right' },
      { header: this.localeService.translate('L_WRKR'), binding: 'workerNm', width: '*', align: 'center' },
      { header: this.localeService.translate('L_RCPNT'), binding: 'rcptUsrId', width: '*', align: 'center' },
      { header: this.localeService.translate('메모'), binding: 'rcptMm', width: '2*', align: 'left' },
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
    this.selectHistoryList(this.detlVo.ycgNo);
  }

  formatDate(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0'); // 월은 0부터 시작하므로 +1
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
  }

  public onCellEditEnded(flexGrid: WjFlexGrid, args: wjcGrid.CellEditEndingEventArgs) {
    const colIndex = args.col; // 현재 편집 중인 열의 인덱스
    const row = args.row;
    const grid = flexGrid;
    if (colIndex === 1) {
      const newValue = grid.getCellData(row, colIndex, true);
      const date = new Date(grid.getCellData(row, 3, true));
      switch (newValue) {
        case '1차제한':
          date.setDate(date.getDate() + 7);
          break;
        case '2차제한':
          date.setDate(date.getDate() + 30);
          break;
        case '3차제한':
          date.setDate(date.getDate() + 90);
          break;
        default:
          break;
      }
      console.log(date);
      const updateValue = this.formatDate(date);
      grid.setCellData(row, 4, updateValue);
    }
  }

  public changed_mbrLvlCd() {
    if (this.detlVo.mbrLvlCd == 'ML0018' || this.detlVo.mbrLvlCd == 'ML0019') {
      this.isMbrLv = true;
    } else {
      this.isMbrLv = false;
      this.detlVo.mbrLvlExpYmd = '';
    }
  }


  public click_insertEditRow(editList: wjcCore.CollectionView, type: string) {
    let addItem;
    switch (type) {
      case 'insr':
        addItem = new ComInsrVo();
        break;
      case 'cert':
        addItem = new ComCertVo();
        break;
      case 'trn':
        addItem = new ComTrnVo();
        break;
      case 'trn_2':
        addItem = new ComTrnExVo();
        break;
      case '신청내역':
        break;
      case 'rest':
        addItem = new ComRestVo();
        addItem.valdStrYmd = this.formatDate(new Date());
        break;
    }
    editList.beginUpdate();
    editList.addNew(addItem, true);
    editList.endUpdate(); // 변경된 itemList를 그리드에 반영
  }

  /**
   * row Delete Button Event
   */
  public click_deleteEditRow(editList: wjcCore.CollectionView, type: string) {
    editList.beginUpdate();
    switch (type) {
      case 'insr':
        for (let i = editList.items.length - 1; i >= 0; i--) {
          const item: ComInsrVo = editList.items[i];
          if (item.chkSel) editList.remove(item);
        }
        break;
      case 'cert':
        for (let i = editList.items.length - 1; i >= 0; i--) {
          const item: ComCertVo = editList.items[i];
          if (item.chkSel) editList.remove(item);
        }
        break;
      case 'trn':
        for (let i = editList.items.length - 1; i >= 0; i--) {
          const item: ComTrnVo = editList.items[i];
          if (item.chkSel) editList.remove(item);
        }
        break;
      case 'trn_2':
        for (let i = editList.items.length - 1; i >= 0; i--) {
          const item: ComTrnExVo = editList.items[i];
          if (item.chkSel) editList.remove(item);
        }
        break;
      case '신청내역':
        break;
      case 'rest':
        for (let i = editList.items.length - 1; i >= 0; i--) {
          const item: ComRestVo = editList.items[i];
          if (item.chkSel) editList.remove(item);
        }
        break;
    }

    editList.endUpdate(); // 변경된 itemList를 그리드에 반영
  }

  public click_applyAll(editList: wjcCore.CollectionView, type: string) {
    switch (type) {
      case "insr":
        for (let index = 0; index < editList.items.length; index++) {
          const element = editList.items[index];
          if (StringUtil.isBlank(element.insrCd) || StringUtil.isBlank(element.valdStrYmd) || StringUtil.isBlank(element.valdEndYmd)) {
            const msg = this.localeService.messageformat('msg.00265', [
              this.localeService.translate('L_INSR_NM') + ", " +
              this.localeService.translate('L_VALD_STRT_DT') + ", " +
              this.localeService.translate('L_VALD_END_DT') + ", "]);
            this.formUtil.modalMessage('warning', msg, 'T_WARN');
            this.tabSet.tabs[0].active = true;
            return;
          } else if (!DateUtil.checkDateRange(element.valdStrYmd, element.valdEndYmd)) {
            const msg = this.localeService.messageformat('msg.03614', [this.localeService.translate('L_VALD_STRT_DT'), this.localeService.translate('L_VALD_END_DT')]);
            this.formUtil.modalMessage('warning', msg, 'T_WARN');
            this.tabSet.tabs[0].active = true;
            return;
          }
          else {
          }
        }

        for (let index = 0; index < editList.items.length; index++) {
          const element = editList.items[index];
          for (let index2 = 0; index2 < editList.items.length; index2++) {
            const element2 = editList.items[index2];
            if (index != index2 && element.insrCd == element2.insrCd) {
              const msg = this.localeService.messageformat('msg.01376', [this.localeService.translate('L_INSR_NM')]);
              this.formUtil.modalMessage('warning', msg, 'T_WARN');
              this.tabSet.tabs[0].active = true;
              return;
            } else {
              this.oldInsrList._src = this.insrList._src;
            }
          }
        }
        break;
      case "cert":
        for (let index = 0; index < editList.items.length; index++) {
          const element = editList.items[index];
          if (StringUtil.isBlank(element.valdEndYmd)) {
            element.valdEndYmd = "9999-12-31";
          }
          if (StringUtil.isBlank(element.certiCd) || StringUtil.isBlank(element.valdStrYmd)) {
            const msg = this.localeService.messageformat('msg.00265', [
              this.localeService.translate('L_CRTFITE_NM') + ", " +
              this.localeService.translate('L_VALD_STRT_DT') + ", "]);
            this.formUtil.modalMessage('warning', msg, 'T_WARN');
            this.tabSet.tabs[1].active = true;
            return;
          } else if (!DateUtil.checkDateRange(element.valdStrYmd, element.valdEndYmd)) {
            const msg = this.localeService.messageformat('msg.03614', [this.localeService.translate('L_VALD_STRT_DT'), this.localeService.translate('L_VALD_END_DT')]);
            this.formUtil.modalMessage('warning', msg, 'T_WARN');
            this.tabSet.tabs[1].active = true;
            return;
          }
          else {
          }
        }
        for (let index = 0; index < editList.items.length; index++) {
          const element = editList.items[index];
          for (let index2 = 0; index2 < editList.items.length; index2++) {
            const element2 = editList.items[index2];
            if (index != index2 && element.certiCd == element2.certiCd) {
              const msg = this.localeService.messageformat('msg.01376', [this.localeService.translate('L_CRTFITE_NM')]);
              this.formUtil.modalMessage('warning', msg, 'T_WARN');
              this.tabSet.tabs[1].active = true;
              return;
            } else {
              this.oldCertList._src = this.certList._src;
            }
          }
        }
        break;
      case "trn_2":
        for (let index = 0; index < editList.items.length; index++) {
          const element = editList.items[index];
          if (StringUtil.isBlank(element.trnTitleNm) || StringUtil.isBlank(element.valdStrYmd) || StringUtil.isBlank(element.valdEndYmd)) {
            const msg = this.localeService.messageformat('msg.00265', [
              this.localeService.translate('외부교육명') + ", " +
              this.localeService.translate('L_VALD_STRT_DT') + ", " +
              this.localeService.translate('L_VALD_END_DT') + ", "]);
            this.formUtil.modalMessage('warning', msg, 'T_WARN');
            this.tabSet.tabs[2].active = true;
            return;
          } else if (!DateUtil.checkDateRange(element.valdStrYmd, element.valdEndYmd)) {
            const msg = this.localeService.messageformat('msg.03614', [this.localeService.translate('L_VALD_STRT_DT'), this.localeService.translate('L_VALD_END_DT')]);
            this.formUtil.modalMessage('warning', msg, 'T_WARN');
            this.tabSet.tabs[2].active = true;
            return;
          }
          else {
          }
        }
        // for (let index = 0; index < editList.items.length; index++) {
        //   const element = editList.items[index];
        //   for (let index2 = 0; index2 < editList.items.length; index2++) {
        //     const element2 = editList.items[index2];
        //     if (index != index2 && element.certiCd == element2.certiCd) {
        //       const msg = this.localeService.messageformat('msg.01376', [this.localeService.translate('L_CRTFITE_NM')]);
        //       this.formUtil.modalMessage('warning', msg, 'T_WARN');
        //       this.tabSet.tabs[1].active = true;
        //       return;
        //     } else {
        //       this.oldCertList._src = this.certList._src;
        //     }
        //   }
        // }
        break;
      case "rest":
        for (let index = 0; index < editList.items.length; index++) {
          const element = editList.items[index];
          if (StringUtil.isBlank(element.restCd) || StringUtil.isBlank(element.valdStrYmd) || StringUtil.isBlank(element.valdEndYmd)) {
            const msg = this.localeService.messageformat('msg.00265', [
              "제한유형, " +
              this.localeService.translate('L_VALD_STRT_DT') + ", " +
              this.localeService.translate('L_VALD_END_DT') + ", "]);
            this.formUtil.modalMessage('warning', msg, 'T_WARN');
            this.tabSet.tabs[0].active = true;
            return;
          } else if (!DateUtil.checkDateRange(element.valdStrYmd, element.valdEndYmd)) {
            const msg = this.localeService.messageformat('msg.03614', [this.localeService.translate('L_VALD_STRT_DT'), this.localeService.translate('L_VALD_END_DT')]);
            this.formUtil.modalMessage('warning', msg, 'T_WARN');
            this.tabSet.tabs[0].active = true;
            return;
          }
          else {
          }
        }

        for (let index = 0; index < editList.items.length; index++) {
          const element = editList.items[index];
          for (let index2 = 0; index2 < editList.items.length; index2++) {
            const element2 = editList.items[index2];
            if (index != index2 && element.restCd == element2.restCd) {
              const msg = this.localeService.messageformat('msg.01376', ["제한유형"]);
              this.formUtil.modalMessage('warning', msg, 'T_WARN');
              this.tabSet.tabs[0].active = true;
              return;
            } else {
              this.oldRestList._src = this.restList._src;
            }
          }
        }
        break;
      default:
        break;
    }

    if (editList.items.length == 0) {
      this.potSymtMemberService.applyDeleteAll(this.detlVo.ycgNo, type).subscribe(res => {
        if (res.result === 'success') {
          this.formUtil.toastrMessage('info', 'msg.00116', 'T_INFO');
        }
      });
    } else {
      ArrayUtil.fill(editList.items, 'ycgNo', this.detlVo.ycgNo);
      this.potSymtMemberService.applyAll(editList.items, type).subscribe(res => {
        if (res.result === 'success') {
          this.formUtil.toastrMessage('info', 'msg.00116', 'T_INFO');
        }
      });
    }
  }

  public click_applyAllTab(editList: wjcCore.CollectionView, type: string, tabIndex: number, event: any) {
    if (editList.items.length == 0) {
      this.potSymtMemberService.applyDeleteAll(this.detlVo.ycgNo, type).subscribe(res => {
        if (res.result === 'success') {
          this.formUtil.toastrMessage('info', 'msg.00116', 'T_INFO');
          this.selectInsrsList(this.detlVo.ycgNo);
          this.selectCertList(this.detlVo.ycgNo);
          this.selectRestsList(this.detlVo.ycgNo);


          // this.event_selectTab(tabIndex, event);
        }
      });
    } else {
      ArrayUtil.fill(editList.items, 'ycgNo', this.detlVo.ycgNo);
      this.potSymtMemberService.applyAll(editList.items, type).subscribe(res => {
        if (res.result === 'success') {
          this.formUtil.toastrMessage('info', 'msg.00116', 'T_INFO');
          this.selectInsrsList(this.detlVo.ycgNo);
          this.selectCertList(this.detlVo.ycgNo);
          this.selectRestsList(this.detlVo.ycgNo);
        }
      });
    }
    console.log(tabIndex);
    this.tabSet.tabs[tabIndex].active = true;
  }

  public changed_widrwYn() {
    console.log(this.detlVo.widrwYn);
    if (this.id !== '_new') {
      if (this.detlVo.widrwYn === 'Y') {
        this.widrwRsn.readOnly = false;
        this.widrwDt.readOnly = false;
      } else {
        if (this.dataParameter?.callPg != 'trng') {
          this.widrwRsn.readOnly = true;
          this.widrwDt.readOnly = true;
          this.widrwRsn.value = '';
        }
      }
    }
  }


  public event_selectTab(tabIndex: number, event: any) {
    // console.log('event_selectTab');
    // console.log(JSON.stringify(this.oldInsrList._src) === JSON.stringify(this.insrList._src))
    switch (this.beforeTab) {
      // 보험정보 변경사항
      case 0:
        if (JSON.stringify(this.oldInsrList._src) != JSON.stringify(this.insrList._src)) {
          this.formUtil.confirmMessage((confirmResult) => {
            if (confirmResult) {
              this.click_applyAll(this.insrList, 'insr');
            }
          }, 'msg.03603', 'T_INFO');
        }
        break;

      case 1:
        // 자격증정보 변경사항
        if (JSON.stringify(this.oldCertList._src) != JSON.stringify(this.certList._src)) {
          this.formUtil.confirmMessage((confirmResult) => {
            if (confirmResult) {
              this.click_applyAll(this.certList, 'cert');
            }
          }, 'msg.03603', 'T_INFO');
        }
        break;
      case 2:
        // 자격증정보 변경사항
        break;
      case 3:
        // 자격증정보 변경사항
        break;
      case 4:
        //이용제한 변경사항
        if (JSON.stringify(this.oldRestList._src) != JSON.stringify(this.restList._src)) {
          this.formUtil.confirmMessage((confirmResult) => {
            if (confirmResult) {
              this.click_applyAll(this.insrList, 'rest');
            }
          }, 'msg.03603', 'T_INFO');
        }
        break;
      default:
        break;
    }
    if (!event.hasOwnProperty('tabset')) {
      return;
    }
    this.beforeTab = tabIndex;
  }

  public click_sign() {
    if (this.textinputUserNm.value.length === 0) {
      this.formUtil.modalMessage('warning', 'msg.03596', 'T_INFO');
      return;
    } else {
      SigCapture.fullName = this.textinputUserNm.value;
    }
    /*
    */
    const imageBox = (<HTMLElement>document.getElementById("imageBox"));

    if (null != imageBox.firstChild) {
      imageBox.removeChild(imageBox.firstChild);
    }
    if (window.sdkPtr && window.sdkPtr.running) {
      SigCapture.Capture();
    } else {
      console.log(123);
      SessionControl.actionWhenRestarted();
      return;
    }
  }

  public changed_memberTypeCd() {
    if (this.detlVo.memberTypeCd == 'MTP001') {
      this.isDlvry = false;
    } else {
      this.isDlvry = true;
    }
  }

  public click_exportExcel(flexGrid: CmmWjFlexGridComponent, name: string) {
    this.exportExcel(flexGrid, this.detlVo.userNm + '_' + name);
  }

  public click_exportPdf(flexGrid: CmmWjFlexGridComponent, name: string) {
    this.exportPdf(flexGrid, this.detlVo.userNm + '_' + name);
  }

  public blured_mobileNumber() {
    this.detlVo.mobileNumber = PipeUtil.phone(this.detlVo.mobileNumber, 'normal');
  }
  public blured_phoneNumber() {
    this.detlVo.phoneNumber = PipeUtil.phone(this.detlVo.phoneNumber, 'normal');
  }

  click_Picture() {
    const initParam = {
    };
    let popupRef: BsModalRef = this.modalService.show(
      PicturePopupComponent,
      { class: "modal-lg", ignoreBackdropClick: true, initialState: initParam }
    );
    const subscription = this.modalService.onHidden.subscribe(
      (reason: string) => {
        if (this.formUtil.checkClosePopup(this.popupRef)) {
          if (popupRef.content.confirm) {
            this.detlVo.picFilepath = popupRef.content.file;
            console.log(popupRef.content.file);
            console.log(this.detlVo.picFilepath);
            subscription.unsubscribe();

            this.imgSrc = this.detlVo.picFilepath;
          }
          if (popupRef.content.ncamera === false) {
            this.formUtil.modalMessage('warning', 'msg.03622', 'T_INFO');
            subscription.unsubscribe();
          }
        }
      }
    );
  }

  delete_Picture() {
    this.detlVo.picFilepath = '';
    this.imgSrc = '/amr/angular/assets/img/no-image.gif';
  }

  click_cnfrmRntlPrint() {
    const initParam = {
      userNo: this.detlVo.ycgNo,
    };
    let popupRef: BsModalRef = this.modalService.show(
      cnfrmRntlPrintPopupComponent,
      { class: "modal-lg", ignoreBackdropClick: true, initialState: initParam }
    );
    const subscription = this.modalService.onHidden.subscribe(
      (_reason: string) => {
        if (this.formUtil.checkClosePopup(this.popupRef)) {
          if (popupRef.content.confirm) {
            subscription.unsubscribe();
          }
        }
      }
    );
  }


  _click_Before() {
    try {
      // 현재 mchnId가 mchnList에서 몇 번째에 있는지 찾음
      const currentIndex = this.ycgNoList.findIndex(item => item === this.detlVo.ycgNo);
      this.firstR = true;
      // 이전 항목이 있는 경우에만 처리
      if (currentIndex > 0) {
        const prevMchnId = this.ycgNoList[currentIndex - 1];

        this.PlatformLocation.replaceState({ searchVo: JSON.stringify(this.searchVoBefore) }, null, null);

        // 이전 mchnId로 상세 페이지 이동
        this.router.navigate(['/pot/rtmt/mbmt/symt-member-mgr-d/d', prevMchnId], {
          state: { ycgNoList: this.ycgNoList, searchVo: this.searchVoBefore }
        });
      }
    } catch (error) {
    }
  }

  _click_After() {
    try {
      // 현재 mchnId가 mchnList에서 몇 번째에 있는지 찾음
      const currentIndex = this.ycgNoList.findIndex(item => item === this.detlVo.ycgNo);
      this.firstR = true;
      // 이전 항목이 있는 경우에만 처리
      if (currentIndex < this.ycgNoList.length - 1) {
        const prevMchnId = this.ycgNoList[currentIndex + 1];

        this.PlatformLocation.replaceState({ searchVo: JSON.stringify(this.searchVoBefore) }, null, null);

        // 이전 mchnId로 상세 페이지 이동
        this.router.navigate(['/pot/rtmt/mbmt/symt-member-mgr-d/d', prevMchnId], {
          state: { ycgNoList: this.ycgNoList, searchVo: this.searchVoBefore }
        });
      }
    } catch (error) {
    }
  }

  click_List() {
    this.PlatformLocation.replaceState({ searchVo: JSON.stringify(this.searchVoBefore) }, null, null);
    this.router.navigate(['/pot/rtmt/mbmt/symt-member-mgr'], {
      state: { searchVo: this.searchVoBefore }
    });
  }
  public updateDayList(month: string) {
    const monthNum = String(month);
    let dayCount = 31;

    if (['APR', 'JUN', 'SEP', 'NOV'].includes(monthNum)) {
      dayCount = 30;
    } else if (monthNum === 'FEB') {
      dayCount = 28; // 윤년 계산은 필요 시 추가
    }

    this.dayList = Array.from({ length: dayCount }, (_, i) => ({
      item: (i + 1).toString().padStart(2, '0'),
      itemNm: `${i + 1}일`
    }));
  }
}

