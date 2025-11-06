import { PlatformLocation } from '@angular/common';
import { ChangeDetectorRef, Component, ElementRef, Injectable, OnInit, ViewChild } from '@angular/core';
import { FormArray, FormGroup } from '@angular/forms';
import { ActivatedRoute, ActivatedRouteSnapshot, Router, RouterStateSnapshot } from '@angular/router';
import * as wjcCore from '@grapecity/wijmo';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import * as wjcGrid from '@grapecity/wijmo.grid';
import * as wjcGridPdf from '@grapecity/wijmo.grid.pdf';
import * as wjcPdf from '@grapecity/wijmo.pdf';
import { ArrayUtil, CmmBase, CmmCodeService, CmmExcelExportComponent, CmmFileBaseComponent, CmmFileMultiUploadComponent, CmmFileService, CmmLocaleService, CmmNumberinputComponent, CmmSelectboxComponent, CmmTextareaComponent, CmmWjFlexGridComponent, CmmYearinputComponent, DateUtil, FileVo, FormUtil, ObjectUtil, PageHeaderVo, WijmoUtil } from 'cmm-lib';
import { ComUserPopupComponent, WijmoDateinputComponent, WijmoSelectboxComponent, WijmoUserPopupComponent } from 'com-lib';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';
import { LoginUserInfoVo } from '../../../../cmm/model/login-user-info-vo';
import { CmmLoginService } from '../../../../cmm/services/cmm-login.service';
import { PotSymtMemberVo } from '../../../symt/mbmt/model/pot-symt-member-vo';
import { PotMbmtMemberVo } from '../../mbmt/model/pot-mbmt-member-vo';
import { PotRtmtTrngVo } from '../model/pot-rtmt-trng-vo';
import { PotRtmtTrngService } from '../service/pot-rtmt-trng.service';
import { PotRtmtReceVo } from '../../rece/model/pot-rtmt-rece-vo';
import { CmmViewPopupComponent } from 'cmm-lib';
import { ComCompImportService } from 'projects/amr-client/src/app/com/services/com-comp-import.service';

@Injectable()
export class RtmtTrngInfoDResolveService {
  constructor(
    private comCodeService?: CmmCodeService
  ) { }
  // RTM_0001 교육상태
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return Promise.all([
      this.comCodeService.setComCodeList('COM_0106, COM_0027, POT_0072, COM_0106')
    ]);
  }
}
@Component({
  selector: 'app-rtmt-trng-info-d',
  templateUrl: './rtmt-trng-info-d.component.html',
  styleUrls: ['./rtmt-trng-info-d.component.css']
})
export class RtmtTrngInfoDComponent extends CmmBase implements OnInit {
  id: string;
  public detlVo: PotRtmtTrngVo = new PotRtmtTrngVo();
  public memVo: PotMbmtMemberVo = new PotMbmtMemberVo();
  public searchVoBefore: PotRtmtReceVo = new PotRtmtReceVo();
  //--
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  public loginUserInfoVo: LoginUserInfoVo;
  public detlForm: FormGroup;
  private formUtil: FormUtil;

  public trnCrsIdList: Array<any> = [];
  //--
  public isRegist = false; // 등록준비상태
  public detlEdit = false; // 상세영역 수정상태
  public answRegist = false; // 답변준비상태
  public isInsert = false; // 리스트중복확인


  /** 팝업 레퍼런스(메세지창) */
  public popupRef!: BsModalRef;

  public scmiVo: PotRtmtTrngVo = new PotRtmtTrngVo();
  public scmiForm: FormGroup;

  public twoScmiVo: PotRtmtTrngVo = new PotRtmtTrngVo();
  public twoScmiForm: FormGroup;
  public twoScmiList: Array<PotRtmtTrngVo>;


  public wijmoSelectboxComponent = WijmoSelectboxComponent;
  public wijmoDateinputComponent = WijmoDateinputComponent;
  public wijmoUserPopupComponent = WijmoUserPopupComponent;
  public pot0072DataMap;
  public com0027DataMap;
  public lastLoad = 0;
  public locationActive = false;
  public first = false;
  public end = false;


  public insrList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  @ViewChild('fileUploader') uploader: CmmFileMultiUploadComponent;
  @ViewChild('fileUploader2') uploader2: CmmFileMultiUploadComponent;
  @ViewChild('flexGrid1') private flexGrid1: CmmWjFlexGridComponent;

  @ViewChild('trnTitleNm') trnTitleNm: CmmTextareaComponent;
  @ViewChild('trnCrsCd') trnCrsCd: CmmSelectboxComponent;
  @ViewChild('trnTrsYr') trnTrsYr: CmmYearinputComponent;
  @ViewChild('trnCrsTm') trnCrsTm: CmmNumberinputComponent;

  // public gridList: wjcCore.CollectionView;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private potRtmtTrngService: PotRtmtTrngService,
    private PlatformLocation: PlatformLocation,
    private cmmLoginService: CmmLoginService,
    private cmmFileService: CmmFileService,
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cdr: ChangeDetectorRef,
    private comCompImportService: ComCompImportService,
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
      this.pot0072DataMap = WijmoUtil.buildDataMap('POT_0072', 'LABEL', 'select');
      this.com0027DataMap = WijmoUtil.buildDataMap('COM_0027', 'LABEL', 'select');
      console.log('id=' + this.id);
      const state = history.state;
      if (state?.searchVo) {
        this.searchVoBefore = state?.searchVo;
      }
      if (state?.trnCrsIdList) {
        this.locationActive = true;
        this.trnCrsIdList = state?.trnCrsIdList;
        console.log(this.trnCrsIdList);
        const currentIndex = this.trnCrsIdList.findIndex(item => item === Number(this.id));
        console.log(currentIndex);
        this.first = currentIndex == 0;
        this.end = currentIndex == this.trnCrsIdList.length - 1
        console.log(this.first, this.end);
      }
      if (this.id === '_new') {
        this.pageHeader.title = 'T_TRNG_NEW';
        this.isRegist = true;
        this.detlVo = new PotRtmtTrngVo(); // 입력폼 초기화
        // this.detlVo.mdpnId = this.loginUserInfoVo.userId;
        // this.detlVo.mdpnNm = this.loginUserInfoVo.userNm;
        //        this.uploader.setDownloader([]); 
        this.scmiVo = new PotRtmtTrngVo();
        this.twoScmiList = [];

        this.isRegist = true; // 버튼활성화여부 처리
        this.detlVo.trnSttCd = 'TSS001';
        // --
        const formVo = new PotRtmtTrngVo();
        this.detlForm = this.formUtil.getMultiFormGroup(this.detlVo
          , [{ field: 'scmiList', validator: formVo.inputValid, formVo: formVo }]
          , this.detlVo.inputValid);
        this.scmiForm = this.formUtil.getFormGroup(this.scmiVo, this.scmiVo.inputValid);
        this.twoScmiForm = this.formUtil.getFormGroup(this.twoScmiVo, this.twoScmiVo.inputValid);
        // -- 
      } else {
        this.pageHeader.title = 'T_TRNG_MOD';
        this.detlEdit = true;
        this.detlVo.trnCrsId = Number(this.id);
        const formVo = new PotRtmtTrngVo();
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
    this.potRtmtTrngService.selectTrng(this.detlVo).subscribe(res => {
      if (ObjectUtil.isNotEmpty(res.resultVo)) {
        this.detlVo = res.resultVo;
        this.selectInsrsList(this.detlVo.trnCrsId);
        this.selectFileInfo(this.detlVo.trnProfAtchFileId, this.uploader2);
      } else {
        this.formUtil.modalMessage('warning', 'msg.01867', 'T_CFRM_RSLT');
        this.detlVo = new PotRtmtTrngVo();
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
    if (!DateUtil.checkDateRange(this.detlVo.rcvStrYmd, this.detlVo.rcvEndYmd)) {
      const msg = this.localeService.messageformat('msg.03614', [this.localeService.translate('L_TRNG_ST'), this.localeService.translate('L_TRNG_DL')]);
      this.formUtil.modalMessage('warning', msg, 'T_WARN');
      return;
    }

    if (!DateUtil.checkDateRange(this.detlVo.rcvEndYmd, this.detlVo.trnStrYmd)) {
      const msg = this.localeService.messageformat('msg.03614', [this.localeService.translate('L_TRNG_DL'), this.localeService.translate('L_STR_YMD')]);
      this.formUtil.modalMessage('warning', msg, 'T_WARN');
      return;
    }

    if (!DateUtil.checkDateRange(this.detlVo.trnStrYmd, this.detlVo.trnEndYmd)) {
      const msg = this.localeService.messageformat('msg.03614', [this.localeService.translate('L_STR_YMD'), this.localeService.translate('L_END_YMD')]);
      this.formUtil.modalMessage('warning', msg, 'T_WARN');
      return;
    }

    if (!DateUtil.checkDateRange(this.detlVo.trnEndYmd, this.detlVo.effStrYmd)) {
      const msg = this.localeService.messageformat('msg.03614', [this.localeService.translate('L_END_YMD'), this.localeService.translate('L_TRNG_EFF_STR_DATE')]);
      this.formUtil.modalMessage('warning', msg, 'T_WARN');
      return;
    }

    if (!DateUtil.checkDateRange(this.detlVo.effStrYmd, this.detlVo.effEndYmd)) {
      const msg = this.localeService.messageformat('msg.03614', [this.localeService.translate('L_TRNG_EFF_STR_DATE'), this.localeService.translate('L_TRNG_EFF_END_DATE')]);
      this.formUtil.modalMessage('warning', msg, 'T_WARN');
      return;
    }

    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if (validResult === 'true') {
      this.detlVo.fileList2 = this.uploader2.uploadedFilesObj;
      this.potRtmtTrngService.insertTrng(this.detlVo).subscribe(res => {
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
    if (!DateUtil.checkDateRange(this.detlVo.rcvStrYmd, this.detlVo.rcvEndYmd)) {
      const msg = this.localeService.messageformat('msg.03614', [this.localeService.translate('L_TRNG_ST'), this.localeService.translate('L_TRNG_DL')]);
      this.formUtil.modalMessage('warning', msg, 'T_WARN');
      return;
    }

    if (!DateUtil.checkDateRange(this.detlVo.rcvEndYmd, this.detlVo.trnStrYmd)) {
      const msg = this.localeService.messageformat('msg.03614', [this.localeService.translate('L_TRNG_DL'), this.localeService.translate('L_STR_YMD')]);
      this.formUtil.modalMessage('warning', msg, 'T_WARN');
      return;
    }

    if (!DateUtil.checkDateRange(this.detlVo.trnStrYmd, this.detlVo.trnEndYmd)) {
      const msg = this.localeService.messageformat('msg.03614', [this.localeService.translate('L_STR_YMD'), this.localeService.translate('L_END_YMD')]);
      this.formUtil.modalMessage('warning', msg, 'T_WARN');
      return;
    }

    if (!DateUtil.checkDateRange(this.detlVo.trnEndYmd, this.detlVo.effStrYmd)) {
      const msg = this.localeService.messageformat('msg.03614', [this.localeService.translate('L_END_YMD'), this.localeService.translate('L_TRNG_EFF_STR_DATE')]);
      this.formUtil.modalMessage('warning', msg, 'T_WARN');
      return;
    }

    if (!DateUtil.checkDateRange(this.detlVo.effStrYmd, this.detlVo.effEndYmd)) {
      const msg = this.localeService.messageformat('msg.03614', [this.localeService.translate('L_TRNG_EFF_STR_DATE'), this.localeService.translate('L_TRNG_EFF_END_DATE')]);
      this.formUtil.modalMessage('warning', msg, 'T_WARN');
      return;
    }

    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if (validResult === 'true') {
      this.detlVo.fileList2 = this.uploader2.uploadedFilesObj;
      this.potRtmtTrngService.updateTrng(this.detlVo).subscribe(res => {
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
          this.potRtmtTrngService.deleteTrng(this.detlVo).subscribe(res => {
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

  public selectInsrsList(trnCrsId: number) {
    this.potRtmtTrngService.selectInsrList(trnCrsId).subscribe(res => {
      for (let index = 0; index < res.resultList.length; index++) {
        const element = res.resultList[index];
        element.phoneNumber = element.phNoFst + '-' + element.phNoMdl + '-' + element.phNoLst;
        if (element.phoneNumber === '--') element.phoneNumber = '';
        element.mobileNumber = element.celPhFst + '-' + element.celPhMdl + '-' + element.celPhLst;
        if (element.mobileNumber === '--') element.mobileNumber = '';

      }
      this.insrList = new wjcCore.CollectionView(ArrayUtil.fill(res.resultList, 'chkSel', false)); // 조회결과 Grid세팅
      // this.oldInsrList = JSON.parse(JSON.stringify(this.insrList));
      console.debug('res=' + res);
    });
  }

  /**
   * Grid initailize : 그리드 초기화
   */
  public event_initGrid(flexGrid: WjFlexGrid, type: string) {
    let gridLayout = [];
    switch (type) {
      case 'insr':
        gridLayout = [
          { header: '', binding: 'chkSel', width: 40 },
          { header: 'L_INSR_NM', binding: 'insrCd', width: '*', align: 'left', dataMap: WijmoUtil.buildDataMap('POT_0067', 'CODELABEL'), cssClass: 'wijmo-cell-edit' },
          { header: 'L_VALD_STRT_DT', binding: 'valdStrYmd', width: 100, align: 'center' },
          { header: 'L_VALD_END_DT', binding: 'valdEndYmd', width: 100, align: 'center', format: 'n0' },
        ];
        break;
      case 'cert':
        /*
        gridLayout = [
          {header: '', binding: 'chkSel', width: 40},
          {header: 'L_CRTFITE_NM', binding: 'certiCd',     width: '*', align: 'left', dataMap: WijmoUtil.buildDataMap('POT_0068', 'CODELABEL'), cssClass: 'wijmo-cell-edit'},
          {header: 'L_VALD_STRT_DT', binding: 'valdStrYmd',   width: 100, align: 'center', cellTemplate: '<input wj-part="input" wj-format="d" wj-invalid-format="g" wj-mask="99999999" wj-placeholder="Enter date" /> '},
          {header: 'L_VALD_END_DT', binding: 'valdEndYmd',   width: 100, align: 'center', format:'n0'},
        ];
        */
        break;
      case 'trn':
        gridLayout = [
          { header: '', binding: 'chkSel', width: 40 },
          { header: 'L_CRTFITE_NM', binding: 'comnCd', width: '*', align: 'left' },
          { header: 'L_VALD_STRT_DT', binding: 'comnCdNm', width: 100, align: 'center' },
          { header: 'L_VALD_END_DT', binding: 'pageSize', width: 100, align: 'center', format: 'n0' },
        ];
        break;
      case '신청내역':

        break;
    }
    WijmoUtil.setGridHeader(flexGrid);
  }

  public async click_test(grid, e) {
    var hti = grid.hitTest(e);
    var col = hti.col;
    var row = hti.row;
    if (hti.panel === grid.cells) {
      var item = hti.panel.rows[row].dataItem;
      console.log(item);

      const MbmtMemberMgrDComponent = await this.comCompImportService.importComponent('RtmtReceComMgrDComponent');
      // 비밀번호 확인 팝업

      // const outputParam: any = this.popupRef.content.outputParam;
      // if (outputParam === 'Y') {

      // }

      const initParam = {
        viewComponent: MbmtMemberMgrDComponent,
        title: 'T_MBMVER_DTL',
        headerVisible: false,
        dataParam: { 'callTp': 'pop', 'callPg': 'trng', 'ycgNo': JSON.parse(JSON.stringify(this.flexGrid1.selectedRows[0].dataItem.ycgNo)) }
      };
      this.popupRef = this.modalService.show(CmmViewPopupComponent, { class: 'modal-xlg', initialState: initParam });
      const subscription2 = this.modalService.onHidden.subscribe((reason: string) => {
        if (this.formUtil.checkClosePopup(this.popupRef)) {
          subscription2.unsubscribe();
        }
      });
    }
    if (hti.panel === grid.columnHeaders) {
      var header = hti.panel.columns[col].header;
      console.log('Clicked on ' + header)
    }
  }

  public click_insertEditRow(editList: wjcCore.CollectionView) {
    this.click_popupCodeDetlPopup(editList);
  }


  public click_popupCodeDetlPopup(editList: wjcCore.CollectionView) {
    const initParam = {
      // inputParam: 'COM_0018'
    };
    this.popupRef = this.modalService.show(ComUserPopupComponent, { class: 'modal-xlg', ignoreBackdropClick: true, initialState: initParam });
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if (this.formUtil.checkClosePopup(this.popupRef)) {
        if (this.popupRef.content.confirm) {
          const outputParam: any = this.popupRef.content.outputParam;
          // cmp.value = outputParam.partsId; // 코드 세팅
          // cmp.valueNm = outputParam.partsNm; // 코드명 세팅
          this.isInsert = false;
          for (let i = editList.items.length - 1; i >= 0; i--) {
            const item: PotSymtMemberVo = editList.items[i];
            if (item.userId == outputParam.userId) {
              this.isInsert = true;
            }
          }

          if (this.isInsert) {
            this.formUtil.modalMessage('warning', 'msg.03594', 'T_WARNfrr');
          } else {
            let addItem;
            addItem = new PotSymtMemberVo();
            addItem.chkSel = false;
            addItem.ycgNo = outputParam.ycgNo;
            addItem.userId = outputParam.userId;
            addItem.userNm = outputParam.userNm;
            addItem.phoneNumber = this.phoneFormatter(outputParam);
            addItem.mobileNumber = this.mobileFormatter(outputParam);
            addItem.brthYmd = outputParam.brthYmd;
            addItem.gndrCd = outputParam.gndrCd;
            addItem.trnAppYmd = DateUtil.getToday();
            addItem.trnComStat = 'N';
            editList.beginUpdate();
            editList.addNew(addItem, true);
            editList.endUpdate(); // 변경된 itemList를 그리드에 반영
          }

        }
        subscription.unsubscribe();
      }
    });
  }

  private mobileFormatter(outputParam: any): String {
    var formatValue = '';

    formatValue = outputParam.celPhFst + '-' + outputParam.celPhMdl + '-' + outputParam.celPhLst;
    if (formatValue === '--') formatValue = '';
    return formatValue;
  }

  private phoneFormatter(outputParam: any): String {
    var formatValue = '';

    formatValue = outputParam.phNoFst + '-' + outputParam.phNoMdl + '-' + outputParam.phNoLst;
    if (formatValue === '--') formatValue = '';
    return formatValue;
  }

  /**
   * row Delete Button Event
   */
  public click_deleteEditRow(editList: wjcCore.CollectionView) {
    editList.beginUpdate();

    for (let i = editList.items.length - 1; i >= 0; i--) {
      const item: PotMbmtMemberVo = editList.items[i];
      if (item.chkSel) editList.remove(item);
    }

    editList.endUpdate(); // 변경된 itemList를 그리드에 반영
  }



  public event_cellEditEnded(editGrid: WjFlexGrid) {


    // if (event.col == 6 || event.col == 7) {
    //   var sum = editGrid.getCellData(event.row, 6, false) * editGrid.getCellData(event.row, 7, false);
    //   editGrid.setCellData(event.row, 8, sum);
    // }
  }

  public click_applyComAll(editGrid: WjFlexGrid, editList: wjcCore.CollectionView) {
    // console.log(editList.items);
    if (editList.items) {
      // const outputParam: any = this.popupRef.content.outputParam;
      for (let i = editList.items.length - 1; i >= 0; i--) {
        const item: PotSymtMemberVo = editList.items[i];
        console.log(item);
        if (item.chkSel == true) {
          // editList.items[i].trnComStat = 'Y';
          editGrid.setCellData(i, 9, 'Y');
        }
      }
    }


    // if (event.col == 6 || event.col == 7) {
    //   var sum = editGrid.getCellData(event.row, 6, false) * editGrid.getCellData(event.row, 7, false);
    //   editGrid.setCellData(event.row, 8, sum);
    // }
  }

  public click_applyAll(editList: wjcCore.CollectionView) {
    if (editList.items.length == 0) {
      this.potRtmtTrngService.applyDelMachList(this.detlVo.trnCrsId).subscribe(res => {
        if (res.result === 'success') {
          this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
        }
      });
    } else {
      ArrayUtil.fill(editList.items, 'trnCrsId', this.detlVo.trnCrsId);
      this.potRtmtTrngService.applyMachList(editList.items).subscribe(res => {
        if (res.result === 'success') {
          this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
        }
      });
    }
  }

  public blured_MakeName() {
    // @ViewChild('trnCrsCd') trnCrsCd: CmmSelectboxComponent;
    // @ViewChild('trnTrsYr') trnTrsYr: CmmYearinputComponent;
    // @ViewChild('trnCrsTm') trnCrsTm: CmmNumberinputComponent;
    // this.trnTitleNm.value = this.trnCrsCd.value + this.trnTrsYr.value + this.trnCrsTm.value;
    console.log(this.trnCrsCd);
    var itemNm = '';
    for (let index = 0; index < this.trnCrsCd.itemSource.length; index++) {
      const element = this.trnCrsCd.itemSource[index];
      if (element.item == this.trnCrsCd.value) {
        itemNm = element.itemNm;
      }

    }
    this.trnTitleNm.value = this.trnTrsYr.value + '년 ' + this.trnCrsTm.value + '회차 ' + itemNm;

  }
  /**
   * 첨부파일 조회
   */
  private selectFileInfo(atchFileId: string, uploader: CmmFileBaseComponent): void {
    const fileList = [];
    if (atchFileId) {
      this.cmmFileService.selectFiles(atchFileId).subscribe(res => {
        const resItems = res.result;
        for (const item of resItems) {
          const fileVo = <FileVo>item;
          fileList.push(fileVo);
        }
        uploader.setDownloader(fileList);
      });
    } else {
      uploader.setDownloader(fileList);
    }
  }

  public click_exportExcel(flexGrid: CmmWjFlexGridComponent, name: string) {
    this.exportExcel(flexGrid, this.detlVo.trnTitleNm + '_' + name, 'Y');
  }

  public click_exportPdf(flexGrid: CmmWjFlexGridComponent, name: string) {
    this.exportPdf(flexGrid, this.detlVo.trnTitleNm + '_' + name, 'Y');
  }

  _click_Before() {
    try {
      // 현재 mchnId가 mchnList에서 몇 번째에 있는지 찾음
      const currentIndex = this.trnCrsIdList.findIndex(item => item === this.detlVo.trnCrsId);

      // 이전 항목이 있는 경우에만 처리
      if (currentIndex > 0) {
        const prevMchnId = this.trnCrsIdList[currentIndex - 1];

        this.PlatformLocation.replaceState({ searchVo: JSON.stringify(this.searchVoBefore) }, null, null);

        // 이전 mchnId로 상세 페이지 이동
        this.router.navigate(['/pot/rtmt/trng/rtmt-trng-info-d/d', prevMchnId], {
          state: { trnCrsIdList: this.trnCrsIdList, searchVo: this.searchVoBefore }
        });
      }
    } catch (error) {
    }
  }

  _click_After() {
    try {
      // 현재 mchnId가 mchnList에서 몇 번째에 있는지 찾음
      const currentIndex = this.trnCrsIdList.findIndex(item => item === this.detlVo.trnCrsId);

      // 이전 항목이 있는 경우에만 처리
      if (currentIndex < this.trnCrsIdList.length - 1) {
        const prevMchnId = this.trnCrsIdList[currentIndex + 1];

        this.PlatformLocation.replaceState({ searchVo: JSON.stringify(this.searchVoBefore) }, null, null);

        // 이전 mchnId로 상세 페이지 이동
        this.router.navigate(['/pot/rtmt/trng/rtmt-trng-info-d/d', prevMchnId], {
          state: { trnCrsIdList: this.trnCrsIdList, searchVo: this.searchVoBefore }
        });
      }
    } catch (error) {
    }
  }

  click_List() {
    this.PlatformLocation.replaceState({ searchVo: JSON.stringify(this.searchVoBefore) }, null, null);
    this.router.navigate(['/pot/rtmt/trng/rtmt-trng-info'], {
      state: { searchVo: this.searchVoBefore }
    });
  }

}