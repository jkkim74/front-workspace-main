import { Component, OnInit, ViewChild, ElementRef, AfterViewInit, Injectable } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';

import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';

import { ObjectUtil } from 'cmm-lib';
import { DateUtil } from 'cmm-lib';
import { ArrayUtil } from 'cmm-lib';
import { StringUtil } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { WijmoUtil } from 'cmm-lib';
import { PageHeaderVo } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { CmmPagingComponent } from 'cmm-lib';
import { PotSymtPrmtVo } from '../model/pot-symt-prmt-vo'; 
import { PotSymtPrmtService } from '../service/pot-symt-prmt.service';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';

@Injectable()
export class PotSymt0306001ResolveService {
  constructor(
    private comCodeService?: CmmCodeService    
  ) { }
  // COM_0022: 업무분류코드
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return  Promise.all([
      this.comCodeService.setComCodeList('COM_0022')
    ]);
  }
}


@Component({
  selector: 'pot-symt0306001',
  templateUrl: './pot-symt0306001.component.html',
  styleUrls: ['./pot-symt0306001.component.css']
})
export class PotSymt0306001Component extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;

  public searchVo: PotSymtPrmtVo = new PotSymtPrmtVo();
  public searchForm: FormGroup;

  public detlVo: PotSymtPrmtVo = new PotSymtPrmtVo();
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
    private cmmCodeService: CmmCodeService,
    private potSmPrmtmgmtService: PotSymtPrmtService,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.pageHeader.title = 'T_PRMT_MGMT';
    this.pageHeader.scrnId = this.scrnId;

    this.searchForm = this.formUtil.getFormGroup(this.searchVo, this.searchVo.searchValid);
    this.detlForm = this.formUtil.getFormGroup(this.detlVo, this.detlVo.registerValid);
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_Reset(); //  검색조건 초기화 
    });
  }

  /**
   *  Search Form Initialize : 조회영역 초기화 
   */
  public click_Reset(){
    this.searchVo = new PotSymtPrmtVo();

    this.gridList = new wjcCore.CollectionView<any>([]);
    this.paging.init();

    this.detlVo = new PotSymtPrmtVo();
    this.isRegist = false;
    this.detlEdit = false;
  }

  /**
   *  grid Initialize : 그리드 초기화 
   */
  public event_initGrid(flexGrid: WjFlexGrid){
    const gridLayout = [
      {header: 'L_PRMT_ID',      binding: 'prmtId',     width: '*',  align: 'left'}, //  파라미터ID 
      {header: 'L_PRMT_NM',      binding: 'prmtNm',     width: '2*', align: 'left'}, //  파라미터명 
      {header: 'L_APLY_STRT_DT', binding: 'aplyStrtDt', width: '*',  align: 'center'}, //  적용시작일자 ==1
      {header: 'L_APLY_END_DT',  binding: 'aplyEndDt',  width: '*',  align: 'center'}, //  적용종료일자 
      {header: 'L_PRMT_VAL_CN',  binding: 'prmtValCn',  width: '2*', align: 'left'} //  파라미터값내용 
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
    WijmoUtil.setTooltip(flexGrid, [1]);
    flexGrid.itemFormatter = this.grid_itemFormatter;
  }

  private grid_itemFormatter(p: wjcGrid.GridPanel, r: number, c: number, cell: HTMLElement) {
    if(p.cellType === wjcGrid.CellType.Cell){ // regular cells
      const cellValue = p.getCellData(r, c, false);
      const colValue = p.columns[c].binding;
      
      switch (colValue){
        case 'aplyStrtDt' :
          cell.textContent = DateUtil.formatStringDate(cellValue);
          break;
        case 'aplyEndDt' :
          cell.textContent = DateUtil.formatStringDate(cellValue);
          break;          
        default :
          break;
      }

    }
  }

  /**
   *  Search Form Send : 목록 조회 
   */
  public click_Search(){
    const validResult = this.formUtil.formValidMessage(this.searchForm, this.searchVo);
    if(validResult === 'true'){ 
      this.potSmPrmtmgmtService_selectPrmtList(0);
    }else{ //  이상이 있는 경우 
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   *  파라미터 목록 조회 
   */
  public potSmPrmtmgmtService_selectPrmtList(pageIndex: number){
    this.searchVo.pageIndex = pageIndex;
    this.potSmPrmtmgmtService.selectPrmtList(this.searchVo).subscribe(res => {
      if(ArrayUtil.isNotEmpty(res.resultList)) {
        this.gridList = new wjcCore.CollectionView(res.resultList);
        this.paging.pagingInfo = res.paginationInfo;
      }else{
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.gridList = new wjcCore.CollectionView<any>([]);
        this.paging.init();
      }
      this.gridList.currentPosition = -1;
      this.detlVo = new PotSymtPrmtVo();
      this.isRegist = false;
      this.detlEdit = false;
    });
  }

  /**
   * Modifier le paging
   * PagingInfo Change Event : 페이징 변경 
   */
  public event_changedPagingInfo(pagingInfo: PaginationInfoVo){
    this.formUtil.pagingToVo(this.searchVo, pagingInfo);
    if(pagingInfo.totalRecordCount > 0){
      this.potSmPrmtmgmtService_selectPrmtList(this.searchVo.pageIndex);
    }
  }

  /**
   * Sélectionner une grille
   * Grid Select Event : 그리드 선택
   */
  public event_selectGrid(value:any){
    this.isRegist = false;
    if(value.row >= 0){
      this.detlVo = ObjectUtil.copy(this.gridList.currentItem);
      this.detlVo.aplyStrtDt = DateUtil.formatStringDate(this.detlVo.aplyStrtDt);
      this.detlVo.aplyEndDt = DateUtil.formatStringDate(this.detlVo.aplyEndDt);
      this.detlEdit = true;
    }
  }

  /**
   *  [New]Button 처리 : 등록작업 준비 
   */
  public click_New(){
    this.detlVo = new PotSymtPrmtVo();
    this.isRegist = true;
    this.detlEdit = true;
  }

  /**
   *  등록 버튼 click 
   */
  public click_Regist(){
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if(validResult === 'true'){
      this.potSmPrmtmgmtService.insertPrmt(this.detlVo).subscribe(res => {
        if(res.resultVo.resultNm === 'success'){
          this.formUtil.toastrMessage('info', 'msg.00084', 'T_INFO');
          this.potSmPrmtmgmtService_selectPrmtList(0);
        } else if(res.resultVo.resultNm === 'duplication'){
          const str = this.localeService.translate('L_PRMT_ID');
          const msg = this.localeService.messageformat('msg.00092', [str]);
          this.formUtil.modalMessage('warning', msg, 'T_WARN');
        } else if(res.resultVo.resultNm === 'dtDuplication'){
          this.formUtil.modalMessage('warning', 'msg.00665', 'T_WARN');
        }
      });
    }else{ //  이상이 있는 경우 
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   *  수정 버튼 click 
   */
  public click_Update(){
    if(StringUtil.isBlank(this.detlVo.prmtId)){
      this.formUtil.modalMessage('warning', 'msg.00098', 'T_WARN');
      return;
    }
    this.detlVo.prmtId = this.detlVo.prmtId.trim();
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if(validResult === 'true'){
      this.potSmPrmtmgmtService.updatePrmt(this.detlVo).subscribe(res => {
        if(res.resultVo.resultNm === 'success'){
          this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
          this.potSmPrmtmgmtService_selectPrmtList(this.searchVo.pageIndex);
        } else if(res.resultVo.resultNm === 'duplication'){
          const str = this.localeService.translate('L_PRMT_ID');
          const msg = this.localeService.messageformat('msg.00092', [str]);
          this.formUtil.modalMessage('warning', msg, 'T_WARN');
        } else if(res.resultVo.resultNm === 'dtDuplication'){
          this.formUtil.modalMessage('warning', 'msg.00665', 'T_WARN');
        }
      });
    }else{ //  이상이 있는 경우 
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   *  삭제 버튼 click 
   */
  public click_Delete(){
    if(StringUtil.isBlank(this.detlVo.prmtId)){
      this.formUtil.modalMessage('warning', 'msg.00087', 'T_WARN');
      return;
    }
    this.formUtil.confirmMessage((confirmResult)=>{
      if(confirmResult){
        this.potSmPrmtmgmtService.deletePrmt(this.detlVo).subscribe(res => {
          if(res.resultVo.resultNm === 'success'){
            this.formUtil.modalMessage('info', 'msg.00086', 'INFO');
            this.potSmPrmtmgmtService_selectPrmtList(0);
          }
        });
      }
    }, 'msg.00004', 'L_CFRM');
  }

  /**
   *  History icon 클릭시 이력정보 표시 
   */
  public click_History(){
    this.formUtil.showHistory(this.detlVo);
  }
}
