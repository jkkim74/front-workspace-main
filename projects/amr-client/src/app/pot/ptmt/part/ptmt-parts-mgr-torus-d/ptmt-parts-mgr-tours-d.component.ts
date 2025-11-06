import { ChangeDetectorRef, Component, ElementRef, Injectable, OnInit, ViewChild } from '@angular/core';
import { Router, ActivatedRoute, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { ArrayUtil, CmmBase, CmmCodeService, CmmFileMultiUploadComponent, CmmFileService, CmmLocaleService, FileVo, FormUtil, ObjectUtil, PageHeaderVo, StringUtil, WijmoUtil } from 'cmm-lib';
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
import { WijmoUserPopupComponent, WijmoDateinputComponent, WijmoSelectboxComponent } from 'com-lib';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import * as wjcCore from '@grapecity/wijmo';
import { PotPtmtPartsMasterVo } from '../model/pot-ptmt-part-master-vo';
import { PotPtmtPartsToursMasterService } from '../service/pot-ptmt-parts-tours-master.service';
import { PotPtmtPartsInVo } from '../model/pot-ptmt-part-in-vo';
import { PotPtmtPartsInToursService } from '../service/pot-ptmt-parts-tours-in.service';
import { PotPtmtPartsOutToursService } from '../service/pot-ptmt-parts-out-tours.service';
import { PtmtPartsInPopupComponent } from '../ptmt-parts-in-popup/ptmt-parts-in-popup.component';

@Injectable()
export class PtmtPartsMgrToursDResolveService {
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
  selector: 'ptmt-parts-mgr-tours-d',
  templateUrl: './ptmt-parts-mgr-tours-d.component.html',
  styleUrls: ['./ptmt-parts-mgr-tours-d.component.css']
})
export class PtmtPartsMgrToursDComponent extends CmmBase implements OnInit {
  id: string;
  public detlVo: PotPtmtPartsMasterVo = new PotPtmtPartsMasterVo();
  //--
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  public loginUserInfoVo: LoginUserInfoVo;
  public detlForm: FormGroup;
  private formUtil: FormUtil;
  //--
  public isRegist = false; // 등록준비상태
  public detlEdit = true; // 상세영역 수정상태
  public answRegist = false; // 답변준비상태

  public scmiVo: PotPtmtPartsMasterVo = new PotPtmtPartsMasterVo();
  public scmiForm: FormGroup;

  public twoScmiVo: PotPtmtPartsMasterVo = new PotPtmtPartsMasterVo();
  public twoScmiForm: FormGroup;
  public twoScmiList: Array<PotPtmtPartsMasterVo>;


  public wijmoSelectboxComponent = WijmoSelectboxComponent;
  public wijmoDateinputComponent = WijmoDateinputComponent;
  public wijmoUserPopupComponent = WijmoUserPopupComponent;
  /** 팝업 레퍼런스(메세지창) */
  public popupRef!: BsModalRef;

  ComCoPopupComponent

  public pot0067DataMap;


  public insrList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  @ViewChild('fileUploader') uploader: CmmFileMultiUploadComponent;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private potPtmtPartsToursMasterService: PotPtmtPartsToursMasterService,
    private potPtmtPartsInToursService: PotPtmtPartsInToursService,
    private potPtmtPartsOutToursService: PotPtmtPartsOutToursService,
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

  ngOnInit(): void {
    this.pageHeader.scrnId = this.scrnId;
    this.route.params.subscribe(params => {
      this.id = params['id'];
      this.pot0067DataMap = WijmoUtil.buildDataMap('POT_0067', 'CODELABEL', 'select');
      console.log('id=' + this.id);
      if (this.id === '_new') {
        this.pageHeader.title = '신규 순회수리 부품마스터';
        this.isRegist = true;
        this.detlVo = new PotPtmtPartsMasterVo(); // 입력폼 초기화

        this.detlForm = this.formUtil.getFormGroup(this.detlVo, this.detlVo.inputValid);
        // this.detlVo.mchnGrpAlias = '전기종';
      } else {
        this.pageHeader.title = '순회수리 부품마스터 상세정보';
        this.detlVo.partsId = this.id;
        this.detlForm = this.formUtil.getFormGroup(this.detlVo, this.detlVo.inputValid);
        this.selectDetail();
      }
    });
  }


  /**
   * 세부정보 불러오기
   */
  private selectDetail(): void {
    this.potPtmtPartsToursMasterService.selectPartMasterTours(this.detlVo).subscribe(res => {
      if (ObjectUtil.isNotEmpty(res.resultVo)) {
        this.detlVo = res.resultVo;

      } else {
        this.formUtil.modalMessage('warning', 'msg.01867', 'T_CFRM_RSLT');
        this.detlVo = new PotPtmtPartsMasterVo();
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
   * 등록
   */
  public click_Regist() {
    if (StringUtil.isEmpty(this.detlVo.mchnGrpAlias)) {
      this.detlVo.mchnGrpAlias = '전기종';
    }
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if (validResult === 'true') {
      this.potPtmtPartsToursMasterService.insertPartMasterTours(this.detlVo).subscribe(res => {
        if (StringUtil.isNotEmpty(res)) {
          if (res.resultVo.isExist) {
            const meg = this.localeService.messageformat('msg.01376', [
              this.localeService.translate('L_PART_NAME') + ' - ' +
              this.localeService.translate('L_PART_SPEC') + ' - ' +
              this.localeService.translate('L_PART_MODEL_NM') + ' - ' +
              this.localeService.translate('L_MDL_NM')]);
            this.formUtil.modalMessage('warning', meg, 'T_WARN');
          } else {
            this.formUtil.toastrMessage('info', 'msg.00084', 'T_INFO');
            this._click_List();
          }
        }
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
      this.potPtmtPartsToursMasterService.updatePartMasterTours(this.detlVo).subscribe(res => {
        if (res.resultVo.isExist) {
          const meg = this.localeService.messageformat('msg.01376', [
          this.localeService.translate('L_PART_NAME') + ' - ' +
          this.localeService.translate('L_PART_SPEC') + ' - ' +
          this.localeService.translate('L_PART_MODEL_NM') + ' - ' +
          this.localeService.translate('L_MDL_NM')]);
          this.formUtil.modalMessage('warning', meg, 'T_WARN');
        } else {
          this.formUtil.toastrMessage('info', 'msg.00084', 'T_INFO');
          this._click_List();
        }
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
        let partInVo = new PotPtmtPartsInVo();
        partInVo.partsId = this.id;
        this.potPtmtPartsInToursService.isPartsInList(partInVo).subscribe(res => {
          if (ArrayUtil.isEmpty(res.resultList)) {
            // OK
            let partInVo = new PotPtmtPartsMasterVo();
            partInVo.partsId = this.id;
            this.potPtmtPartsToursMasterService.deletePartMasterTours(partInVo).subscribe(res => {
              this.formUtil.modalMessage('info', 'msg.00086', 'T_INFO');
              this._click_List();
            });
          } else {
            // NOK
            console.log("NOK");
            // this.formUtil.modalMessage('warning', 'msg.03618', 'T_WARN');
            this.formUtil.confirmMessage((confirmResult) => {
              if (confirmResult) {
                this.click_partInPopup();
              }
            }, 'msg.03619', 'L_CFRM');

          }
        });
      }
    }, 'msg.00004', 'L_CFRM');
  }

  public click_partInPopup() {
    let partInVo = new PotPtmtPartsInVo();
    partInVo.partsId = this.id;
    const initParam = {
      dataItem: partInVo,
    };
    this.popupRef = this.modalService.show(PtmtPartsInPopupComponent, { class: 'modal-xlg', ignoreBackdropClick: true, initialState: initParam });
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if (this.formUtil.checkClosePopup(this.popupRef)) {
        if (this.popupRef.content.confirm) {
        };
      };
    });
  }

  /**
   * 이력정보 표시
   */
  public click_History() {
    this.formUtil.showHistory(this.detlVo);
  }
}
