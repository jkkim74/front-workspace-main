import { ChangeDetectorRef, Component, ElementRef, Injectable, OnInit, ViewChild } from '@angular/core';
import { Router, ActivatedRoute, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { ArrayUtil, CmmBase, CmmCodeService, CmmFileMultiUploadComponent, CmmFileService, CmmLocaleService, CmmModalSelectComponent, CmmTextareaComponent, FileVo, FormUtil, ObjectUtil, PageHeaderVo, StringUtil, WijmoUtil } from 'cmm-lib';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';
// import { CmmLoginService } from '../../../../cmm/services/cmm-login.service';
import { FormArray, FormGroup } from '@angular/forms';

import { SamtStsaVo } from '../model/pot-samt-stsa-vo';
import { CmmLoginService } from 'projects/amr-client/src/app/cmm/services/cmm-login.service';
import { SamtStsaService } from '../service/samt-stsa.service';
import { ComInsrVo } from '../../../rtmt/mbmt/model/com-insr-vo';
import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';
import { WjFlexGrid, WjFlexGridColumn } from '@grapecity/wijmo.angular2.grid';
import { LoginUserInfoVo } from 'projects/amr-client/src/app/cmm/model/login-user-info-vo';
import { ComMchnCdPopupComponent, ComMchnMasterPopupComponent, ComPartsInPopupComponent, ComPartsMasterPopupComponent, WijmoDateinputComponent, WijmoSelectboxComponent } from 'com-lib';

@Injectable()
export class SamtStsaDResolveService {

  constructor(
    private comCodeService?: CmmCodeService
  ) { }
  // RTM_0001 교육상태
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return Promise.all([
      this.comCodeService.setComCodeList('RTM_0001, COM_0108, COM_0101')
    ]);
  }
}
@Component({
  selector: 'samt-stsa-d',
  templateUrl: './samt-stsa-d.component.html',
  styleUrls: ['./samt-stsa-d.component.css']
})
export class SamtStsaDComponent extends CmmBase implements OnInit {
  id: string;
  public detlVo: SamtStsaVo = new SamtStsaVo();
  //--
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  public loginUserInfoVo: LoginUserInfoVo;
  public detlForm: FormGroup;
  private formUtil: FormUtil;
  //--
  public isRegist = false; // 등록준비상태
  public detlEdit = false; // 상세영역 수정상태
  public answRegist = false; // 답변준비상태
  public isInsert = false; // 답변준비상태

  public scmiVo: SamtStsaVo = new SamtStsaVo();
  public scmiForm: FormGroup;

  public twoScmiVo: SamtStsaVo = new SamtStsaVo();
  public twoScmiForm: FormGroup;
  public twoScmiList: Array<SamtStsaVo>;
  public insrList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  public wijmoSelectboxComponent = WijmoSelectboxComponent;
  public wijmoDateinputComponent = WijmoDateinputComponent;

  public pot0067DataMap;
  public pot0068DataMap;

  /** 팝업 레퍼런스(메세지창) */
  public popupRef!: BsModalRef;

  @ViewChild('fileUploader') uploader: CmmFileMultiUploadComponent;
  @ViewChild('reprCntnts') reprCntnts: CmmTextareaComponent;
  @ViewChild('defectNm') defectNm: CmmTextareaComponent;
  //    loginUserInfoVo: import("c:/eGovFrameDev-4.1.0-64bit/workspace/front-workspace/projects/amr-client/src/app/cmm/model/login-user-info-vo").LoginUserInfoVo;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    // private potRtmtTrngService: PotRtmtTrngService,
    private cmmLoginService: CmmLoginService,
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private samtStsaService: SamtStsaService,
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
      console.log('id=' + this.id);
      this.detlForm = this.formUtil.getFormGroup(this.detlVo, this.detlVo.registerValid);
      this.pot0067DataMap = WijmoUtil.buildDataMap('POT_0067', 'CODELABEL', 'select');
      this.pot0068DataMap = WijmoUtil.buildDataMap('POT_0068', 'CODELABEL', 'select');
      if (this.id === '_new') {
        this.pageHeader.title = '신규 안전사고 등록';
        this.detlVo = new SamtStsaVo(); // 입력폼 초기화
        this.scmiVo = new SamtStsaVo();
        this.twoScmiList = [];

        this.isRegist = true; // 버튼활성화여부 처리
        this.detlEdit = true;
        this.onRestoreClick();
        // --
        this.detlForm = this.formUtil.getFormGroup(this.detlVo, this.detlVo.registerValid);
        this.scmiForm = this.formUtil.getFormGroup(this.scmiVo, this.scmiVo.registerValid);
        // -- 
      } else {
        this.pageHeader.title = '안전사고 상세정보';
        this.detlEdit = true;
        this.detlVo.accId = Number(this.id);
        this.detlForm = this.formUtil.getFormGroup(this.detlVo, this.detlVo.registerValid);
        this.selectDetail();
      }
    });
  }


  /**
   * 세부정보 불러오기
   */
  private selectDetail(): void {
    this.samtStsaService.selectAcc(this.detlVo).subscribe(res => {
      if (ObjectUtil.isNotEmpty(res.resultVo)) {
        this.detlVo = res.resultVo;
      } else {
        this.formUtil.modalMessage('warning', 'msg.01867', 'T_CFRM_RSLT');
        this.detlVo = new SamtStsaVo();
      }
    });
  }



  /**
   * 다중 폼 유효성 검사를 위한 폼 데이터 배열
   */
  //   get formData(): FormArray {
  //   const formArr: FormArray = <FormArray>this.detlForm.get('scmiList');
  //   return formArr;
  // }

  /**
   * 다중폼 컨트롤 초기화
   */
  private resetFormArray() {
    //   const control = <FormArray>this.detlForm.controls['scmiList'];
    //   if (control.length > 0) {
    //     const len = control.length;
    //     for (let i = 0; i < len; i++) {
    //       control.removeAt(0);
    //     }
    //   }
  }

  /**
   * 등록
   */
  public click_Regist() {
    this.onSaveStateClick();
    let isUpdate = true;
    for (let index = 0; index < this.insrList.items.length; index++) {
      const element = this.insrList.items[index];
      if (element.reprQty == 0) {
        isUpdate = false;
      }
    }
    if (isUpdate) {
      const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
      if (validResult === 'true') {
        this.samtStsaService.insertAcc(this.detlVo).subscribe(res => {
          this.formUtil.toastrMessage('info', 'msg.00084', 'T_INFO');
          this._click_List();
        });
      } else {
        this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
      }
    } else {
      this.formUtil.modalMessage('warning', 'msg.03612', 'T_WARN');
    }

  }


  /**
   * 수정
   */
  public click_Update() {
    let isUpdate = true;
    for (let index = 0; index < this.insrList.items.length; index++) {
      const element = this.insrList.items[index];
      if (element.reprQty == 0) {
        isUpdate = false;
      }
    }
    if (isUpdate) {
      const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
      if (validResult === 'true') {
        this.samtStsaService.updateAcc(this.detlVo).subscribe(res => {
           this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');

        });
      } else {
        this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
      }
    } else {
      this.formUtil.modalMessage('warning', 'msg.03612', 'T_WARN');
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
          this.samtStsaService.deleteAcc(this.detlVo).subscribe(res => {
            this._click_List();
          });
        }
      }, 'msg.00004', 'L_CFRM');
    } else {
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  public click_mchnMasterPopup(cmp: CmmModalSelectComponent) {
    let conVo = this.detlVo;
    const initParam = {
      inputParam: 'COM_0018',
      conVo,
      dataItem: this.detlVo.searchId
    };
    this.popupRef = this.modalService.show(ComMchnMasterPopupComponent, { class: 'modal-xlg', ignoreBackdropClick: true, initialState: initParam });
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if (this.formUtil.checkClosePopup(this.popupRef)) {
        if (this.popupRef.content.confirm) {
          const outputParam: any = this.popupRef.content.outputParam;
          cmp.value = outputParam.mchnId + ''; // 코드 세팅

          // cmp.valueNm = outputParam.partsNm; // 코드명 세팅
          this.detlVo.workNm = outputParam.workNm;
          this.detlVo.amdNm = outputParam.amdNm;
          this.detlVo.formNm = outputParam.formNm;
          this.detlVo.companyNm = outputParam.companyNm;
          this.detlVo.amdType = outputParam.amdType;
          this.detlVo.mchnGrpNm = outputParam.mchnGrpNm;
          this.detlVo.mchnDtlNm = outputParam.mchnDtlNm;

        }
        subscription.unsubscribe();
      }
    });
  }
  /**
   * row Delete Button Event
   */

  /**
   * Grid initailize : 그리드 초기화
   */
  public event_initGrid(flexGrid: WjFlexGrid, type: string) {

    let gridLayout = [];
    gridLayout = [
      { header: '', binding: 'chkSel', width: 40 },
      { header: 'L_PART_ID', binding: 'partsId', width: '*', align: 'center', isReadOnly: true },
      { header: 'L_PART_NAME', binding: 'partsNm', width: '*', align: 'center', isReadOnly: true },
      { header: 'L_PART_SPEC', binding: 'partsSpec', width: '*', align: 'center', isReadOnly: true },
      { header: 'L_PART_INVENT_QUA', binding: 'partsQty', width: '*', align: 'center', isReadOnly: true },
      { header: 'L_PART_INVENT_UNIT_QUA', binding: 'partsUnitAmt', width: '*', align: 'center', isReadOnly: true },
      { header: 'L_RECPTS_QY', binding: 'reprQty', width: '*', align: 'center', isReadOnly: true },
      { header: 'L_RECPTS_UNIT_AMT', binding: 'reprUnitAmt', width: '*', align: 'center', isReadOnly: true },
      { header: 'L_RECPTS_AMT', binding: 'reprAmt', width: '*', align: 'center', isReadOnly: true },
    ];
    WijmoUtil.setGridHeader(flexGrid);
  }

  /**
   * 출고량, 출고단가 입력시 출고금액 자동 설정
   */
  public event_cellEditEnded(editGrid: WjFlexGrid, event: wjcGrid.CellRangeEventArgs) {
    // TODO: col 순번말고 id 값으로 변경 필요

    // const newVal = editGrid.getCellData(event.row, event.col, false); // 포맷되지 않은 데이터
    // const formatVal = editGrid.getCellData(event.row, event.col, true);
    if (event.col == 9 || event.col == 10) {
      // var partsQty = editGrid.getCellData(event.row, 4, false);
      // var reprQty = editGrid.getCellData(event.row, 6, false);
      // if (reprQty > partsQty) { // 출고량이 재고량보다 많은지 확인
      //   this.formUtil.modalMessage('warning', 'msg.03595', 'T_WARNfrr');
      //   editGrid.setCellData(event.row, 6, 0);
      // } else {
      //   var sum = editGrid.getCellData(event.row, 6, false) * editGrid.getCellData(event.row, 7, false);
      //   editGrid.setCellData(event.row, 8, sum);
      // }
      var sum = editGrid.getCellData(event.row, 9, false) * editGrid.getCellData(event.row, 10, false);
      editGrid.setCellData(event.row, 11, sum);
    }
  }
  /**
   * 이력정보 표시
   */
  public click_History() {
    this.formUtil.showHistory(this.detlVo);
  }

  public event_selectTab(tabIndex: number, event: any) {
    if (!event.hasOwnProperty('tabset')) {
      return;
    }
  }


  public _click_List2() {
    // window.history.back();
    if (this._router && this._route) {
      const currUrl = this._router.url;
      this._router.navigate(['../../../stsa-info'], { relativeTo: this._route });
    }
  }

  onSaveStateClick() {
    localStorage['ptmt-repa-mgr-d-reprRp'] = this.detlVo.reprRp;
  }

  onRestoreClick() {
    this.detlVo.reprRp = localStorage['ptmt-repa-mgr-d-reprRp'];
  }

  public blured_defectNm() {
    this.detlVo.reprCntnts = this.detlVo.defectNm;
  }
}