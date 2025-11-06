import { ChangeDetectorRef, Component, ElementRef, Injectable, OnInit, ViewChild } from '@angular/core';
import { Router, ActivatedRoute, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { ArrayUtil, CmmBase, CmmCodeService, CmmFileBaseComponent, CmmFileMultiUploadComponent, CmmFileService, CmmImagePopupComponent, CmmLocaleService, CmmModalSelectComponent, CmmPagingComponent, CmmWjFlexGridComponent, ColumnProvider, FileVo, FormUtil, ObjectUtil, PageHeaderVo, PaginationInfoVo, PipeUtil, StringUtil, WijmoUtil } from 'cmm-lib';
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
import { PotPtmtMchnCdGrp1Vo } from '../model/pot-ptmt-mchn-code-group1-vo';
import { PotPtmtMchnCdGrp2Vo } from '../model/pot-ptmt-mchn-code-group2-vo';
import * as wjGridFilter from "@grapecity/wijmo.grid.filter";
import { PotPtmtGrpMchnCdVo } from '../model/pot-ptmt-group-mchn-cd-vo';
import { PotPtmtGrpVo } from '../model/pot-ptmt-group-vo';
import { PotMchnMasterPopupComponent } from '../pot-mchn-master-popup/pot-mchn-master-popup.component';

@Injectable()
export class GrpMchnMgrDResolveService {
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
  selector: 'grp-mchn-mgr-d',
  templateUrl: './grp-mchn-mgr-d.component.html',
  styleUrls: ['./grp-mchn-mgr-d.component.css']
})
export class GrpMchnMgrDComponent extends CmmBase implements OnInit {
  id: string;
  idArray: String[];
  public detlVo: PotPtmtMchnVo = new PotPtmtMchnVo();
  public groupVo: PotPtmtGrpVo = new PotPtmtGrpVo();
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
  // public mchnCdVo: PotPtmtMchnCdVo = new PotPtmtMchnCdVo();
  public GrpmchnCdVo: PotPtmtGrpMchnCdVo = new PotPtmtGrpMchnCdVo();
  public group1Vo: PotPtmtMchnCdGrp1Vo = new PotPtmtMchnCdGrp1Vo();
  public group2Vo: PotPtmtMchnCdGrp2Vo = new PotPtmtMchnCdGrp2Vo();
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
  public insrList4: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public wijmoDateinputComponent = WijmoDateinputComponent;

  @ViewChild('flexGrid1') private flexGrid1: CmmWjFlexGridComponent;
  @ViewChild('flexGrid2') private flexGrid2: CmmWjFlexGridComponent;
  @ViewChild('flexGrid4') private flexGrid4: CmmWjFlexGridComponent;
  @ViewChild('fileUploader') uploader: CmmFileMultiUploadComponent;
  @ViewChild("paging") private paging: CmmPagingComponent;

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
      this.selectFstGrpList('first');

      this.id = params['id'];
      this.detlForm = this.formUtil.getFormGroup(this.detlVo, this.detlVo.inputValid);
      if (this.id === '_new') {
        this.init = false;
        this.pageHeader.title = 'T_NEW_MCHN_CD';
      } else {
        this.pageHeader.title = '그룹별 농기계 추가';

        this.id = params['id'];
        // this.idArray = this.id.split('-');
        console.log(this.idArray);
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
          this.groupVo.groupSndNm = outputParam.groupSndNm;
          this.groupVo.groupFstNm = outputParam.groupFstNm;
          this.groupVo.groupNm = outputParam.groupNm;
          this.groupVo.groupFstType = outputParam.groupFstType;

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
   * group1 목록 조회
   */
  public selectFstGrpList(type: String) {
    this.potPtmtMchnCdService.selectMchnFstGrpCdList(this.group1Vo).subscribe(res => {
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
   * group2 목록 조회
   */
  public selectSndGrpList(type: String) {
    if (this.isCall) {
      this.potPtmtMchnCdService.selectMchnSndGrpCdList(this.group2Vo).subscribe(res => {
        this.maxWork = res.resultList.length;
        this.insrList2 = new wjcCore.CollectionView(ArrayUtil.fill(res.resultList, 'chkSel', false)); // 조회결과 Grid세팅
        console.log('res=' + res);
        if (type === 'last') {
          setTimeout(() => this.insrList2.moveCurrentToLast(), 50);
        }
        this.event_clickWorkGrid()
      });
    }
  }


  /**
   * 농기계마스터 목록 조회
   */
  public selectMchnCdList(type: String) {
    if (this.isCall) {
      this.potPtmtMchnCdService.selectGrpMchnCdList(this.GrpmchnCdVo).subscribe(res => {
        this.maxCompany = res.resultList.length;
        this.insrList4 = new wjcCore.CollectionView(ArrayUtil.fill(res.resultList, 'chkSel', false)); // 조회결과 Grid세팅
        console.log("99", this.insrList4)
        console.debug('res=' + res);
        if (type === 'last') {
          setTimeout(() => this.insrList4.moveCurrentToLast(), 50);
        }
        this.paging.pagingInfo.totalRecordCount = res.resultList.length;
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
      { header: 'L_CD', binding: 'groupFstCd', width: '*', align: 'center', format: 'd3', isReadOnly: true },
      { header: 'L_MCHN_NM_CD', binding: 'groupFstNm', width: '2*', align: 'center' },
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
    });


    flexGrid.refreshed.addHandler((s, e) => {
      flexGrid.rows.forEach((row: wjcGrid.Row) => {
        if (row._idx < this.maxAmd) {
          row.isReadOnly = true;
        }
      });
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
      { header: 'L_CD', binding: 'groupSndCd', width: '*', align: 'center', format: 'd2', isReadOnly: true },
      { header: 'L_MCHN_JOB', binding: 'groupSndNm', width: '2*', align: 'center' },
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
    });



    flexGrid.refreshed.addHandler((s, e) => {
      flexGrid.rows.forEach((row: wjcGrid.Row) => {
        if (row._idx < this.maxWork) {
          row.isReadOnly = true;
        }
      });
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

  public event_initGrid4(flexGrid: WjFlexGrid,) {
    let gridLayout = [];
    gridLayout = [
      { header: '', binding: 'chkSel', width: 40 },
      { header: '그룹1', binding: 'groupFstNm', width: '*', align: 'center', isReadOnly: true },
      { header: '그룹2', binding: 'groupSndNm', width: '*', align: 'center', isReadOnly: true },
      { header: '농기계코드', binding: 'mchnId', width: '*', align: 'center', isReadOnly: true },
      { header: '농기계명', binding: 'mchnDtlNm', width: '*', align: 'center', isReadOnly: true },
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

  public click_insertEditRow(editList: wjcCore.CollectionView) {
    switch (editList) {
      case this.insrList1:
        this.insrList2 = new wjcCore.CollectionView<any>([]);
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
   * @param editList 
   */
  public click_popupCodeDetlPopup(editList: wjcCore.CollectionView) {
    const groupCd1 = this.flexGrid1.selectedRows[0].dataItem.groupFstCd;
    const groupCd2 = this.flexGrid2.selectedRows[0].dataItem.groupSndCd;
    const groupNm1 = this.flexGrid1.selectedRows[0].dataItem.groupFstNm;
    const groupNm2 = this.flexGrid2.selectedRows[0].dataItem.groupSndNm;

    if (StringUtil.isEmpty(groupCd1) || StringUtil.isEmpty(groupCd2)) {
      this.formUtil.modalMessage('warning', '선택 항목중 빈칸이 존재합니다.', 'T_WARNfrr');
      return;
    }
    const initParam = {
      items: editList.items
      // inputParam: 'COM_0018'
    };
    this.popupRef = this.modalService.show(PotMchnMasterPopupComponent, { class: 'modal-xlg', ignoreBackdropClick: true, initialState: initParam });
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if (this.formUtil.checkClosePopup(this.popupRef)) {
        if (this.popupRef.content.confirm) {
          const outputParam: any = this.popupRef.content.outputParam;

          if (outputParam.itemArray.length > 0) {
            for (let index = 0; index < outputParam.itemArray.length; index++) {
              this.isInsert = false;
              for (let i = editList.items.length - 1; i >= 0; i--) {
                const item: PotPtmtGrpMchnCdVo = editList.items[i];
                if (item.mchnId == outputParam.itemArray[index].mchnId) {
                  this.isInsert = true;
                }
              }

              if (this.isInsert) {
                // this.formUtil.modalMessage('warning', 'msg.03594', 'T_WARNfrr');
              } else {
                let addItem;
                addItem = new PotPtmtGrpMchnCdVo();
                addItem.chkSel = false;
                console.log(outputParam.mchnId)
                addItem.groupFstCd = groupCd1
                addItem.groupSndCd = groupCd2
                addItem.groupFstNm = groupNm1
                addItem.groupSndNm = groupNm2
                addItem.mchnId = outputParam.itemArray[index].mchnId
                addItem.mchnDtlNm = outputParam.itemArray[index].mchnDtlNm;

                addItem.reprQty = 0;
                addItem.reprAmt = 0;
                editList.beginUpdate();
                editList.addNew(addItem, true);
                editList.endUpdate(); // 변경된 itemList를 그리드에 반영
              }
            }
          }
        }
        subscription.unsubscribe();
        this.paging.pagingInfo.totalRecordCount = editList.items.length;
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
    this.paging.pagingInfo.totalRecordCount = editList.items.length;
  }
  /**
   * group1 등록
   * @param editList 
   */
  public click_applyGroup1(editList: wjcCore.CollectionView) {
    console.log("grid", editList.items)
    this.init = false;
    var notNull = true;
    if (editList.items.length == 0) {
      this.potPtmtMchnCdService.deleteMchnAFstGrp(this.detlVo.mchnId).subscribe(res => {
        if (res.result === 'success') {
          this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
        }
      });
    } else {
      ArrayUtil.fill(editList.items, 'mchnId', this.detlVo.mchnId);

      (editList.items).forEach(element => {
        if (element.groupFstNm === undefined || (element.groupFstNm).replaceAll(' ', '') === '') {
          notNull = false;
        }
      });

      if (notNull) {
        this.potPtmtMchnCdService.inserMchntFstGrp(editList.items).subscribe(res => {
          if (res.result.resultNm === 'success') {
            this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
            this.selectFstGrpList('last');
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

  public click_applyGroup2(editList: wjcCore.CollectionView) {
    this.init = false;
    var notNull = true;
    const group1 = this.flexGrid1.selectedRows[0].dataItem.groupFstCd;
    if (editList.items.length == 0) {
      this.potPtmtMchnCdService.deleteMchnSndGrp(group1).subscribe(res => {
        if (res.result === 'success') {
          this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
        }
      });
    } else {
      ArrayUtil.fill(editList.items, 'groupFstCd', group1);

      (editList.items).forEach(element => {
        if (element.groupSndNm === undefined || (element.groupSndNm).replaceAll(' ', '') === '') {
          notNull = false;
        }
      });

      if (notNull) {
        this.potPtmtMchnCdService.inserMchntSndGrp(editList.items).subscribe(res => {
          if (res.result.resultNm === 'success') {
            this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
            this.selectSndGrpList('last');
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

  public click_applyCompany(editList: wjcCore.CollectionView) {
    console.log("확인", editList.items)
    this.init = false;
    var notNull = true;
    this.init = false;
    const groupFstNm = this.flexGrid1.selectedRows[0].dataItem.groupFstNm;
    const groupFstCd = this.flexGrid1.selectedRows[0].dataItem.groupFstCd;
    const groupSndNm = this.flexGrid2.selectedRows[0].dataItem.groupSndNm;
    const groupSndCd = this.flexGrid2.selectedRows[0].dataItem.groupSndCd;

    if (editList.items.length === 0) {
    } else {
      ArrayUtil.fill(editList.items, 'groupFstNm', groupFstNm);
      ArrayUtil.fill(editList.items, 'groupSndNm', groupSndNm);
      ArrayUtil.fill(editList.items, 'groupFstCd', groupFstCd);
      ArrayUtil.fill(editList.items, 'groupSndCd', groupSndCd);

      if (notNull) {
        this.potPtmtMchnCdService.updateGrpMachineCd(editList.items).subscribe(res => {
          if (res.result.resultNm === 'success') {
            this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
            this.selectMchnCdList('last');
          } else if (res.result.resultNm === 'duplication') {
            const str = this.localeService.translate('L_MCHN_CD') + ': ' + res.result.gsnNm;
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



  /**
   * 동력기 그리드 선택
   */
  public event_clickAmdGrid() {
    if (this.insrList1 == null) {
      this.insrList2 = new wjcCore.CollectionView<any>([]);
      this.insrList4 = new wjcCore.CollectionView<any>([]);
      return;
    }
    if (this.insrList1.currentItem == null) {
      this.insrList2 = new wjcCore.CollectionView<any>([]);
      this.insrList4 = new wjcCore.CollectionView<any>([]);
      return;
    } 
    if (this.insrList1.currentItem.groupFstCd != null) {
      this.group2Vo = ObjectUtil.copy(this.insrList1.currentItem);
      this.group2Vo.groupSndCd = '0';

      this.selectSndGrpList('first');
    } else {
      this.insrList4 = new wjcCore.CollectionView<any>([]);
      this.insrList2 = new wjcCore.CollectionView<any>([]);
    }
    // }
  }

  /**
   * 작업기 그리드 선택
   * @param e 
   */
  public event_clickWorkGrid() {
    try {
      if (this.insrList2 == null) {
        this.insrList4 = new wjcCore.CollectionView<any>([]);
        return;
      }
      if (this.insrList2.currentItem == null) {
        this.insrList4 = new wjcCore.CollectionView<any>([]);
        return;
      }
      if (this.insrList2.currentItem.groupSndCd != null) {

        this.GrpmchnCdVo = ObjectUtil.copy(this.insrList2.currentItem);
        this.GrpmchnCdVo.groupFstNm = this.insrList1.currentItem.groupFstNm;


        this.selectMchnCdList('first');
      } else {
        this.insrList4 = new wjcCore.CollectionView<any>([]);
      }
    } catch (error) {
      this.insrList4 = new wjcCore.CollectionView<any>([]);
    }
  }


}