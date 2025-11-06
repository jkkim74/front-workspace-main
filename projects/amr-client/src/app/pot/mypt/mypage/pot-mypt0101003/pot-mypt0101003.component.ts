import { Component, Injectable, OnInit, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';

import * as wjcNav from '@grapecity/wijmo.nav';

import { ObjectUtil } from 'cmm-lib';
import { ArrayUtil } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { PageHeaderVo } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { LoginUserInfoVo } from '../../../../cmm/model/login-user-info-vo';
import { CmmLoginService } from '../../../../cmm/services/cmm-login.service';
import { ComMyMenuService } from '../../../../com/services/com-my-menu.service';
import { ComMyMenuVo } from '../../../../com/model/com-my-menu-vo';
import { PotMymenuVo } from '../model/pot-mymenu-vo';
import { PotMymenuService } from '../service/pot-mymenu.service';

@Injectable()
export class PotMypt0101003ResolveService {
  constructor(
    private cmmCodeService: CmmCodeService
  ) { }
  // COM_0022: 업무분류코드 
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return this.cmmCodeService.setCodeList('COM_0022');
  }
}

/**
 * 나의 메뉴 등록 화면
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'pot-mypt0101003',
  templateUrl: './pot-mypt0101003.component.html',
  styleUrls: ['./pot-mypt0101003.component.css']
})
export class PotMypt0101003Component extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;

  public searchVo: PotMymenuVo = new PotMymenuVo();
  public searchForm: FormGroup;

  public loginUserInfoVo: LoginUserInfoVo;

  public flattenItems: Array<PotMymenuVo>;
  public treeSource = [];
  public srchChkSource = []; // 조회시 체크되었던 메뉴

  @ViewChild('treeView') private treeView: wjcNav.TreeView;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmLoginService: CmmLoginService,
    private comMyMenuService: ComMyMenuService,
    private potMymenuService: PotMymenuService,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.loginUserInfoVo = this.cmmLoginService.loginUserInfoVo;
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.pageHeader.title = 'T_MY_MENU'; // 나의 메뉴
    this.pageHeader.scrnId = this.scrnId;

    this.searchForm = this.formUtil.getFormGroup(this.searchVo, this.searchVo.searchValid);
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_Reset();
    });
  }

  /**
   * 초기화
   */
  public click_Reset(){
    this.searchVo = new PotMymenuVo();
    this.searchVo.appClsfCd = 'OGA';
    this.srchChkSource = [];
    this.treeSource = [];
    this.flattenItems = null;
    this.click_Search();
  }

  /**
   * 조회 버튼 click event
   */
  public click_Search(){
    this.searchVo.userId = this.loginUserInfoVo.userId;
    this.flattenItems = null;

    this.potMymenuService.selectMymenuList(this.searchVo).subscribe(res => {
      if(ArrayUtil.isNotEmpty(res.resultList)) {
        const treeList = ArrayUtil.arrayToTree(res.resultList, {parentProperty: 'uprMenuSrno', customID: 'menuSrno'});
        if(this.searchVo.menuNm){
          this.treeSource = ArrayUtil.treeFilter(treeList, 'menuNm', this.searchVo.menuNm);
        }else{
          this.treeSource = treeList;
        }
        this.flattenItems = ArrayUtil.flattenItems(this.treeSource, 'children');
      }else{
        this.treeSource = [];
        this.flattenItems = [];
      }
    });
  }

  /**
   * Tree data의 로딩이 끝난 후 초기화작업
   */
  public event_initTreeView(treeView: wjcNav.TreeView){
    treeView.collapseToLevel(1000); // 모든 노드를 펼친다.
    this.treeView.checkAllItems(false);
    if(ObjectUtil.isNotEmpty(this.flattenItems)){
      this.flattenItems.forEach(item => {
        if(item.myMenuYn === 'Y'){
          this.checkTreeNode(item, true);
        }
      });
    }
    this.srchChkSource = this.treeView.checkedItems;
  }

  /**
   * Tree노드 체크처리
   */
  public checkTreeNode(item:any, checkTp:boolean){
    const node = this.treeView.getNode(item);
    node.setChecked(true, true);
    node.setChecked(checkTp, checkTp);
  }

  /**
   * 나의 메뉴 등록
   */
  public click_Regist(){
    if(ArrayUtil.isEmpty(this.treeSource)){ // 목록을 조회하지 않은 경우
      this.formUtil.modalMessage('warning', 'msg.00492', 'T_CFRM_RSLT'); // 등록대상을 확인할 수 없습니다.
      return;
    }
    const items = this.treeView.checkedItems;
    const chkMenu = items.length;

    if(this.srchChkSource.length <= 0 && chkMenu <= 0){ // 조회된 나의메뉴도 없고 등록하려는 메뉴도 없는 경우
      this.formUtil.modalMessage('warning', 'msg.00492', 'T_CFRM_RSLT'); // 등록대상을 확인할 수 없습니다.
      return;
    }

    if(chkMenu > 10){ // 체크된 메뉴가 10개를 넘는 경우
      const validResult = this.localeService.messageformat('msg.00113', ['10']);
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT'); // 즐겨찾기 메뉴는 10개까지 등록 가능합니다.
      return;
    }
    
    items.map((item: PotMymenuVo) => item.userId = this.loginUserInfoVo.userId);
    this.potMymenuService.saveMymenu(items).subscribe(res => {
      this.formUtil.toastrMessage('info', 'msg.00084', 'T_INFO'); // 등록이 완료되었습니다.
      this.click_Search();

      // 나의메뉴 reload: LeftArea
      const myMenuVo = new ComMyMenuVo();
      this.comMyMenuService.selectListMyMenu(myMenuVo).subscribe(result => {
        this.comMyMenuService.myMenuList = result.resultList; // MyMenu 갱신
      });
    });
  }
}
