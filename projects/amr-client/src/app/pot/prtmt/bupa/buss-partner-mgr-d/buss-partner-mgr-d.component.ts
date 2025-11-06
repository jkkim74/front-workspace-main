import { ChangeDetectorRef, Component, ElementRef, HostListener, Injectable, OnInit, ViewChild } from '@angular/core';
import { Router, ActivatedRoute, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { CmmBase, CmmCodeService, CmmFileMultiUploadComponent, CmmFileService, CmmLocaleService, FileVo, FormUtil, ObjectUtil, PageHeaderVo, PipeUtil, StringUtil } from 'cmm-lib';
import { BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';
import { CmmLoginService } from '../../../../cmm/services/cmm-login.service';
import { FormArray, FormGroup } from '@angular/forms';
import { LoginUserInfoVo } from '../../../../cmm/model/login-user-info-vo';
import { PotPrtmtBupaVo } from '../model/pot-prtmt-bupa-vo';
import { PotPrtmtBupaService } from '../service/pot-prtmt-bupa.service';
import { replace } from 'lodash';
import { PlatformLocation } from '@angular/common';

@Injectable()
export class BussPartnerMgrDResolveService {
  BussPartnerMgrDComponent
  constructor(
    private comCodeService?: CmmCodeService
  ) { }
  // RTM_0001 교육상태
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return Promise.all([
      this.comCodeService.setComCodeList('RTM_0001, COM_0108')
    ]);
  }
}
@Component({
  selector: 'buss-partner-mgr-d',
  templateUrl: './buss-partner-mgr-d.component.html',
  styleUrls: ['./buss-partner-mgr-d.component.css']
})
export class BussPartnerMgrDComponent extends CmmBase implements OnInit {
  id: string;
  public detlVo: PotPrtmtBupaVo = new PotPrtmtBupaVo();
  public searchVoBefore: PotPrtmtBupaVo = new PotPrtmtBupaVo();
  public conVo: PotPrtmtBupaVo = new PotPrtmtBupaVo();
  //--
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  public loginUserInfoVo: LoginUserInfoVo;
  public detlForm: FormGroup;
  private formUtil: FormUtil;
  //--

  public agncyIdList: Array<any> = [];

  public isRegist = false; // 등록준비상태
  public detlEdit = true; // 상세영역 수정상태
  public answRegist = false; // 답변준비상태
  public userIdReadOnly = true; // User Id 읽기모드 여부
  public checkedDup = false; // 중복 체크 완료 여부

  public scmiVo: PotPrtmtBupaVo = new PotPrtmtBupaVo();
  public scmiForm: FormGroup;

  public twoScmiVo: PotPrtmtBupaVo = new PotPrtmtBupaVo();
  public twoScmiForm: FormGroup;
  public twoScmiList: Array<PotPrtmtBupaVo>;
  public initNm = '';
  public locationActive = false;
  public first = false;
  public end = false;

  @ViewChild('fileUploader') uploader: CmmFileMultiUploadComponent;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    // private potRtmtTrngService: PotRtmtTrngService,
    private cmmLoginService: CmmLoginService,
    private cmmFileService: CmmFileService,
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private potPrtmtBupaService: PotPrtmtBupaService,
    private cdr: ChangeDetectorRef,
    private PlatformLocation: PlatformLocation,
    public elRef: ElementRef
  ) {
    super(elRef, router, route);
    this.loginUserInfoVo = this.cmmLoginService.loginUserInfoVo;
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit(): void {
    this.pageHeader.scrnId = this.scrnId;
    this.route.params.subscribe(params => {
      this.id = params['id'];
      console.log('id=' + this.id);
      const state = history.state;
      if (state?.searchVo) {
        this.searchVoBefore = state?.searchVo;
      }
      if (state?.agncyIdList) {
        this.locationActive = true;
        this.agncyIdList = state?.agncyIdList;
        console.log(this.agncyIdList);
        const currentIndex = this.agncyIdList.findIndex(item => item === Number(this.id));
        console.log(currentIndex);
        this.first = currentIndex == 0;
        this.end = currentIndex == this.agncyIdList.length - 1
        console.log(this.first, this.end);
      }
      if (this.id === '_new') {
        this.pageHeader.title = 'T_NEW_CLI_REG';
        this.detlVo = new PotPrtmtBupaVo(); // 입력폼 초기화
        // this.detlVo.mdpnId = this.loginUserInfoVo.userId;
        // this.detlVo.mdpnNm = this.loginUserInfoVo.userNm;
        //        this.uploader.setDownloader([]); 
        this.scmiVo = new PotPrtmtBupaVo();
        this.twoScmiList = [];

        this.isRegist = true; // 버튼활성화여부 처리
        this.detlEdit = true;
        this.userIdReadOnly = false;

        this.detlVo.delYn = 'N';
        // --
        const formVo = new PotPrtmtBupaVo();
        this.detlForm = this.formUtil.getMultiFormGroup(this.detlVo
          , [{ field: 'scmiList', validator: formVo.inputValid, formVo: formVo }]
          , this.detlVo.inputValid);
        this.scmiForm = this.formUtil.getFormGroup(this.scmiVo, this.scmiVo.inputValid);
        this.twoScmiForm = this.formUtil.getFormGroup(this.twoScmiVo, this.twoScmiVo.inputValid);
        // -- 
      } else {
        this.pageHeader.title = 'T_CLIENT_DTL';
        this.detlEdit = true;
        this.detlVo.agncyId = Number(this.id);
        const formVo = new PotPrtmtBupaVo();
        this.detlForm = this.formUtil.getMultiFormGroup(this.detlVo
          , [{ field: 'scmiList', validator: formVo.inputValid, formVo: formVo }]
          , this.detlVo.inputValid);
        this.scmiForm = this.formUtil.getFormGroup(this.scmiVo, this.scmiVo.inputValid);
        this.twoScmiForm = this.formUtil.getFormGroup(this.twoScmiVo, this.twoScmiVo.inputValid);
        this.selectDetail();
      }
    });
  }


  /**
   * 세부정보 불러오기
   */
  private selectDetail(): void {
    this.potPrtmtBupaService.selectTrng(this.detlVo).subscribe(res => {
      if (ObjectUtil.isNotEmpty(res.resultVo)) {
        // for (let index = 0; index < res.resultVo.length; index++) {
        //   const element = res.resultVo[index];
        // }

        res.resultVo.reptPhNo = atob(res.resultVo.reptPhNo);
        res.resultVo.chrgrPhNo = atob(res.resultVo.chrgrPhNo);
        res.resultVo.faxNo = atob(res.resultVo.faxNo);

        res.resultVo.reptPhNo = PipeUtil.phone(res.resultVo.reptPhNo, 'normal');
        res.resultVo.chrgrPhNo = PipeUtil.phone(res.resultVo.chrgrPhNo, 'normal');
        res.resultVo.faxNo = PipeUtil.phone(res.resultVo.faxNo, 'normal');
        res.resultVo.bizRegNo = PipeUtil.BusinessNumber(res.resultVo.bizRegNo);
        this.detlVo = res.resultVo;
        this.initNm = res.resultVo.agncyNm;
      } else {
        this.formUtil.modalMessage('warning', 'msg.01867', 'T_CFRM_RSLT');
        this.detlVo = new PotPrtmtBupaVo();
      }
    });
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

  click_searchAddr() {
    window.open("/amr/jsp/jusoPopup", "jusoPop", "scrollbars=yes,width=600,height=400");
  }


  /**
   * 다중 폼 유효성 검사를 위한 폼 데이터 배열
   */
  get formData(): FormArray {
    const formArr: FormArray = <FormArray>this.detlForm.get('scmiList');
    return formArr;
  }

  /**
   * 다중폼 컨트롤 초기화
   */
  private resetFormArray() {
    const control = <FormArray>this.detlForm.controls['scmiList'];
    if (control.length > 0) {
      const len = control.length;
      for (let i = 0; i < len; i++) {
        control.removeAt(0);
      }
    }
  }

  /**
   * 등록
   */
  public click_Regist() {
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if (validResult === 'true') {
      if (!this.checkedDup) { //아이디 중복확인이 안된 경우 처리
        const msg = this.localeService.messageformat('msg.03598');
        this.formUtil.modalMessage('warning', msg, 'T_WARN');
        return;
      }
      this.conVo = JSON.parse(JSON.stringify(this.detlVo));
      this.conVo.reptPhNo = this.conVo.reptPhNo.replaceAll('-', '');
      this.conVo.chrgrPhNo = this.conVo.chrgrPhNo.replaceAll('-', '');
      this.conVo.faxNo = this.conVo.faxNo.replaceAll('-', '');
      this.conVo.bizRegNo = this.conVo.bizRegNo.replaceAll('-', '');

      this.conVo.reptPhNo = btoa(this.conVo.reptPhNo);
      this.conVo.chrgrPhNo = btoa(this.conVo.chrgrPhNo);
      this.conVo.faxNo = btoa(this.conVo.faxNo);
      this.potPrtmtBupaService.insertTrng(this.conVo).subscribe(res => {
        this.formUtil.toastrMessage('info', 'msg.00084', 'T_INFO');
        this._click_List();
      });
    } else {
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }


  /**
   * 수정
   */
  public click_Update() {
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if (validResult === 'true') {
      this.conVo = JSON.parse(JSON.stringify(this.detlVo));
      this.conVo.reptPhNo = this.conVo.reptPhNo.replaceAll('-', '');
      this.conVo.chrgrPhNo = this.conVo.chrgrPhNo.replaceAll('-', '');
      this.conVo.faxNo = this.conVo.faxNo.replaceAll('-', '');
      this.conVo.bizRegNo = this.conVo.bizRegNo.replaceAll('-', '');

      this.conVo.reptPhNo = btoa(this.conVo.reptPhNo);
      this.conVo.chrgrPhNo = btoa(this.conVo.chrgrPhNo);
      this.conVo.faxNo = btoa(this.conVo.faxNo);
      this.potPrtmtBupaService.updateTrng(this.conVo).subscribe(res => {
        this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
        this.selectDetail();
      });
    } else {
      // this.detlVo.reptPhNo = PipeUtil.phone(this.detlVo.reptPhNo, 'normal');
      // this.detlVo.chrgrPhNo = PipeUtil.phone(this.detlVo.chrgrPhNo, 'normal');
      // this.detlVo.faxNo = PipeUtil.phone(this.detlVo.faxNo, 'normal');
      // this.detlVo.bizRegNo = PipeUtil.BusinessNumber(this.detlVo.bizRegNo);
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * 삭제
   */
  public click_Delete() {
    let potPrtmtBupaVo = new PotPrtmtBupaVo();
    potPrtmtBupaVo.agncyId = parseInt(this.id);
    this.formUtil.confirmMessage((confirmResult) => {
      if (confirmResult) {
        this.potPrtmtBupaService.deleteTrng(potPrtmtBupaVo).subscribe(res => {
          this.formUtil.toastrMessage('info', 'msg.00086', 'T_INFO');
          this._click_List();
        });
      }
    }, 'msg.00004', 'L_CFRM');
  }

  /**
   * 이력정보 표시
   */
  public click_History() {
    this.formUtil.showHistory(this.detlVo);
  }

  click_checkDupUserId() {
    if (StringUtil.isNotBlank(this.detlVo.agncyNm) && this.detlVo.agncyNm.length > 1) {
      this.potPrtmtBupaService.isExist(this.detlVo).subscribe(res => {
        if (ObjectUtil.isNotEmpty(res.resultVo)) {
          const isExist: boolean = res.resultVo;
          if (isExist) {
            //const str = this.detlVo.userId;
            const msg = this.localeService.messageformat('msg.03611');
            this.formUtil.modalMessage('warning', msg, 'T_WARN');
          } else {
            this.checkedDup = true;
          }
        } else {
          this.formUtil.modalMessage('warning', 'msg.01867', 'T_CFRM_RSLT');
        }
      });
    } else {
      const msg = this.localeService.messageformat('msg.00038', [this.localeService.translate('L_BUP_NAME'), 2]);
      this.formUtil.modalMessage('warning', msg, 'T_WARN');
    }
  }

  click_updateNm() {
    if (StringUtil.isNotBlank(this.detlVo.agncyNm)) {
      if (this.initNm != this.detlVo.agncyNm) {
        this.potPrtmtBupaService.updateNm(this.detlVo).subscribe(res => {
          console.log(res.resultVo);
          if (res.resultVo.agncyNm == 'dup') {
            this.formUtil.modalMessage('warning', 'msg.03600', 'T_WARN');
          } else {
            this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
            // this.selectDetail();
          }
        });
      } else {
        this.formUtil.modalMessage('warning', 'msg.03601', 'T_WARN');
      }
    } else {
      this.formUtil.modalMessage('warning', 'msg.03599', 'T_WARN');
    }
  }

  public blured_reptPhNo() {
    this.detlVo.reptPhNo = PipeUtil.phone(this.detlVo.reptPhNo, 'normal');
  }
  public blured_faxNo() {
    this.detlVo.faxNo = PipeUtil.phone(this.detlVo.faxNo, 'normal');
  }
  public blured_chrgrPhNo() {
    this.detlVo.chrgrPhNo = PipeUtil.phone(this.detlVo.chrgrPhNo, 'normal');
  }


  _click_Before() {
    try {
      // 현재 mchnId가 mchnList에서 몇 번째에 있는지 찾음
      const currentIndex = this.agncyIdList.findIndex(item => item === this.detlVo.agncyId);

      // 이전 항목이 있는 경우에만 처리
      if (currentIndex > 0) {
        const prevMchnId = this.agncyIdList[currentIndex - 1];

        this.PlatformLocation.replaceState({ searchVo: JSON.stringify(this.searchVoBefore) }, null, null);

        // 이전 mchnId로 상세 페이지 이동
        this.router.navigate(['/pot/prtmt/bupa/buss-partner-mgr-d/d', prevMchnId], {
          state: { agncyIdList: this.agncyIdList, searchVo: this.searchVoBefore }
        });
      }
    } catch (error) {
    }
  }

  _click_After() {
    try {
      // 현재 mchnId가 mchnList에서 몇 번째에 있는지 찾음
      const currentIndex = this.agncyIdList.findIndex(item => item === this.detlVo.agncyId);

      // 이전 항목이 있는 경우에만 처리
      if (currentIndex < this.agncyIdList.length - 1) {
        const prevMchnId = this.agncyIdList[currentIndex + 1];

        this.PlatformLocation.replaceState({ searchVo: JSON.stringify(this.searchVoBefore) }, null, null);

        // 이전 mchnId로 상세 페이지 이동
        this.router.navigate(['/pot/prtmt/bupa/buss-partner-mgr-d/d', prevMchnId], {
          state: { agncyIdList: this.agncyIdList, searchVo: this.searchVoBefore }
        });
      }
    } catch (error) {
    }
  }

  click_List() {
    this.PlatformLocation.replaceState({ searchVo: JSON.stringify(this.searchVoBefore) }, null, null);
    this.router.navigate(['/pot/prtmt/bupa/buss-partner-mgr'], {
      state: { searchVo: this.searchVoBefore }
    });
  }

  public blured_bizRegNo() {
    this.detlVo.bizRegNo = PipeUtil.BusinessNumber(this.detlVo.bizRegNo);
  }
}