import { ChangeDetectorRef, Component, ElementRef, Injectable, OnInit, ViewChild } from '@angular/core';
import { Router, ActivatedRoute, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { ArrayUtil, CmmBase, CmmCodeService, CmmFileMultiUploadComponent, CmmFileService, CmmLocaleService, CmmModalSelectComponent, CmmTextareaComponent, FileVo, FormUtil, ObjectUtil, PageHeaderVo, StringUtil, WijmoUtil } from 'cmm-lib';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';
// import { CmmLoginService } from '../../../../cmm/services/cmm-login.service';
import { FormArray, FormGroup } from '@angular/forms';

import { PotPtmtRepaVo } from '../model/pot-ptmt-repa-vo';
import { CmmLoginService } from 'projects/amr-client/src/app/cmm/services/cmm-login.service';
import { PotPtmtRepaService } from '../service/pot-ptmt-repa.service';
import { ComInsrVo } from '../../../../symt/mbmt/model/com-insr-vo';
import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';
import { WjFlexGrid, WjFlexGridColumn } from '@grapecity/wijmo.angular2.grid';
import { PotPtmtPartsMasterVo } from '../../../part/model/pot-ptmt-part-master-vo';
import { PotPtmtPartsOutService } from '../../../part/service/pot-ptmt-parts-out.service';
import { PotPtmtPartsOutVo } from '../../../part/model/pot-ptmt-part-out-vo';
import { LoginUserInfoVo } from 'projects/amr-client/src/app/cmm/model/login-user-info-vo';
import { ComMchnCdPopupComponent, ComMchnMasterPopupComponent, ComPartsInPopupComponent, ComPartsMasterPopupComponent, WijmoDateinputComponent, WijmoSelectboxComponent } from 'com-lib';
import { PotPtmtRepaLocalVo } from '../model/pot-ptmt-repa-local-vo';
import { LoginVo } from 'projects/amr-client/src/app/cmm/model/LoginVo';
import { PlatformLocation } from '@angular/common';

@Injectable()
export class RepaMgrDResolveService {

  constructor(
    private comCodeService?: CmmCodeService
  ) { }
  // RTM_0001 교육상태
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return Promise.all([
      this.comCodeService.setComCodeList('RTM_0001, COM_0108, COM_0101,POT_0070')
    ]);
  }
}
@Component({
  selector: './ptmt-repa-mgr-d',
  templateUrl: './ptmt-repa-mgr-d.component.html',
  styleUrls: ['./ptmt-repa-mgr-d.component.css']
})
export class RepaMgrDComponent extends CmmBase implements OnInit {
  id: string;
  public detlVo: PotPtmtRepaVo = new PotPtmtRepaVo();
  public searchVoBefore: PotPtmtRepaVo = new PotPtmtRepaVo();
  public PotPtmtPartsOutVo: PotPtmtPartsOutVo = new PotPtmtPartsOutVo();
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
  public locationActive = false;
  public first = false;
  public end = false;
  public firstR = false;

  public scmiVo: PotPtmtRepaVo = new PotPtmtRepaVo();
  public scmiForm: FormGroup;

  public reprRcptIdList: Array<any> = [];


  public localAmt: PotPtmtRepaLocalVo[] = [];
  public twoScmiVo: PotPtmtRepaVo = new PotPtmtRepaVo();
  public twoScmiForm: FormGroup;
  public loginVo: LoginVo = new LoginVo();
  public twoScmiList: Array<PotPtmtRepaVo>;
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
    private potPtmtPartsOutService: PotPtmtPartsOutService,
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private cmmCodeService: CmmCodeService,
    private modalService: BsModalService,
    private potPtmtRepaService: PotPtmtRepaService,
    private cdr: ChangeDetectorRef,
    private PlatformLocation: PlatformLocation,
    public elRef: ElementRef
  ) {
    super(elRef, router, route);
    this.loginUserInfoVo = this.cmmLoginService.loginUserInfoVo;
    this.formUtil = new FormUtil(toastr, localeService, modalService);
    this.cmmLoginService.checkLogin().subscribe((res) => {
      if (ObjectUtil.hasNoValue(res) || ObjectUtil.hasNoValue(res.loginVo)) {
        this.loginVo = new LoginVo();
      } else {
        this.loginVo = res.loginVo;
        this.loginUserInfoVo = res.loginUserInfoVo;
      }

      this.cmmLoginService.loginVo = this.loginVo;
      this.cmmLoginService.loginUserInfoVo = this.loginUserInfoVo;
    });
  }


  ngOnInit(): void {
    this.pageHeader.scrnId = this.scrnId;
    this.route.params.subscribe(params => {
      if (this.firstR) location.reload();
      this.id = params['id'];
      // console.log('id=' + this.id);
      this.detlForm = this.formUtil.getFormGroup(this.detlVo, this.detlVo.inputValid);
      this.pot0067DataMap = WijmoUtil.buildDataMap('POT_0067', 'CODELABEL', 'select');
      this.pot0068DataMap = WijmoUtil.buildDataMap('POT_0068', 'CODELABEL', 'select');
      const state = history.state;
      if (state?.searchVo) {
        this.searchVoBefore = state?.searchVo;
      }
      if (state?.reprRcptIdList) {
        this.locationActive = true;
        this.reprRcptIdList = state?.reprRcptIdList;
        console.log(this.reprRcptIdList);
        const currentIndex = this.reprRcptIdList.findIndex(item => item === Number(this.id));
        console.log(currentIndex);
        this.first = currentIndex == 0;
        this.end = currentIndex == this.reprRcptIdList.length - 1
        console.log(this.first, this.end);
      }
      if (this.id === '_new') {
        this.pageHeader.title = 'T_NEW_MAINTEN_REG';
        this.detlVo = new PotPtmtRepaVo(); // 입력폼 초기화
        this.scmiVo = new PotPtmtRepaVo();
        this.twoScmiList = [];
        this.detlVo.rentlOffCd = this.cmmLoginService.loginVo.rentlOffCd;

        this.isRegist = true; // 버튼활성화여부 처리
        this.detlEdit = true;
        this.onRestoreClick();
        // --
        const formVo = new PotPtmtRepaVo();
        this.detlForm = this.formUtil.getMultiFormGroup(this.detlVo
          , [{ field: 'scmiList', validator: formVo.inputValid, formVo: formVo }]
          , this.detlVo.inputValid);
        this.scmiForm = this.formUtil.getFormGroup(this.scmiVo, this.scmiVo.inputValid);
        this.twoScmiForm = this.formUtil.getFormGroup(this.twoScmiVo, this.twoScmiVo.inputValid);
        // -- 
      } else {
        this.pageHeader.title = 'T_MAINTEN_DTL';
        this.detlEdit = true;
        this.detlVo.reprRcptId = Number(this.id);
        const formVo = new PotPtmtRepaVo();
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
    this.potPtmtRepaService.selectTrng(this.detlVo).subscribe(res => {
      if (ObjectUtil.isNotEmpty(res.resultVo)) {
        this.detlVo = res.resultVo;
        this.selectOutList(this.id);

      } else {
        this.formUtil.modalMessage('warning', 'msg.01867', 'T_CFRM_RSLT');
        this.detlVo = new PotPtmtRepaVo();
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
  public click_Regist(editList: wjcCore.CollectionView) {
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
        this.potPtmtRepaService.insertTrng(this.detlVo).subscribe(res => {
          if (editList.items.length == 0) {
            this.potPtmtPartsOutService.applyDeleteAll(res.resultVo.reprRcptId).subscribe(res => {
              if (res.result === 'success') {
                this.formUtil.toastrMessage('info', 'msg.00084', 'T_INFO');
                this._click_List();
              }
            });
          } else {
            ArrayUtil.fill(editList.items, 'reprRcptId', res.resultVo.reprRcptId);
            ArrayUtil.fill(editList.items, 'reprYmd', this.detlVo.reprYmd);
            ArrayUtil.fill(editList.items, 'reprPartsId', null);
            this.potPtmtPartsOutService.applyAll(editList.items).subscribe(res => {
              if (res.result === 'success') {
                this.formUtil.toastrMessage('info', 'msg.00084', 'T_INFO');
                this._click_List();
              }
            });
          }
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
  public click_Update(editList: wjcCore.CollectionView) {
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
        this.potPtmtRepaService.updateTrng(this.detlVo).subscribe(res => {
          // this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');

          if (editList.items.length == 0) {
            this.potPtmtPartsOutService.applyDeleteAll(this.id).subscribe(res => {
              if (res.result === 'success') {
                this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
                this.selectOutList(this.id);
                this.selectDetail();
              }
            });
          } else {
            ArrayUtil.fill(editList.items, 'reprRcptId', this.id);
            ArrayUtil.fill(editList.items, 'reprYmd', this.detlVo.reprYmd);
            ArrayUtil.fill(editList.items, 'reprPartsId', null);
            this.potPtmtPartsOutService.applyAll(editList.items).subscribe(res => {
              if (res.result === 'success') {
                this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
                this.selectOutList(this.id);
                this.selectDetail();
              }
            });

          }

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
  public click_Delete(editList: wjcCore.CollectionView) {
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if (validResult === 'true') {
      this.formUtil.confirmMessage((confirmResult) => {
        if (confirmResult) {
          this.potPtmtPartsOutService.applyDeleteAll(this.id).subscribe(res => {
            if (res.result === 'success') {
              this.potPtmtRepaService.deleteTrng(this.detlVo).subscribe(res => {
                this.deleteEditRowAll(editList);
                this._click_List();
              });
            }
          });
        }
      }, 'msg.00004', 'L_CFRM');
    } else {
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  private selectOutList(reprRcptId: string) {
    this.potPtmtPartsOutService.selectPartOutListSub(Number(reprRcptId)).subscribe(res => {
      this.insrList = new wjcCore.CollectionView(ArrayUtil.fill(res.resultList, 'chkSel', false)); // 조회결과 Grid세팅
      for (let index = 0; index < res.resultList.length; index++) {
        const element = res.resultList[index];
        element.rentlOffCd = this.cmmCodeService.getCode('POT_0070', element.rentlOffCd);
        const newItem: PotPtmtRepaLocalVo = {
          reprRcptId: element.partsPurchsSeq,
          reprQty: element.reprQty,
          reprUnitAmt: element.reprUnitAmt,
          reprAmt: element.reprAmt,
        }
        this.localAmt.push(newItem);
      }
    });
  }

  public click_mchnMasterPopup(cmp: CmmModalSelectComponent) {
    let conVo = this.detlVo;
    const initParam = {
      inputParam: 'COM_0018',
      conVo,
      dataItem: this.detlVo.searchId,
      rentlOffCd: this.cmmLoginService.loginVo.rentlOffCd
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

  public click_insertEditRow(editList: wjcCore.CollectionView) {
    this.click_popupCodeDetlPopup(editList);
  }

  public click_popupCodeDetlPopup(editList: wjcCore.CollectionView) {
    const codeSet = 'RTM_0001, COM_0108, COM_0101';
    Promise.all([
      this.cmmCodeService.setComCodeList(codeSet)
    ]).then(() => {
      const initParam = {
        inputParam: this.cmmLoginService.loginVo.rentlOffCd,
        items: editList.items
      };
      this.popupRef = this.modalService.show(ComPartsInPopupComponent, { class: 'modal-xlg', initialState: initParam });
      const subscription = this.modalService.onHidden.subscribe((reason: string) => {
        if (this.formUtil.checkClosePopup(this.popupRef)) {
          if (this.popupRef.content.confirm) {
            const outputParam: any = this.popupRef.content.outputParam;
            // console.log(outputParam);


            if (outputParam.itemArray.length > 0) {
              console.log("outputParam.itemArray", outputParam.itemArray);
              for (let index = 0; index < outputParam.itemArray.length; index++) {
                editList.beginUpdate();
                for (let i = editList.items.length - 1; i >= 0; i--) {
                  if (editList.items[i].partsPurchsSeq == outputParam.itemArray[index].partRecvId) {
                    editList.remove(editList.items[i]);
                  }
                }
                editList.endUpdate(); // 변경된 itemList를 그리드에 반영
                // const partRecvId = outputParam.partRecvId[index];
                // const partsId = outputParam.partsId[index];
                // const partsNm = outputParam.partsNm[index];
                // const partsSpec = outputParam.partsSpec[index];
                // const mchnGrpAlias = outputParam.mchnGrpAlias[index];
                // const agncyNm = outputParam.agncyNm[index];
                // const inventory = outputParam.inventory[index];
                // const purchsUnitAmt = outputParam.purchsUnitAmt[index];

                let addItem;
                addItem = new PotPtmtPartsOutVo();
                addItem.chkSel = false;
                addItem.partsPurchsSeq = outputParam.itemArray[index].partRecvId;
                addItem.partsId = outputParam.itemArray[index].partsId;
                addItem.partsNm = outputParam.itemArray[index].partsNm;
                addItem.partsSpec = outputParam.itemArray[index].partsSpec;
                addItem.mchnGrpAlias = outputParam.itemArray[index].mchnGrpAlias;
                addItem.rentlOffCd = this.cmmCodeService.getCode('POT_0070', outputParam.itemArray[index].rentlOffCd);
                addItem.agncyNm = outputParam.itemArray[index].agncyNm;
                addItem.inventory = outputParam.itemArray[index].inventory;
                addItem.purchsUnitAmt = outputParam.itemArray[index].purchsUnitAmt;
                addItem.reprUnitAmt = outputParam.itemArray[index].purchsUnitAmt;

                const existingItem = this.localAmt.find(item => item.reprRcptId === outputParam.itemArray[index].partRecvId);
                if (existingItem) {
                  addItem.reprQty = existingItem.reprQty;
                  addItem.reprAmt = existingItem.reprAmt;
                  addItem.reprUnitAmt = existingItem.reprUnitAmt;
                } else {
                  addItem.reprQty = 1;
                  addItem.reprAmt = addItem.reprQty * addItem.reprUnitAmt;
                }

                editList.beginUpdate();
                editList.addNew(addItem, true);
                editList.endUpdate(); // 변경된 itemList를 그리드에 반영
                // console.log(editList);
              }

            }
            // if (item.chkSel) editList.remove(item);


            // this.isInsert = false;
            // for (let i = editList.items.length - 1; i >= 0; i--) {
            //   const item: PotPtmtPartsOutVo = editList.items[i];
            //   if (item.partsPurchsSeq == outputParam.partRecvId) {
            //     this.isInsert = true;
            //   }
            // }

            // if (this.isInsert) {
            //   this.formUtil.modalMessage('warning', 'msg.03594', 'T_WARNfrr');
            // } else {
            //   let addItem;
            //   addItem = new PotPtmtPartsOutVo();
            //   addItem.chkSel = false;
            //   addItem.partsPurchsSeq = outputParam.partRecvId;
            //   addItem.partsId = outputParam.partsId;
            //   addItem.partsNm = outputParam.partsNm;
            //   addItem.partsSpec = outputParam.partsSpec;
            //   addItem.mchnGrpAlias = outputParam.mchnGrpAlias;
            //   addItem.agncyNm = outputParam.agncyNm;
            //   addItem.inventory = outputParam.inventory;
            //   addItem.purchsUnitAmt = outputParam.purchsUnitAmt;
            //   addItem.reprUnitAmt = outputParam.purchsUnitAmt;

            //   addItem.reprQty = 0;
            //   addItem.reprAmt = 0;
            //   editList.beginUpdate();
            //   editList.addNew(addItem, true);
            //   editList.endUpdate(); // 변경된 itemList를 그리드에 반영
            // }

          }
          subscription.unsubscribe();
        }
      });
    });
  }

  /**
   * row Delete Button Event
   */
  public click_deleteEditRow(editList: wjcCore.CollectionView) {
    editList.beginUpdate();
    for (let i = editList.items.length - 1; i >= 0; i--) {
      const item: PotPtmtPartsMasterVo = editList.items[i];
      if (item.chkSel) editList.remove(item);
    }
    editList.endUpdate(); // 변경된 itemList를 그리드에 반영
  }

  public deleteEditRowAll(editList: wjcCore.CollectionView) {
    editList.beginUpdate();
    for (let i = editList.items.length - 1; i >= 0; i--) {
      const item: PotPtmtPartsMasterVo = editList.items[i];
      editList.remove(item);
    }
    editList.endUpdate(); // 변경된 itemList를 그리드에 반영
    if (editList.items.length == 0) {
      this.potPtmtPartsOutService.applyDeleteAll(this.id).subscribe(res => {
        if (res.result === 'success') {
          this.formUtil.modalMessage('info', 'msg.00086', 'T_INFO');
          // console.log(123);
          this.selectOutList(this.id);
        }
      });
    } else {
      ArrayUtil.fill(editList.items, 'reprRcptId', this.id);
      this.potPtmtPartsOutService.applyAll(editList.items).subscribe(res => {
        if (res.result === 'success') {
          this.formUtil.modalMessage('info', 'msg.00086', 'T_INFO');
          this.selectOutList(this.id);
        }
      });
    }
  }

  public click_applyAll(editList: wjcCore.CollectionView) {
    if (editList.items.length == 0) {
      this.potPtmtPartsOutService.applyDeleteAll(this.id).subscribe(res => {
        if (res.result === 'success') {
          this.formUtil.toastrMessage('info', 'msg.00084', 'T_INFO');
          this.selectOutList(this.id);
        }
      });
    } else {
      ArrayUtil.fill(editList.items, 'reprRcptId', this.id);
      ArrayUtil.fill(editList.items, 'purchsYmd', this.detlVo.reprYmd);
      // console.log(this.detlVo.reprYmd);
      // this.potPtmtPartsOutService.applyAll(editList.items).subscribe(res => {
      //   if (res.result === 'success') {
      //     this.formUtil.toastrMessage('info', 'msg.00084', 'T_INFO');
      //   this.selectOutList(this.id);
      //   }
      // });
    }
  }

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
    if (event.col == 10 || event.col == 11) {
      // var partsQty = editGrid.getCellData(event.row, 4, false);
      // var reprQty = editGrid.getCellData(event.row, 6, false);
      // if (reprQty > partsQty) { // 출고량이 재고량보다 많은지 확인
      //   this.formUtil.modalMessage('warning', 'msg.03595', 'T_WARNfrr');
      //   editGrid.setCellData(event.row, 6, 0);
      // } else {
      //   var sum = editGrid.getCellData(event.row, 6, false) * editGrid.getCellData(event.row, 7, false);
      //   editGrid.setCellData(event.row, 8, sum);
      // }
      var sum = editGrid.getCellData(event.row, 10, false) * editGrid.getCellData(event.row, 11, false);
      editGrid.setCellData(event.row, 12, sum);
      const newItem: PotPtmtRepaLocalVo = {
        reprRcptId: editGrid.getCellData(event.row, 1, false),
        reprQty: editGrid.getCellData(event.row, 10, false),
        reprUnitAmt: editGrid.getCellData(event.row, 11, false),
        reprAmt: editGrid.getCellData(event.row, 12, false),
      };

      // 배열에서 같은 reprRcptId를 가진 항목 찾기
      const existingItem = this.localAmt.find(item => item.reprRcptId === newItem.reprRcptId);

      if (existingItem) {
        // 이미 존재하는 경우: 필요한 필드를 업데이트합니다.
        existingItem.reprQty = newItem.reprQty;
        existingItem.reprUnitAmt = newItem.reprUnitAmt;
        existingItem.reprAmt = newItem.reprAmt;
      } else {
        // 존재하지 않는 경우: 배열에 새 항목 추가
        this.localAmt.push(newItem);
      }
      // console.log(this.localAmt);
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
      this._router.navigate(['../../../ptmt-repa-mgr'], { relativeTo: this._route });
    }
  }

  onSaveStateClick() {
    localStorage['ptmt-repa-mgr-d-reprRp'] = this.detlVo.reprRp;
    localStorage['ptmt-repa-mgr-d-reprYmd'] = this.detlVo.reprYmd;
  }

  onRestoreClick() {
    const reprRp = localStorage['ptmt-repa-mgr-d-reprRp'];
    const reprYmd = localStorage['ptmt-repa-mgr-d-reprYmd'];

    if (reprYmd !== null && reprYmd !== undefined) {
      this.detlVo.reprYmd = reprYmd;
    }

    if (reprRp !== null && reprRp !== undefined) {
      this.detlVo.reprRp = reprRp;
    }
  }

  public blured_defectNm() {
    if (this.detlVo.defectNm && this.detlVo.defectNm.endsWith('불량')) {
      this.detlVo.reprCntnts = this.detlVo.defectNm.slice(0, -2) + '수리';
    }
    else {
      this.detlVo.reprCntnts = this.detlVo.defectNm;
    }
  }

  _click_Before() {
    try {
      // 현재 mchnId가 mchnList에서 몇 번째에 있는지 찾음
      const currentIndex = this.reprRcptIdList.findIndex(item => item === this.detlVo.reprRcptId);
      this.firstR = true;
      // 이전 항목이 있는 경우에만 처리
      if (currentIndex > 0) {
        const prevMchnId = this.reprRcptIdList[currentIndex - 1];

        this.PlatformLocation.replaceState({ searchVo: JSON.stringify(this.searchVoBefore) }, null, null);

        // 이전 mchnId로 상세 페이지 이동
        this.router.navigate(['/pot/ptmt/repa/ptmt-repa-mgr-d/d', prevMchnId], {
          state: { reprRcptIdList: this.reprRcptIdList, searchVo: this.searchVoBefore }
        });
      }
    } catch (error) {
    }
  }

  _click_After() {
    try {
      // 현재 mchnId가 mchnList에서 몇 번째에 있는지 찾음
      const currentIndex = this.reprRcptIdList.findIndex(item => item === this.detlVo.reprRcptId);
      this.firstR = true;
      // 이전 항목이 있는 경우에만 처리
      if (currentIndex < this.reprRcptIdList.length - 1) {
        const prevMchnId = this.reprRcptIdList[currentIndex + 1];

        this.PlatformLocation.replaceState({ searchVo: JSON.stringify(this.searchVoBefore) }, null, null);

        // 이전 mchnId로 상세 페이지 이동
        this.router.navigate(['/pot/ptmt/repa/ptmt-repa-mgr-d/d', prevMchnId], {
          state: { reprRcptIdList: this.reprRcptIdList, searchVo: this.searchVoBefore }
        });
      }
    } catch (error) {
    }
  }

  click_List() {
    this.PlatformLocation.replaceState({ searchVo: JSON.stringify(this.searchVoBefore) }, null, null);
    this.router.navigate(['/pot/ptmt/repa/ptmt-repa-mgr'], {
      state: { searchVo: this.searchVoBefore }
    });
  }
}