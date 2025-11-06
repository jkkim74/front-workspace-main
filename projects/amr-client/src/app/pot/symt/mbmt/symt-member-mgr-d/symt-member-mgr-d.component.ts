import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, HostListener, Injectable, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, ActivatedRouteSnapshot, Router, RouterStateSnapshot } from '@angular/router';
import { ArrayUtil, CmmBase, CmmCodeService, CmmFileBaseComponent, CmmFileMultiUploadComponent, CmmFileService, CmmLocaleService, CmmTextareaComponent, CmmTextinputComponent, ColumnProvider, DateUtil, FileVo, FormUtil, ObjectUtil, PageHeaderVo, PipeUtil, StringUtil, WijmoUtil } from 'cmm-lib';
import { PotSymtMemberVo } from '../model/pot-symt-member-vo';
import { FormGroup } from '@angular/forms';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';
import { LoginUserInfoVo } from 'projects/amr-client/src/app/cmm/model/login-user-info-vo';
import { CmmLoginService } from 'projects/amr-client/src/app/cmm/services/cmm-login.service';
import { PotMyptNtarService } from '../../../mypt/cmmn/service/pot-mypt-ntar.service';
import { PotSymtMemberService } from '../service/pot-symt-member.service';

import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';
import { WjMultiRow } from '@grapecity/wijmo.angular2.grid.multirow';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import { ComInsrVo } from '../model/com-insr-vo';
import { ComCertVo } from '../model/com-cert-vo';
import { ComTrnVo } from '../model/com-trn-vo';
import { WijmoDateinputComponent, WijmoSelectboxComponent } from 'com-lib';
import { OgaPwdChkPopupComponent } from '../../../../com/popup/oga-pwd-chk-popup/oga-pwd-chk-popup.component';
import { HTMLIds } from 'projects/amr-client/src/app/sigcaptx/SigCaptX-Globals';
import { SessionControl } from 'projects/amr-client/src/app/sigcaptx/SigCaptX-SessionControl';
import { PlatformLocation } from '@angular/common';

@Injectable()
export class SymtMemberMgrDResolveService {
  constructor(
    private comCodeService?: CmmCodeService
  ) { }
  // COM_0027 성별코드 POT_0065 회원등급 COM_0016   , POT_0067 농기계 보험 코드,사이트구분코드 COM_0083 ,사용자상태 코드 COM_0082
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return Promise.all([
      this.comCodeService.setComCodeList('COM_0027,COM_0016,POT_0065,POT_0067,POT_0068,COM_0082,COM_0083, POT_0070')
    ]);
  }
}

@Component({
  selector: 'symt-member-mgr-d',
  templateUrl: './symt-member-mgr-d.component.html',
  styleUrls: ['./symt-member-mgr-d.component.css']
})
export class SymtMemberMgrDComponent extends CmmBase implements OnInit, AfterViewInit {
  private id: string;
  public detlVo: PotSymtMemberVo = new PotSymtMemberVo();
  public searchVoBefore: PotSymtMemberVo = new PotSymtMemberVo();

  public pageHeader: PageHeaderVo = new PageHeaderVo();
  public loginUserInfoVo: LoginUserInfoVo;
  public detlForm: FormGroup;
  private formUtil: FormUtil;

  public userIdList: Array<any> = [];


  public isRegist = false; // 등록인지
  public detlEdit = true; // 관리자 페이지므로 
  public userIdReadOnly = true; // User Id 읽기모드 여부
  public checkedDup = false; // 중복 체크 완료 여부
  public locationActive = false;
  public first = false;
  public end = false;
  public firstR = false;

  public insrList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public certList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public trnList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  public wijmoSelectboxComponent = WijmoSelectboxComponent;
  public wijmoDateinputComponent = WijmoDateinputComponent;

  public pot0067DataMap;
  public pot0068DataMap;

  public popupRef: BsModalRef;
  public popRslt: string = 'N'; // 비밀번호 확인결과
  public isDisabled = true; // 수정버튼 활성화 여부
  @ViewChild('fileUploader') uploader: CmmFileMultiUploadComponent;
  @ViewChild('fileUploader2') uploader2: CmmFileMultiUploadComponent;

  @ViewChild('textinputUserNm') public textinputUserNm?: CmmTextinputComponent;
  @ViewChild('widrwRsn') public widrwRsn: CmmTextareaComponent;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private potSymtMemberService: PotSymtMemberService,
    private cmmLoginService: CmmLoginService,
    private cmmFileService: CmmFileService,
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cdr: ChangeDetectorRef,
    private PlatformLocation: PlatformLocation,
    public elRef: ElementRef
  ) {
    super(elRef, router, route);
    this.loginUserInfoVo = this.cmmLoginService.loginUserInfoVo;
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  @HostListener('window:message', ['$event'])
  onMessage(event: MessageEvent): void {
    // 팝업 창에서 전송한 데이터 수신
    //    console.log('event.data='+event.data);
    const result = event.data;
    this.detlVo.zipCode = result.zipNo;
    this.detlVo.roadNoAddr = result.roadAddrPart1 + result.roadAddrPart2;
    this.detlVo.lotNoAddr = result.jibunAddr;
    this.detlVo.dtlAddr = result.addrDetail;
  }

  ngOnInit(): void {
    this.pageHeader.scrnId = this.scrnId;
    this.route.params.subscribe(params => {
      if(this.firstR) location.reload();
      this.id = params['id'];
      //      console.log('id=' + this.id);
      this.pot0067DataMap = WijmoUtil.buildDataMap('POT_0067', 'CODELABEL', 'select');
      this.pot0068DataMap = WijmoUtil.buildDataMap('POT_0068', 'CODELABEL', 'select');


      const state = history.state;
      if (state?.searchVo) {
        this.searchVoBefore = state?.searchVo;
      }
      if (state?.userIdList) {
        this.locationActive = true;
        this.userIdList = state?.userIdList;
        console.log(this.userIdList);
        const currentIndex = this.userIdList.findIndex(item => item === Number(this.id));
        console.log(currentIndex);
        this.first = currentIndex == 0;
        this.end = currentIndex == this.userIdList.length - 1
        console.log(this.first, this.end);
      }

      if (this.id === '_new') {
        this.pageHeader.title = 'T_USER_NEW'; // 회원정보
        this.isRegist = true;
        this.userIdReadOnly = false;
        this.detlVo = new PotSymtMemberVo(); // 입력폼 초기화

        this.detlVo.widrwYn = 'N';
        this.detlVo.gndrCd = 'M';
        this.detlVo.rentlOffCd = 'OFF001';
        console.log(this.widrwRsn);
        // this.widrwRsn.readOnly = true;
        this.detlForm = this.formUtil.getFormGroup(this.detlVo, this.detlVo.inputValid);
      } else {
        this.pageHeader.title = 'T_USER_INQT'; // 회원정보
        this.detlVo.userId = this.id;
        this.detlForm = this.formUtil.getFormGroup(this.detlVo, this.detlVo.inputValid);
        this.selectDetail();


      }
    });
  }



  ngAfterViewInit(): void {
    this.popRslt = 'Y';
    this.isDisabled = false;
    // this.selectDetail();
  }

  /**
   * 상세 내용 조회
   */
  private selectDetail(): void {
    this.potSymtMemberService.selectMember(this.detlVo).subscribe(res => {
      if (ObjectUtil.isNotEmpty(res.resultVo)) {
        this.detlVo = res.resultVo;
        this.detlVo.mobileNumber = atob(this.detlVo.mobileNumber);
        this.detlVo.phoneNumber = atob(this.detlVo.phoneNumber);

        if (this.detlVo.widrwYn == 'Y') {
          this.widrwRsn.readOnly = false;
        } else {
          this.widrwRsn.readOnly = true;
        }

        if (this.detlVo.widrwDt.length > 0) {
          this.detlVo.widrwDt = DateUtil.formatDate(new Date(this.detlVo.widrwDt));
        }
      } else {
        this.formUtil.modalMessage('warning', 'msg.01867', 'T_CFRM_RSLT');
        this.detlVo = new PotSymtMemberVo();
      }
    });
  }

  /**
   * 이력정보 표시
   */
  public click_History() {
    this.formUtil.showHistory(this.detlVo);
  }

  click_Regist() {
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if (validResult === 'true') {
      if (!this.checkedDup) { //아이디 중복확인이 안된 경우 처리
        const msg = this.localeService.messageformat('msg.00605');
        this.formUtil.modalMessage('warning', msg, 'T_WARN');
        return;
      }
      const isPwdChng = this.detlVo.pwd1.length + this.detlVo.pwd2.length;
      if (isPwdChng > 0 && this.pwdValidation(this.detlVo)) {// 유효성 체크 후

        let conVo = JSON.parse(JSON.stringify(this.detlVo));
        conVo.mobileNumber = btoa(conVo.mobileNumber);
        conVo.phoneNumber = btoa(conVo.phoneNumber);
        this.potSymtMemberService.insertMember(conVo).subscribe(res => {
          this.formUtil.toastrMessage('info', 'msg.00084', 'T_INFO');
          this._click_List();
        });
      }

    } else {
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  click_Update() {
    this.detlVo.widrwDt = '';
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if (validResult === 'true') {
      // this.detlVo.fileList = this.uploader.uploadedFilesObj;
      // this.detlVo.fileList2 = this.uploader2.uploadedFilesObj;
      const isPwdChng = this.detlVo.pwd1.length + this.detlVo.pwd2.length;
      if (isPwdChng > 0) {
        if (this.pwdValidation(this.detlVo)) {
          let conVo = JSON.parse(JSON.stringify(this.detlVo));
          conVo.mobileNumber = btoa(conVo.mobileNumber);
          conVo.phoneNumber = btoa(conVo.phoneNumber);
          this.potSymtMemberService.updateMember(conVo).subscribe(res => {
            this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
            this.selectDetail();
          });
        }
      } else {
        let conVo = JSON.parse(JSON.stringify(this.detlVo));
        conVo.mobileNumber = btoa(conVo.mobileNumber);
        conVo.phoneNumber = btoa(conVo.phoneNumber);
        this.potSymtMemberService.updateMember(conVo).subscribe(res => {
          this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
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
  public pwdValidation(pwdChngVo: PotSymtMemberVo) {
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

  public event_changedWidrwYn(value) {
    console.log(value);
    if (value == 'Y') {
      this.widrwRsn.readOnly = false;
    } else {
      this.widrwRsn.readOnly = true;
      this.widrwRsn.value = '';
    }
  }

  /**
   * 비밀번호 확인 popup 호출
   */
  public event_pwdChkPop() {
    this.popupRef = this.modalService.show(OgaPwdChkPopupComponent, { class: 'modal-md' });
    const subscriptions = this.modalService.onHidden.subscribe((reason: string) => {
      if (this.formUtil.checkClosePopup(this.popupRef)) {
        if (this.popupRef.content.confirm) {
          const outputParam: any = this.popupRef.content.outputParam;
          if (outputParam === 'Y') {
            this.popRslt = 'Y';
            this.isDisabled = false;
            this.selectDetail();
          } else {
            this.popRslt = 'N';
            this.isDisabled = true;
          }
        } else {
          this.popRslt = 'N';
          this.isDisabled = true;
          history.back();
        }
        subscriptions.unsubscribe();
      }
    });
  }

  public blured_mobileNumber() {
    this.detlVo.mobileNumber = PipeUtil.phone(this.detlVo.mobileNumber, 'normal');
  }
  public blured_phoneNumber() {
    this.detlVo.phoneNumber = PipeUtil.phone(this.detlVo.phoneNumber, 'normal');
  }


  _click_Before() {
    try {
      // 현재 mchnId가 mchnList에서 몇 번째에 있는지 찾음
      const currentIndex = this.userIdList.findIndex(item => item === this.detlVo.userId);
      this.firstR = true;
      // 이전 항목이 있는 경우에만 처리
      if (currentIndex > 0) {
        const prevMchnId = this.userIdList[currentIndex - 1];

        this.PlatformLocation.replaceState({ searchVo: JSON.stringify(this.searchVoBefore) }, null, null);

        // 이전 mchnId로 상세 페이지 이동
        this.router.navigate(['/pot/symt/mbmt/symt-member-mgr-d/d', prevMchnId], {
          state: { userIdList: this.userIdList, searchVo: this.searchVoBefore }
        });
      }
    } catch (error) {
    }
  }

  _click_After() {
    try {
      // 현재 mchnId가 mchnList에서 몇 번째에 있는지 찾음
      const currentIndex = this.userIdList.findIndex(item => item === this.detlVo.userId);
      this.firstR = true;
      // 이전 항목이 있는 경우에만 처리
      if (currentIndex < this.userIdList.length - 1) {
        const prevMchnId = this.userIdList[currentIndex + 1];

        this.PlatformLocation.replaceState({ searchVo: JSON.stringify(this.searchVoBefore) }, null, null);

        // 이전 mchnId로 상세 페이지 이동
        this.router.navigate(['/pot/symt/mbmt/symt-member-mgr-d/d', prevMchnId], {
          state: { userIdList: this.userIdList, searchVo: this.searchVoBefore }
        });
      }
    } catch (error) {
    }
  }

  click_List() {
    this.PlatformLocation.replaceState({ searchVo: JSON.stringify(this.searchVoBefore) }, null, null);
    this.router.navigate(['/pot/symt/mbmt/symt-member-mgr'], {
      state: { searchVo: this.searchVoBefore }
    });
  }
}
