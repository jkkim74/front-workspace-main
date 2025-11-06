import { Component, Injectable, OnInit, ElementRef, ViewChild, AfterViewInit, ChangeDetectorRef, HostListener } from '@angular/core';
import { ActivatedRoute, ActivatedRouteSnapshot, Router, RouterStateSnapshot } from '@angular/router';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { Subscription } from 'rxjs';

import * as wjcCore from '@grapecity/wijmo';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';

import { CmmFileBaseComponent, CmmFileMultiUploadComponent, CmmFileService, CmmTextareaComponent, CmmTextinputComponent, DateUtil, FileVo, ObjectUtil } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { WijmoUtil } from 'cmm-lib';
import { PageHeaderVo } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { CmmPagingComponent } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';

import { LoginUserInfoVo } from '../../../../cmm/model/login-user-info-vo';
import { CmmLoginService } from '../../../../cmm/services/cmm-login.service';
import { CmmCertloginComponent } from '../../../../cmm/layout/cmm-certlogin/cmm-certlogin.component';
import { OgaPwdChkPopupComponent } from '../../../../com/popup/oga-pwd-chk-popup/oga-pwd-chk-popup.component';
import { PotMyinfoVo } from '../model/pot-myinfo-vo';
import { PotEmlSmsNtceVo } from '../model/pot-eml-sms-ntce-vo';
import { PotMyinfoService } from '../service/pot-myinfo.service';
import { PotSymtMemberVo } from '../../../symt/mbmt/model/pot-symt-member-vo';
import { PotSymtMemberService } from '../../../symt/mbmt/service/pot-symt-member.service';
import { SigCapture } from 'projects/amr-client/src/app/sigcaptx/capture';
import { SessionControl } from 'projects/amr-client/src/app/sigcaptx/SigCaptX-SessionControl';
import { HTMLIds } from 'projects/amr-client/src/app/sigcaptx/SigCaptX-Globals';
import { WijmoDateinputComponent, WijmoSelectboxComponent } from 'com-lib';

@Injectable({
  providedIn: 'root'
})
export class PotMypt0101002ResolveService {
  constructor(
    private comCodeService: CmmCodeService
  ) { }

  // COM_0027 성별코드 POT_0065 회원등급 COM_0016   , POT_0067 농기계 보험 코드,사이트구분코드 COM_0083 ,사용자상태 코드 COM_0082
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return  Promise.all([
      this.comCodeService.setComCodeList('COM_0027,COM_0016,POT_0065,POT_0067,POT_0068,COM_0082,COM_0083')
    ]);
  }
}

/**
 * 로그인 사용자 개인정보 조회 및 수정 화면
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'pot-mypt0101002',
  templateUrl: './pot-mypt0101002.component.html',
  styleUrls: ['./pot-mypt0101002.component.css']
})
export class PotMypt0101002Component extends CmmBase implements OnInit, AfterViewInit {
  private id: string;
  public detlVo: PotSymtMemberVo = new PotSymtMemberVo();

  public pageHeader: PageHeaderVo = new PageHeaderVo();
  public loginUserInfoVo: LoginUserInfoVo;
  public detlForm: FormGroup;
  private formUtil: FormUtil;


  public isRegist = false; // 등록인지
  public detlEdit = true; // 관리자 페이지므로 
  public userIdReadOnly = true; // User Id 읽기모드 여부
  public checkedDup = false; // 중복 체크 완료 여부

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
    this.pageHeader.title = 'T_MY_INFO_MGMT';
    this.pageHeader.scrnId = this.scrnId;
    this.detlVo.userId = this.loginUserInfoVo.userId;
    this.detlForm = this.formUtil.getFormGroup(this.detlVo, this.detlVo.inputValid);
  }

  ngAfterViewInit(): void {
    // !==비밀번호 확인 popup 호출==!
    if (this.dataParameter?.callTp === 'pop') { // !==callTp가 null이면 메뉴에서 호출, pop이면 메인 상단에서 팝업으로 호출==!
      this.popRslt = 'Y';
      this.isDisabled = false;
      this.selectDetail();
    } else {
      this.event_pwdChkPop();
    }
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
        // this.detlVo.fileList = this.uploader.uploadedFilesObj;
        // this.detlVo.fileList2 = this.uploader2.uploadedFilesObj;
        let conVo = JSON.parse(JSON.stringify(this.detlVo));
        conVo.widrwDt = new Date(conVo.widrwDt);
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
          conVo.widrwDt = new Date(conVo.widrwDt);
          conVo.mobileNumber = btoa(conVo.mobileNumber);
          conVo.phoneNumber = btoa(conVo.phoneNumber);
          this.potSymtMemberService.updateMember(conVo).subscribe(res => {
            this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
            this.selectDetail();
          });
        }
      } else {
        let conVo = JSON.parse(JSON.stringify(this.detlVo));
        conVo.widrwDt = new Date(conVo.widrwDt);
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

  public event_changedWidrwYn1(value) {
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
  public event_pwdChkPop(){
    this.popupRef = this.modalService.show(OgaPwdChkPopupComponent, {class: 'modal-md'});
    const subscriptions = this.modalService.onHidden.subscribe((reason: string) => {
      if(this.formUtil.checkClosePopup(this.popupRef)){
        if(this.popupRef.content.confirm){
          const outputParam: any = this.popupRef.content.outputParam;
          if(outputParam === 'Y'){
            this.popRslt = 'Y';
            this.isDisabled = false;
            this.selectDetail();
          }else{
            this.popRslt = 'N';
            this.isDisabled = true;
          }
        }else{
          this.popRslt = 'N';
          this.isDisabled = true;
          history.back();
        }
        subscriptions.unsubscribe();
      }
    });
  }
}
