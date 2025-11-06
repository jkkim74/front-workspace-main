import { BsModalRef } from 'ngx-bootstrap/modal';
import { BsModalService } from 'ngx-bootstrap/modal';
import { Component, OnInit, AfterViewInit, ViewChild, ElementRef, OnDestroy } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';

import * as wjcCore from '@grapecity/wijmo';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';

import { CmmPagingComponent } from 'cmm-lib';
import { CmmWjFlexGridComponent } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
import { ComPopupService } from './../../services/com-popup.service';
import { ComRoleVo } from '../../model/com-role-vo';
import { FormUtil } from 'cmm-lib';
import { ItemInf } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { ObjectUtil } from 'cmm-lib';
import { PageHeaderVo } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { StringUtil } from 'cmm-lib';
import { WijmoUtil } from 'cmm-lib';

/**
 * Rôles d'utilisateur pop-up
 * !==사용자역할 팝업==!
 *
 * Park HanJung
 */
@Component({
  selector: 'com-role-popup',
  templateUrl: './com-role-popup.component.html',
  styleUrls: ['./com-role-popup.component.css']
})
export class ComRolePopupComponent implements OnInit, AfterViewInit, OnDestroy {

  public title = 'T_USER_ROLE';
  public scrnId = '';

  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;
  /** inputParameter */
  public inputParam: any;
  public appClsfCd: any;
  public readOnlyYn: boolean = false;
  /** outputParameter */
  public outputParam: any;

  /** Grid List */
  public gridList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  /** VO, FROM */
  public searchForm!: FormGroup;
  public searchVo: ComRoleVo = new ComRoleVo();

  public codeCom0016: Array<ItemInf> = [];
  public codeCom0022: Array<ItemInf> = [];
  public codeCom0033: Array<ItemInf> = [];
  public codeBsopClsfCd: Array<ItemInf> = [];

  @ViewChild('paging') private paging!: CmmPagingComponent;
  @ViewChild('flexGrid') private flexGrid!: CmmWjFlexGridComponent;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmCodeService: CmmCodeService,
    private comPopupService: ComPopupService,
    private bsModalRef: BsModalRef,
    private elRef: ElementRef
  ) {
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  /**
   * Screen Initialize : 초기값 설정
   */
  ngOnInit() {
    this.scrnId = this.elRef.nativeElement.tagName.toUpperCase();
    this.searchForm = this.formUtil.getFormGroup(this.searchVo, this.searchVo.searchValid);
  }

  ngAfterViewInit(){
    const codeSet = 'COM_0016, COM_0022, COM_0033';
    this.cmmCodeService.setCode(codeSet).subscribe(()=>{
      this.codeCom0016 = this.cmmCodeService.codeList.get('COM_0016');
      this.codeCom0022 = this.cmmCodeService.codeList.get('COM_0022');
      this.codeCom0033 = this.cmmCodeService.codeList.get('COM_0033');  

      this.formUtil.changeWinSize();
      this.event_initGrid(this.flexGrid);
      this.click_Reset(); // 검색조건 초기화
      this.click_Search();
    });
  }

  /**
   * Popup Closed
   */
  ngOnDestroy(){
    if(this.bsModalRef.content){
      this.bsModalRef.content.closePopup = this.scrnId;
    }
  }

  /**
   * grid Initialize : 그리드 초기화
   */
  public event_initGrid(flexGrid: CmmWjFlexGridComponent){
    const gridLayout = [
      {header: 'L_ROLE_ID',      binding: 'roleId',     width: '*',  minWidth: 100, align: 'center'}, // 역할ID
      {header: 'L_APP_CLSF_CD',  binding: 'appClsfCd',  width: '*',  minWidth: 100, align: 'left', dataMap: WijmoUtil.buildDataMap(this.codeCom0033)}, // 응용분류코드
      {header: 'L_BSOP_CLSF_CD', binding: 'bsopClsfCd', width: '*',  minWidth: 100, align: 'left', dataMap: WijmoUtil.buildDataMap(this.codeCom0022)}, // 업무분류코드
      {header: 'L_ROLE_NM',      binding: 'roleNm',     width: '2*', minWidth: 100, align: 'left'} // ROLE_NM
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
    WijmoUtil.setTooltip(flexGrid, [1, 3]);
  }

  /**
   * Search Form Initialize : 조회영역 초기화
   */
  public click_Reset(){
    this.searchVo = new ComRoleVo();
    this.searchVo.searAppClsfCd = this.appClsfCd;
    this.searchVo.readOnlyYn = this.readOnlyYn;
    this.selectChangeAppClsfCd(this.appClsfCd);
    this.gridList = new wjcCore.CollectionView<any>([]);
    this.paging.init();
  }

  /**
   * Search Form Send : 목록 조회
   */
  public click_Search(){
    this.comPopupService_selectRoleList(0); // 목록 재조회
  }

  /**
   * Search Form Send : 목록 조회
   */
  public comPopupService_selectRoleList(pageIndex: number){
    if(StringUtil.isNotEmpty(this.appClsfCd)){
      this.searchVo.searAppClsfCd = this.appClsfCd;
      this.selectChangeAppClsfCd(this.appClsfCd);
    }
    this.searchVo.pageIndex = pageIndex;

    const validResult = this.formUtil.formValidMessage(this.searchForm!, this.searchVo);
    if(validResult !== 'true'){
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
      return;
    }

    this.comPopupService.selectRoleList(this.searchVo).subscribe(res => {
      if(res.resultList.length > 0){
        this.gridList = new wjcCore.CollectionView(res.resultList); // 조회결과 Grid세팅
        this.paging.pagingInfo = res.paginationInfo; // 페이징정보 세팅
        this.bsModalRef.content.outputParam = res.resultList[0];
      }else{
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.gridList = new wjcCore.CollectionView<any>([]);
        this.paging.init();
      }
    });
  }

  /**
   * PagingInfo Change Event
   */
  public event_changedPagingInfo(pagingInfo: PaginationInfoVo){
    this.formUtil.pagingToVo(this.searchVo, pagingInfo);
    if(pagingInfo.totalRecordCount > 0){
      this.comPopupService_selectRoleList(this.searchVo.pageIndex);
    }
  }

  /**
   * Grid Select Event
   */
  public event_selectGrid(value:any){
    this.outputParam = this.gridList.currentItem; // 그리드 선택시 입력폼 세팅
  }

  /**
   * Grid Select Event
   */
  public click_selectGrid(event){
    this.outputParam = this.gridList.currentItem as ComRoleVo;
    this.click_Confirm(event);
  }

  /**
   * 모달창을 닫는다.
   */
  public click_Close(event: any){
    this.bsModalRef.hide();
  }

  /**
   * Parent Component로 보낼 값을 세팅한 후 모달창을 닫는다.
   */
  public click_Confirm(event: any){
    if(ObjectUtil.isNotEmpty(this.outputParam)) {
      this.bsModalRef.content.confirm = true;
      this.bsModalRef.content.outputParam = this.outputParam;
      this.bsModalRef.hide();
    }
  }

  /**
   * Catégorie de système portail
   * !==selectBox : 응용분류코드 변경==!
   */
  public selectChangeAppClsfCd(value){
    const chageItemSoceceIPT: Array<ItemInf> = [];
    const chageItemSoceceEPT: Array<ItemInf> = [];
    const chageItemSoceceECG: Array<ItemInf> = [];

    for( let i = 0; i < this.codeCom0022.length; i++) {
      if(this.codeCom0022[i].item === 'POT' || this.codeCom0022[i].item === 'CLR' || this.codeCom0022[i].item === 'COL') {
        chageItemSoceceIPT.push(this.codeCom0022[i]);
        chageItemSoceceEPT.push(this.codeCom0022[i]);
        chageItemSoceceECG.push(this.codeCom0022[i]);
      } else if(this.codeCom0022[i].item === 'CAG') {
        chageItemSoceceIPT.push(this.codeCom0022[i]);
        chageItemSoceceEPT.push(this.codeCom0022[i]);
      } else if(this.codeCom0022[i].item === 'RSM') {
        chageItemSoceceIPT.push(this.codeCom0022[i]);
      }
    }

    if(value === 'IPT') {
      this.codeBsopClsfCd = chageItemSoceceIPT;
    } else if(value === 'EPT') {
      this.codeBsopClsfCd = chageItemSoceceEPT;
    } else if(value === 'ECG') {
      this.codeBsopClsfCd = chageItemSoceceECG;
    }
  }

}
