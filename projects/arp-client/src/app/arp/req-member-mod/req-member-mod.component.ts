import { Component, ElementRef, HostListener, Injectable, OnInit, ViewChild } from '@angular/core';
import { CmmCodeService, CmmFileBaseComponent, CmmFileBaseComponentArp, CmmFileMultiUploadArpComponent, CmmFileMultiUploadComponent, CmmFileService, CmmLocaleService, CmmShareService, DateUtil, FileVo, FormUtil, LocaleConstants, ObjectUtil, PipeUtil, StringUtil, ValidUtil } from 'cmm-lib';
import { ToastrService } from 'ngx-toastr';
import { FormGroup } from '@angular/forms';
import { BsModalService } from 'ngx-bootstrap/modal';
import { ActivatedRouteSnapshot, Router, RouterStateSnapshot } from '@angular/router';
import { LocationStrategy } from '@angular/common';
import { PotSymtMemberVo } from '../model/pot-symt-member-vo';
import { ArpMemberService } from '../service/arp-member.service';
import { CmmLoginService } from '../../cmm/services/cmm-login.service';
import { LoginUserInfoVo } from '../../cmm/model/login-user-info-vo';
import { LoginVo } from '../../cmm/model/LoginVo';
import { PotMbmtMemberVo } from '../model/pot-mbmt-member-vo';
import { PotMbmtMemberService } from '../service/pot-mbmt-member.service';

@Injectable()
export class ReqMemberModResolveService {
  constructor(
    private comCodeService?: CmmCodeService
  ) { }
  // COM_0027 성별코드 POT_0065 회원등급 COM_0016   , POT_0067 농기계 보험 코드
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return Promise.all([
      this.comCodeService.setComCodeList('COM_0027,COM_0016,POT_0065,POT_0067,POT_0068')
    ]);
  }
}

@Component({
  selector: 'req-member-mod',
  templateUrl: './req-member-mod.component.html',
  styleUrls: ['./req-member-mod.component.css']
})
export class ReqMemberModComponent implements OnInit {
  public name: string;
  public birYMD: string;
  public cellNo: string;
  public detlVo: PotMbmtMemberVo = new PotMbmtMemberVo();
  public loginVo: LoginVo = new LoginVo();
  public loginUserInfoVo: LoginUserInfoVo = new LoginUserInfoVo();
  public memlVo: PotMbmtMemberVo = new PotMbmtMemberVo();
  public detlForm: FormGroup;
  public loginForm: FormGroup;
  private formUtil: FormUtil;
  public userIdReadOnly = true; // User Id 읽기모드 여부
  public checkedDup = false; // 중복 체크 완료 여부
  public chkLogin = false;

  @ViewChild('fileUploader') uploader: CmmFileMultiUploadArpComponent;
  @ViewChild('fileUploader2') uploader2: CmmFileMultiUploadArpComponent;

  constructor(
    private toastr: ToastrService,
    public cmmLoginService: CmmLoginService,
    private cmmCodeService: CmmCodeService,
    private cmmShareService: CmmShareService,
    private modalService: BsModalService,
    private arpMemberService: ArpMemberService,
    private cmmFileService: CmmFileService,
    private localeService: CmmLocaleService,
    private potSymtMemberService: PotMbmtMemberService,
    private router: Router,
  ) {
    this.formUtil = new FormUtil(toastr, localeService, modalService);
    this.cmmLoginService.checkLogin().subscribe(res => {
      // console.log("checkLogin");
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

      if (this.chkLogin) { // 기 로그인 상태인 경우

      } else {
        this.router.navigate(['/']);
      }
    });
  }


  ngOnInit(): void {
    this.userIdReadOnly = false;
    this.detlVo = new PotMbmtMemberVo(); // 입력폼 초기화

    this.loginForm = this.formUtil.getFormGroup(this.loginUserInfoVo, this.loginUserInfoVo.pwdCfrmValid);
    this.detlForm = this.formUtil.getFormGroup(this.detlVo, this.detlVo.inputValid);
    document.getElementById('mod1').style.display = 'block';
    document.getElementById('mod2').style.display = 'none';
    document.getElementById('mem3').style.display ='block';

    setTimeout(() => {
      this.detlVo.gndrCd = 'M';
      this.detlVo.mbrLvlCd = 'ML0009';
      this.selectDetail();
    }, 10);


  }

  private selectDetail(): void {
    // this.memlVo = JSON.parse(JSON.stringify(this.detlVo));
    this.detlVo.ycgNo = this.cmmLoginService.loginUserInfoVo.ycgNo;
    this.potSymtMemberService.selectMember(this.detlVo).subscribe(res => {
      if (ObjectUtil.isNotEmpty(res.resultVo)) {
        this.detlVo = res.resultVo;
        if (this.detlVo.widrwDt.length > 0) {
          this.detlVo.widrwDt = DateUtil.formatDate(new Date(this.detlVo.widrwDt));
        }
        console.log(this.detlVo.mbspProfAtchFileId);
        console.log(this.detlVo.insrProfAtchFileId);
        this.selectFileInfo(this.detlVo.mbspProfAtchFileId, this.uploader);
        this.selectFileInfo(this.detlVo.insrProfAtchFileId, this.uploader2);

        // this.selectInsrsList(this.detlVo.ycgNo);
        // this.selectCertList(this.detlVo.ycgNo);
        // this.selectTrnList(this.detlVo.ycgNo);

        // this.cdr.detectChanges();
        // this.changed_widrwYn();
      } else {
        this.formUtil.modalMessage('warning', 'msg.01867', 'T_CFRM_RSLT');
        // this.detlVo = new PotMbmtMemberVo();
      }
    });
  }

  public agreeCheck() {
    const frm = document["reqAgreeForm"];
    if (!frm.info_agree_check1.checked) {
      frm.info_agree_check1.focus();
      const resultMsg = this.localeService.messageformat('msg.03593'); // 이용약관에 동의하지 않았습니다.
      this.toastr.warning(resultMsg, this.localeService.translate('T_WARN'));
      return;
    }
    if (!frm.info_agree_check2.checked) {
      frm.info_agree_check2.focus();
      const resultMsg = this.localeService.messageformat('msg.03592'); // 개인정보 수집 및 이용에 동의하지 않았습니다.
      this.toastr.warning(resultMsg, this.localeService.translate('T_WARN'));
      return;
    }

    // this.openPCCWindow();
  }

  public click_agreeAll(event: Event) {
    const checkbox = event.target as HTMLInputElement;

    const frm = document["reqAgreeForm"];
    if (checkbox.checked) {
      frm.info_agree_check1.checked = true;
      frm.info_agree_check2.checked = true;
      frm.info_agree_check3.checked = true;
      frm.info_agree_check4.checked = true;
    } else {
      frm.info_agree_check1.checked = false;
      frm.info_agree_check2.checked = false;
      frm.info_agree_check3.checked = false;
      frm.info_agree_check4.checked = false;
    }
  }


  public goBack() {
    history.back();
  }

  // private openPCCWindow(){
  //   const resultMsg = this.localeService.messageformat('msg.03591'); // 이용약관에 동의하였습니다.
  //   this.toastr.info(resultMsg, this.localeService.translate('T_INFO')); 
  //   document.getElementById('mem1').style.display='none';
  //   document.getElementById('mem2').style.display='block';
  //   document.getElementById('step1').classList.remove("on");
  //   document.getElementById('step2').classList.add("on");
  // }

  // @HostListener('window:message', ['$event'])
  // onMessage(event: MessageEvent): void {
  //   const result = event.data;
  //   if(result.zipNo){
  //     this.detlVo.zipCode = result.zipNo;
  //     this.detlVo.roadNoAddr = result.roadAddrPart1 + result.roadAddrPart2;
  //     this.detlVo.lotNoAddr = result.jibunAddr;
  //     this.detlVo.dtlAddr = result.addrDetail;
  //   }else if(result.name && result.cellNo){
  //     this.detlVo.userNm = result.name;
  //     const CELL_NO = result.cellNo;
  //     this.detlVo.mobileNumber =  CELL_NO.substring(0,3)+'-'+CELL_NO.substring(3,7)+'-'+CELL_NO.substring(7,11);
  //     const BIRYMD = result.birYMD;
  //     this.detlVo.brthYmd = BIRYMD.substring(0,4)+'/'+BIRYMD.substring(4,6)+'/'+BIRYMD.substring(6,8);
  // //    console.log('result='+result);
  //     document.getElementById('mem2').style.display='none';
  //     document.getElementById('mem3').style.display='block';
  //     document.getElementById('step2').classList.remove("on");
  //     document.getElementById('step3').classList.add("on");
  //   }
  // }

  click_Regist() {
    if (this.detlVo.widrwYn === 'Y' && StringUtil.isBlank(this.detlVo.widrwRsn)) {
      this.formUtil.modalMessage('warning', 'msg.03602', 'T_INFO');
      return;
    }
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if (validResult === 'true') {
      this.detlVo.fileList = this.uploader.uploadedFilesObj;
      this.detlVo.fileList2 = this.uploader2.uploadedFilesObj;
      const isPwdChng = this.detlVo.pwd1.length + this.detlVo.pwd2.length;
      if (isPwdChng > 0) {
        switch (ValidUtil.checkPassword(this.detlVo.userId, this.detlVo.pwd1)) {
          case "error.password.001":
            this.formUtil.modalMessage('warning', "숫자와 영문자 조합으로 8~15자리를 사용해야 합니다.", '비밀번호 형식 오류');
            break;
          case "error.password.002":
            this.formUtil.modalMessage('warning', "숫자와 영문자를 혼용하여야 합니다.", '비밀번호 형식 오류');
            break;
          case "error.password.003":
            this.formUtil.modalMessage('warning', "같은 문자를 4번 이상 사용하실 수 없습니다.", '비밀번호 형식 오류');
            break;
          case "error.password.004":
            this.formUtil.modalMessage('warning', "비밀번호에 아이디가 포함되었습니다.", '비밀번호 형식 오류');
            break;
          default:
            if (this.pwdValidation(this.detlVo)) {
              this.potSymtMemberService.updateMember(this.detlVo).subscribe(res => {
                this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
                this.router.navigate(['/']);
              });
            }
            break;
        }
      } else {
        this.potSymtMemberService.updateMember(this.detlVo).subscribe(res => {
          this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
          this.router.navigate(['/']);
        });
      }
    } else {
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  public goLogin() {
    this.router.navigate(['/']);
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

  click_checkDupUserId() {
    this.arpMemberService.isMemberExist(this.detlVo).subscribe(res => {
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
  click_searchAddr() {
    // window.open("/amr/jsp/jusoPopup", "jusoPop", "scrollbars=yes,width=600,height=400");
    window.open("/arp/jsp/jusoPopup", "jusoPop", "scrollbars=yes,width=600,height=400");
  }

  click_mem2() {
    // window.open(LocaleConstants.contextRoot+'/jsp/pcc/input_seed', 'identitybypass');
  }

  public blured_phoneNumber() {
    this.detlVo.phoneNumber = PipeUtil.phone(this.detlVo.phoneNumber, 'normal');
  }

  /**
 * 첨부파일 조회
 */
  private selectFileInfo(atchFileId: string, uploader: CmmFileBaseComponentArp): void {
    const fileList = [];
    if (atchFileId) {
      this.cmmFileService.selectFilesArp(atchFileId).subscribe(res => {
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


  public click_editMember() {

    this.cmmLoginService.confirmPwdChk(this.loginUserInfoVo).subscribe(res => {
      if (ObjectUtil.hasNoValue(res) || ObjectUtil.hasNoValue(res.loginVo)) {
        if (res.rsltData === 'msg.00186') {
          this.formUtil.modalMessage('warning', 'msg.00186', 'T_CFRM_RSLT'); // 현재 비밀번호가 일치하지 않습니다.
          return;
        } else {
          document.getElementById('mod1').style.display = 'none';
          document.getElementById('mod2').style.display = 'block';
        }
      } else {

      }
    });
  }

}
