import { ChangeDetectorRef, Component, ElementRef, Injectable, OnInit, ViewChild } from '@angular/core';
import { Router, ActivatedRoute, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { ArrayUtil, CmmBase, CmmCodeService, CmmDetailCodeVo, CmmFileMultiUploadComponent, CmmFileService, CmmLocaleService, CmmModalSelectComponent, FileVo, FormUtil, ObjectUtil, PageHeaderVo, StringUtil, WijmoUtil } from 'cmm-lib';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';
import { CmmLoginService } from '../../../../cmm/services/cmm-login.service';
import { PotPtmtQestAnswVo } from '../../../../pot/ptmt/cmmn/model/pot-ptmt-qest-answ-vo';
import { PotPtmtQestService } from '../../../../pot/ptmt/cmmn/service/pot-ptmt-qest.service';
import { FormArray, FormGroup } from '@angular/forms';
import { LoginUserInfoVo } from '../../../../cmm/model/login-user-info-vo';
import { PotMyptNtarService } from '../../../../pot/mypt/cmmn/service/pot-mypt-ntar.service';
import { PotMyptNtarRcogVo } from '../../../../pot/mypt/cmmn/model/pot-mypt-ntar-rcog-vo';
import { PotSymtMemberVo } from '../../../symt/mbmt/model/pot-symt-member-vo';
import { ComUserPopupComponent, WijmoDateinputComponent, WijmoSelectboxComponent, ComPopupService, ComPartsMasterPopupComponent } from 'com-lib';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import * as wjcCore from '@grapecity/wijmo';
import { PotPtmtPartsMasterService } from '../service/pot-ptmt-parts-master.service';
import { PotPtmtPartsInVo } from '../model/pot-ptmt-part-in-vo';
import { ComBussPartnerPopupComponent } from 'com-lib';
import { PotPtmtPartsInService } from '../service/pot-ptmt-parts-in.service';
import { PotPtmtPartsOutService } from '../service/pot-ptmt-parts-out.service';
import { PotPtmtPartsOutVo } from '../model/pot-ptmt-part-out-vo';
import { PtmtPartsOutPopupComponent } from '../../repa/ptmt-parts-out-popup/ptmt-parts-out-popup.component';
import { PlatformLocation } from '@angular/common';
// import { ComPartsMasterPopupComponent } from 'projects/com-lib/src/lib/popup/com-parts-master-popup/com-parts-master-popup.component';

@Injectable()
export class PtmtPartsInoDResolveService {
  constructor(
    private comCodeService?: CmmCodeService
  ) { }
  // RTM_0001 교육상태
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return Promise.all([
      this.comCodeService.setComCodeList('PTM_0001, POT_0070')
    ]);
  }
}

@Component({
  selector: 'ptmt-parts-ino-d',
  templateUrl: './ptmt-parts-ino-d.component.html',
  styleUrls: ['./ptmt-parts-ino-d.component.css']
})
export class PtmtPartsInoDComponent extends CmmBase implements OnInit {
  id: string;
  public detlVo: PotPtmtPartsInVo = new PotPtmtPartsInVo();
  public searchVoBefore: PotPtmtPartsInVo = new PotPtmtPartsInVo();
  //--
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  public loginUserInfoVo: LoginUserInfoVo;
  public detlForm: FormGroup;
  private formUtil: FormUtil;
  //--

  public partRecvIdList: Array<any> = [];

  public isRegist = false; // 등록준비상태
  public detlEdit = true; // 상세영역 수정상태
  public answRegist = false; // 답변준비상태
  public locationActive = false;
  public first = false;
  public end = false;
  public firstR = false;

  public scmiVo: PotPtmtPartsInVo = new PotPtmtPartsInVo();
  public scmiForm: FormGroup;

  public twoScmiVo: PotPtmtPartsInVo = new PotPtmtPartsInVo();
  public twoScmiForm: FormGroup;
  public twoScmiList: Array<PotPtmtPartsInVo>;
  /** 팝업 레퍼런스(메세지창) */
  public popupRef!: BsModalRef;

  public inputObj: any = {};

  public wijmoSelectboxComponent = WijmoSelectboxComponent;
  public wijmoDateinputComponent = WijmoDateinputComponent;
  public ComUserPopupComponent = ComUserPopupComponent;

  public pot0067DataMap;


  public insrList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  @ViewChild('fileUploader') uploader: CmmFileMultiUploadComponent;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private potPtmtPartsInService: PotPtmtPartsInService,
    private potPtmtPartsOutService: PotPtmtPartsOutService,
    private cmmLoginService: CmmLoginService,
    private cmmFileService: CmmFileService,
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cdr: ChangeDetectorRef,
    private comPopupService: ComPopupService,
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
      if(this.firstR) location.reload();

      this.id = params['id'];
      this.pot0067DataMap = WijmoUtil.buildDataMap('POT_0067', 'CODELABEL', 'select');
      console.log('id=' + this.id);
      const state = history.state;
      if (state?.searchVo) {
        this.searchVoBefore = state?.searchVo;
      }
      if (state?.partRecvIdList) {
        this.locationActive = true;
        this.partRecvIdList = state?.partRecvIdList;
        console.log(this.partRecvIdList);
        const currentIndex = this.partRecvIdList.findIndex(item => item === Number(this.id));
        console.log(currentIndex);
        this.first = currentIndex == 0;
        this.end = currentIndex == this.partRecvIdList.length - 1
        console.log(this.first, this.end);
      }
      if (this.id === '_new') {
        this.pageHeader.title = 'T_NEW_PART_RECE';
        this.isRegist = true;
        this.detlVo = new PotPtmtPartsInVo(); // 입력폼 초기화
        this.detlVo.rentlOffCd = 'OFF001';
        this.onRestoreClick();
        this.detlForm = this.formUtil.getFormGroup(this.detlVo, this.detlVo.inputValid);
      } else {
        this.pageHeader.title = 'T_PART_RECE_DTL';
        this.detlVo.partRecvId = this.id;
        this.detlForm = this.formUtil.getFormGroup(this.detlVo, this.detlVo.inputValid);
        this.selectDetail();
      }
    });

  }

  public event_blured(value: any) {
    console.log(123);
    this.detlVo.purchsAmt = this.detlVo.purchsQty * this.detlVo.purchsUnitAmt
  }

  /**
   * 세부정보 불러오기
   */
  private selectDetail(): void {
    this.potPtmtPartsInService.selectPartIn(this.detlVo).subscribe(res => {
      if (ObjectUtil.isNotEmpty(res.resultVo)) {
        this.detlVo = res.resultVo;
      } else {
        this.formUtil.modalMessage('warning', 'msg.01867', 'T_CFRM_RSLT');
        this.detlVo = new PotPtmtPartsInVo();
      }
    });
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
   * 추가등록
   */
  public click_RegistAdd() {
    this.onSaveStateClick();
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if (validResult === 'true') {
      this.potPtmtPartsInService.insertPartIn(this.detlVo).subscribe(res => {
        this.formUtil.toastrMessage('info', 'msg.00084', 'T_INFO');
      });
    } else {
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * 등록
   */
  public click_Regist() {
    this.onSaveStateClick();
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if (validResult === 'true') {
      this.potPtmtPartsInService.insertPartIn(this.detlVo).subscribe(res => {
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
      this.potPtmtPartsInService.updatePartIn(this.detlVo).subscribe(res => {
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
    this.formUtil.confirmMessage((confirmResult) => {
      if (confirmResult) {
        let partOutVo = new PotPtmtPartsOutVo();
        partOutVo.partsPurchsSeq = this.id;
        this.potPtmtPartsOutService.isPartsOutList(partOutVo).subscribe(res => {
          if (ArrayUtil.isEmpty(res.resultList)) {
            // OK
            let partInVo = new PotPtmtPartsInVo();
            partInVo.partRecvId = this.id;
            this.potPtmtPartsInService.deletePartIn(partInVo).subscribe(res => {
              this.formUtil.modalMessage('info', 'msg.00086', 'T_INFO');
              this._click_List();
            });
          } else {
            // NOK
            console.log("NOK");
            // this.formUtil.modalMessage('warning', 'msg.03618', 'T_WARN');
            this.formUtil.confirmMessage((confirmResult) => {
              if (confirmResult) {
                this.click_partOutPopup();
              }
            }, 'msg.03618', 'L_CFRM');

          }
        });
      }
    }, 'msg.00004', 'L_CFRM');



    // this.potPtmtPartsInService.deletePartIn(this.detlVo).subscribe(res => {
    //   this.formUtil.modalMessage('info', 'msg.00086', 'T_INFO');
    //   this._click_List();
    // });
  }

  public click_partOutPopup() {
    let partOutVo = new PotPtmtPartsOutVo();
    partOutVo.partsPurchsSeq = this.id;
    const initParam = {
      dataItem: partOutVo,
    };
    this.popupRef = this.modalService.show(PtmtPartsOutPopupComponent, { class: 'modal-xlg', ignoreBackdropClick: true, initialState: initParam });
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if (this.formUtil.checkClosePopup(this.popupRef)) {
        if (this.popupRef.content.confirm) {
        };
      };
    });
  }


  public click_popupCodeDetlPopup(cmp: CmmModalSelectComponent) {
    const initParam = {
      inputParam: 'COM_0018',
      dataItem: this.detlVo.searchId
    };
    this.popupRef = this.modalService.show(ComPartsMasterPopupComponent, { class: 'modal-xlg', ignoreBackdropClick: true, initialState: initParam });
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if (this.formUtil.checkClosePopup(this.popupRef)) {
        if (this.popupRef.content.confirm) {
          const outputParam: any = this.popupRef.content.outputParam;
          cmp.value = outputParam.partsId; // 코드 세팅
          cmp.valueNm = outputParam.partsNm; // 코드명 세팅
          this.detlVo.partsNm = outputParam.partsNm;
          this.detlVo.partsSpec = outputParam.partsSpec;
          this.detlVo.mchnFormAlias = outputParam.mchnFormAlias;
          this.detlVo.mchnGrpAlias = outputParam.mchnGrpAlias;
          this.detlVo.mchnCmpny = outputParam.mchnCmpny;

        }
        subscription.unsubscribe();
      }
    });
  }

  public click_popupComBussPartnerPopupComponent(cmp: CmmModalSelectComponent) {
    const initParam = {
      inputParam: 'COM_0018',
      dataItem: this.detlVo.searchId2
    };
    this.popupRef = this.modalService.show(ComBussPartnerPopupComponent, { class: 'modal-xlg', ignoreBackdropClick: true, initialState: initParam });
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if (this.formUtil.checkClosePopup(this.popupRef)) {
        if (this.popupRef.content.confirm) {
          const outputParam: any = this.popupRef.content.outputParam;
          cmp.value = outputParam.agncyId; // 코드 세팅
          cmp.valueNm = outputParam.agncyNm; // 코드명 세팅
          this.detlVo.agncyNm = outputParam.agncyNm;

        }
        subscription.unsubscribe();
      }
    });
  }

  /**
   * 이력정보 표시
   */
  public click_History() {
    this.formUtil.showHistory(this.detlVo);
  }

  onSaveStateClick() {
    localStorage['ptmt-parts-ino-d-purchsYmd'] = this.detlVo.purchsYmd;
    localStorage['ptmt-parts-ino-d-agncyId'] = this.detlVo.agncyId;
    localStorage['ptmt-parts-ino-d-agncyNm'] = this.detlVo.agncyNm;
    localStorage['ptmt-parts-ino-d-rentlOffCd'] = this.detlVo.rentlOffCd;
  }

  onRestoreClick() {
    const purchsYmd = localStorage.getItem('ptmt-parts-ino-d-purchsYmd');
    const agncyId = localStorage.getItem('ptmt-parts-ino-d-agncyId');
    const agncyNm = localStorage.getItem('ptmt-parts-ino-d-agncyNm');
    const rentlOffCd = localStorage.getItem('ptmt-parts-ino-d-rentlOffCd');

    if (purchsYmd !== null && purchsYmd !== undefined) {
      this.detlVo.purchsYmd = purchsYmd;
    }

    if (rentlOffCd !== null && rentlOffCd !== undefined) {
      this.detlVo.rentlOffCd = rentlOffCd;
    }

    if (agncyId !== null && agncyId !== undefined) {
      this.detlVo.agncyId = agncyId;
    }

    if (agncyNm !== null && agncyNm !== undefined) {
      this.detlVo.agncyNm = agncyNm;
    }
  }

  _click_Before() {
    try {
      // 현재 mchnId가 mchnList에서 몇 번째에 있는지 찾음
      const currentIndex = this.partRecvIdList.findIndex(item => item === this.detlVo.partRecvId);
      this.firstR = true;

      // 이전 항목이 있는 경우에만 처리
      if (currentIndex > 0) {
        const prevMchnId = this.partRecvIdList[currentIndex - 1];

        this.PlatformLocation.replaceState({ searchVo: JSON.stringify(this.searchVoBefore) }, null, null);

        // 이전 mchnId로 상세 페이지 이동
        this.router.navigate(['/pot/ptmt/part/ptmt-parts-ino-d/d', prevMchnId], {
          state: { partRecvIdList: this.partRecvIdList, searchVo: this.searchVoBefore }
        });
      }
    } catch (error) {
    }
  }

  _click_After() {
    try {
      // 현재 mchnId가 mchnList에서 몇 번째에 있는지 찾음
      const currentIndex = this.partRecvIdList.findIndex(item => item === this.detlVo.partRecvId);
      this.firstR = true;

      // 이전 항목이 있는 경우에만 처리
      if (currentIndex < this.partRecvIdList.length - 1) {
        const prevMchnId = this.partRecvIdList[currentIndex + 1];

        this.PlatformLocation.replaceState({ searchVo: JSON.stringify(this.searchVoBefore) }, null, null);

        // 이전 mchnId로 상세 페이지 이동
        this.router.navigate(['/pot/ptmt/part/ptmt-parts-ino-d/d', prevMchnId], {
          state: { partRecvIdList: this.partRecvIdList, searchVo: this.searchVoBefore }
        });
      }
    } catch (error) {
    }
  }

  click_List() {
    this.PlatformLocation.replaceState({ searchVo: JSON.stringify(this.searchVoBefore) }, null, null);
    this.router.navigate(['/pot/ptmt/part/ptmt-parts-ino'], {
      state: { searchVo: this.searchVoBefore }
    });
  }

}
