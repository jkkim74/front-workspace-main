import { Component, Injectable, OnInit, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { BsModalService } from 'ngx-bootstrap/modal';

import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';

import { ObjectUtil } from 'cmm-lib';
import { ArrayUtil } from 'cmm-lib';
import { StringUtil } from 'cmm-lib';
import { WijmoUtil } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { PageHeaderVo } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { CmmModalSelectComponent } from 'cmm-lib';
import { CmmPagingComponent } from 'cmm-lib';
import { ComScrnIdPopupComponent } from 'com-lib';

import { PotSysScrnVo } from '../model/pot-sys-scrn-vo';
import { PotSysScrnService } from '../service/pot-sys-scrn.service';

@Injectable()
export class PotPtmt0204001ResolveService {
  constructor(
    private comCodeService: CmmCodeService
  ) { }
  // COM_0022: 업무분류코드
  // COM_0032: 화면등급코드
  // COM_0033: 응용분류코드
  // COM_0057: 언어코드
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return this.comCodeService.setCodeList('COM_0016,COM_0032,COM_0033,COM_0022,COM_0057');
  }
}

/**
 * 시스템화면 관리
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'pot-ptmt0204001',
  templateUrl: './pot-ptmt0204001.component.html',
  styleUrls: ['./pot-ptmt0204001.component.css']
})
export class PotPtmt0204001Component extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;

  public searchVo: PotSysScrnVo = new PotSysScrnVo();
  public searchForm: FormGroup;

  public detlVo: PotSysScrnVo = new PotSysScrnVo();
  public detlForm: FormGroup;

  public gridList: wjcCore.CollectionView;

  public popupRef: BsModalRef;
  public isRegist = false;
  public detlEdit = false;
  
  @ViewChild('paging') private paging: CmmPagingComponent;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private potSysScrnService: PotSysScrnService,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.pageHeader.title = 'T_SYS_SCRN';
    this.pageHeader.scrnId = this.scrnId;

    this.searchForm = this.formUtil.getFormGroup(this.searchVo, this.searchVo.searchValid);
    this.detlForm = this.formUtil.getFormGroup(this.detlVo, this.detlVo.inputValid);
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
    this.searchVo = new PotSysScrnVo();

    this.gridList = new wjcCore.CollectionView<any>([]);
    this.paging.init();

    this.detlVo = new PotSysScrnVo();
    this.isRegist = false;
    this.detlEdit = false;
  }

  /**
   * 그리드 초기화
   */
  public event_initGrid(flexGrid: WjFlexGrid){
    const gridLayout = [
      {header: 'L_SCRN_ID',     binding: 'scrnId',    width: '*', align: 'center'}, // 화면ID
      {header: 'L_APP_CLSF_CD', binding: 'appClsfCd', width: '*', align: 'left', dataMap: WijmoUtil.buildDataMap('COM_0033')}, // 응용분류코드
      {header: 'L_BSOP_CLSF_CD',binding: 'bsopClsfCd',width: '*', align: 'left',  dataMap: WijmoUtil.buildDataMap('COM_0022')}, // 업무분류코드
      {header: 'L_SCRN_NM',     binding: 'scrnNm',    width: '3*',align: 'left'}, // 화면명
      {header: 'L_SCRN_GD_CD',  binding: 'scrnGdCd',  width: '*', align: 'center', dataMap: WijmoUtil.buildDataMap('COM_0032')}, // 화면등급코드
      {header: 'L_USE_YN',      binding: 'useYn',     width: '*', align: 'center',  dataMap: WijmoUtil.buildDataMap('COM_0016')} // 사용여부
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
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
   * 목록 조회
   */
  public click_Search(){
    const validResult = this.formUtil.formValidMessage(this.searchForm, this.searchVo);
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
    this.searchVo.pageIndex = pageIndex;
    this.potSysScrnService.selectSysScrnList(this.searchVo).subscribe(res => {
       if(ArrayUtil.isNotEmpty(res.resultList)) {
        console.log('resultList', res.resultList);
        this.gridList = new wjcCore.CollectionView(res.resultList);
        this.paging.pagingInfo = res.paginationInfo;
      }else{
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.gridList = new wjcCore.CollectionView<any>([]);
        this.paging.init();
      }
      this.gridList.currentPosition = -1;
      this.detlVo = new PotSysScrnVo();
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
      this.potSysScrnService_selectSysScrnList(this.searchVo.pageIndex);
    }
  }

  /**
   * 그리드 선택
   */
  public event_selectGrid(value:any){
    this.isRegist = false;
    if(value.row >= 0){
      this.detlVo = ObjectUtil.copy(this.gridList.currentItem);
      this.detlEdit = true;
    }
  }

  /**
   * [New]Button 처리 : 등록작업 준비
   */
  public click_New(){
    this.detlVo = new PotSysScrnVo();
    this.detlVo.useYn = 'Y';
    this.detlVo.manlBltnYn = 'Y';

    this.isRegist = true;
    this.detlEdit = true;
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
    this.potSysScrnService.insertSysScrn(this.detlVo).subscribe(res => {
      this.formUtil.toastrMessage('info', 'msg.00084', 'T_INFO');
      this.potSysScrnService_selectSysScrnList(0);
    });
  }

  /**
   * 수정 버튼 click
   */
  public click_Update(){
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if(validResult !== 'true'){
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
      return;
    }
    this.potSysScrnService.updateSysScrn(this.detlVo).subscribe(res => {
      console.log('click_Update', res);
      if(res.resultCnt > 0){
        this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
        this.potSysScrnService_selectSysScrnList(this.searchVo.pageIndex);
      }else{
        this.formUtil.modalMessage('info', 'msg.01424', 'T_INFO'); // 수정에 실패하였습니다.
      }
    });
  }

  /**
   * 삭제 버튼 click
   */
  public click_Delete(){
    if(StringUtil.isBlank(this.detlVo.scrnId)){
      this.formUtil.modalMessage('warning', 'msg.00087', 'T_WARN'); // 삭제대상을 확인할 수 없습니다.
      return;
    }
    this.formUtil.confirmMessage((confirmResult)=>{
      if(confirmResult){
        this.potSysScrnService.deleteSysScrn(this.detlVo).subscribe(res => {
          if(res.resultCnt > 0){
            this.formUtil.modalMessage('info', 'msg.00086', 'T_INFO');
            this.potSysScrnService_selectSysScrnList(0);
          }else{
            this.formUtil.modalMessage('warning', 'msg.00087', 'T_WARN'); // 삭제대상을 확인할 수 없습니다.
          }
        });
      }
    }, 'msg.00004', 'L_CFRM');
  }

  /**
   * 이력정보 표시
   */
  public click_History(){
    this.formUtil.showHistory(this.detlVo);
  }

  /**
   * 화면ID popup 이벤트 처리
   */
  public click_popupScrnId(cmp: CmmModalSelectComponent){
    this.popupRef = this.modalService.show(ComScrnIdPopupComponent, {class: 'modal-md'});
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if(this.formUtil.checkClosePopup(this.popupRef)){
        if(this.popupRef.content.confirm){
          const outputParam: any = this.popupRef.content.outputParam;
          cmp.value = outputParam.lblId;
          cmp.valueNm = outputParam.lblNm;
          // this.detlVo.langList = outputParam.langList;
        }
        subscription.unsubscribe();
      }
    });
  }
  public event_changeScrnIdPopup(cmp: CmmModalSelectComponent){
    if(StringUtil.isBlank(cmp.value)) { // 빈값일 경우 리턴
      cmp.valueNm = '';
      return;
    }
    const scrnNm = this.localeService.translate(cmp.value);
    if(scrnNm){
      cmp.valueNm = scrnNm;
    }else{
      cmp.valueNm = this.localeService.translate('L_NOT_FIND');
    }
  }

}
