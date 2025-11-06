import { Component, Injectable, OnInit, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalService, BsModalRef } from 'ngx-bootstrap/modal';

import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';
import * as wjcNav from '@grapecity/wijmo.nav';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';

import { DateUtil, ObjectUtil } from 'cmm-lib';
import { ArrayUtil } from 'cmm-lib';
import { StringUtil } from 'cmm-lib';
import { WijmoUtil } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { PageHeaderVo } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
import { CmmPagingComponent } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { CmmModalSelectComponent } from 'cmm-lib';

import { ComIttVo } from 'com-lib';
import { ComIttOrgnVo } from 'com-lib';
import { ComIttPopupComponent } from 'com-lib';
import { ComIttOrgnPopupComponent } from 'com-lib';
import { ComPopupService } from 'com-lib';

import { PotIttuserVo } from '../../itt/model/pot-ittuser-vo';
import { PotIttuserAuthService } from '../service/pot-ittuser-auth.service';
import { PotIttuserService } from '../../itt/service/pot-ittuser.service';
import { PotIttuserAuthVo } from '../model/pot-ittuser-auth-vo';
import { PotRoleScrnCnctService } from '../service/pot-role-scrn-cnct.service';
import { PotUserRoleVo } from '../model/pot-user-role-vo';

@Injectable()
export class PotPtmt0204006ResolveService {
  constructor(
    private comCodeService: CmmCodeService
  ) { }
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return this.comCodeService.setCodeList('COM_0022, COM_0033');
  }
}

/**
 * 기관사용자권한 관리
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'pot-ptmt0204006',
  templateUrl: './pot-ptmt0204006.component.html',
  styleUrls: ['./pot-ptmt0204006.component.css']
})
export class PotPtmt0204006Component extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;

  public searchVo: PotIttuserVo = new PotIttuserVo();
  public searchForm: FormGroup;

  public treeSource = [];
  public flattenItems: Array<any>;
  public gridList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  public authList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  public popupRef: BsModalRef;

  @ViewChild('srchIttCd') private cmp: CmmModalSelectComponent;
  @ViewChild('paging') private paging: CmmPagingComponent;
  @ViewChild('treeView') private treeView: wjcNav.TreeView;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private comPopupService: ComPopupService,
    private potRoleScrnCnctService: PotRoleScrnCnctService,
    private potIttuserAuthService: PotIttuserAuthService,
    private potIttuserService: PotIttuserService,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.pageHeader.title = 'T_ITT_USER_AUTH';
    this.pageHeader.scrnId = this.scrnId;

    this.searchForm = this.formUtil.getFormGroup(this.searchVo, this.searchVo.searchValid);
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_Reset();
      this.cmp.value = 'USC';
      this.event_changeComItt(this.cmp, 3);
      this.click_Search();
    });
  }

  /**
   * 조회영역 초기화
   */
  public click_Reset(){
    this.searchVo = new PotIttuserVo();

    this.treeView.checkAllItems(false);
    this.gridList = new wjcCore.CollectionView<any>([]);
    this.paging.init();

    this.initTree();
  }

  /**
   * 역할 목록 트리조회
   */
  public initTree(){
    const searchVo: PotUserRoleVo = new PotUserRoleVo();
    searchVo.appClsfCd = 'AMR';
    this.potRoleScrnCnctService.selectUserRoleTreeList(searchVo).subscribe(res => {
      this.treeSource = this.potRoleScrnCnctService.createRoleTree(res.resultList, 'AMR');
      this.flattenItems = ArrayUtil.flattenItems(this.treeSource, 'children');
    });
  }

  /**
   * Tree data의 로딩이 끝난 후 초기화작업
   */
  public event_initTreeView(treeView: wjcNav.TreeView){
    treeView.collapseToLevel(1);
  }

  /**
   * 그리드 초기화 
   */
  public event_initGrid(flexGrid: WjFlexGrid){
    const gridHeader = [
      {header: 'L_USER_ID', binding: 'userId', width: 80,  align: 'left'}, // 사용자아이디
      {header: 'L_USER_NM', binding: 'userNm', width: '*',  align: 'left'}, // 사용자명
      {header: 'L_ITT',     binding: 'ittNm',  width: '*', align: 'left'}, // 기관
      {header: 'L_ORGN_NM', binding: 'orgnNm', width: '*', align: 'left'}  // 부서
    ];
    const grid = new ColumnProvider(flexGrid, gridHeader);
    WijmoUtil.setTooltip(flexGrid, [2, 3]);
  }

  /**
   * 목록 조회
   */
  public click_Search(){
    const validResult = this.formUtil.formValidMessage(this.searchForm, this.searchVo);
    if(validResult === 'true'){
      this.potIttuserService_selectIttUserList(0);
    }else{
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * 기관 사용자 목록 조회
   */
  public potIttuserService_selectIttUserList(pageIndex: number){
    this.searchVo.pageIndex = pageIndex;
    this.potIttuserService.selectIttUserList(this.searchVo).subscribe(res => {
      if(ArrayUtil.isNotEmpty(res.resultList)) {
        this.gridList = new wjcCore.CollectionView(res.resultList);
        this.paging.pagingInfo = res.paginationInfo;
      }else{
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.gridList = new wjcCore.CollectionView();
        this.paging.init();
      }
      this.gridList.currentPosition = -1;
      this.authList = new wjcCore.CollectionView<any>([]);
      this.treeView.checkAllItems(false);
    });
  }

  /**
   * 페이징 변경
   */
  public event_changedPagingInfo(pagingInfo: PaginationInfoVo){
    this.formUtil.pagingToVo(this.searchVo, pagingInfo);
    if(pagingInfo.totalRecordCount > 0){ 
      this.potIttuserService_selectIttUserList(this.searchVo.pageIndex);
    }
  }

  /**
   * 그리드 선택 이벤트
   */
   public event_selectGrid(value:any){
    if(value.row >= 0){
      this.potIttuserAuthService_selectIttUserAuthList();
    }
  }

  /**
   * 기관사용자 역할 목록 트리조회
   */
  public potIttuserAuthService_selectIttUserAuthList(){
    const searchVo: PotIttuserVo = this.gridList.currentItem;
    this.potIttuserAuthService.selectIttUserAuthList(searchVo).subscribe(res => {
      const authItems: Array<PotIttuserAuthVo> = res.resultList;
      this.authList = new wjcCore.CollectionView(authItems);
      if(authItems.length===0){
        this.initTree();
      }else{
        this.flattenItems.forEach(item => {
          const authVo = authItems.find(authItem => authItem.roleId === item.roleId);
          if(authVo){
            this.checkTreeNode(item, true);
          }
        });
      }
    });
  }

  /**
   * Tree노드 체크처리
   */
  public checkTreeNode(item:any, checkTp:boolean){
    const node = this.treeView.getNode(item);
    node.setChecked(checkTp, true);
  }

  /**
   * 이력 그리드 초기화
   */
  public event_initAuthGrid(authGrid: WjFlexGrid){
    const gridLayout = [
      {header: 'L_ROLE_ID',      binding: 'roleId',     width: '*', align: 'center'},
      {header: 'L_ROLE_NM',      binding: 'roleNm',     width: '2*', align: 'left'},
      {header: 'L_RGSR_DT',      binding: 'authRgsrDt', width: '*', align: 'center'},
      {header: 'L_APP_CLSF_CD',  binding: 'appClsfCd',  width: '*', align: 'center', dataMap: WijmoUtil.buildDataMap('COM_0033')},
      {header: 'L_BSOP_CLSF_CD', binding: 'bsopClsfCd', width: '*', align: 'center', dataMap: WijmoUtil.buildDataMap('COM_0022')}
    ];
    const grid = new ColumnProvider(authGrid, gridLayout);
    authGrid.itemFormatter = this.flexGrid_itemFormatter;
  }
  private flexGrid_itemFormatter(p: wjcGrid.GridPanel, r: number, c: number, cell: HTMLElement) {
    if(p.cellType === wjcGrid.CellType.Cell){ // regular cells
      const cellValue = p.getCellData(r, c, false);
      const binding = p.columns[c].binding;
      switch (binding){
        case 'authRgsrDt' :
          cell.textContent = DateUtil.formatStringDate(cellValue);
          break;
        default :
          break;
      }
    }
  }

  /**
   * 역할트리 선택 이벤트
   */
  public navTo(){
    // 역할트리 선택
  }

  /**
   * 등록 버튼 click
   */
  public click_Regist(){
    if(ObjectUtil.isEmpty(this.gridList.currentItem)) {
      this.formUtil.modalMessage('warning', 'msg.00678', 'T_WARN'); // 사용자를 선택하십시오.
      return;
    }

    const authRegList: Array<PotIttuserAuthVo> = [];
    const ittUserVo: PotIttuserVo = this.gridList.currentItem;

    const chkItems = this.treeView.checkedItems;
    this.authList.items.forEach(authItem => {
      let delItem = chkItems.find(chkItem => chkItem.roleId === authItem.roleId);
      if(!delItem){ // 기존 목록에 있고 체크목록에 없으면 삭제대상
        delItem = ObjectUtil.copy(authItem);
        delItem.delYn = 'Y';
        authRegList.push(delItem)
      }
    });
    chkItems.forEach(chkItem => {
      let regItem = this.authList.items.find(authItem => authItem.roleId === chkItem.roleId);
      if(!regItem){ // 체크 목록에 있고 기존목록에 없으면 등록대상
        regItem = new PotIttuserAuthVo();
        regItem.userId = ittUserVo.userId;
        regItem.roleId = chkItem.roleId;
        regItem.orgnMgmtCd = ittUserVo.orgnMgmtCd;
        regItem.authRgsrDt = DateUtil.formatDateString(DateUtil.getToday());
        regItem.useYn = 'Y';
        regItem.delYn = 'N';
        authRegList.push(regItem)
      }
    });
    this.potIttuserAuthService.insertIttUserAuth(authRegList).subscribe(res => {
      this.formUtil.toastrMessage('info', 'msg.00084', 'T_INFO');
      this.potIttuserAuthService_selectIttUserAuthList();
    });
  }

  /**
   * 기관 조회 popup 이벤트 처리
   */
  public click_popupComItt(cmp: CmmModalSelectComponent){
    this.popupRef = this.modalService.show(ComIttPopupComponent, {class: 'modal-lg'});
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if(this.formUtil.checkClosePopup(this.popupRef)){
        if(this.popupRef.content.confirm){
          const outputParam: any = this.popupRef.content.outputParam;
          cmp.value = outputParam.ittCd;
          cmp.valueNm = outputParam.ittNm;
          this.searchVo.orgnCd = '';
          this.searchVo.orgnNm = '';
          this.searchVo.orgnMgmtCd = '';
        }
        subscription.unsubscribe();
      }
    });
  }

  /**
   * 기관 조회 valueChange 이벤트 처리
   */
  public event_changeComItt(cmp: CmmModalSelectComponent, minLen: number){
    if(StringUtil.isBlank(cmp.value)) {
      cmp.valueNm = '';
      return;
    }
    if(cmp.value.length >= minLen) {
      const comIttVo:ComIttVo = new ComIttVo();
      comIttVo.ittCd = cmp.value;
      this.comPopupService.selectComIttNm(comIttVo).subscribe(res => {
        if(ObjectUtil.isNotEmpty(res.ittNm)) {
          cmp.valueNm = res.ittNm;
        } else {
          cmp.valueNm = this.localeService.translate('L_NOT_FIND');
        }
      });
    } else {
      cmp.valueNm = '';
    }
  }
  
}
