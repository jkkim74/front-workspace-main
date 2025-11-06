import { Component, OnInit, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { TabsetComponent } from 'ngx-bootstrap/tabs';

import * as wjcCore from '@grapecity/wijmo';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';

import { ObjectUtil } from 'cmm-lib';
import { ArrayUtil } from 'cmm-lib';
import { WijmoUtil } from 'cmm-lib';
import { DateUtil } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { PageHeaderVo } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { CmmPagingComponent } from 'cmm-lib';

import { PotSysLockUserVo } from '../model/pot-sys-lock-user-vo';
import { PotSysLockUserService } from '../service/pot-sys-lock-user.service';

/**
 * 시스템LOCK사용자
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'pot-ptmt0204007',
  templateUrl: './pot-ptmt0204007.component.html',
  styleUrls: ['./pot-ptmt0204007.component.css']
})
export class PotPtmt0204007Component extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;

  public searchVo: PotSysLockUserVo = new PotSysLockUserVo();
  public searchForm: FormGroup;
  public searchRange: Array<string>;

  public cstmUserVo: PotSysLockUserVo = new PotSysLockUserVo();
  public coUserVo: PotSysLockUserVo = new PotSysLockUserVo();
  public ittUserVo: PotSysLockUserVo = new PotSysLockUserVo();

  public cstmUserList: wjcCore.CollectionView = new wjcCore.CollectionView();
  public coUserList: wjcCore.CollectionView = new wjcCore.CollectionView();
  public ittUserList: wjcCore.CollectionView = new wjcCore.CollectionView();

  public popupRef: BsModalRef;
  public isRegist = false;

  @ViewChild('cstmUserPaging') private cstmUserPaging: CmmPagingComponent;
  @ViewChild('coUserPaging') private coUserPaging: CmmPagingComponent;
  @ViewChild('ittUserPaging') private ittUserPaging: CmmPagingComponent;
  @ViewChild('tabSet') public tabSet: TabsetComponent;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private potSysLockUserService: PotSysLockUserService,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.pageHeader.title = 'T_SYS_LOCK_USER';
    this.pageHeader.scrnId = this.scrnId;

    this.searchForm = this.formUtil.getFormGroup(this.searchVo);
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
    this.searchVo = new PotSysLockUserVo();
    this.searchVo.acctLckedDtFrom = DateUtil.getToday(-7);
    this.searchVo.acctLckedDtTo = DateUtil.getToday();
    this.searchRange = [this.searchVo.acctLckedDtFrom, this.searchVo.acctLckedDtTo];

    this.cstmUserList = new wjcCore.CollectionView<any>([]);
    this.coUserList = new wjcCore.CollectionView<any>([]);
    this.ittUserList = new wjcCore.CollectionView<any>([]);
    this.cstmUserPaging.init();
    this.coUserPaging.init();
    this.ittUserPaging.init();

    this.cstmUserVo = new PotSysLockUserVo();
    this.coUserVo = new PotSysLockUserVo();
    this.ittUserVo = new PotSysLockUserVo();

    this.tabSet.tabs[0].active = true;
    this.isRegist = false;
  }

  /**
   * 세관사용자 그리드
   */
  public event_cstm_initGrid(cstmUserGrid: WjFlexGrid){
    const gridLayout = [
      {header: 'L_NO',       binding: 'rnum',        width: 60,   align: 'center'}, // N° !==번호==!
      {header: 'L_PBSR_NO',  binding: 'pbsrNo',      width: '*',  align: 'center'}, // !==공무원번호==!
      {header: 'L_USER_NM',  binding: 'empNm',       width: '*',  align: 'left'}, // Nom !==이름==!
      {header: 'L_CSTM',     binding: 'orgnNm',      width: '2*', align: 'left'}, // Bureau !==세관==!
      {header: 'L_LCKED_DT', binding: 'acctLckedDt', width: '*',  align: 'center'} //  !==잠김일자==!
    ];
    const grid = new ColumnProvider(cstmUserGrid, gridLayout);
    WijmoUtil.setTooltip(cstmUserGrid, [2, 3]);
  }

  /**
   * 업체사용자 그리드
   */
  public event_co_initGrid(coUserGrid: WjFlexGrid){
    const gridLayout = [
      {header: 'L_NO',       binding: 'rnum',        width: 60,   align: 'center'}, // N° !==번호==!
      {header: 'L_USER_ID',  binding: 'userId',      width: '*',  align: 'left'}, //  !==사용자ID==!
      {header: 'L_USER_NM',  binding: 'userNm',      width: '*',  align: 'left'}, //  !==사용자명==!
      {header: 'L_CO_NM',    binding: 'coNm',        width: '2*', align: 'left'}, //  !==업체명==!
      {header: 'L_LCKED_DT', binding: 'acctLckedDt', width: '*',  align: 'center'} //  !==잠김일자==!
    ];
    const grid = new ColumnProvider(coUserGrid, gridLayout);
    WijmoUtil.setTooltip(coUserGrid, [2, 3]);
  }

  /**
   * 기관사용자 그리드
   */
  public event_itt_initGrid(ittUserGrid: WjFlexGrid){
    const gridLayout = [
      {header: 'L_NO',       binding: 'rnum',        width: 60,   align: 'center'}, // N° !==번호==!
      {header: 'L_USER_ID',  binding: 'userId',      width: '*',  align: 'left'}, //  !==사용자ID==!
      {header: 'L_USER_NM',  binding: 'userNm',      width: '*',  align: 'left'}, //  !==사용자명==!
      {header: 'L_ITT',      binding: 'ittNm',       width: '2*', align: 'left'}, //  !==기관==!
      {header: 'L_LCKED_DT', binding: 'acctLckedDt', width: '*',  align: 'center'} //  !==잠김일자==!
    ];
    const grid = new ColumnProvider(ittUserGrid, gridLayout);
    WijmoUtil.setTooltip(ittUserGrid, [2, 3]);
  }

  /**
   * 목록 조회
   */
  public click_Search(){
    const validResult = this.formUtil.formValidMessage(this.searchForm, this.searchVo);
    if(validResult === 'true'){
      this.potSysLockUserService_selectSysLockUserList(0);
    }else{
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * Tab 선택시 이벤트
   */
  public event_selectTab(tabIndex: number, event: any){
    if(!event.hasOwnProperty('tabset')){
      return;
    }
    setTimeout(()=>{
      this.potSysLockUserService_selectSysLockUserList(0);
    });
  }

  /**
   * 목록 조회
   */
  public potSysLockUserService_selectSysLockUserList(pageIndex: number){
    const tabIndex = this.tabSet.tabs.findIndex(item => item.active);
    if(tabIndex === 0){
      this.searchVo.appTp = 'IPT';
    }else if(tabIndex === 1){
      this.searchVo.appTp = 'EPT';
    }else{
      this.searchVo.appTp = 'ECG';
    }
    this.searchVo.pageIndex = pageIndex;
    this.potSysLockUserService.selectSysLockUserList(this.searchVo).subscribe(res => {
      if(ArrayUtil.isNotEmpty(res.resultList)) {
        if(tabIndex === 0){
          this.cstmUserList = new wjcCore.CollectionView(res.resultList);
          this.cstmUserPaging.pagingInfo = res.paginationInfo;
        }else if(tabIndex === 1){
          this.coUserList = new wjcCore.CollectionView(res.resultList);
          this.coUserPaging.pagingInfo = res.paginationInfo;
        }else{
          this.ittUserList = new wjcCore.CollectionView(res.resultList);
          this.ittUserPaging.pagingInfo = res.paginationInfo;
        }
      }else{
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        if(tabIndex === 0){
          this.cstmUserList = new wjcCore.CollectionView<any>([]);
          this.coUserPaging.init();
        }else if(tabIndex === 1){
          this.coUserList = new wjcCore.CollectionView<any>([]);
          this.coUserPaging.init();
        }else{
          this.ittUserList = new wjcCore.CollectionView<any>([]);
          this.ittUserPaging.init();
        }
      }
      this.cstmUserList.currentPosition = -1;
      this.coUserList.currentPosition = -1;
      this.ittUserList.currentPosition = -1;
      this.cstmUserVo = new PotSysLockUserVo();
      this.coUserVo = new PotSysLockUserVo();
      this.ittUserVo = new PotSysLockUserVo();
      this.isRegist = false;
    });
  }

  /**
   * 페이지 이동
   */
  public event_changedPagingInfo(pagingInfo: PaginationInfoVo){
    this.formUtil.pagingToVo(this.searchVo, pagingInfo); // 페이지정보 SearchVo에 세팅
    if(pagingInfo.totalRecordCount > 0){ 
      this.potSysLockUserService_selectSysLockUserList(this.searchVo.pageIndex); // 목록 재조회
    }
  }

  /**
   * 그리드 선택
   */
  public event_selectGrid(value:any, tabIndex: number){
    if(value.row >= 0){
      if(tabIndex === 0){
        this.cstmUserVo = ObjectUtil.copy(this.cstmUserList.currentItem);
      }else if(tabIndex === 1){
        this.coUserVo = ObjectUtil.copy(this.coUserList.currentItem);
      }else if(tabIndex === 2){
        this.ittUserVo = ObjectUtil.copy(this.ittUserList.currentItem);
      }
      this.isRegist = true;
    }
  }

  /**
   * LOCK 해제
   */
  public click_Rele(tabIndex: number){
    if(tabIndex === 0){
      this.cstmUserVo.appTp = 'IPT';
      this.potSysLockUserService.updateSysLockUser(this.cstmUserVo).subscribe(res => {
        if(res.resultVo.resultNm === 'success'){
          this.formUtil.modalMessage('info', 'msg.01940', 'T_INFO');
          this.potSysLockUserService_selectSysLockUserList(0);
        }
      });
    }else if(tabIndex === 1){
      this.coUserVo.appTp = 'EPT';
      this.potSysLockUserService.updateSysLockUser(this.coUserVo).subscribe(res => {
        if(res.resultVo.resultNm === 'success'){
          this.formUtil.modalMessage('info', 'msg.01940', 'T_INFO');
          this.potSysLockUserService_selectSysLockUserList(0);
        }
      });
    }else if(tabIndex === 2){
      this.ittUserVo.appTp = 'ECG';
      this.potSysLockUserService.updateSysLockUser(this.ittUserVo).subscribe(res => {
        if(res.resultVo.resultNm === 'success'){
          this.formUtil.modalMessage('info', 'msg.01940', 'T_INFO');
          this.potSysLockUserService_selectSysLockUserList(0);
        }
      });
    }
  }

  /**
   * 잠김일자 날짜 변경 이벤트
   */
   public event_changedRange(value: Array<string>){
    this.searchVo.acctLckedDtFrom = value[0];
    this.searchVo.acctLckedDtTo = value[1];
  }

}
