import { Component, Injectable, OnInit, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';

import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';
import * as wjcNav from '@grapecity/wijmo.nav';

import { ObjectUtil } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { WijmoUtil } from 'cmm-lib';
import { ArrayUtil } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { CmmPagingComponent } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { PageHeaderVo } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { ItemInf } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { CmmShareService } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';

import { PotSysScrnVo } from '../model/pot-sys-scrn-vo';
import { PotRoleScrnCnctService } from '../service/pot-role-scrn-cnct.service';
import { PotSysScrnService } from '../service/pot-sys-scrn.service';
import { PotRoleScrnCnctVo } from '../model/pot-role-scrn-cnct-vo';
import { PotUserRoleVo } from '../model/pot-user-role-vo';

@Injectable()
export class PotPtmt0204005ResolveService {
  constructor(
    private comCodeService: CmmCodeService
  ) { }
  /*
  COM_0022: 업무분류코드
  COM_0033: 응용분류코드
  */
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return this.comCodeService.setCodeList('COM_0016,COM_0033,COM_0022');
  }
}

/**
 * 역할화면연결 관리
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'pot-ptmt0204005',
  templateUrl: './pot-ptmt0204005.component.html',
  styleUrls: ['./pot-ptmt0204005.component.css']
})
export class PotPtmt0204005Component extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;

  public searchVo: PotSysScrnVo = new PotSysScrnVo();
  public searchForm: FormGroup;

  public treeSource = [];
  public gridList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public scrnList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  public searchBsopClsfCd: Array<ItemInf>;
  public isRegist = true;
  public gridHeight = 11;

  @ViewChild('paging') private paging: CmmPagingComponent;
  @ViewChild('treeView') private treeView: wjcNav.TreeView;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmCodeService: CmmCodeService,
    private cmmShareService: CmmShareService,
    private potSysScrnService: PotSysScrnService,
    private potRoleScrnCnctService: PotRoleScrnCnctService,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.pageHeader.title = 'T_ROLE_SCRN_CNCT';
    this.pageHeader.scrnId = this.scrnId;

    this.searchForm = this.formUtil.getFormGroup(this.searchVo, this.searchVo.searchValid);
    
    // resize gridHeight
    this.gridHeight = this.gridRowCnt(400);
    this.cmmShareService.cmmWinSize.subscribe((winSize: any)=>{
      this.gridHeight = this.gridRowCnt(400);
    });
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_Reset();
    });
  }

  /**
   * 조회영역 초기화
   */
  public click_Reset(){
    this.searchVo = new PotSysScrnVo();
    this.searchVo.appClsfCd = 'AMR';

    this.gridList = new wjcCore.CollectionView<any>([]);
    this.scrnList = new wjcCore.CollectionView<any>([]);

    this.paging.pageSize = 100;
    this.paging.init();
    this.formUtil.pagingToVo(this.searchVo, this.paging.pagingInfo);

    this.click_Search();
  }

  /**
   * 역할 목록 트리조회
   */
  public initTree(){
    const searchVo: PotUserRoleVo = new PotUserRoleVo();
    searchVo.appClsfCd = this.searchVo.appClsfCd;
    this.potRoleScrnCnctService.selectUserRoleTreeList(searchVo).subscribe(res => {
      this.treeSource = this.potRoleScrnCnctService.createRoleTree(res.resultList, this.searchVo.appClsfCd);
    });
  }

  /**
   * Tree data의 로딩이 끝난 후 초기화작업
   */
  public event_initTreeView(treeView: wjcNav.TreeView){
    treeView.collapseToLevel(1);
  }

  /**
   * 화면목록 그리드 초기화
   */
  public event_initGrid(flexGrid: WjFlexGrid){
    const gridLayout = [
      {header: '',               binding: 'chkSel',     width: 40},
      {header: 'L_SCRN_ID',      binding: 'scrnId',     width: '*', align: 'center', isReadOnly: true}, // 화면ID
      {header: 'L_APP_CLSF_CD',  binding: 'appClsfCd',  width: '*', align: 'left', isReadOnly: true, dataMap: WijmoUtil.buildDataMap('COM_0033')}, // 응용분류코드
      {header: 'L_BSOP_CLSF_CD', binding: 'bsopClsfCd', width: '*', align: 'left', isReadOnly: true, dataMap: WijmoUtil.buildDataMap('COM_0022')}, // 업무분류코드
      {header: 'L_SCRN_NM',      binding: 'scrnNm',     width: '2*',align: 'left', isReadOnly: true} // 화면명
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
    WijmoUtil.setTooltip(flexGrid, [1, 4]);
    flexGrid.itemFormatter = this.flexGrid_itemFormatter.bind(this);
  }
  private flexGrid_itemFormatter(p: wjcGrid.GridPanel, r: number, c: number, cell: HTMLElement) {
    if(p.cellType === wjcGrid.CellType.Cell){ // regular cells
      const cellValue = p.getCellData(r, c, false);
      const binding = p.columns[c].binding;
      switch (binding){
        case 'scrnNm' :
          cell.textContent = this.localeService.translate(cellValue);
          break;
        default :
          break;
      }
    }
  }

  /**
   * 등록화면 그리드 초기화
   */
  public event_scrn_initGrid(scrnGrid: WjFlexGrid){
    const gridLayout = [
      {header: '',              binding: 'chkSel',    width: 40},
      {header: 'L_SCRN_ID',     binding: 'scrnId',    width: '*', align: 'center', isReadOnly: true}, // 화면ID
      {header: 'L_APP_CLSF_CD', binding: 'appClsfCd', width: '*', align: 'left', isReadOnly: true, dataMap: WijmoUtil.buildDataMap('COM_0033')}, // 응용분류코드
      {header: 'L_BSOP_CLSF_CD',binding: 'bsopClsfCd',width: '*', align: 'left', isReadOnly: true, dataMap: WijmoUtil.buildDataMap('COM_0022')}, // 업무분류코드
      {header: 'L_SCRN_NM',     binding: 'scrnNm',    width: '3*',align: 'left', isReadOnly: true} // 화면명
    ];
    const grid = new ColumnProvider(scrnGrid, gridLayout);
    scrnGrid.itemFormatter = this.flexGrid_itemFormatter.bind(this);
  }

  /**
   * 목록 조회
   */
  public click_Search(){
    const validResult = this.formUtil.formValidMessage(this.searchForm, this.searchVo);
    if(validResult === 'true'){ 
      this.initTree();
      this.potSysScrnService_selectSysScrnList(0);
    }else{
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * 시스템화면 목록 조회
   */
  public potSysScrnService_selectSysScrnList(pageIndex: number){
    this.searchVo.pageIndex = pageIndex;
    this.potSysScrnService.selectSysScrnList(this.searchVo).subscribe(res => {
       if(ArrayUtil.isNotEmpty(res.resultList)) {
        const resultList: Array<any> = ArrayUtil.fill(res.resultList, 'chkSel', false);
        this.gridList = new wjcCore.CollectionView(resultList);
        this.paging.pagingInfo = res.paginationInfo;
      }else{
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.gridList = new wjcCore.CollectionView<any>([]);
        this.paging.pageSize = 100;
        this.paging.init();
      }
      this.gridList.currentPosition = -1;
      this.scrnList = new wjcCore.CollectionView<any>([]);
      this.treeView.selectedItem = null;
    });
  }

  /**
   * PagingInfo Change Event
   */
  public event_changedPagingInfo(pagingInfo: PaginationInfoVo){
    this.formUtil.pagingToVo(this.searchVo, pagingInfo);
    if(pagingInfo.totalRecordCount > 0){ 
      this.potSysScrnService_selectSysScrnList(this.searchVo.pageIndex);
    }
  }

  /**
   * Tree click
   */
  public navTo(){
    this.potRoleScrnCnctService_selectRoleScrnList();
  }

  /**
   * 역할별 화면 목록조회
   */
  public potRoleScrnCnctService_selectRoleScrnList(){
    const selectedItem = this.treeView.selectedItem;
    if(!selectedItem.roleId){
      return;
    }
    const searchVo: PotRoleScrnCnctVo = new PotRoleScrnCnctVo();
    searchVo.roleId = selectedItem.roleId;
    searchVo.appClsfCd = selectedItem.appClsfCd;
    searchVo.bsopClsfCd = selectedItem.bsopClsfCd;
    this.potRoleScrnCnctService.selectRoleScrnList(searchVo).subscribe(res => {
       if(ArrayUtil.isNotEmpty(res.resultList)) {
        const resultList: Array<PotRoleScrnCnctVo> = ArrayUtil.fill(res.resultList, 'chkSel', false);
        this.gridList.beginUpdate();
        this.gridList.items.map(item => item.chkSel = false);
        resultList.forEach(item => {
          const scrnVo = this.gridList.items.find(scrnItem => scrnItem.scrnId === item.scrnId);
          if(scrnVo){
            scrnVo.chkSel = true;
          }
        });
        this.gridList.endUpdate();

        this.scrnList = new wjcCore.CollectionView(resultList);
      }else{
        this.gridList.beginUpdate();
        this.gridList.items.map(item => item.chkSel = false);
        this.gridList.endUpdate();
        this.scrnList = new wjcCore.CollectionView<any>([]);
      }
      this.scrnList.currentPosition = -1;
    });
  }

  /**
   * Tab 선택시 이벤트
   */
  public event_selectTab(tabIndex: number, event: any){
    if(!event.hasOwnProperty('tabset')){
      return;
    }

    if(tabIndex === 0) {
      this.isRegist = true;
    } else if(tabIndex === 1) {
      this.isRegist = false;
    }

    if(ObjectUtil.isEmpty(this.treeView.selectedItem)) {
      this.scrnList = new wjcCore.CollectionView<any>([]);
    }
  }

  /**
   * 등록 버튼 click
   */
  public click_Regist(){
    const chkItems = this.gridList.items.filter(item => item.chkSel);
    if(ArrayUtil.isEmpty(chkItems)) {
      this.formUtil.modalMessage('warning', 'msg.00231', 'T_WARN'); // 선택된 자료가 없습니다.
      return;
    }
    const regItems: Array<PotRoleScrnCnctVo> = [];
    chkItems.forEach(item => {
      const regItem = new PotRoleScrnCnctVo();
      regItem.roleId = this.treeView.selectedItem.roleId;
      regItem.scrnId = item.scrnId;
      regItems.push(regItem);
    });
    this.potRoleScrnCnctService.insertRoleScrnCnct(regItems).subscribe(res => {
      this.formUtil.toastrMessage('info', 'msg.00084', 'T_INFO');
      this.potRoleScrnCnctService_selectRoleScrnList();
    });
  }

  /**
   * 삭제 버튼 click
   */
  public click_Delete(){
    const delItems = this.scrnList.items.filter(item => item.chkSel);
    if(ArrayUtil.isEmpty(delItems)) {
      this.formUtil.modalMessage('warning', 'msg.00231', 'T_WARN'); // 선택된 자료가 없습니다.
      return;
    }
    this.formUtil.confirmMessage((confirmResult)=>{
      if(confirmResult){
        this.potRoleScrnCnctService.deleteRoleScrnCnct(delItems).subscribe(res => {
          this.formUtil.modalMessage('info', 'msg.00086', 'T_INFO');
          this.potRoleScrnCnctService_selectRoleScrnList();
        });
      }
    }, 'msg.00004', 'L_CFRM');
  }

  public gridRowCnt(minusHeight: number): number{
    let gridHeight = Math.ceil((window.innerHeight - minusHeight) / 26);
    if(gridHeight < 11){
      gridHeight = 11;
    }
    return gridHeight;
  }
}
