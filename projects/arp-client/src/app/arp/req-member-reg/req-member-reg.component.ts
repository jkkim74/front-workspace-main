import { Component, ElementRef, HostListener, Injectable, OnInit, ViewChild } from '@angular/core';
import { CmmCodeService, CmmFileMultiUploadComponent, CmmLocaleService, FormUtil, LocaleConstants, ObjectUtil, PipeUtil, ValidUtil } from 'cmm-lib';
import { ToastrService } from 'ngx-toastr';
import { PotSymtMemberVo } from '../model/pot-symt-member-vo';
import { FormGroup } from '@angular/forms';
import { BsModalService } from 'ngx-bootstrap/modal';
import { ArpMemberService } from '../service/arp-member.service';
import { ActivatedRouteSnapshot, Router, RouterStateSnapshot } from '@angular/router';
import { LocationStrategy } from '@angular/common';
import { PotMbmtMemberVo } from '../model/pot-mbmt-member-vo';

@Injectable()
export class ReqMemberRegResolveService {
  constructor(
    private comCodeService?: CmmCodeService    
  ) { }
  // COM_0027 성별코드 POT_0065 회원등급 COM_0016   , POT_0067 농기계 보험 코드
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return  Promise.all([
      this.comCodeService.setComCodeList('COM_0027,COM_0016,POT_0065,POT_0067,POT_0068')
    ]);
  }
}

@Component({
  selector: 'req-member-reg',
  templateUrl: './req-member-reg.component.html',
  styleUrls: ['./req-member-reg.component.css']
})
export class ReqMemberRegComponent implements OnInit{
  public name: string;
  public birYMD: string;
  public cellNo: string;
  public detlVo: PotMbmtMemberVo = new PotMbmtMemberVo();
  public detlForm: FormGroup;
  private formUtil: FormUtil;
  public userIdReadOnly = true; // User Id 읽기모드 여부
  public checkedDup = false; // 중복 체크 완료 여부

  @ViewChild('fileUploader') uploader: CmmFileMultiUploadComponent;
  @ViewChild('fileUploader2') uploader2: CmmFileMultiUploadComponent;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private arpMemberService: ArpMemberService,
    private router: Router,
  ) {
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

    
  ngOnInit(): void {
    this.userIdReadOnly = false;
    this.detlVo = new PotMbmtMemberVo(); // 입력폼 초기화

    this.detlForm = this.formUtil.getFormGroup(this.detlVo, this.detlVo.inputValid);
    document.getElementById('mem1').style.display ='block';
    document.getElementById('mem2').style.display='none';
    document.getElementById('mem3').style.display ='none';
    document.getElementById('mem4').style.display = 'none';
    setTimeout(() => {
      this.detlVo.gndrCd = 'M';
      this.detlVo.mbrLvlCd = 'ML0009';
    }, 10);
  }

  public agreeCheck(){
    const frm = document["reqAgreeForm"];
    if(!frm.info_agree_check1.checked){
			frm.info_agree_check1.focus();
      const resultMsg = this.localeService.messageformat('msg.03593'); // 이용약관에 동의하지 않았습니다.
      // this.toastr.warning(resultMsg, this.localeService.translate('T_WARN')); 
      this.formUtil.modalMessage('warning', "msg.03593", 'T_WARN');
			return;
		}	
    if(!frm.info_agree_check2.checked){
			frm.info_agree_check2.focus();
      const resultMsg = this.localeService.messageformat('msg.03592'); // 개인정보 수집 및 이용에 동의하지 않았습니다.
      // this.toastr.warning(resultMsg, this.localeService.translate('T_WARN'));
      this.formUtil.modalMessage('warning', "msg.03592", 'T_WARN');
			return;
		}
    // if(!frm.info_agree_check3.checked){
		// 	frm.info_agree_check2.focus();
    //   const resultMsg = this.localeService.messageformat('msg.03592'); // 개인정보 수집 및 이용에 동의하지 않았습니다.
    //   // this.toastr.warning(resultMsg, this.localeService.translate('T_WARN'));
    //   this.formUtil.modalMessage('warning', "msg.03592", 'T_WARN');
		// 	return;
		// }
    // if(!frm.info_agree_check4.checked){
		// 	frm.info_agree_check2.focus();
    //   const resultMsg = this.localeService.messageformat('msg.03592'); // 개인정보 수집 및 이용에 동의하지 않았습니다.
    //   // this.toastr.warning(resultMsg, this.localeService.translate('T_WARN'));
    //   this.formUtil.modalMessage('warning', "msg.03592", 'T_WARN');
		// 	return;
		// }
    // if(!frm.info_agree_check5.checked){
		// 	frm.info_agree_check2.focus();
    //   const resultMsg = this.localeService.messageformat('msg.03592'); // 개인정보 수집 및 이용에 동의하지 않았습니다.
    //   // this.toastr.warning(resultMsg, this.localeService.translate('T_WARN'));
    //   this.formUtil.modalMessage('warning', "msg.03592", 'T_WARN');
		// 	return;
		// }
    
		this.openPCCWindow();
  }

  public click_agreeAll(event: Event){
    const checkbox = document.getElementById('agreeAll') as HTMLInputElement;
    console.log("help",checkbox.checked)
    const frm = document["reqAgreeForm"];
    if(checkbox.checked){
      frm.info_agree_check1.checked= true;
      frm.info_agree_check2.checked= true;
      frm.info_agree_check3.checked= true;
      frm.info_agree_check4.checked= true;
      // frm.info_agree_check5.checked= true;
    }else{
      frm.info_agree_check1.checked= false;
      frm.info_agree_check2.checked= false;
      frm.info_agree_check3.checked= false;
      frm.info_agree_check4.checked= false;
      // frm.info_agree_check5.checked= false;
    }
  }

  public click_agreeAllEnter(event: Event){
    const checkbox = document.getElementById('agreeAll') as HTMLInputElement;
    if(checkbox.checked){
      checkbox.checked = false;
    }else{
      checkbox.checked = true;
    }

    const frm = document["reqAgreeForm"];
    if(checkbox.checked){
      frm.info_agree_check1.checked= true;
      frm.info_agree_check2.checked= true;
      frm.info_agree_check3.checked= true;
      frm.info_agree_check4.checked= true;
      // frm.info_agree_check5.checked= true;
    }else{
      frm.info_agree_check1.checked= false;
      frm.info_agree_check2.checked= false;
      frm.info_agree_check3.checked= false;
      frm.info_agree_check4.checked= false;
      // frm.info_agree_check5.checked= false;
    }
  }

  public checkChange(check : string){
    const checkbox = document.getElementById(check) as HTMLInputElement;
    if(checkbox.checked){
      checkbox.checked = false;
    }else{
      checkbox.checked = true;
    }
  }

  public goBack(){
    history.back();
  }
  
  private openPCCWindow(){
    const resultMsg = this.localeService.messageformat('msg.03591'); // 이용약관에 동의하였습니다.
    this.toastr.info(resultMsg, this.localeService.translate('T_INFO')); 
    document.getElementById('mem1').style.display='none';
    document.getElementById('mem2').style.display='block';
    document.getElementById('step1').classList.remove("on");
    document.getElementById('step2').classList.add("on");
  }

  @HostListener('window:message', ['$event'])
  onMessage(event: MessageEvent): void {
    const result = event.data;
    if(result.zipNo){
      this.detlVo.zipCode = result.zipNo;
      this.detlVo.roadNoAddr = result.roadAddrPart1 + result.roadAddrPart2;
      this.detlVo.lotNoAddr = result.jibunAddr;
      this.detlVo.dtlAddr = result.addrDetail;
    }else if(result.name && result.cellNo){
      this.detlVo.userNm = result.name;
      const CELL_NO = result.cellNo;
      this.detlVo.mobileNumber =  CELL_NO.substring(0,3)+'-'+CELL_NO.substring(3,7)+'-'+CELL_NO.substring(7,11);
      const BIRYMD = result.birYMD;
      // this.detlVo.brthYmd = BIRYMD.substring(0, 4) + '/' + BIRYMD.substring(4, 6) + '/' + BIRYMD.substring(6, 8);
      this.detlVo.brthYmd = BIRYMD.substring(0, 4);
  //    console.log('result='+result);
      document.getElementById('mem2').style.display='none';
      document.getElementById('mem3').style.display='block';
      document.getElementById('step2').classList.remove("on");
      document.getElementById('step3').classList.add("on");
    }
  }

  click_Regist() {
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if (!this.checkedDup) { //아이디 중복확인이 안된 경우 처리
      const msg = this.localeService.messageformat('아이디 중복확인이 필요합니다.');
      this.formUtil.modalMessage('warning', msg, 'T_WARN');
      return;
    }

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
        if (validResult === 'true') {

          const isPwdChng = this.detlVo.pwd1.length + this.detlVo.pwd2.length;
          if (isPwdChng > 0 && this.pwdValidation(this.detlVo)) {// 유효성 체크 후
            this.detlVo.fileList = this.uploader.uploadedFilesObj;
            this.detlVo.fileList2 = this.uploader2.uploadedFilesObj;
            this.arpMemberService.insertMember(this.detlVo).subscribe(res => {
              this.formUtil.toastrMessage('info', 'msg.00084', 'T_INFO');
              document.getElementById('mem1').style.display = 'none';
              document.getElementById('mem2').style.display = 'none';
              document.getElementById('mem3').style.display = 'none';
              document.getElementById('mem4').style.display = 'block';
              document.getElementById('step3').classList.remove("on");
              document.getElementById('step4').classList.add("on");
            });
          }

        } else {
          this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
        }
        break;
    }



  }

  public goLogin() {
    this.router.navigate(['/login']);
  }

  /**
   * 비밀번호 유효성 체크 
   */
  public pwdValidation(pwdChngVo: PotMbmtMemberVo){
    // 입력된 신규비밀번호가 일치하지 않습니다.
    if(pwdChngVo.pwd1 !== pwdChngVo.pwd2){
      this.formUtil.modalMessage('warning', 'msg.00097', 'T_CFRM_RSLT'); 
      return false;
    }

    // 비밀번호에 아이디가 포함되었습니다.
    if(pwdChngVo.pwd1.indexOf(pwdChngVo.userId) > -1){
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
    if(/(\w)\1\1\1/.test(pwdChngVo.pwd1)){
      this.formUtil.modalMessage('warning', 'msg.00043', 'T_CFRM_RSLT'); 
      return false;
    }
    return true;
  }

  click_checkDupUserId() {
    const regex = /^[a-z|A-Z|0-9]+$/;

    if (!regex.test(this.detlVo.userId)) {
      this.formUtil.modalMessage('warning', '아이디는 8자리 이상 영문, 숫자만 허용됩니다.', 'T_WARN');
      return;
    }
    if (this.detlVo.userId.length > 20 || this.detlVo.userId.length < 8) {
      this.formUtil.modalMessage('warning', '아이디는 8자리 이상 영문, 숫자만 허용됩니다.', 'T_WARN');
      return;
    }

    this.arpMemberService.isMemberExist(this.detlVo).subscribe(res => {
      if (ObjectUtil.isNotEmpty(res.resultVo)) {
        const isExist: boolean = res.resultVo;
        if(isExist){
          //const str = this.detlVo.userId;
          const msg = this.localeService.messageformat('msg.00605');
          this.formUtil.modalMessage('warning', msg, 'T_WARN');
        }else{
          this.checkedDup = true;
        }
      } else {
        this.formUtil.modalMessage('warning', 'msg.01867', 'T_CFRM_RSLT');
      }
    });
  }
  // @HostListener('window:message', ['$event'])
  // onMessage(event: MessageEvent): void {
  //   // 팝업 창에서 전송한 데이터 수신
  //   console.log('event.data=' + event.data);
  //   const result = event.data;
  //   this.detlVo.zipCode = result.zipNo;
  //   this.detlVo.roadNoAddr = result.roadAddrPart1 + result.roadAddrPart2;
  //   this.detlVo.lotNoAddr = result.jibunAddr;
  //   this.detlVo.dtlAddr = result.addrDetail;
  // }\
  public blured_phoneNumber() {
    this.detlVo.phoneNumber = PipeUtil.phone(this.detlVo.phoneNumber, 'normal');
  }


  click_searchAddr() {
    window.open(LocaleConstants.contextRoot+"/jsp/jusoPopup", "jusoPop", "scrollbars=yes,width=600,height=400");
  }

  click_mem2() {
    // window.open(LocaleConstants.contextRoot + '/jsp/pcc/input_seed', 'identitybypass');
    window.open(LocaleConstants.contextRoot + '/jsp/pcc/input_seed', 'identitybypass', "width=500, height=500");
  }

}
