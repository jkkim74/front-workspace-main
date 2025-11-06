import { ChangeDetectorRef, Component, ElementRef, Injectable, OnInit, ViewChild } from '@angular/core';
import { Router, ActivatedRoute, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { ArrayUtil, CmmBase, CmmCodeService, CmmFileBaseComponent, CmmFileMultiUploadComponent, CmmFileService, CmmImagePopupComponent, CmmLocaleService, CmmModalSelectComponent, CmmWjFlexGridComponent, ColumnProvider, FileVo, FormUtil, ObjectUtil, PageHeaderVo, PaginationInfoVo, PipeUtil, StringUtil, WijmoUtil } from 'cmm-lib';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';
// import { CmmLoginService } from '../../../../cmm/services/cmm-login.service';
import { FormArray, FormGroup } from '@angular/forms';
import { LoginUserInfoVo } from '../../../../cmm/model/login-user-info-vo';
import { PotPtmtMchnVo } from '../model/pot-ptmt-mchn-vo';
import { PotPtmtMchnInfoVo } from '../model/pot-ptmt-mchn-info-vo';
import { CmmLoginService } from 'projects/amr-client/src/app/cmm/services/cmm-login.service';
import { PotPtmtMchnService } from '../service/pot-ptmt-mchn.service';
import { ComMchnCdPopupComponent, ComMchnMasterPopupComponent, ComMkrPopupComponent, WijmoDateinputComponent } from 'com-lib';
import { RadioVo } from 'projects/sample/model/radio-vo';
import { ComInsrVo } from '../../part/model/com-insr-vo';
import { PotPtmtPartsMasterVo } from '../../part/model/pot-ptmt-part-master-vo';
import { PotPtmtMchnCdService } from '../service/pot-ptmt-mchn-cd.service';
import { PotPtmtMchnCdAmdVo } from '../model/pot-ptmt-mchn-code-amd-vo';
import { PotPtmtMchnCdWorkVo } from '../model/pot-ptmt-mchn-code-work-vo';
import { PotPtmtMchnCdFormVo } from '../model/pot-ptmt-mchn-code-form-vo';
import { PotPtmtMchnCdVo } from '../model/pot-ptmt-mchn-cd-vo';
import * as wjGridFilter from "@grapecity/wijmo.grid.filter";

@Injectable()
export class PtmtMchnCodeDResolveService {
  // TODO: 등록수정 git에서 덮어씌워진걸로 확인 history 확인 or 복구 필요요
  constructor(
    private comCodeService?: CmmCodeService
  ) { }
  // RTM_0001 교육상태
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return Promise.all([
      this.comCodeService.setComCodeList('RTM_0001,POT_0067,COM_0084,COM_0085,POT_0069,POT_0065,COM_0086, POT_0070, COM_0096, COM_0097, COM_0092, COM_0098, COM_0099, COM_0101, COM_0102, COM_0103, COM_0104')
    ]);
  }
}
@Component({
  selector: 'ptmt-mchn-code-d',
  templateUrl: './ptmt-mchn-code-d.component.html',
  styleUrls: ['./ptmt-mchn-code-d.component.css']
})
export class PtmtMchnCodeDComponent extends CmmBase implements OnInit {
  id: string;
  idArray: String[];
  public detlVo: PotPtmtMchnVo = new PotPtmtMchnVo();
  //--
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  public loginUserInfoVo: LoginUserInfoVo;
  public detlForm: FormGroup;
  private formUtil: FormUtil;
  //--
  public isRegist = false; // 등록준비상태
  public detlEdit = true; // 상세영역 수정상태
  public answRegist = false; // 답변준비상태
  public isInsert = false; // 행추가중복확인

  public scmiVo: PotPtmtMchnVo = new PotPtmtMchnVo();
  public amdVo: PotPtmtMchnCdAmdVo = new PotPtmtMchnCdAmdVo();
  public workVo: PotPtmtMchnCdWorkVo = new PotPtmtMchnCdWorkVo();
  public formVo: PotPtmtMchnCdFormVo = new PotPtmtMchnCdFormVo();
  public mchnCdVo: PotPtmtMchnCdVo = new PotPtmtMchnCdVo();
  public scmiForm: FormGroup;

  public twoScmiVo: PotPtmtMchnVo = new PotPtmtMchnVo();
  public twoScmiForm: FormGroup;
  public twoScmiList: Array<PotPtmtMchnVo>;
  /** 팝업 레퍼런스(메세지창) */
  public popupRef!: BsModalRef;

  public maxAmd = 0;
  public maxWork = 0;
  public maxFrom = 0;
  public maxCompany = 0;
  public init = true;
  public isCall = true;
  public gridLayout;

  public insrList1: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public insrList2: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public insrList3: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public insrList4: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public wijmoDateinputComponent = WijmoDateinputComponent;

  @ViewChild('flexGrid1') private flexGrid1: CmmWjFlexGridComponent;
  @ViewChild('flexGrid2') private flexGrid2: CmmWjFlexGridComponent;
  @ViewChild('flexGrid3') private flexGrid3: CmmWjFlexGridComponent;
  @ViewChild('flexGrid4') private flexGrid4: CmmWjFlexGridComponent;
  @ViewChild('fileUploader') uploader: CmmFileMultiUploadComponent;

  private prevSelectedRowIndex1: number | null = null;
  private prevSelectedRowIndex2: number | null = null;
  private prevSelectedRowIndex3: number | null = null;
  gridFilter: wjGridFilter.FlexGridFilter;
  // loginUserInfoVo: import("c:/eGovFrameDev-4.1.0-64bit/workspace/front-workspace/projects/amr-client/src/app/cmm/model/login-user-info-vo").LoginUserInfoVo;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    // private potRtmtTrngService: PotRtmtTrngService,
    private cmmLoginService: CmmLoginService,
    private cmmFileService: CmmFileService,
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private potPtmtMchnService: PotPtmtMchnService,
    private potPtmtMchnCdService: PotPtmtMchnCdService,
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
      this.selectAmdList('first');

      // this.workVo.amdCd = '1';

      // this.formVo.amdCd = '1';
      // this.formVo.workCd = '0';

      // this.mchnCdVo.amdCd = '1';
      // this.mchnCdVo.workCd = '0';
      // this.mchnCdVo.formCd = '1';

      // this.selectWorkList();
      // this.selectFormList();
      // this.selectMchnCdList();

      this.id = params['id'];
      this.detlForm = this.formUtil.getFormGroup(this.detlVo, this.detlVo.inputValid);
      if (this.id === '_new') {
        this.init = false;
        this.pageHeader.title = 'T_NEW_MCHN_CD';
        //   this.detlVo = new PotPtmtMchnVo(); // 입력폼 초기화
        //   this.detlVo.mdpnId = this.loginUserInfoVo.userId;
        //   //   this.detlVo.mdpnNm = this.loginUserInfoVo.userNm;
        //   //          this.uploader.setDownloader([]); 
        //   this.scmiVo = new PotPtmtMchnVo();
        //   this.twoScmiList = [];

        //   this.isRegist = true; // 버튼활성화여부 처리
        //   this.detlEdit = true;

        //   this.detlVo.satRentlYn = 'N';
        //   this.detlVo.sunRentlYn = 'N';
        //   this.detlVo.womFrndYn = 'N';

        //   // --
        //   const formVo = new PotPtmtMchnVo();
        //   this.detlForm = this.formUtil.getMultiFormGroup(this.detlVo
        //     , [{ field: 'scmiList', validator: formVo.inputValid, formVo: formVo }]
        //     , this.detlVo.inputValid);
        //   this.scmiForm = this.formUtil.getFormGroup(this.scmiVo, this.scmiVo.inputValid);
        //   this.twoScmiForm = this.formUtil.getFormGroup(this.twoScmiVo, this.twoScmiVo.inputValid);
        //   // -- 
      } else {
        this.pageHeader.title = 'L_MCHN_CD';

        this.id = params['id'];
        this.idArray = this.id.split('-');
        console.log(this.idArray);

        //   this.detlEdit = true;
        //   this.detlVo.mchnId = Number(this.id);
        //   const formVo = new PotPtmtMchnVo();
        //   this.detlForm = this.formUtil.getMultiFormGroup(this.detlVo
        //     , [{ field: 'scmiList', validator: formVo.inputValid, formVo: formVo }]
        //     , this.detlVo.inputValid);
        //   this.scmiForm = this.formUtil.getFormGroup(this.scmiVo, this.scmiVo.inputValid);
        //   this.twoScmiForm = this.formUtil.getFormGroup(this.twoScmiVo, this.twoScmiVo.inputValid);
        //   // this.selectDetail();
      }


    });
  }
  public gridList: wjcCore.CollectionView;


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


  public click_mchnMasterPopup(cmp: CmmModalSelectComponent) {
    const initParam = {
      inputParam: 'COM_0018'
    };
    this.popupRef = this.modalService.show(ComMchnCdPopupComponent, { class: 'modal-xlg', ignoreBackdropClick: true, initialState: initParam });
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if (this.formUtil.checkClosePopup(this.popupRef)) {
        if (this.popupRef.content.confirm) {
          const outputParam: any = this.popupRef.content.outputParam;
          cmp.value = outputParam.amdNo; // 코드 세팅
          // cmp.valueNm = outputParam.partsNm; // 코드명 세팅
          this.detlVo.workNm = outputParam.workNm;
          this.detlVo.amdNm = outputParam.amdNm;
          this.detlVo.companyNm = outputParam.companyNm;
          this.detlVo.formNm = outputParam.formNm;
          this.detlVo.amdType = outputParam.amdType;

        }
        subscription.unsubscribe();
      }
    });
  }

  /**
   * 등록
   */
  public click_Regist() {
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if (validResult === 'true') {
      this.detlVo.fileList = this.uploader.uploadedFilesObj;
      this.potPtmtMchnService.insertTrng(this.detlVo).subscribe(res => {
        this.formUtil.toastrMessage('info', 'msg.00084', 'T_INFO');
        this._click_List();
      });
    } else {
      this.formUtil.modalMessage('warning', validResult, 'T_WARN');
    }
  }

  public click_Last() {
    this.potPtmtMchnService.selectLastMchn(this.detlVo).subscribe(res => {
      if (ObjectUtil.isNotEmpty(res.resultVo)) {
        this.detlVo = res.resultVo;

      } else {
        this.formUtil.modalMessage('warning', 'msg.01867', 'T_WARN');
        this.detlVo = new PotPtmtMchnVo();
      }
    });
  }

  /**
* 삭제
*/
  public click_Delete() {
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if (validResult === 'true') {
      this.formUtil.confirmMessage((confirmResult) => {
        if (confirmResult) {
          this.potPtmtMchnService.deleteTrng(this.detlVo).subscribe(res => {
            this.formUtil.modalMessage('info', 'msg.00086', 'T_INFO');
            this._click_List();
          });
        }
      }, 'msg.00004', 'L_CFRM');
    } else {
      this.formUtil.modalMessage('warning', validResult, 'T_WARN');
    }
  }

  /**
* 이력정보 표시
*/
  public click_History() {
    this.formUtil.showHistory(this.detlVo);
  }

  public event_initGrid(flexGrid: WjFlexGrid) {
    // var s = 'trnStrYmd'.concat('trnEndYmd');
    const gridLayout = [
      { header: 'L_RSRV_NO', binding: 'agncyId', width: 100, align: 'center' },
      { header: 'L_REPN_NM', binding: 'agncyNm', width: '*', align: 'center' },
      { header: 'L_RSRV_DT', binding: 'reptNm', width: '*', align: 'center' },
      { header: 'L_ACAP_DT', binding: 'bizRegNo', width: '*', align: 'center' },
      { header: 'L_DLVRY_DT', binding: 'roadNoAddr', width: '*', align: 'center' },
      { header: 'L_RENTL_END_YMD', binding: 'reptPhNo', width: '*', align: 'center' },
      { header: 'L_ACTL_RENTL_END_YMD', binding: 'faxNo', width: '*', align: 'center' },
      { header: 'L_RSN', binding: 'faxNo', width: '1.5*', align: 'center' },
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
    this.potPtmtMchnService_selectBupaList(0);
  }

  public potPtmtMchnService_selectBupaList(pageIndex: number) {
    // this.searchVo.pageIndex = pageIndex;
    // this.potPtmtMchnService.selectTrngList(this.searchVo).subscribe(res => {
    //   if (ArrayUtil.isNotEmpty(res.resultList)) {
    //     this.gridList = new wjcCore.CollectionView(res.resultList);
    //     this.paging.pagingInfo = res.paginationInfo;
    //   } else {
    //     this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
    //     this.gridList = new wjcCore.CollectionView<any>([]);
    //     this.paging.init();
    //   }
    //   this.gridList.currentPosition = -1; // 목록 select 해제
    //   this.detlVo = new PotPtmtMchnVo(); // Detail 초기화
    //   //      this.uploader.setDownloader([]);

    //   // this.scmiVo = new PotMyptNtarScmiVo();

    //   this.isRegist = false;
    //   this.detlEdit = false;
    // });
  }


  public event_changedPagingInfo(pagingInfo: PaginationInfoVo) {
    // this.formUtil.pagingToVo(this.searchVo, pagingInfo);
    // if (pagingInfo.totalRecordCount > 0) {
    //   this.potPtmtMchnService_selectBupaList(this.searchVo.pageIndex);
    // }
  }

  public click_previewPopup(filesObj: any) {
    const initParam = {
      subTitle: 'Test Image',
      fileObj: filesObj,
      // popupHeight: '400px'
    };
    this.popupRef = this.modalService.show(CmmImagePopupComponent, { class: 'modal-md', initialState: initParam });
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if (this.formUtil.checkClosePopup(this.popupRef)) {
        subscription.unsubscribe();
      }
    });
  }

  /**
   * 동력기 목록 조회
   */
  public selectAmdList(type: String) {
    this.potPtmtMchnCdService.selectAmdList(this.amdVo).subscribe(res => {
      this.maxAmd = res.resultList.length;
      this.insrList1 = new wjcCore.CollectionView(ArrayUtil.fill(res.resultList, 'chkSel', false)); // 조회결과 Grid세팅
      this.maxAmd = res.resultList.length;
      console.debug('res=' + res);
      if (type === 'last') {
        setTimeout(() => this.insrList1.moveCurrentToLast(), 50);
      }

    });
  }

  /**
   * 작업기 목록 조회
   */
  public selectWorkList(type: String) {
    if (this.isCall) {
      this.potPtmtMchnCdService.selectWorkList(this.workVo).subscribe(res => {
        this.maxWork = res.resultList.length;
        this.insrList2 = new wjcCore.CollectionView(ArrayUtil.fill(res.resultList, 'chkSel', false)); // 조회결과 Grid세팅
        console.debug('res=' + res);
        if (type === 'last') {
          setTimeout(() => this.insrList2.moveCurrentToLast(), 50);
        }
      });
    }
  }

  /**
   * 형식/규격 목록 조회
   */
  public selectFormList(type: String) {
    if (this.isCall) {
      this.potPtmtMchnCdService.selectFormList(this.formVo).subscribe(res => {
        this.maxFrom = res.resultList.length;
        this.insrList3 = new wjcCore.CollectionView(ArrayUtil.fill(res.resultList, 'chkSel', false)); // 조회결과 Grid세팅
        console.debug('res=' + res);
        if (type === 'last') {
          setTimeout(() => this.insrList3.moveCurrentToLast(), 50);
        }
      });
    }
  }

  /**
   * 농기계마스터 목록 조회
   */
  public selectMchnCdList(type: String) {
    if (this.isCall) {
      this.potPtmtMchnCdService.selectMchnCdList(this.mchnCdVo).subscribe(res => {
        this.maxCompany = res.resultList.length;
        this.insrList4 = new wjcCore.CollectionView(ArrayUtil.fill(res.resultList, 'chkSel', false)); // 조회결과 Grid세팅
        console.debug('res=' + res);
        if (type === 'last') {
          setTimeout(() => this.insrList4.moveCurrentToLast(), 50);
        }
      });
    }
  }



  /**
 * Grid initailize : 그리드 초기화
 */
  public event_initGrid1(flexGrid: WjFlexGrid) {
    let gridLayout = [];
    gridLayout = [
      { header: 'L_CD', binding: 'chkSel', width: 40 },
      { header: 'L_CD', binding: 'amdCd', width: '*', align: 'center', format: 'd3', isReadOnly: true },
      { header: 'L_MCHN_NM_CD', binding: 'amdNm', width: '2*', align: 'center' },
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
    this.gridLayout = gridLayout;
    // WijmoUtil.setGridHeader(flexGrid);
    this.gridFilter = new wjGridFilter.FlexGridFilter(this.flexGrid1);

    this.gridFilter.filterColumns = this.flexGrid1.columns
      .filter((col) => col.binding !== 'chkSel')
      .map((col) => col.binding);

    this.gridFilter.filterApplied.addHandler(() => {
      this.gridFilter.grid.columns.forEach(col => {
        const colFilter = this.gridFilter.getColumnFilter(col);
        if (colFilter?.valueFilter) {
          colFilter.valueFilter.maxValues = 1000;
        }
      });
      this.event_clickAmdGrid();
    });


    flexGrid.refreshed.addHandler((s, e) => {
      flexGrid.rows.forEach((row: wjcGrid.Row) => {
        if (row._idx < this.maxAmd) {
          row.isReadOnly = true;
        }
      });

      if (this.init) {
        // this.initAmt = false;
        this.flexGrid1.rows.forEach((row: wjcGrid.Row) => {
          console.log(this.idArray[0]);
          if (String(row.dataItem.amdCd).padStart(3, "0") == this.idArray[0]) {
            console.log(row._idx);
            setTimeout(() => {
              this.insrList1.moveCurrentToLast()
              // TODO: 로딩속도에 따른 문제 발생
              this.insrList1.moveCurrentToPosition(row._idx);
            }, 50);
            // this.insrList1.moveCurrentToPosition(row._idx)
          }
        });
      }
    });
    flexGrid.formatItem.addHandler((s, e) => {
      const filterIcons = flexGrid.hostElement.querySelectorAll('.wj-glyph-filter');

      filterIcons.forEach((iconEl: Element) => {
        const icon = iconEl as HTMLElement;

        icon.style.position = 'absolute'; // 위치를 조정하려면 반드시 필요
        icon.style.top = '30%';
        icon.style.marginLeft = '8px';
      });
      try {
        if (e.col === 0 && e.row === 0) {
          const cb = e.cell.firstChild as HTMLInputElement;
          cb.disabled = true;
        }
        // console.log(cb.firstChild);
      } catch (error) {

      }
    });
    // TODO: 다른 그리드에도 적용 필요
    flexGrid.selectionChanged.addHandler((s, e) => {
      const currentRowIndex = s.selection.row;

      // 이전 선택된 행과 동일하면 리턴
      if (this.prevSelectedRowIndex1 === currentRowIndex) return;

      this.prevSelectedRowIndex1 = currentRowIndex;

      if (flexGrid.rows.length > 0) {
        this.event_clickAmdGrid();
      }
    });

  }

  public event_initGrid2(flexGrid: WjFlexGrid) {
    let gridLayout = [];
    gridLayout = [
      { header: '', binding: 'chkSel', width: 40 },
      { header: 'L_CD', binding: 'workCd', width: '*', align: 'center', format: 'd2', isReadOnly: true },
      { header: 'L_MCHN_JOB', binding: 'workNm', width: '2*', align: 'center' },
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
    // WijmoUtil.setGridHeader(flexGrid);
    this.gridFilter = new wjGridFilter.FlexGridFilter(this.flexGrid2);

    this.gridFilter.filterColumns = this.flexGrid2.columns
      .filter((col) => col.binding !== 'chkSel')
      .map((col) => col.binding);

    this.gridFilter.filterApplied.addHandler(() => {
      this.gridFilter.grid.columns.forEach(col => {
        const colFilter = this.gridFilter.getColumnFilter(col);
        if (colFilter?.valueFilter) {
          colFilter.valueFilter.maxValues = 1000;
        }
      });
      this.event_clickWorkGrid();
    });



    flexGrid.refreshed.addHandler((s, e) => {
      flexGrid.rows.forEach((row: wjcGrid.Row) => {
        if (row._idx < this.maxWork) {
          row.isReadOnly = true;
        }
      });

      if (this.init) {
        console.log(123);
        this.flexGrid2.rows.forEach((row: wjcGrid.Row) => {
          if (String(row.dataItem.workCd).padStart(2, "0") == this.idArray[1]) {
            console.log(String(row.dataItem.workCd).padStart(2, "0"), this.idArray[1]);
            // this.insrList2.moveCurrentToPosition(row._idx);
            // this.initWork = false;
            setTimeout(() => {
              // TODO: 로딩속도에 따른 문제 발생
              this.insrList2.moveCurrentToPosition(row._idx);
            }, 50);
            // this.insrList2.moveCurrentToPosition(row._idx)
          }
        });
      }
    });
    flexGrid.formatItem.addHandler((s, e) => {
      const filterIcons = flexGrid.hostElement.querySelectorAll('.wj-glyph-filter');

      filterIcons.forEach((iconEl: Element) => {
        const icon = iconEl as HTMLElement;

        icon.style.position = 'absolute'; // 위치를 조정하려면 반드시 필요
        icon.style.top = '30%';
        icon.style.marginLeft = '8px';
      });
      try {
        if (e.col === 0 && e.row === 0) {
          const cb = e.cell.firstChild as HTMLInputElement;
          cb.disabled = true;
        }
        // console.log(cb.firstChild);
      } catch (error) {

      }
    });
    flexGrid.selectionChanged.addHandler((s, e) => {
      const currentRowIndex = s.selection.row;

      // 이전 선택된 행과 동일하면 리턴
      if (this.prevSelectedRowIndex2 === currentRowIndex) return;

      this.prevSelectedRowIndex2 = currentRowIndex;

      if (flexGrid.rows.length > 0) {
        this.event_clickWorkGrid();
      }
    });
  }

  public event_initGrid3(flexGrid: WjFlexGrid) {
    let gridLayout = [];
    gridLayout = [
      { header: '', binding: 'chkSel', width: 40 },
      { header: 'L_CD', binding: 'formCd', width: '*', align: 'center', format: 'd4', isReadOnly: true },
      { header: 'L_FRM', binding: 'formNm', width: '2*', align: 'center' },
      { header: 'L_STSZ', binding: 'amdType', width: '2*', align: 'center', },
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
    // WijmoUtil.setGridHeader(flexGrid);
    this.gridFilter = new wjGridFilter.FlexGridFilter(this.flexGrid3);

    this.gridFilter.filterColumns = this.flexGrid3.columns
      .filter((col) => col.binding !== 'chkSel')
      .map((col) => col.binding);

    this.gridFilter.filterApplied.addHandler(() => {
      this.gridFilter.grid.columns.forEach(col => {
        const colFilter = this.gridFilter.getColumnFilter(col);
        if (colFilter?.valueFilter) {
          colFilter.valueFilter.maxValues = 1000;
        }
      });
      this.event_clickFormGrid();
    });
    flexGrid.refreshed.addHandler((s, e) => {
      flexGrid.rows.forEach((row: wjcGrid.Row) => {
        if (row._idx < this.maxFrom) {
          row.isReadOnly = true;
        }
      });

      if (this.init) {
        this.flexGrid3.rows.forEach((row: wjcGrid.Row) => {
          if (String(row.dataItem.formCd).padStart(4, "0") == this.idArray[2]) {
            setTimeout(() => {
              // TODO: 로딩속도에 따른 문제 발생
              this.insrList3.moveCurrentToPosition(row._idx);
            }, 50);
          }
        });
      }
    });

    flexGrid.formatItem.addHandler((s, e) => {
      const filterIcons = flexGrid.hostElement.querySelectorAll('.wj-glyph-filter');

      filterIcons.forEach((iconEl: Element) => {
        const icon = iconEl as HTMLElement;

        icon.style.position = 'absolute'; // 위치를 조정하려면 반드시 필요
        icon.style.top = '30%';
        icon.style.marginLeft = '8px';
      });
      try {
        if (e.col === 0 && e.row === 0) {
          const cb = e.cell.firstChild as HTMLInputElement;
          cb.disabled = true;
        }
        // console.log(cb.firstChild);
      } catch (error) {

      }
    });

    flexGrid.selectionChanged.addHandler((s, e) => {
      const currentRowIndex = s.selection.row;

      // 이전 선택된 행과 동일하면 리턴
      if (this.prevSelectedRowIndex3 === currentRowIndex) return;

      this.prevSelectedRowIndex3 = currentRowIndex;

      if (flexGrid.rows.length > 0) {
        this.event_clickFormGrid();
      }
    });
  }

  public event_initGrid4(flexGrid: WjFlexGrid,) {
    let gridLayout = [];
    gridLayout = [
      { header: '', binding: 'chkSel', width: 40 },
      { header: 'L_MCHN_CD', binding: 'amdNo', width: '*', align: 'center' },
      { header: 'L_MKR_CD', binding: 'companyCd', width: '*', align: 'center', format: 'd4' },
      { header: 'L_MKR_NM', binding: 'companyNm', width: '*', align: 'center' },
      // { header: 'L_MKR_NM', binding: 'companyNm', width: '*', align: 'center' },
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
    // WijmoUtil.setGridHeader(flexGrid);
    this.gridFilter = new wjGridFilter.FlexGridFilter(this.flexGrid4);

    this.gridFilter.filterColumns = this.flexGrid4.columns
      .filter((col) => col.binding !== 'chkSel')
      .map((col) => col.binding);

    this.gridFilter.filterApplied.addHandler(() => {
      this.gridFilter.grid.columns.forEach(col => {
        const colFilter = this.gridFilter.getColumnFilter(col);
        if (colFilter?.valueFilter) {
          colFilter.valueFilter.maxValues = 1000;
        }
      });
    });
    flexGrid.refreshed.addHandler((s, e) => {
      flexGrid.rows.forEach((row: wjcGrid.Row) => {
        if (row._idx < this.maxCompany) {
          row.isReadOnly = true;
        }
      });


      if (this.init) {
        this.flexGrid4.rows.forEach((row: wjcGrid.Row) => {
          if (String(row.dataItem.companyCd).padStart(4, "0") == this.idArray[3]) {
            setTimeout(() => {
              // TODO: 로딩속도에 따른 문제 발생
              this.insrList4.moveCurrentToPosition(row._idx);
            }, 100);
          }
        });
      }
    });
    flexGrid.formatItem.addHandler((s, e) => {
      try {
        if (e.col === 0 && e.row === 0) {
          const cb = e.cell.firstChild as HTMLInputElement;
          cb.disabled = true;
        }
        // console.log(cb.firstChild);
      } catch (error) {

      }
    });

  }

  /**
   * 출고량, 출고단가 입력시 출고금액 자동 설정
   */
  public event_cellEditEnded(editGrid: WjFlexGrid, event: wjcGrid.CellRangeEventArgs) {
    // const newVal = editGrid.getCellData(event.row, event.col, false); // 포맷되지 않은 데이터
    // const formatVal = editGrid.getCellData(event.row, event.col, true);
    if (event.col == 6 || event.col == 7) {
      // var partsQty = editGrid.getCellData(event.row, 4, false);
      // var reprQty = editGrid.getCellData(event.row, 6, false);
      // if (reprQty > partsQty) { // 출고량이 재고량보다 많은지 확인
      //   this.formUtil.modalMessage('warning', 'msg.03595', 'T_WARNfrr');
      //   editGrid.setCellData(event.row, 6, 0);
      // } else {
      //   var sum = editGrid.getCellData(event.row, 6, false) * editGrid.getCellData(event.row, 7, false);
      //   editGrid.setCellData(event.row, 8, sum);
      // }
      var sum = editGrid.getCellData(event.row, 6, false) * editGrid.getCellData(event.row, 7, false);
      editGrid.setCellData(event.row, 8, sum);
    }
  }

  public click_insertEditRow(editList: wjcCore.CollectionView) {
    switch (editList) {
      case this.insrList1:
        this.insrList4 = new wjcCore.CollectionView<any>([]);
        this.insrList3 = new wjcCore.CollectionView<any>([]);
        this.insrList2 = new wjcCore.CollectionView<any>([]);
        break;
      case this.insrList2:
        this.insrList4 = new wjcCore.CollectionView<any>([]);
        this.insrList3 = new wjcCore.CollectionView<any>([]);
        break;
      case this.insrList3:
        this.insrList4 = new wjcCore.CollectionView<any>([]);
        break;
      // case this.insrList4:
      //   this.click_popupCodeDetlPopup(editList);
      //   break;
      default:
        break;
    }
    let addItem;
    addItem = new ComInsrVo();
    editList.beginUpdate();
    editList.addNew(addItem, true);
    editList.endUpdate(); // 변경된 itemList를 그리드에 반영
    // console.log(this.insrList1._srcRaw.length);
    this.isCall = false;
    editList.moveCurrentToFirst();
    this.isCall = true;
    setTimeout(() => editList.moveCurrentToLast(), 50);

    this.flexGrid1.rows.forEach((row: wjcGrid.Row) => {
      // if (row._idx > this.maxAmd - 1) {
      //   row.isReadOnly = false;
      // }
      // row.isReadOnly = true;
    });

  }
  /**
   * 제조사 팝업
   * @param editList 
   */
  public click_popupCodeDetlPopup(editList: wjcCore.CollectionView) {
    const amd = this.flexGrid1.selectedRows[0].dataItem.amdCd;
    const work = this.flexGrid2.selectedRows[0].dataItem.workCd;
    const form = this.flexGrid3.selectedRows[0].dataItem.formCd;

    if (StringUtil.isEmpty(amd) || StringUtil.isEmpty(work) || StringUtil.isEmpty(form)) {
      this.formUtil.modalMessage('warning', '선택 항목중 빈칸이 존재합니다.', 'T_WARNfrr');
      return;
    }
    const initParam = {
      // inputParam: 'COM_0018'
    };
    this.popupRef = this.modalService.show(ComMkrPopupComponent, { class: 'modal-xlg', ignoreBackdropClick: true, initialState: initParam });
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if (this.formUtil.checkClosePopup(this.popupRef)) {
        if (this.popupRef.content.confirm) {
          console.log(this.popupRef.content);
          const outputParam: any = this.popupRef.content.outputParam;
          // cmp.value = outputParam.partsId; // 코드 세팅
          // cmp.valueNm = outputParam.partsNm; // 코드명 세팅
          this.isInsert = false;
          for (let i = editList.items.length - 1; i >= 0; i--) {
            const item: PotPtmtMchnCdVo = editList.items[i];
            if (item.companyCd == outputParam.mkrId) {
              this.isInsert = true;
            }
          }

          if (this.isInsert) {
            this.formUtil.modalMessage('warning', 'msg.03594', 'T_WARNfrr');
          } else {
            let addItem;
            addItem = new PotPtmtMchnCdVo();
            addItem.chkSel = false;
            addItem.amdNo =
              String(amd).padStart(3, "0") + '-' +
              String(work).padStart(2, "0") + '-' +
              String(form).padStart(4, "0") + '-' +
              String(outputParam.mkrId).padStart(4, "0");
            addItem.companyCd = String(outputParam.mkrId).padStart(4, "0");
            addItem.companyNm = outputParam.mkrNm;

            addItem.reprQty = 0;
            addItem.reprAmt = 0;
            editList.beginUpdate();
            editList.addNew(addItem, true);
            editList.endUpdate(); // 변경된 itemList를 그리드에 반영
          }

        }
        subscription.unsubscribe();
      }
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
  /**
   * 동력기 등록
   * @param editList 
   */
  public click_applyAmd(editList: wjcCore.CollectionView) {
    this.init = false;
    var notNull = true;
    if (editList.items.length == 0) {
      this.potPtmtMchnCdService.deleteMchnAmd(this.detlVo.mchnId).subscribe(res => {
        if (res.result === 'success') {
          this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
        }
      });
    } else {
      ArrayUtil.fill(editList.items, 'mchnId', this.detlVo.mchnId);

      (editList.items).forEach(element => {
        if (element.amdNm === undefined || (element.amdNm).replaceAll(' ', '') === '') {
          notNull = false;
        }
      });

      if (notNull) {
        this.potPtmtMchnCdService.inserMchntAmd(editList.items).subscribe(res => {
          if (res.result.resultNm === 'success') {
            this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
            this.selectAmdList('last');
          } else if (res.result.resultNm === 'duplication') {
            const str = this.localeService.translate('L_MCHN_NM_CD') + ': ' + res.result.gsnNm;
            const msg = this.localeService.messageformat('msg.01376', [str]);
            this.formUtil.modalMessage('warning', msg, 'T_WARN');
          }
        });
      } else {
        const msg = this.localeService.messageformat('msg.00265', [this.localeService.translate('L_MCHN_NM_CD')]);
        this.formUtil.modalMessage('warning', msg, 'T_WARN');
      }
    }
  }

  public click_applyWork(editList: wjcCore.CollectionView) {
    this.init = false;
    var notNull = true;
    const amd = this.flexGrid1.selectedRows[0].dataItem.amdCd;
    if (editList.items.length == 0) {
      this.potPtmtMchnCdService.deleteMchnWork(amd).subscribe(res => {
        if (res.result === 'success') {
          this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
        }
      });
    } else {
      ArrayUtil.fill(editList.items, 'amdCd', amd);

      (editList.items).forEach(element => {
        if (element.workNm === undefined || (element.workNm).replaceAll(' ', '') === '') {
          notNull = false;
        }
      });

      if (notNull) {
        this.potPtmtMchnCdService.inserMchntWork(editList.items).subscribe(res => {
          if (res.result.resultNm === 'success') {
            this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
            this.selectWorkList('last');
          } else if (res.result.resultNm === 'duplication') {
            const str = this.localeService.translate('L_MCHN_JOB') + ': ' + res.result.gsnNm;
            const msg = this.localeService.messageformat('msg.01376', [str]);
            this.formUtil.modalMessage('warning', msg, 'T_WARN');
          }
        });
      } else {
        const msg = this.localeService.messageformat('msg.00265', [this.localeService.translate('L_MCHN_JOB')]);
        this.formUtil.modalMessage('warning', msg, 'T_WARN');
      }

    }
  }

  public click_applyForm(editList: wjcCore.CollectionView) {
    this.init = false;
    var notNull = true;
    const amd = this.flexGrid1.selectedRows[0].dataItem.amdCd;
    const work = this.flexGrid2.selectedRows[0].dataItem.workCd;

    if (StringUtil.isEmpty(amd) || StringUtil.isEmpty(work)) {
      this.formUtil.modalMessage('warning', '동력기, 작업기 선택값이 올바르지 않습니다.', 'T_WARNfrr');
      return;
    }

    console.log(amd, work);
    if (editList.items.length == 0) {
      this.potPtmtMchnCdService.deleteMchnForm([amd, work]).subscribe(res => {
        if (res.result === 'success') {
          this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
        }
      });
    } else {
      // TODO: null 처리
      ArrayUtil.fill(editList.items, 'amdCd', amd);
      ArrayUtil.fill(editList.items, 'workCd', work);

      (editList.items).forEach(element => {
        if (element.formNm === undefined || (element.formNm).replaceAll(' ', '') === '') {
          notNull = false;
        }
        if (element.amdType === undefined || (element.amdType).replaceAll(' ', '') === '') {
          element.amdType = '';
        }
      });

      if (notNull) {
        this.potPtmtMchnCdService.inserMchntForm(editList.items).subscribe(res => {
          if (res.result.resultNm === 'success') {
            this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
            this.selectFormList('last');
          } else if (res.result.resultNm === 'duplication') {
            const str = this.localeService.translate('L_FRM') + ' / ' + this.localeService.translate('L_STSZ') + ': ' + res.result.gsnNm;
            const msg = this.localeService.messageformat('msg.01376', [str]);
            this.formUtil.modalMessage('warning', msg, 'T_WARN');
          }
        });
      } else {
        const msg = this.localeService.messageformat('msg.00265', [this.localeService.translate('L_FRM')]);
        this.formUtil.modalMessage('warning', msg, 'T_WARN');
      }
    }
  }

  public click_applyCompany(editList: wjcCore.CollectionView) {
    this.init = false;
    const amdCd = this.flexGrid1.selectedRows[0].dataItem.amdCd;
    const amdNm = this.flexGrid1.selectedRows[0].dataItem.amdNm;
    const workCd = this.flexGrid2.selectedRows[0].dataItem.workCd;
    const workNm = this.flexGrid2.selectedRows[0].dataItem.workNm;
    const formCd = this.flexGrid3.selectedRows[0].dataItem.formCd;
    const formNm = this.flexGrid3.selectedRows[0].dataItem.formNm;
    const amdType = this.flexGrid3.selectedRows[0].dataItem.amdType;
    if (editList.items.length == 0) {
      this.potPtmtMchnCdService.deleteMachineCd([amdCd, workCd, formCd]).subscribe(res => {
        if (res.result === 'success') {
          this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
        }
      });
    } else {
      ArrayUtil.fill(editList.items, 'amdCd', amdCd);
      ArrayUtil.fill(editList.items, 'amdNm', amdNm);
      ArrayUtil.fill(editList.items, 'workCd', workCd);
      ArrayUtil.fill(editList.items, 'workNm', workNm);
      ArrayUtil.fill(editList.items, 'formCd', formCd);
      ArrayUtil.fill(editList.items, 'formNm', formNm);
      ArrayUtil.fill(editList.items, 'amdType', amdType);
      this.potPtmtMchnCdService.insertMachineCd(editList.items).subscribe(res => {
        if (res.result.resultNm === 'success') {
          this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
          // this.selectFormList('last');
        } else if (res.result.resultNm === 'duplication') {
          const str = this.localeService.translate('L_MCHN_CD') + ': ' + res.result.gsnNm;
          const msg = this.localeService.messageformat('msg.01376', [str]);
          this.formUtil.modalMessage('warning', msg, 'T_WARN');
        }
      });
    }
  }



  /**
   * 동력기 그리드 선택
   */
  public event_clickAmdGrid() {
    // const ht: wjcGrid.HitTestInfo = this.flexGrid1.hitTest(e);
    //console.log('ht='+ht);
    // console.log('wjcGrid.CellType[ht.cellType]=' + wjcGrid.CellType[ht.cellType]);
    // if (wjcGrid.CellType.Cell === ht.cellType) {

    // console.log(this.insrList1.currentItem.amdCd);
    if (this.insrList1 == null) {
      this.insrList2 = new wjcCore.CollectionView<any>([]);
      this.insrList3 = new wjcCore.CollectionView<any>([]);
      this.insrList4 = new wjcCore.CollectionView<any>([]);
      return;
    }
    if (this.insrList1.currentItem == null) {
      this.insrList2 = new wjcCore.CollectionView<any>([]);
      this.insrList3 = new wjcCore.CollectionView<any>([]);
      this.insrList4 = new wjcCore.CollectionView<any>([]);
      return;
    }
    if (this.insrList1.currentItem.amdCd != null) {
      this.workVo = ObjectUtil.copy(this.insrList1.currentItem);

      this.formVo = ObjectUtil.copy(this.insrList1.currentItem);
      this.formVo.workCd = '0';

      this.mchnCdVo = ObjectUtil.copy(this.insrList1.currentItem);
      this.mchnCdVo.workCd = '0';
      this.mchnCdVo.formCd = '1';

      this.selectWorkList('first');
      this.selectFormList('first');
      this.selectMchnCdList('first');
    } else {
      this.insrList4 = new wjcCore.CollectionView<any>([]);
      this.insrList3 = new wjcCore.CollectionView<any>([]);
      this.insrList2 = new wjcCore.CollectionView<any>([]);
    }
    // }
  }

  /**
   * 작업기 그리드 선택
   * @param e 
   */
  public event_clickWorkGrid() {

    // console.log(this.insrList2.currentItem.workCd);
    try {
      if (this.insrList2 == null) {
        this.insrList3 = new wjcCore.CollectionView<any>([]);
        this.insrList4 = new wjcCore.CollectionView<any>([]);
        return;
      }
      if (this.insrList2.currentItem == null) {
        this.insrList3 = new wjcCore.CollectionView<any>([]);
        this.insrList4 = new wjcCore.CollectionView<any>([]);
        return;
      }
      if (this.insrList2.currentItem.workCd != null) {

        this.formVo = ObjectUtil.copy(this.insrList2.currentItem);
        this.mchnCdVo = ObjectUtil.copy(this.insrList2.currentItem);
        this.mchnCdVo.formCd = '1';

        this.selectFormList('first');
        this.selectMchnCdList('first');
      } else {
        this.insrList3 = new wjcCore.CollectionView<any>([]);
        this.insrList4 = new wjcCore.CollectionView<any>([]);
      }
    } catch (error) {
      this.insrList4 = new wjcCore.CollectionView<any>([]);
      this.insrList3 = new wjcCore.CollectionView<any>([]);
    }
  }

  /**
   * 형식 그리드 선택
   * @param e 
   */
  public event_clickFormGrid() {
    // console.log(this.insrList3.currentItem);
    try {
      console.log(this.insrList3);
      if (this.insrList3 == null) {
        this.insrList4 = new wjcCore.CollectionView<any>([]);
        return;
      }
      if (this.insrList3.currentItem == null) {
        this.insrList4 = new wjcCore.CollectionView<any>([]);
        return;
      }
      if (this.insrList3.currentItem.formCd != null) {
        this.mchnCdVo = ObjectUtil.copy(this.insrList1.currentItem);
        this.mchnCdVo = ObjectUtil.copy(this.insrList2.currentItem);
        this.mchnCdVo = ObjectUtil.copy(this.insrList3.currentItem);

        this.selectMchnCdList('first');
      } else {
        this.insrList4 = new wjcCore.CollectionView<any>([]);
      }
    } catch (error) {
      this.insrList4 = new wjcCore.CollectionView<any>([]);
    }
  }






}