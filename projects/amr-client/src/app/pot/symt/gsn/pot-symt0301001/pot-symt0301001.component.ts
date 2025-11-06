import { Component, Injectable, OnInit, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { BsModalService } from 'ngx-bootstrap/modal';

import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import * as wjcCore from '@grapecity/wijmo';

import { ObjectUtil } from 'cmm-lib';
import { ArrayUtil } from 'cmm-lib';
import { StringUtil } from 'cmm-lib';
import { WijmoUtil } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { ItemInf } from 'cmm-lib';
import { PageHeaderVo } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { CmmPagingComponent } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';

import { PotSymtGsnVo } from '../model/pot-symt-gsn-vo';
import { PotSymtGsnService } from '../service/pot-symt-gsn.service';

@Injectable()
export class PotSymt0301001ResolveService {
  constructor(
    private comCodeService: CmmCodeService
  ) { }

  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return this.comCodeService.setCodeList('COM_0022,COM_0033,COM_0016');
  }
}
/**
 * 채번관리 화면
 *
 * jsj
 */
@Component({
  selector: 'pot-symt0301001',
  templateUrl: './pot-symt0301001.component.html',
  styleUrls: ['./pot-symt0301001.component.css']
})
export class PotSymt0301001Component extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;

  public searchVo: PotSymtGsnVo = new PotSymtGsnVo();
  public searchForm: FormGroup;
  public searchHistVo: PotSymtGsnVo = new PotSymtGsnVo();

  public detlVo: PotSymtGsnVo = new PotSymtGsnVo();
  public detlForm: FormGroup;

  public gridList: wjcCore.CollectionView;
  public histList: wjcCore.CollectionView;

  public popupRef: BsModalRef;
  public isRegist = false;
  public detlEdit = false;

  @ViewChild('paging') private paging: CmmPagingComponent;
  @ViewChild('histPaging') private histPaging: CmmPagingComponent;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmCodeService: CmmCodeService,
    private potSymtGsnService: PotSymtGsnService,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.pageHeader.title = 'T_GSN_MGMT';
    this.pageHeader.scrnId = this.scrnId;

    this.searchForm = this.formUtil.getFormGroup(this.searchVo, this.searchVo.searchValid);
    this.detlForm = this.formUtil.getFormGroup(this.detlVo, this.detlVo.registerValid);
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_Reset();
      this.click_Search();
    });
  }

  /**
   * 조회영역 초기화
   */
  public click_Reset(){
    this.searchVo = new PotSymtGsnVo();

    this.gridList = new wjcCore.CollectionView<any>([]);
    this.paging.init();

    this.detlVo = new PotSymtGsnVo();
    this.searchHistVo = new PotSymtGsnVo();
    this.histList = new wjcCore.CollectionView<any>([]);
    this.histPaging.init();

    this.isRegist = false;
    this.detlEdit = false;
  }

  /**
   * 그리드 초기화
   */
  public event_initGrid(flexGrid: WjFlexGrid){
    const gridLayout = [
      {header: 'L_GSN_CD',      binding: 'gsnCd',     width: '*', align: 'center'}, // 채번코드
      {header: 'L_BSOP_CLSF_CD',binding: 'bsopClsfCd',width: '*', align: 'left', dataMap: WijmoUtil.buildDataMap('COM_0022')}, // 업무분류코드
      {header: 'L_GSN_NM',      binding: 'gsnNm',     width: '2*',align: 'left'}, // 채번명
      {header: 'L_SRNO_LEN',    binding: 'srnoLen',   width: '*', align: 'center'}, // 일련번호길이
      {header: 'L_USE_YN',      binding: 'useYn',     width: '*', align: 'center', dataMap: WijmoUtil.buildDataMap('COM_0016')} // 사용여부
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
    WijmoUtil.setTooltip(flexGrid, [1, 2]);
  }

  /**
   * 이력 그리드 초기화
   */
  public event_hist_initGrid(histGrid: WjFlexGrid){
    const gridLayout = [
      {header: 'L_GSN_CD',        binding: 'gsnCd',       width: '*', align: 'center'}, // 채번코드
      {header: 'L_GSN_TP_VAL',    binding: 'gsnTpVal',    width: '3*',align: 'left'}, // 채번구분값
      {header: 'L_GSN_LAST_SRNO', binding: 'gsnLastSrno', width: '*', align: 'right'} // 채번최종일련번호
    ];
    const grid = new ColumnProvider(histGrid, gridLayout);
  }

  /**
   * 목록 조회
   */
  public click_Search(){
    const validResult = this.formUtil.formValidMessage(this.searchForm, this.searchVo);
    if(validResult === 'true'){
      this.potSymtGsnService_selectGsnList(0);
    }else{ // 이상이 있는 경우
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * 채번목록조회
   */
  public potSymtGsnService_selectGsnList(pageIndex: number){
    this.searchVo.pageIndex = pageIndex;
    this.potSymtGsnService.selectGsnList(this.searchVo).subscribe(res => {
      if(ArrayUtil.isNotEmpty(res.resultList)) {
        this.gridList = new wjcCore.CollectionView(res.resultList);
        this.paging.pagingInfo = res.paginationInfo;
      }else{
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.gridList = new wjcCore.CollectionView<any>([]);
        this.paging.init();
      }
      this.gridList.currentPosition = -1;
      this.detlVo = new PotSymtGsnVo();
      this.searchHistVo = new PotSymtGsnVo();
      this.histList = new wjcCore.CollectionView<any>([]);
      this.histPaging.init();
      this.isRegist = false;
      this.detlEdit = false;
    });
  }

  /**
   * 페이징 변경
   */
  public event_changedPagingInfo(pagingInfo: PaginationInfoVo){
    this.formUtil.pagingToVo(this.searchVo, pagingInfo);
    if(pagingInfo.totalRecordCount > 0){ 
      this.potSymtGsnService_selectGsnList(this.searchVo.pageIndex);
    }
  }

  /**
   * 그리드 선택 이벤트
   */
  public event_selectGrid(value:any){
    this.isRegist = false;
    if(value.row >= 0){
      this.detlVo = ObjectUtil.copy(this.gridList.currentItem);
      this.detlEdit = true;
      this.potSymtGsnService_selectGsnHistList(0);
    }
  }

  /**
   * 채번이력목록조회
   */
  public potSymtGsnService_selectGsnHistList(pageIndex: number){
    this.searchHistVo.pageIndex = pageIndex;
    this.searchHistVo.gsnCd = this.detlVo.gsnCd;
    this.potSymtGsnService.selectGsnHistList(this.searchHistVo).subscribe(res => {
      if(ArrayUtil.isNotEmpty(res.resultList)) {
        this.histList = new wjcCore.CollectionView(res.resultList);
        this.histPaging.pagingInfo = res.paginationInfo;
      }else{
        this.histList = new wjcCore.CollectionView<any>([]);
        this.histPaging.init();
      }
      this.histList.currentPosition = -1;
    });
  }

  /**
   * 상세 페이징 변경
   */
  public event_hist_changedPagingInfo(pagingInfo: PaginationInfoVo){
    this.formUtil.pagingToVo(this.searchHistVo, pagingInfo);
    if(pagingInfo.totalRecordCount > 0){ 
      this.potSymtGsnService_selectGsnHistList(this.searchHistVo.pageIndex);
    }
  }

  /**
   * 등록작업 준비
   */
  public click_New(){
    this.detlVo = new PotSymtGsnVo();
    this.detlVo.useYn = 'Y';
    this.detlVo.srnoLen = 6;

    this.searchHistVo = new PotSymtGsnVo();
    this.histList = new wjcCore.CollectionView<any>([]);
    this.histPaging.init();

    this.isRegist = true;
    this.detlEdit = true;
  }

  /**
   * 상세 등록 버튼 click
   */
  public click_Regist(){
    if(Number(this.detlVo.srnoLen) > 11) {
      this.formUtil.modalMessage('warning', 'msg.00634', 'T_WARN');
      return;
    }
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if(validResult === 'true'){
      this.potSymtGsnService.insertGsn(this.detlVo).subscribe(res => {
        if(res.resultVo.resultNm === 'success'){
          this.formUtil.toastrMessage('info', 'msg.00084', 'T_INFO');
          this.potSymtGsnService_selectGsnList(0);
        } else if(res.resultVo.resultNm === 'duplication'){
          const str = this.localeService.translate('L_GSN_CD');
          const msg = this.localeService.messageformat('msg.00092', [str]);
          this.formUtil.modalMessage('warning', msg, 'T_WARN');
        }
      });
    }else{ // 이상이 있는 경우
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * 수정 버튼 click
   */
  public click_Update(){
    if(StringUtil.isBlank(this.detlVo.gsnCd)){
      this.formUtil.modalMessage('warning', 'msg.00098', 'T_WARN');
      return;
    }
    if(Number(this.detlVo.srnoLen) > 10) {
      this.formUtil.modalMessage('warning', 'msg.00634', 'T_WARN');
      return;
    }
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if(validResult === 'true'){
      this.potSymtGsnService.updateGsn(this.detlVo).subscribe(res => {
        if(res.resultVo.resultNm === 'success'){
          this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
          this.potSymtGsnService_selectGsnList(this.searchVo.pageIndex); 
        } else if(res.resultVo.resultNm === 'duplication'){
          const str = this.localeService.translate('L_GSN_CD');
          const msg = this.localeService.messageformat('msg.00092', [str]);
          this.formUtil.modalMessage('warning', msg, 'T_WARN');
        } else if(res.resultVo.resultNm === 'busiPrcs'){
          this.formUtil.modalMessage('warning', 'msg.00286', 'T_WARN');
        }
      });
    }else{ // 이상이 있는 경우
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * 삭제 버튼 click
   */
  public click_Delete(){
    if(StringUtil.isBlank(this.detlVo.gsnCd)){
      this.formUtil.modalMessage('warning', 'msg.00087', 'T_WARN');
      return;
    }
    this.formUtil.confirmMessage((confirmResult)=>{
      if(confirmResult){
        this.potSymtGsnService.deleteGsn(this.detlVo).subscribe(res => {
          if(res.resultVo.resultNm === 'success'){
            this.formUtil.modalMessage('info', 'msg.00086', 'T_INFO');
            this.potSymtGsnService_selectGsnList(0);
          } else if(res.resultVo.resultNm === 'busiPrcs'){
            this.formUtil.modalMessage('warning', 'msg.00286', 'T_WARN');
          }
        });
      }
    }, 'msg.00004', 'L_CFRM');
  }

  /**
   * 클릭시 이력정보 표시
   */
  public click_History(){
    this.formUtil.showHistory(this.detlVo);
  }

}
