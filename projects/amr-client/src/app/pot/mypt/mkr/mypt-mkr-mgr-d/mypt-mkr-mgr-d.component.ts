import { ChangeDetectorRef, Component, ElementRef,HostListener, Injectable, OnInit, ViewChild } from '@angular/core';
import { Router, ActivatedRoute, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { CmmBase, CmmCodeService, CmmFileMultiUploadComponent, CmmFileService, CmmLocaleService, FileVo, FormUtil, ObjectUtil, PageHeaderVo, StringUtil } from 'cmm-lib';
import { BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';
import { CmmLoginService } from '../../../../cmm/services/cmm-login.service';
import { FormArray, FormGroup } from '@angular/forms';
import { LoginUserInfoVo } from '../../../../cmm/model/login-user-info-vo';
import { PotMyptMkrVo } from '../model/pot-mypt-mkr-vo';
import { PotMyptMkrService } from '../service/pot-mypt-mkr.service';

@Injectable()
export class MyptMkrMgrDResolveService {
  constructor(
    private comCodeService?: CmmCodeService
  ) { }
  // RTM_0001 교육상태
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return Promise.all([
      this.comCodeService.setComCodeList('RTM_0001')
    ]);
  }
}
@Component({
  selector: 'mypt-mkr-mgr-d',
  templateUrl: './mypt-mkr-mgr-d.component.html',
  styleUrls: ['./mypt-mkr-mgr-d.component.css']
})
export class MyptMkrMgrDComponent extends CmmBase implements OnInit {
  id: string;
  public detlVo: PotMyptMkrVo = new PotMyptMkrVo();
  //--
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  public loginUserInfoVo: LoginUserInfoVo;
  public detlForm: FormGroup;
  private formUtil: FormUtil;
  //--
  public isRegist = false; // 등록준비상태
  public detlEdit = true; // 상세영역 수정상태
  public answRegist = false; // 답변준비상태

  public scmiVo: PotMyptMkrVo = new PotMyptMkrVo();
  public scmiForm: FormGroup;

  public twoScmiVo: PotMyptMkrVo = new PotMyptMkrVo();
  public twoScmiForm: FormGroup;
  public twoScmiList: Array<PotMyptMkrVo>;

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
  private PotMyptMkrService: PotMyptMkrService,
  private cdr: ChangeDetectorRef,
  public elRef: ElementRef
) {
  super(elRef, router, route);
  this.loginUserInfoVo = this.cmmLoginService.loginUserInfoVo;
  this.formUtil = new FormUtil(toastr, localeService, modalService);
}

ngOnInit(): void {
  this.pageHeader.title = 'T_BSC_INF';
  this.pageHeader.scrnId = this.scrnId;
  this.route.params.subscribe(params => {
    this.id = params['id'];
    console.log('id=' + this.id);
    if (this.id === '_new') {
      this.detlVo = new PotMyptMkrVo(); // 입력폼 초기화
      // this.detlVo.mdpnId = this.loginUserInfoVo.userId;
      // this.detlVo.mdpnNm = this.loginUserInfoVo.userNm;
      //        this.uploader.setDownloader([]); 
      this.scmiVo = new PotMyptMkrVo();
      this.twoScmiList = [];

      this.isRegist = true; // 버튼활성화여부 처리
      this.detlEdit = true;
      // --
      const formVo = new PotMyptMkrVo();
      this.detlForm = this.formUtil.getMultiFormGroup(this.detlVo
        , [{ field: 'scmiList', validator: formVo.inputValid, formVo: formVo }]
        , this.detlVo.inputValid);
      this.scmiForm = this.formUtil.getFormGroup(this.scmiVo, this.scmiVo.inputValid);
      this.twoScmiForm = this.formUtil.getFormGroup(this.twoScmiVo, this.twoScmiVo.inputValid);
      // -- 
    } else {
      this.detlEdit = true;
      this.detlVo.mkrId = Number(this.id);
      const formVo = new PotMyptMkrVo();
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
    this.PotMyptMkrService.selectMkr(this.detlVo).subscribe(res => {
      if (ObjectUtil.isNotEmpty(res.resultVo)) {
        res.resultVo.reptPhNo = atob(res.resultVo.reptPhNo);
        res.resultVo.chrgrPhNo = atob(res.resultVo.chrgrPhNo);
        res.resultVo.faxNo = atob(res.resultVo.faxNo);
        this.detlVo = res.resultVo;

       } else {
         this.formUtil.modalMessage('warning', 'msg.01867', 'T_CFRM_RSLT');
         this.detlVo = new PotMyptMkrVo();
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
      let conVo = JSON.parse(JSON.stringify(this.detlVo));
      conVo.reptPhNo = conVo.reptPhNo.replaceAll('-', '');
      conVo.chrgrPhNo = conVo.chrgrPhNo.replaceAll('-', '');
      conVo.faxNo = conVo.faxNo.replaceAll('-', '');
      conVo.bizRegNo = conVo.bizRegNo.replaceAll('-', '');

      conVo.reptPhNo = btoa(conVo.reptPhNo);
      conVo.chrgrPhNo = btoa(conVo.chrgrPhNo);
      conVo.faxNo = btoa(conVo.faxNo);
      this.PotMyptMkrService.insertMkr(conVo).subscribe(res => {
      this.formUtil.modalMessage('info', 'msg.00084', 'T_INFO');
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
      let conVo = JSON.parse(JSON.stringify(this.detlVo));
      conVo.reptPhNo = conVo.reptPhNo.replaceAll('-', '');
      conVo.chrgrPhNo = conVo.chrgrPhNo.replaceAll('-', '');
      conVo.faxNo = conVo.faxNo.replaceAll('-', '');
      conVo.bizRegNo = conVo.bizRegNo.replaceAll('-', '');

      conVo.reptPhNo = btoa(conVo.reptPhNo);
      conVo.chrgrPhNo = btoa(conVo.chrgrPhNo);
      conVo.faxNo = btoa(conVo.faxNo);
      this.PotMyptMkrService.updateMkr(conVo).subscribe(res => {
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
          let conVo = JSON.parse(JSON.stringify(this.detlVo));
          conVo.reptPhNo = conVo.reptPhNo.replaceAll('-', '');
          conVo.chrgrPhNo = conVo.chrgrPhNo.replaceAll('-', '');
          conVo.faxNo = conVo.faxNo.replaceAll('-', '');
          conVo.bizRegNo = conVo.bizRegNo.replaceAll('-', '');

          conVo.reptPhNo = btoa(conVo.reptPhNo);
          conVo.chrgrPhNo = btoa(conVo.chrgrPhNo);
          conVo.faxNo = btoa(conVo.faxNo);
          this.PotMyptMkrService.deleteMkr(conVo).subscribe(res => {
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

}