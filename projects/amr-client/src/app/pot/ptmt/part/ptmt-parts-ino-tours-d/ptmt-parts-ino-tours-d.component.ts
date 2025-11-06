import { ChangeDetectorRef, Component, ElementRef, Injectable, OnInit, ViewChild } from '@angular/core';
import { Router, ActivatedRoute, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { ArrayUtil, CmmBase, CmmCodeService, CmmDetailCodeVo, CmmFileMultiUploadComponent, CmmFileService, CmmLocaleService, CmmModalSelectComponent, FileVo, FormUtil, ObjectUtil, PageHeaderVo, StringUtil, WijmoUtil } from 'cmm-lib';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';
import { CmmLoginService } from '../../../../cmm/services/cmm-login.service';
import { PotPtmtQestAnswVo } from '../../cmmn/model/pot-ptmt-qest-answ-vo';
import { PotPtmtQestService } from '../../cmmn/service/pot-ptmt-qest.service';
import { FormArray, FormGroup } from '@angular/forms';
import { LoginUserInfoVo } from '../../../../cmm/model/login-user-info-vo';
import { PotMyptNtarService } from '../../../mypt/cmmn/service/pot-mypt-ntar.service';
import { PotMyptNtarRcogVo } from '../../../mypt/cmmn/model/pot-mypt-ntar-rcog-vo';
import { PotSymtMemberVo } from '../../../symt/mbmt/model/pot-symt-member-vo';
import { ComUserPopupComponent, WijmoDateinputComponent, WijmoSelectboxComponent, ComPopupService, ComPartsMasterToursPopupComponent } from 'com-lib';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import * as wjcCore from '@grapecity/wijmo';
import { PotPtmtPartsMasterService } from '../service/pot-ptmt-parts-master.service';
import { PotPtmtPartsInVo } from '../model/pot-ptmt-part-in-vo';
import { ComBussPartnerPopupComponent } from 'com-lib';
import { PotPtmtPartsInToursService } from '../service/pot-ptmt-parts-tours-in.service';
import { PotPtmtPartsOutToursService } from '../service/pot-ptmt-parts-out-tours.service';
import { PotPtmtPartsOutVo } from '../model/pot-ptmt-part-out-vo';
import { PtmtPartsOutPopupComponent } from '../../repa/ptmt-parts-out-popup/ptmt-parts-out-popup.component';
import { PotPtmtPartsOutToursVo } from '../model/pot-ptmt-part-out-tours-vo';
import { PtmtPartsOutPopupToursComponent } from '../../repa/ptmt-parts-out-popup-tours/ptmt-parts-out-popup-tours.component';
// import { ComPartsMasterPopupComponent } from 'projects/com-lib/src/lib/popup/com-parts-master-popup/com-parts-master-popup.component';

@Injectable()
export class PtmtPartsInoToursDResolveService {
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
  selector: 'ptmt-parts-ino-tours-d',
  templateUrl: './ptmt-parts-ino-tours-d.component.html',
  styleUrls: ['./ptmt-parts-ino-tours-d.component.css']
})
export class PtmtPartsInoToursDComponent extends CmmBase implements OnInit {
  id: string;
  public detlVo: PotPtmtPartsInVo = new PotPtmtPartsInVo();
  //--
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  public loginUserInfoVo: LoginUserInfoVo;
  public detlForm: FormGroup;
  private formUtil: FormUtil;
  //--
  public isRegist = false; // 등록준비상태
  public detlEdit = true; // 상세영역 수정상태
  public answRegist = false; // 답변준비상태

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
    private potPtmtPartsInToursService: PotPtmtPartsInToursService,
    private potPtmtPartsOutToursService: PotPtmtPartsOutToursService,
    private cmmLoginService: CmmLoginService,
    private cmmFileService: CmmFileService,
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cdr: ChangeDetectorRef,
    private comPopupService: ComPopupService,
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
      this.pot0067DataMap = WijmoUtil.buildDataMap('POT_0067', 'CODELABEL', 'select');
      console.log('id=' + this.id);
      if (this.id === '_new') {
        this.pageHeader.title = '순회수리 신규 부품입고';
        this.isRegist = true;
        this.detlVo = new PotPtmtPartsInVo(); // 입력폼 초기화
        this.detlVo.rentlOffCd = 'OFF001';
        this.onRestoreClick();
        this.detlForm = this.formUtil.getFormGroup(this.detlVo, this.detlVo.inputValid);
      } else {
        this.pageHeader.title = '순회수리 부품 입고 상세정보';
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
    this.potPtmtPartsInToursService.selectPartIn(this.detlVo).subscribe(res => {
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
      this.potPtmtPartsInToursService.insertPartIn(this.detlVo).subscribe(res => {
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
      this.potPtmtPartsInToursService.insertPartIn(this.detlVo).subscribe(res => {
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
      this.potPtmtPartsInToursService.updatePartIn(this.detlVo).subscribe(res => {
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
        let partOutVo = new PotPtmtPartsOutToursVo();
        partOutVo.partsPurchsSeq = this.id;
        this.potPtmtPartsOutToursService.isPartsOutList(partOutVo).subscribe(res => {
          if (ArrayUtil.isEmpty(res.resultList)) {
            // OK
            let partInVo = new PotPtmtPartsInVo();
            partInVo.partRecvId = this.id;
            this.potPtmtPartsInToursService.deletePartIn(partInVo).subscribe(res => {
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



    // this.potPtmtPartsInToursService.deletePartIn(this.detlVo).subscribe(res => {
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
    this.popupRef = this.modalService.show(PtmtPartsOutPopupToursComponent, { class: 'modal-xlg', ignoreBackdropClick: true, initialState: initParam });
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
    this.popupRef = this.modalService.show(ComPartsMasterToursPopupComponent, { class: 'modal-xlg', ignoreBackdropClick: true, initialState: initParam });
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
    localStorage['ptmt-parts-ino-tours-d-purchsYmd'] = this.detlVo.purchsYmd;
    localStorage['ptmt-parts-ino-tours-d-rentlOffCd'] = this.detlVo.rentlOffCd;
  }

  onRestoreClick() {
    const purchsYmd = localStorage.getItem('ptmt-parts-ino-tours-d-purchsYmd');
    const rentlOffCd = localStorage.getItem('ptmt-parts-ino-tours-d-rentlOffCd');

    if (purchsYmd !== null && purchsYmd !== undefined) {
      this.detlVo.purchsYmd = purchsYmd;
    }

    if (rentlOffCd !== null && rentlOffCd !== undefined) {
      this.detlVo.rentlOffCd = rentlOffCd;
    }
  }
}
