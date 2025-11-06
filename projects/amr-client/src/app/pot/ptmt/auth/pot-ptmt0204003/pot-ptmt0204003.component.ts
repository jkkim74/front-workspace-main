import { Component, Injectable, OnInit, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';

import * as wjcNav from '@grapecity/wijmo.nav'; // tree view
import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';

import { ArrayUtil } from 'cmm-lib';
import { StringUtil } from 'cmm-lib';
import { WijmoUtil } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { PageHeaderVo } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { CmmPagingComponent } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';

import { PotSysScrnVo } from '../model/pot-sys-scrn-vo';
import { PotSysMenuVo } from '../model/pot-sys-menu-vo';
import { PotMenuScrnCnctVo } from '../model/pot-menu-scrn-cnct-vo';
import { PotMenuScrnCnctService } from '../service/pot-menu-scrn-cnct.service';
import { PotSysScrnService } from '../service/pot-sys-scrn.service';

@Injectable()
export class PotPtmt0204003ResolveService {
  constructor(
    private comCodeService: CmmCodeService
  ) { }
  // COM_0022: 업무분류코드
  // COM_0032: 화면등급코드
  // COM_0033: 응용분류코드
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return this.comCodeService.setCodeList('COM_0022, COM_0032, COM_0033');
  }
}

/**
 * 메뉴화면연결 관리
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'pot-ptmt0204003',
  templateUrl: './pot-ptmt0204003.component.html',
  styleUrls: ['./pot-ptmt0204003.component.css']
})
export class PotPtmt0204003Component extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;

  public searchMenuVo: PotSysMenuVo = new PotSysMenuVo();
  public searchMenuForm: FormGroup;

  public searchScrnVo: PotSysScrnVo = new PotSysScrnVo();
  public searchScrnForm: FormGroup;

  public detlVo: PotMenuScrnCnctVo = new PotMenuScrnCnctVo();
  public detlForm: FormGroup;

  public treeSource = [];
  public gridList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  public isRegist = false;
  public isDelete = false;

  @ViewChild('treeView') private treeView: wjcNav.TreeView;
  @ViewChild('paging') private paging: CmmPagingComponent;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private potSysScrnService: PotSysScrnService,
    private potMenuScrnCnctService: PotMenuScrnCnctService,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.pageHeader.title = 'T_MENU_SCRN_CNCT';
    this.pageHeader.scrnId = this.scrnId;

    this.searchMenuForm = this.formUtil.getFormGroup(this.searchMenuVo, this.searchMenuVo.searchMenuValid);
    this.searchScrnForm = this.formUtil.getFormGroup(this.searchScrnVo);
    this.detlForm = this.formUtil.getFormGroup(this.detlVo, this.detlVo.inputValid);
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_ResetMenu();
      this.click_ResetScrn();
    });
  }

  /**
   * 메뉴영역 초기화
   */
  public click_ResetMenu(){
    this.searchMenuVo = new PotSysMenuVo();
    this.searchMenuVo.appClsfCd = 'OGA';

    this.treeSource = [];
    this.detlVo = new PotMenuScrnCnctVo();
    this.isRegist = false;
    this.isDelete = false;
  }

  /**
   * 화면영역 초기화
   */
   public click_ResetScrn(){
    this.searchScrnVo = new PotSysScrnVo();

    this.gridList = new wjcCore.CollectionView();
    this.paging.init();

    this.isRegist = false;
    this.isDelete = false;
  }

  /**
   * 그리드 초기화
   */
  public event_initGrid(flexGrid: WjFlexGrid){
    const gridLayout = [
      {header: 'L_SCRN_ID', binding: 'scrnId',   width: '*', align: 'center'},// 화면ID
      {header: 'L_SCRN_NM', binding: 'scrnNm',width: '2*',align: 'left'}   // 화면명
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
    WijmoUtil.setTooltip(flexGrid, [1]);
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
   * 메뉴 조회
   */
  public click_SearchMenu(){
    const validResult = this.formUtil.formValidMessage(this.searchMenuForm, this.searchMenuVo);
    if(validResult === 'true'){
      this.potMenuScrnCnctService_selectCnctMenuList();
    }else{
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * 메뉴 목록 트리조회
   */
  public potMenuScrnCnctService_selectCnctMenuList(){
    this.potMenuScrnCnctService.selectCnctMenuList(this.searchMenuVo).subscribe(res => {
      if(ArrayUtil.isNotEmpty(res.resultList)) {
        const treeList = ArrayUtil.arrayToTree(res.resultList, {parentProperty: 'uprMenuSrno', customID: 'menuSrno'});
        if(this.searchMenuVo.menuNm){
          this.treeSource = ArrayUtil.treeFilter(treeList, 'menuNm', this.searchMenuVo.menuNm);
        }else{
          this.treeSource = treeList;
        }
      }
      this.detlVo = new PotMenuScrnCnctVo();
      this.isRegist = false;
      this.isDelete = false;
    });
  }

  /**
   * Tree click
   */
  public navTo(){
    this.detlVo = new PotMenuScrnCnctVo();
    this.detlVo.menuSrno = this.treeView.selectedItem.menuSrno;
    this.detlVo.menuNm = this.treeView.selectedItem.menuNm;
    this.potMenuScrnCnctService.selectMenuScrnCnct(this.treeView.selectedItem).subscribe(res => {
      if(res.resultVo){
        this.detlVo.scrnId = res.resultVo.scrnId;
        this.detlVo.scrnNm = res.resultVo.scrnNm;
      }
      if(StringUtil.isBlank(this.detlVo.scrnId)) { // 기등록 화면이 없는 경우
        this.isDelete = false;
      }else{
        this.isDelete = true;
      }
      this.isRegist = true;
      this.gridList.currentPosition = -1;
    });
  }

  /**
   * 화면목록 조회
   */
  public click_SearchScrn(){
    const validResult = this.formUtil.formValidMessage(this.searchScrnForm, this.searchScrnVo);
    if(validResult === 'true'){
      this.potSysScrnService_selectSysScrnList(0);
    }else{
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * 시스템화면 목록 조회
   */
  public potSysScrnService_selectSysScrnList(pageIndex: number){
    this.searchScrnVo.pageIndex = pageIndex;
    this.searchScrnVo.appClsfCd = this.searchMenuVo.appClsfCd;
    this.potSysScrnService.selectSysScrnList(this.searchScrnVo).subscribe(res => {
       if(ArrayUtil.isNotEmpty(res.resultList)) {
        this.gridList = new wjcCore.CollectionView(res.resultList);
        this.paging.pagingInfo = res.paginationInfo;
      }else{
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.gridList = new wjcCore.CollectionView<any>([]);
        this.paging.init();
      }
      this.gridList.currentPosition = -1;
      this.detlVo.scrnId = '';
      this.detlVo.scrnNm = '';
      this.isRegist = false;
    });
  }

  /**
   * 페이징 변경
   */
  public event_changedPagingInfo(pagingInfo: PaginationInfoVo){
    this.formUtil.pagingToVo(this.searchScrnVo, pagingInfo);
    if(pagingInfo.totalRecordCount > 0){ 
      this.potSysScrnService_selectSysScrnList(this.searchScrnVo.pageIndex);
    }
  }

  /**
   * 그리드 선택 이벤트
   */
  public event_selectGrid(value:any){
    if(value.row >= 0){
      this.detlVo.scrnId = this.gridList.currentItem.scrnId;
      this.detlVo.scrnNm = this.gridList.currentItem.scrnNm;
      this.isRegist = true;
    }
  }

  /**
   * 등록 버튼 click
   */
  public click_Regist(){
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if(validResult !== 'true'){
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
      return;
    }
    this.potMenuScrnCnctService.insertMenuScrnCnct(this.detlVo).subscribe(res => {
      if(res.resultVo){
        this.formUtil.toastrMessage('info', 'msg.00084', 'T_INFO');
        this.isDelete = true;
      }
    });
  }

  /**
   * 삭제 버튼 click
   */
  public click_Delete(){
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if(validResult !== 'true'){
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
      return;
    }
    this.formUtil.confirmMessage((confirmResult: boolean)=>{
      if(confirmResult){
        this.potMenuScrnCnctService.deleteMenuScrnCnct(this.detlVo).subscribe(res => {
          this.formUtil.modalMessage('info', 'msg.00086', 'T_INFO'); // 삭제되었습니다.
          this.detlVo = new PotMenuScrnCnctVo();
          this.isDelete = false;
        });
      }
    }, 'msg.00004', 'L_CFRM');
  }
}
