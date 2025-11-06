import { ChangeDetectorRef, Component, ElementRef, Injectable, OnInit, ViewChild } from '@angular/core';
import { Router, ActivatedRoute, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { ArrayUtil, CmmBase, CmmCodeService, CmmFileMultiUploadComponent, CmmFileService, CmmLocaleService, CmmModalSelectComponent, CmmTextareaComponent, FileVo, FormUtil, ObjectUtil, PageHeaderVo, PipeUtil, StringUtil, WijmoUtil } from 'cmm-lib';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';
// import { CmmLoginService } from '../../../../cmm/services/cmm-login.service';
import { FormArray, FormGroup } from '@angular/forms';

import { PotPtmtRepaToursVo } from '../model/pot-ptmt-repa-tours-vo';
import { CmmLoginService } from 'projects/amr-client/src/app/cmm/services/cmm-login.service';
import { PotPtmtRepaToursService } from '../service/pot-ptmt-repa-tours.service';
import { ComInsrVo } from '../../../../symt/mbmt/model/com-insr-vo';
import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';
import { WjFlexGrid, WjFlexGridColumn } from '@grapecity/wijmo.angular2.grid';
import { PotPtmtPartsMasterVo } from '../../../part/model/pot-ptmt-part-master-vo';
import { PotPtmtPartsOutToursService } from '../../../part/service/pot-ptmt-parts-out-tours.service';
import { PotPtmtPartsOutVo } from '../../../part/model/pot-ptmt-part-out-vo';
import { LoginUserInfoVo } from 'projects/amr-client/src/app/cmm/model/login-user-info-vo';
import { PotMbmtMemberVo } from '../../../../rtmt/mbmt/model/pot-mbmt-member-vo';
import { PotMbmtMemberService } from '../../../../rtmt/mbmt/service/pot-mbmt-member.service';
import { PotMemberPopupComponent } from '../../../../rtmt/mbmt/pot-member-popup/pot-member-popup.component';
import { PotRtmtTrngService } from '../../../../rtmt/trng/service/pot-rtmt-trng.service';
import { CmmDetailCodeVo } from 'cmm-lib';
import { CmmViewPopupComponent } from 'cmm-lib';
import { ComCompImportService } from 'projects/amr-client/src/app/com/services/com-comp-import.service';
import { ComMchnCdPopupComponent, ComMchnMasterPopupComponent, ComPartsMasterToursPopupComponent, ComPartsToursInPopupComponent, WijmoDateinputComponent, WijmoSelectboxComponent } from 'com-lib';
import { PotPtmtRepaLocalVo } from '../../ptmt-repa-mgr/model/pot-ptmt-repa-local-vo';

@Injectable()
export class RepaMgrToursDResolveService {

  constructor(
    private comCodeService?: CmmCodeService
  ) { }
  // RTM_0001 교육상태
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return Promise.all([
      this.comCodeService.setComCodeList('RTM_0001, COM_0108, COM_0101, COM_0027, POT_0070')
    ]);
  }
}
@Component({
  selector: './ptmt-repa-mgr-tours-d',
  templateUrl: './ptmt-repa-mgr-tours-d.component.html',
  styleUrls: ['./ptmt-repa-mgr-tours-d.component.css']
})
export class RepaMgrToursDComponent extends CmmBase implements OnInit {
  id: string;
  public detlVo: PotPtmtRepaToursVo = new PotPtmtRepaToursVo();
  public PotPtmtPartsOutVo: PotPtmtPartsOutVo = new PotPtmtPartsOutVo();
  //--
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  public loginUserInfoVo: LoginUserInfoVo;
  public detlForm: FormGroup;
  private formUtil: FormUtil;
  public selectId = 0;
  public isUser = false;
  public userRate = 1;
  public userInput = true;
  public searchIdSource = [];
  //--
  public isRegist = false; // 등록준비상태
  public detlEdit = false; // 상세영역 수정상태
  public answRegist = false; // 답변준비상태
  public isInsert = false; // 답변준비상태

  public scmiVo: PotPtmtRepaToursVo = new PotPtmtRepaToursVo();
  public scmiForm: FormGroup;

  public localAmt: PotPtmtRepaLocalVo[] = [];
  public twoScmiVo: PotPtmtRepaToursVo = new PotPtmtRepaToursVo();
  public twoScmiForm: FormGroup;
  public twoScmiList: Array<PotPtmtRepaToursVo>;

  public wijmoSelectboxComponent = WijmoSelectboxComponent;
  public wijmoDateinputComponent = WijmoDateinputComponent;

  public pot0067DataMap;
  public pot0068DataMap;

  public insrList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public beforeInsrList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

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
    private potPtmtPartsOutToursService: PotPtmtPartsOutToursService,
    private potSymtMemberService: PotMbmtMemberService,
    private potRtmtTrngService: PotRtmtTrngService,
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private potPtmtRepaToursService: PotPtmtRepaToursService,
    private comCompImportService: ComCompImportService,
    private cdr: ChangeDetectorRef,
    private cmmCodeService: CmmCodeService,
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

      this.searchIdSource = JSON.parse(localStorage.getItem('ptmt-repa-mgr-tours-d-reprDist')) || [];
      if (!Array.isArray(this.searchIdSource)) {
        this.searchIdSource = []; // 배열이 아니면 빈 배열로 초기화
      }

      console.log('id=' + this.id);
      this.detlForm = this.formUtil.getFormGroup(this.detlVo, this.detlVo.inputValid);
      this.pot0067DataMap = WijmoUtil.buildDataMap('POT_0067', 'CODELABEL', 'select');
      this.pot0068DataMap = WijmoUtil.buildDataMap('POT_0068', 'CODELABEL', 'select');
      if (this.id === '_new') {
        this.pageHeader.title = '순회수리 정비 신규등록';
        this.detlVo = new PotPtmtRepaToursVo(); // 입력폼 초기화
        this.scmiVo = new PotPtmtRepaToursVo();
        this.twoScmiList = [];

        this.isRegist = true; // 버튼활성화여부 처리
        this.detlEdit = true;
        this.onRestoreClick();
        // --
        const formVo = new PotPtmtRepaToursVo();
        this.detlForm = this.formUtil.getMultiFormGroup(this.detlVo
          , [{ field: 'scmiList', validator: formVo.inputValid, formVo: formVo }]
          , this.detlVo.inputValid);
        this.scmiForm = this.formUtil.getFormGroup(this.scmiVo, this.scmiVo.inputValid);
        this.twoScmiForm = this.formUtil.getFormGroup(this.twoScmiVo, this.twoScmiVo.inputValid);
        // -- 
      } else {
        this.pageHeader.title = '순회수리 정비 상세정보';
        this.detlEdit = true;
        this.detlVo.reprRcptId = Number(this.id);
        const formVo = new PotPtmtRepaToursVo();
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
    this.potPtmtRepaToursService.selectTrng(this.detlVo).subscribe(res => {
      if (ObjectUtil.isNotEmpty(res.resultVo)) {
        this.detlVo = res.resultVo;
        this.detlVo.brthYmd2 = this.detlVo.brthYmd;
        this.detlVo.phoneNumber = this.phoneFormatter(res.resultVo);
        this.detlVo.mobileNumber = this.mobileFormatter(res.resultVo);
        this.selectOutList(this.id);
      } else {
        this.formUtil.modalMessage('warning', 'msg.01867', 'T_CFRM_RSLT');
        this.detlVo = new PotPtmtRepaToursVo();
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
    this.addData(this.detlVo.reprDist);
    this.onSaveStateClick();
    let isUpdate = true;
    this.detlVo.paidAmt = 0;
    this.detlVo.unfreeAmt = 0;
    this.detlVo.freeAmt = 0;
    for (let index = 0; index < this.insrList.items.length; index++) {
      const element = this.insrList.items[index];
      if (element.reprAmt >= 20000) {
        this.detlVo.unfreeAmt += element.reprAmt;
      } else {
        this.detlVo.freeAmt += element.reprAmt;
      }
      if (element.reprQty == 0) {
        isUpdate = false;
      }
    }
    if (isUpdate) {
      const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
      if (validResult === 'true') {
        console.log(this.detlVo);
        if (this.detlVo.userYn == 'Y') {
          if (!this.detlVo.ycgNo) {
            this.formUtil.modalMessage('warning', "회원 여부를 선택하셨습니다. 회원 정보를 입력해 주세요.", 'T_CFRM_RSLT');
            return;
          }
          this.detlVo.mobileNumber = '';
          this.detlVo.phoneNumber = '';
          this.detlVo.gndrCd = '';
          this.detlVo.userNm = '';
          this.detlVo.brthYmd2 = '';
          this.detlVo.brthYmd = '';
        } else {
          this.detlVo.brthYmd = this.detlVo.brthYmd2;
          this.detlVo.mobileNumber = btoa(this.detlVo.mobileNumber);
          this.detlVo.phoneNumber = btoa(this.detlVo.phoneNumber);
        }
        this.potPtmtRepaToursService.insertTrng(this.detlVo).subscribe(res => {
          if (editList.items.length == 0) {
            this.potPtmtPartsOutToursService.applyDeleteAll(res.resultVo.reprRcptId).subscribe(res => {
              if (res.result === 'success') {
                this.formUtil.toastrMessage('info', 'msg.00084', 'T_INFO');
                this._click_List();
              }
            });
          } else {
            console.log("2", editList.items);
            ArrayUtil.fill(editList.items, 'reprRcptId', res.resultVo.reprRcptId);
            ArrayUtil.fill(editList.items, 'reprYmd', this.detlVo.reprYmd);
            ArrayUtil.fill(editList.items, 'reprPartsId', null);
            console.log("3", editList.items);
            this.potPtmtPartsOutToursService.applyAll(editList.items).subscribe(res => {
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
    this.addData(this.detlVo.reprDist);
    let isUpdate = true;
    this.detlVo.paidAmt = 0;
    this.detlVo.unfreeAmt = 0;
    this.detlVo.freeAmt = 0;
    for (let index = 0; index < this.insrList.items.length; index++) {
      const element = this.insrList.items[index];
      this.detlVo.paidAmt += element.reprAmt;
      if (element.reprAmt >= 20000) {
        this.detlVo.unfreeAmt += element.reprAmt;
      } else {
        this.detlVo.freeAmt += element.reprAmt;
      }
      if (element.reprQty == 0) {
        isUpdate = false;
      }
    }
    if (isUpdate) {
      const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
      if (validResult === 'true') {
        if (this.detlVo.userYn == 'Y') {
          if (!this.detlVo.ycgNo) {
            this.formUtil.modalMessage('warning', "회원 여부를 선택하셨습니다. 회원 정보를 입력해 주세요.", 'T_CFRM_RSLT');
            return;
          }
          this.detlVo.mobileNumber = '';
          this.detlVo.phoneNumber = '';
          this.detlVo.gndrCd = '';
          this.detlVo.userNm = '';
          this.detlVo.brthYmd2 = '';
          this.detlVo.brthYmd = '';
        } else {
          this.detlVo.brthYmd = this.detlVo.brthYmd2;
          this.detlVo.mobileNumber = btoa(this.detlVo.mobileNumber);
          this.detlVo.phoneNumber = btoa(this.detlVo.phoneNumber);
        }
        const isupdatePart = this.isEqualCollectionViews(editList, this.beforeInsrList);
        if (!isupdatePart) {
          this.detlVo.depoAmt = 0;
          this.detlVo.depoYmd = "";
          this.detlVo.depoNm = "";
        }
        this.potPtmtRepaToursService.updateTrng(this.detlVo).subscribe(res => {
          // this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');

          if (editList.items.length == 0) {
            this.potPtmtPartsOutToursService.applyDeleteAll(this.id).subscribe(res => {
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
            this.potPtmtPartsOutToursService.applyAll(editList.items).subscribe(res => {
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
          this.potPtmtPartsOutToursService.applyDeleteAll(this.id).subscribe(res => {
            if (res.result === 'success') {
              this.potPtmtRepaToursService.deleteTrng(this.detlVo).subscribe(res => {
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
    this.potPtmtPartsOutToursService.selectPartOutListSub(Number(reprRcptId)).subscribe(res => {
      const deepCopyWithChkSel = res.resultList.map(item => ({
        ...item,
        chkSel: false
      }));

      this.insrList = new wjcCore.CollectionView(deepCopyWithChkSel);
      this.beforeInsrList = new wjcCore.CollectionView(
        res.resultList.map(item => ({ ...item, chkSel: false }))
      );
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

  // private selectOutList(reprRcptId: string) {
  //   this.potPtmtPartsOutToursService.selectPartOutListSub(Number(reprRcptId)).subscribe(res => {
  //     this.insrList = new wjcCore.CollectionView(ArrayUtil.fill(res.resultList, 'chkSel', false)); // 조회결과 Grid세팅
  //     console.log('res=' + res);
  //   });
  // }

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
      this.popupRef = this.modalService.show(ComPartsToursInPopupComponent, { class: 'modal-xlg', initialState: initParam });
      const subscription = this.modalService.onHidden.subscribe((reason: string) => {
        if (this.formUtil.checkClosePopup(this.popupRef)) {
          if (this.popupRef.content.confirm) {
            const outputParam: any = this.popupRef.content.outputParam;
            // console.log(outputParam);


            if (outputParam.itemArray.length > 0) {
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
          this.detlVo.paidAmt = 0;
          this.detlVo.unfreeAmt = 0;
          this.detlVo.freeAmt = 0;
          for (let index = 0; index < this.insrList.items.length; index++) {
            const element = this.insrList.items[index];
            this.detlVo.paidAmt += element.reprAmt;
            if (element.reprAmt >= 20000) {
              this.detlVo.unfreeAmt += element.reprAmt;
            } else {
              this.detlVo.freeAmt += element.reprAmt;
            }
          }
          const isupdatePart = this.isEqualCollectionViews(editList, this.beforeInsrList);
          if (!isupdatePart) {
            this.detlVo.depoAmt = 0;
            this.detlVo.depoYmd = "";
            this.detlVo.depoNm = "";
          }
        }
      });
    });
  }


  // public click_popupCodeDetlPopup(editList: wjcCore.CollectionView) {
  //   const initParam = {
  //     inputParam: this.cmmLoginService.loginVo.rentlOffCd
  //   };
  //   this.popupRef = this.modalService.show(ComPartsToursInPopupComponent, { class: 'modal-xlg', ignoreBackdropClick: true, initialState: initParam });
  //   const subscription = this.modalService.onHidden.subscribe((reason: string) => {
  //     if (this.formUtil.checkClosePopup(this.popupRef)) {
  //       if (this.popupRef.content.confirm) {
  //         const outputParam: any = this.popupRef.content.outputParam;
  //         // cmp.value = outputParam.partsId; // 코드 세팅
  //         // cmp.valueNm = outputParam.partsNm; // 코드명 세팅
  //         this.isInsert = false;
  //         for (let i = editList.items.length - 1; i >= 0; i--) {
  //           const item: PotPtmtPartsOutVo = editList.items[i];
  //           if (item.partsPurchsSeq == outputParam.partRecvId) {
  //             this.isInsert = true;
  //           }
  //         }

  //         if (this.isInsert) {
  //           this.formUtil.modalMessage('warning', 'msg.03594', 'T_WARNfrr');
  //         } else {
  //           let addItem;
  //           addItem = new PotPtmtPartsOutVo();
  //           addItem.chkSel = false;
  //           addItem.partsPurchsSeq = outputParam.partRecvId;
  //           addItem.partsId = outputParam.partsId;
  //           addItem.partsNm = outputParam.partsNm;
  //           addItem.partsSpec = outputParam.partsSpec;
  //           addItem.mchnGrpAlias = outputParam.mchnGrpAlias;
  //           addItem.agncyNm = outputParam.agncyNm;
  //           addItem.inventory = outputParam.inventory;
  //           addItem.purchsUnitAmt = outputParam.purchsUnitAmt;
  //           addItem.reprUnitAmt = outputParam.purchsUnitAmt;

  //           addItem.reprQty = 0;
  //           addItem.reprAmt = 0;
  //           editList.beginUpdate();
  //           editList.addNew(addItem, true);
  //           editList.endUpdate(); // 변경된 itemList를 그리드에 반영
  //         }

  //       }
  //       subscription.unsubscribe();
  //     }
  //   });
  // }


  private mobileFormatter(outputParam: any): string {
    var formatValue = '';

    formatValue = outputParam.celPhFst + '-' + outputParam.celPhMdl + '-' + outputParam.celPhLst;
    if (formatValue === '--') formatValue = '';
    return formatValue;
  }

  private phoneFormatter(outputParam: any): string {
    var formatValue = '';

    formatValue = outputParam.phNoFst + '-' + outputParam.phNoMdl + '-' + outputParam.phNoLst;
    if (formatValue === '--') formatValue = '';
    return formatValue;
  }

  public click_searchId(e: any) {
    if (StringUtil.isBlank(this.detlVo.searchId)) {
      this.formUtil.modalMessage('warning', 'msg.03605', 'T_WARN');
      return;
    }
    let memberVo = new PotMbmtMemberVo();
    memberVo.searchId = btoa(unescape(encodeURIComponent(this.detlVo.searchId)));
    this.potSymtMemberService.searchMember(memberVo).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        if (res.resultList.length > 1) {
          let param = res.resultList;
          const initParam = {
            inputParam: param
          };
          this.popupRef = this.modalService.show(PotMemberPopupComponent, { class: 'modal-xlg', ignoreBackdropClick: true, initialState: initParam });
          const subscription = this.modalService.onHidden.subscribe((reason: string) => {
            if (this.formUtil.checkClosePopup(this.popupRef)) {
              if (this.popupRef.content.confirm) {
                const outputParam: any = this.popupRef.content.outputParam;

                // cmp.valueNm = outputParam.partsNm; // 코드명 세팅
                this.detlVo.ycgNo = outputParam.ycgNo; // 코드 세팅
                this.selectId = outputParam.ycgNo;
                this.userInput = true;
                this.detlVo.userYn == 'Y'
                this.detlVo.userId = outputParam.userId;
                this.detlVo.userNm = outputParam.userNm;
                this.detlVo.brthYmd = outputParam.brthYmd;
                this.detlVo.brthYmd2 = this.detlVo.brthYmd;
                this.detlVo.phNoMdl = outputParam.phNoMdl;
                this.detlVo.celPhMdl = outputParam.celPhMdl;

                this.detlVo.phoneNumber = this.phoneFormatter(outputParam);
                this.detlVo.mobileNumber = this.mobileFormatter(outputParam);
                this.detlVo.gndrCd = outputParam.gndrCd;
                this.detlVo.rentlOffCdArp = outputParam.rentlOffCdArp;
                this.detlVo.zipCode = outputParam.zipCode;
                this.detlVo.lotNoAddr = outputParam.lotNoAddr;
                this.detlVo.roadNoAddr = outputParam.roadNoAddr;
                this.detlVo.dtlAddr = outputParam.dtlAddr;
                this.detlVo.mbrLvlCd = outputParam.mbrLvlCd;
                this.detlVo.userDesc = outputParam.userDesc;
                this.detlVo.examTrm = outputParam.examTrm;
                // console.log(this.detlVo.examTrm);


                this.detlVo.workerNm = outputParam.userNm;
                this.detlVo.discCode = outputParam.mbrLvlCd;


                this.detlVo.mbrNm = outputParam.userNm;
                this.detlVo.mbrId = outputParam.userId;
                this.detlVo.ycgMbrNo = outputParam.ycgNo;

                this.isUser = true;
              }
              subscription.unsubscribe();
            }
            const codeVo = new CmmDetailCodeVo();
            codeVo.comnCd = 'POT_0065';
            this.cmmCodeService.selectCodeList(codeVo).subscribe(res1 => {
              for (let index = 0; index < res1.resultList.length; index++) {
                const element1 = res1.resultList[index];
                if (element1.cdVdval == this.detlVo.mbrLvlCd) {
                  this.userRate = element1.userDefnVdval1;
                }
              }
            });
          });
        } else {
          let param = res.resultList[0];
          this.detlVo.ycgNo = param.ycgNo; // 코드 세팅
          this.selectId = param.ycgNo;
          this.userInput = true;
          this.detlVo.userYn == 'Y'
          this.detlVo.userId = param.userId;
          this.detlVo.userNm = param.userNm;
          this.detlVo.brthYmd = param.brthYmd;
          this.detlVo.brthYmd2 = this.detlVo.brthYmd;
          this.detlVo.phNoMdl = param.phNoMdl;
          this.detlVo.celPhMdl = param.celPhMdl;

          this.detlVo.phoneNumber = this.phoneFormatter(param);
          this.detlVo.mobileNumber = this.mobileFormatter(param);
          this.detlVo.gndrCd = param.gndrCd;
          this.detlVo.rentlOffCdArp = param.rentlOffCdArp;
          this.detlVo.zipCode = param.zipCode;
          this.detlVo.lotNoAddr = param.lotNoAddr;
          this.detlVo.roadNoAddr = param.roadNoAddr;
          this.detlVo.dtlAddr = param.dtlAddr;
          this.detlVo.mbrLvlCd = param.mbrLvlCd;
          this.detlVo.userDesc = param.userDesc;
          this.detlVo.examTrm = param.examTrm;
          // console.log(this.detlVo.examTrm);


          this.detlVo.workerNm = param.userNm;
          this.detlVo.discCode = param.mbrLvlCd;
          this.detlVo.userSttsCd = param.userSttsCd;


          this.detlVo.mbrNm = param.userNm;
          this.detlVo.mbrId = param.userId;
          this.detlVo.ycgMbrNo = param.ycgNo;

          this.isUser = true;

          const codeVo = new CmmDetailCodeVo();
          codeVo.comnCd = 'POT_0065';
          this.cmmCodeService.selectCodeList(codeVo).subscribe(res1 => {
            for (let index = 0; index < res1.resultList.length; index++) {
              const element1 = res1.resultList[index];
              if (element1.cdVdval == this.detlVo.mbrLvlCd) {
                this.userRate = element1.userDefnVdval1;
              }
            }


          });
        }
      } else {
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.detlVo.userYn = 'N';
        this.userInput = false;
        this.detlVo.ycgNo = '';
        this.detlVo.userId = '';
        this.detlVo.userNm = '';
        this.detlVo.brthYmd = '';
        this.detlVo.brthYmd2 = this.detlVo.brthYmd;
        this.detlVo.phNoMdl = '';
        this.detlVo.celPhMdl = '';

        this.detlVo.phoneNumber = '';
        this.detlVo.mobileNumber = '';
        this.detlVo.gndrCd = 'M';
        this.detlVo.rentlOffCdArp = '';
        this.detlVo.zipCode = '';
        this.detlVo.lotNoAddr = '';
        this.detlVo.roadNoAddr = '';
        this.detlVo.dtlAddr = '';
        this.detlVo.mbrLvlCd = '';
        this.detlVo.userDesc = '';
        this.detlVo.examTrm = 0;
        // console.log(this.detlVo.examTrm);


        this.detlVo.workerNm = '';
        this.detlVo.discCode = '';
        this.detlVo.userSttsCd = '';


        this.detlVo.mbrNm = '';
        this.detlVo.mbrId = '';
        this.detlVo.ycgMbrNo = 0;

        this.isUser = false;
      }
    });
  }

  public async click_member() {
    // this.selectId = this.flexGrid.selectedRows[0].dataItem.rcptSeq;
    const MbmtMemberMgrDComponent = await this.comCompImportService.importComponent('RtmtReceComMgrDComponent');
    // 비밀번호 확인 팝업

    // const outputParam: any = this.popupRef.content.outputParam;
    // if (outputParam === 'Y') {

    // }

    const initParam = {
      viewComponent: MbmtMemberMgrDComponent,
      title: 'T_MBMVER_DTL',
      headerVisible: false,
      dataParam: { 'callTp': 'pop', 'ycgNo': this.selectId }
    };
    this.popupRef = this.modalService.show(CmmViewPopupComponent, { class: 'modal-xlg', initialState: initParam });
    const subscription2 = this.modalService.onHidden.subscribe((reason: string) => {
      if (this.formUtil.checkClosePopup(this.popupRef)) {
        let memberVo = new PotMbmtMemberVo();
        memberVo.ycgNo = this.selectId + '';
        // memberVo.searchId = btoa(unescape(encodeURIComponent(this.detlVo.searchId)));
        this.potSymtMemberService.searchMember(memberVo).subscribe(res => {
          if (ArrayUtil.isNotEmpty(res.resultList)) {
            let param = res.resultList[0];
            this.detlVo.ycgNo = param.ycgNo; // 코드 세팅
            this.selectId = param.ycgNo;

            this.detlVo.userId = param.userId;
            this.detlVo.userNm = param.userNm;
            this.detlVo.brthYmd = param.brthYmd;
            this.detlVo.brthYmd2 = this.detlVo.brthYmd;
            this.detlVo.phNoMdl = param.phNoMdl;
            this.detlVo.celPhMdl = param.celPhMdl;

            this.detlVo.phoneNumber = this.phoneFormatter(param);
            this.detlVo.mobileNumber = this.mobileFormatter(param);
            this.detlVo.gndrCd = param.gndrCd;
            this.detlVo.rentlOffCdArp = param.rentlOffCdArp;
            this.detlVo.zipCode = param.zipCode;
            this.detlVo.lotNoAddr = param.lotNoAddr;
            this.detlVo.roadNoAddr = param.roadNoAddr;
            this.detlVo.dtlAddr = param.dtlAddr;
            this.detlVo.mbrLvlCd = param.mbrLvlCd;
            this.detlVo.userDesc = param.userDesc;
            this.detlVo.examTrm = param.examTrm;
            // console.log(this.detlVo.examTrm);


            this.detlVo.workerNm = param.userNm;
            this.detlVo.discCode = param.mbrLvlCd;
            this.detlVo.userSttsCd = param.userSttsCd;


            this.detlVo.mbrNm = param.userNm;
            this.detlVo.mbrId = param.userId;
            this.detlVo.ycgMbrNo = param.ycgNo;

            this.isUser = true;
          } else {
            this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
            this.detlVo.ycgNo = '';
            this.detlVo.userId = '';
            this.detlVo.userNm = '';
            this.detlVo.brthYmd = '';
            this.detlVo.brthYmd2 = this.detlVo.brthYmd;
            this.detlVo.phNoMdl = '';
            this.detlVo.celPhMdl = '';

            this.detlVo.phoneNumber = '';
            this.detlVo.mobileNumber = '';
            this.detlVo.gndrCd = '';
            this.detlVo.rentlOffCdArp = '';
            this.detlVo.zipCode = '';
            this.detlVo.lotNoAddr = '';
            this.detlVo.roadNoAddr = '';
            this.detlVo.dtlAddr = '';
            this.detlVo.mbrLvlCd = '';
            this.detlVo.userDesc = '';
            this.detlVo.examTrm = 0;
            // console.log(this.detlVo.examTrm);


            this.detlVo.workerNm = '';
            this.detlVo.discCode = '';
            this.detlVo.userSttsCd = '';


            this.detlVo.mbrNm = '';
            this.detlVo.mbrId = '';
            this.detlVo.ycgMbrNo = 0;
            this.isUser = false;
          }
        });
        subscription2.unsubscribe();
      } else { }
    });


    // this.selectId = this.flexGrid.selectedRows[0].dataItem.rcptSeq;
    // // cancelRcecIn
    // const initParam = {
    //   dataItem: this.flexGrid.selectedRows[0].dataItem,
    // };
    // this.popupRef = this.modalService.show(MbmtMemberMgrDComponent, { class: 'modal-xlg', ignoreBackdropClick: true, initialState: initParam });
    // const subscription = this.modalService.onHidden.subscribe((reason: string) => {
    //   if (this.formUtil.checkClosePopup(this.popupRef)) {
    //     if (this.popupRef.content.confirm) {
    //       const outputParam: any = this.popupRef.content.outputParam;
    //     };
    //     this.reloadSerch(this.selectId);
    //   };
    //   subscription.unsubscribe();
    // });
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
    this.detlVo.paidAmt = 0;
    this.detlVo.unfreeAmt = 0;
    this.detlVo.freeAmt = 0;
    for (let index = 0; index < this.insrList.items.length; index++) {
      const element = this.insrList.items[index];
      this.detlVo.paidAmt += element.reprAmt;
      if (element.reprAmt >= 20000) {
        this.detlVo.unfreeAmt += element.reprAmt;
      } else {
        this.detlVo.freeAmt += element.reprAmt;
      }
    }
    const isupdatePart = this.isEqualCollectionViews(editList, this.beforeInsrList);
    if (!isupdatePart) {
      this.detlVo.depoAmt = 0;
      this.detlVo.depoYmd = "";
      this.detlVo.depoNm = "";
    }
  }

  public deleteEditRowAll(editList: wjcCore.CollectionView) {
    editList.beginUpdate();
    for (let i = editList.items.length - 1; i >= 0; i--) {
      const item: PotPtmtPartsMasterVo = editList.items[i];
      editList.remove(item);
    }
    editList.endUpdate(); // 변경된 itemList를 그리드에 반영
    if (editList.items.length == 0) {
      this.potPtmtPartsOutToursService.applyDeleteAll(this.id).subscribe(res => {
        if (res.result === 'success') {
          this.formUtil.modalMessage('info', 'msg.00086', 'T_INFO');
          console.log(123);
          this.selectOutList(this.id);
        }
      });
    } else {
      ArrayUtil.fill(editList.items, 'reprRcptId', this.id);
      this.potPtmtPartsOutToursService.applyAll(editList.items).subscribe(res => {
        if (res.result === 'success') {
          this.formUtil.modalMessage('info', 'msg.00086', 'T_INFO');
          this.selectOutList(this.id);
        }
      });
    }
  }

  public click_applyAll(editList: wjcCore.CollectionView) {
    if (editList.items.length == 0) {
      this.potPtmtPartsOutToursService.applyDeleteAll(this.id).subscribe(res => {
        if (res.result === 'success') {
          this.formUtil.toastrMessage('info', 'msg.00084', 'T_INFO');
          this.selectOutList(this.id);
        }
      });
    } else {
      ArrayUtil.fill(editList.items, 'reprRcptId', this.id);
      ArrayUtil.fill(editList.items, 'purchsYmd', this.detlVo.reprYmd);
      console.log(this.detlVo.reprYmd);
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
      this._router.navigate(['../../../ptmt-repa-mgr-tours'], { relativeTo: this._route });
    }
  }

  onSaveStateClick() {
    localStorage['ptmt-repa-mgr-tours-d-reprRp'] = this.detlVo.reprRp;
  }

  onRestoreClick() {
    this.detlVo.reprRp = localStorage['ptmt-repa-mgr-tours-d-reprRp'];
  }

  public blured_defectNm() {
    this.detlVo.reprCntnts = this.detlVo.defectNm;
  }

  public chageInput() {
    if (this.detlVo.userYn == 'Y') {
      this.userInput = true;
      this.detlVo.mobileNumber = '';
      this.detlVo.phoneNumber = '';
      this.detlVo.gndrCd = '';
      this.detlVo.userNm = '';
      this.detlVo.brthYmd2 = '';
    }
    else {
      this.userInput = false;
      this.detlVo.gndrCd = 'M'
    }
  }

  addData(newData: any) {
    if (newData === null || newData === undefined) {
      return; // null 또는 undefined는 무시
    }

    // 기존 값 제거
    const existingIndex = this.searchIdSource.indexOf(newData);
    if (existingIndex !== -1) {
      this.searchIdSource.splice(existingIndex, 1); // 중복 값 제거
    }

    // 새로운 값 추가
    this.searchIdSource.unshift(newData);

    while (this.searchIdSource.length > 10) {
      this.searchIdSource.pop();
    }

    localStorage.setItem('ptmt-repa-mgr-tours-d-reprDist', JSON.stringify(this.searchIdSource));

  }


  public blured_mobileNumber() {
    this.detlVo.mobileNumber = PipeUtil.phone(this.detlVo.mobileNumber, 'normal');
  }
  public blured_phoneNumber() {
    this.detlVo.phoneNumber = PipeUtil.phone(this.detlVo.phoneNumber, 'normal');
  }

  isEqualCollectionViews(view1: wjcCore.CollectionView<any>, view2: wjcCore.CollectionView<any>): boolean {
    const list1 = view1.items;
    const list2 = view2.items;

    if (list1.length !== list2.length) {
      return false;
    }

    for (let i = 0; i < list1.length; i++) {
      const a = list1[i];
      const b = list2[i];

      // JSON.stringify를 이용한 깊은 비교
      if (JSON.stringify(a) !== JSON.stringify(b)) {
        return false;
      }
    }

    return true;
  }
}