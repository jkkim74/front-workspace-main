import { ChangeDetectorRef, Component, ElementRef, HostListener, Injectable, OnInit, ViewChild } from '@angular/core';
import { Router, ActivatedRoute, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { CmmBase, CmmCodeService, CmmFileMultiUploadComponent, CmmFileService, CmmLocaleService, FileVo, FormUtil, ObjectUtil, PageHeaderVo, PipeUtil, StringUtil } from 'cmm-lib';
import { BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';
import { CmmLoginService } from '../../../../cmm/services/cmm-login.service';
import { FormArray, FormGroup } from '@angular/forms';
import { LoginUserInfoVo } from '../../../../cmm/model/login-user-info-vo';
import { PotRtmtMkrVo } from '../model/pot-rtmt-mkr-vo';
import { PotRtmtMkrService } from '../service/pot-rtmt-mkr.service';
import { PlatformLocation } from '@angular/common';

@Injectable()
export class RtmtMkrMgrDResolveService {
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
  selector: 'rtmt-mkr-mgr-d',
  templateUrl: './rtmt-mkr-mgr-d.component.html',
  styleUrls: ['./rtmt-mkr-mgr-d.component.css']
})
export class RtmtMkrMgrDComponent extends CmmBase implements OnInit {
  id: string;
  public detlVo: PotRtmtMkrVo = new PotRtmtMkrVo();
  public conVo: PotRtmtMkrVo = new PotRtmtMkrVo();
  public searchVoBefore: PotRtmtMkrVo = new PotRtmtMkrVo();
  //--
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  public loginUserInfoVo: LoginUserInfoVo;
  public detlForm: FormGroup;
  private formUtil: FormUtil;
  //--
  public isRegist = false; // 등록준비상태
  public detlEdit = false; // 상세영역 수정상태
  public answRegist = false; // 답변준비상태
  public userIdReadOnly = true; // User Id 읽기모드 여부
  public checkedDup = false; // 중복 체크 완료 여부


  public mkrIdList: Array<any> = [];

  public scmiVo: PotRtmtMkrVo = new PotRtmtMkrVo();
  public scmiForm: FormGroup;

  public twoScmiVo: PotRtmtMkrVo = new PotRtmtMkrVo();
  public twoScmiForm: FormGroup;
  public twoScmiList: Array<PotRtmtMkrVo>;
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
    private PotRtmtMkrService: PotRtmtMkrService,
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
      if (state?.mkrIdList) {
        this.locationActive = true;
        this.mkrIdList = state?.mkrIdList;
        console.log(this.mkrIdList);
        const currentIndex = this.mkrIdList.findIndex(item => item === Number(this.id));
        console.log(currentIndex);
        this.first = currentIndex == 0;
        this.end = currentIndex == this.mkrIdList.length - 1
        console.log(this.first, this.end);
      }
      if (this.id === '_new') {
        this.pageHeader.title = 'T_NEW_MANU_REG';
        this.detlVo = new PotRtmtMkrVo(); // 입력폼 초기화
        // this.detlVo.mdpnId = this.loginUserInfoVo.userId;
        // this.detlVo.mdpnNm = this.loginUserInfoVo.userNm;
        //        this.uploader.setDownloader([]); 
        this.scmiVo = new PotRtmtMkrVo();
        this.twoScmiList = [];

        this.isRegist = true; // 버튼활성화여부 처리
        this.detlEdit = true;
        this.userIdReadOnly = false;
        // --
        const formVo = new PotRtmtMkrVo();
        this.detlForm = this.formUtil.getMultiFormGroup(this.detlVo
          , [{ field: 'scmiList', validator: formVo.inputValid, formVo: formVo }]
          , this.detlVo.inputValid);
        this.scmiForm = this.formUtil.getFormGroup(this.scmiVo, this.scmiVo.inputValid);
        this.twoScmiForm = this.formUtil.getFormGroup(this.twoScmiVo, this.twoScmiVo.inputValid);
        // -- 
      } else {
        this.pageHeader.title = 'T_MANU_DTL';
        this.detlEdit = true;
        this.detlVo.mkrId = Number(this.id);
        const formVo = new PotRtmtMkrVo();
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
    this.PotRtmtMkrService.selectMkr(this.detlVo).subscribe(res => {
      if (ObjectUtil.isNotEmpty(res.resultVo)) {

        res.resultVo.reptPhNo = atob(res.resultVo.reptPhNo);
        res.resultVo.chrgrPhNo = atob(res.resultVo.chrgrPhNo);
        res.resultVo.faxNo = atob(res.resultVo.faxNo);

        res.resultVo.reptPhNo = PipeUtil.phone(res.resultVo.reptPhNo, 'normal');
        res.resultVo.chrgrPhNo = PipeUtil.phone(res.resultVo.chrgrPhNo, 'normal');
        res.resultVo.faxNo = PipeUtil.phone(res.resultVo.faxNo, 'normal');
        res.resultVo.bizRegNo = PipeUtil.BusinessNumber(res.resultVo.bizRegNo);
        this.detlVo = res.resultVo;
        this.initNm = res.resultVo.mkrNm;
      } else {
        this.formUtil.modalMessage('warning', 'msg.01867', 'T_CFRM_RSLT');
        this.detlVo = new PotRtmtMkrVo();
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
      if (!this.checkedDup) { // 중복확인이 안된 경우 처리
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
      this.PotRtmtMkrService.insertMkr(this.conVo).subscribe(res => {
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
      console.log("테스트확인" + this.conVo.reptPhNo);
      this.conVo.reptPhNo = this.conVo.reptPhNo.replaceAll('-', '');
      this.conVo.chrgrPhNo = this.conVo.chrgrPhNo.replaceAll('-', '');
      this.conVo.faxNo = this.conVo.faxNo.replaceAll('-', '');
      this.conVo.bizRegNo = this.conVo.bizRegNo.replaceAll('-', '');
      this.conVo.reptPhNo = btoa(this.conVo.reptPhNo);
      this.conVo.chrgrPhNo = btoa(this.conVo.chrgrPhNo);
      this.conVo.faxNo = btoa(this.conVo.faxNo);

      this.PotRtmtMkrService.updateMkr(this.conVo).subscribe(res => {
        this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
        this.selectDetail();
      });
    } else {
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * 삭제
   */
  public click_Delete() {
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if (validResult === 'true') {
      this.formUtil.confirmMessage((confirmResult) => {
        if (confirmResult) {
          this.PotRtmtMkrService.deleteMkr(this.detlVo).subscribe(res => {
            this.formUtil.modalMessage('info', 'msg.00086', 'T_INFO');
            this._click_List();
          });
        }
      }, 'msg.00004', 'L_CFRM');
    } else {
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * 이력정보 표시
   */
  public click_History() {
    this.formUtil.showHistory(this.detlVo);
  }


  click_updateNm() {
    // if (StringUtil.isNotBlank(this.detlVo.agncyNm)) {
    //   if (this.initNm != this.detlVo.agncyNm) {
    //     this.potPrtmtBupaService.updateNm(this.detlVo).subscribe(res => {
    //       console.log(res.resultVo);
    //       if (res.resultVo.agncyNm == 'dup') {
    //         this.formUtil.modalMessage('warning', 'msg.03600', 'T_WARN');
    //       } else {
    //         this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
    //         this.selectDetail();
    //       }
    //     });
    //   } else {
    //     this.formUtil.modalMessage('warning', 'msg.03601', 'T_WARN');
    //   }
    // } else {
    //   this.formUtil.modalMessage('warning', 'msg.03599', 'T_WARN');
    // }
  }

  // click_checkDupUserId() {
  //   this.PotRtmtMkrService.isExist(this.detlVo).subscribe(res => {
  //     if (ObjectUtil.isNotEmpty(res.resultVo)) {
  //       const isExist: boolean = res.resultVo;
  //       if (isExist) {
  //         //const str = this.detlVo.userId;
  //         const msg = this.localeService.messageformat('msg.00605');
  //         this.formUtil.modalMessage('warning', msg, 'T_WARN');
  //       } else {
  //         this.checkedDup = true;
  //       }
  //     } else {
  //       this.formUtil.modalMessage('warning', 'msg.01867', 'T_CFRM_RSLT');
  //     }
  //   });
  // }


  click_checkDupUserId() {
    if (StringUtil.isNotBlank(this.detlVo.mkrNm) && this.detlVo.mkrNm.length > 1) {
      this.PotRtmtMkrService.isExist(this.detlVo).subscribe(res => {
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
      const msg = this.localeService.messageformat('msg.00038', [this.localeService.translate('L_MKR_NAME'), 2]);
      this.formUtil.modalMessage('warning', msg, 'T_WARN');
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
      const currentIndex = this.mkrIdList.findIndex(item => item === this.detlVo.mkrId);

      // 이전 항목이 있는 경우에만 처리
      if (currentIndex > 0) {
        const prevMchnId = this.mkrIdList[currentIndex - 1];

        this.PlatformLocation.replaceState({ searchVo: JSON.stringify(this.searchVoBefore) }, null, null);

        // 이전 mchnId로 상세 페이지 이동
        this.router.navigate(['/pot/rtmt/mkr/rtmt-mkr-mgr-d/d', prevMchnId], {
          state: { mkrIdList: this.mkrIdList, searchVo: this.searchVoBefore }
        });
      }
    } catch (error) {
    }
  }

  _click_After() {
    try {
      // 현재 mchnId가 mchnList에서 몇 번째에 있는지 찾음
      const currentIndex = this.mkrIdList.findIndex(item => item === this.detlVo.mkrId);

      // 이전 항목이 있는 경우에만 처리
      if (currentIndex < this.mkrIdList.length - 1) {
        const prevMchnId = this.mkrIdList[currentIndex + 1];

        this.PlatformLocation.replaceState({ searchVo: JSON.stringify(this.searchVoBefore) }, null, null);

        // 이전 mchnId로 상세 페이지 이동
        this.router.navigate(['/pot/rtmt/mkr/rtmt-mkr-mgr-d/d', prevMchnId], {
          state: { mkrIdList: this.mkrIdList, searchVo: this.searchVoBefore }
        });
      }
    } catch (error) {
    }
  }

  click_List() {
    this.PlatformLocation.replaceState({ searchVo: JSON.stringify(this.searchVoBefore) }, null, null);
    this.router.navigate(['/pot/rtmt/mkr/rtmt-mkr-mgr'], {
      state: { searchVo: this.searchVoBefore }
    });
  }

  public blured_bizRegNo() {
    this.detlVo.bizRegNo = PipeUtil.BusinessNumber(this.detlVo.bizRegNo);
  }
}
