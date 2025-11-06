import { Component, Injectable, OnInit, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';

import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import * as wjcGrid from '@grapecity/wijmo.grid';
import * as wjcCore from '@grapecity/wijmo';

import { ObjectUtil, PipeUtil } from 'cmm-lib';
import { ArrayUtil } from 'cmm-lib';
import { DateUtil } from 'cmm-lib';
import { WijmoUtil } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { PageHeaderVo } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { CmmPagingComponent } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { PotSymtEmlSmsEmlVo } from '../model/pot-symt-emlsms-eml-vo';
import { PotSymtEmlSmsService } from '../service/pot-symt-emlsms.service';

@Injectable()
export class PotSymt0304001ResolveService {
  constructor(
    private comCodeService: CmmCodeService
  ) { }

  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return this.comCodeService.setCodeList('COM_0022,COM_0041');
  }
}

/**
 * 메일관리 화면
 *
 * jsj
 */
@Component({
  selector: 'pot-symt0304001',
  templateUrl: './pot-symt0304001.component.html',
  styleUrls: ['./pot-symt0304001.component.css']
})
export class PotSymt0304001Component extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;

  public searchVo: PotSymtEmlSmsEmlVo = new PotSymtEmlSmsEmlVo();
  public searchForm: FormGroup;
  public searchRange: Array<string>;

  public detlVo: PotSymtEmlSmsEmlVo = new PotSymtEmlSmsEmlVo();

  public gridList: wjcCore.CollectionView;

  @ViewChild('paging') private paging: CmmPagingComponent;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private potSymtEmlSmsService: PotSymtEmlSmsService,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.pageHeader.title = 'T_EML_MGMT';
    this.pageHeader.scrnId = this.scrnId;

    this.searchForm = this.formUtil.getFormGroup(this.searchVo, this.searchVo.searchValid);
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_Reset(); // 검색조건 초기화
    });
  }

  /**
   * 조회영역 초기화
   */
  public click_Reset(){
    this.searchVo = new PotSymtEmlSmsEmlVo();
    this.searchVo.searSndrDttmStrt = DateUtil.getToday(-7);
    this.searchVo.searSndrDttmEnd = DateUtil.getToday();
    this.searchRange = [this.searchVo.searSndrDttmStrt, this.searchVo.searSndrDttmEnd];

    this.gridList = new wjcCore.CollectionView<any>([]);
    this.paging.init();

    this.detlVo = new PotSymtEmlSmsEmlVo();
  }

  /**
   * 그리드 초기화
   */
  public event_initGrid(flexGrid: WjFlexGrid){
    const gridLayout = [
      {header: 'L_EML_TTLE',    binding: 'emlTtle',   width: '2*',align: 'left'}, // 메일제목
      {header: 'L_BSOP_CLSF_CD',binding: 'bsopClsfCd',width: '*', align: 'left', dataMap: WijmoUtil.buildDataMap('COM_0022')}, // 업무분류코드
      {header: 'L_SNDR_ID',     binding: 'sndrId',    width: '*', align: 'left'}, // 발송자ID
      {header: 'L_RCVR_ID',     binding: 'rcvrId',    width: '*', align: 'left'}, // 수신자ID
      {header: 'L_SNDR_DTTM',   binding: 'sndrDttm',  width: '*', align: 'center'}, // 발송일시
      {header: 'L_EML_STTS_CD', binding: 'emlSttsCd', width: '*', align: 'center', dataMap: WijmoUtil.buildDataMap('COM_0041')} // 메일상태코드
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
    flexGrid.itemFormatter = this.flexGrid_itemFormatter;
  }

  private flexGrid_itemFormatter(p: wjcGrid.GridPanel, r: number, c: number, cell: HTMLElement) {
    if(p.cellType === wjcGrid.CellType.Cell){ // regular cells
      const cellValue = p.getCellData(r, c, false);
      const binding = p.columns[c].binding;
      switch (binding){
        case 'sndrDttm' :
          cell.textContent = PipeUtil.timestamp(cellValue);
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
      this.potSymtEmlSmsService_selectEmlList(0);
    }else{ // 이상이 있는 경우
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * 메일목록조회
   */
  public potSymtEmlSmsService_selectEmlList(pageIndex: number){
    this.searchVo.pageIndex = pageIndex;
    this.potSymtEmlSmsService.selectEmlList(this.searchVo).subscribe(res => {
      if(ArrayUtil.isNotEmpty(res.resultList)) {
        this.gridList = new wjcCore.CollectionView(res.resultList);
        this.paging.pagingInfo = res.paginationInfo;
      }else{
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.gridList = new wjcCore.CollectionView<any>([]);
        this.paging.init();
      }
      this.gridList.currentPosition = -1;
      this.detlVo = new PotSymtEmlSmsEmlVo();
    });
  }

  /**
   * 페이징 변경
   */
  public event_changedPagingInfo(pagingInfo: PaginationInfoVo){
    this.formUtil.pagingToVo(this.searchVo, pagingInfo);
    if(pagingInfo.totalRecordCount > 0){ 
      this.potSymtEmlSmsService_selectEmlList(this.searchVo.pageIndex);
    }
  }

  /**
   * 그리드 선택
   */
  public event_selectGrid(value:any){
    if(value.row >= 0){
      this.detlVo = ObjectUtil.copy(this.gridList.currentItem);
    }
  }

  /**
   * 재전송
   */
  public click_ReSend(){
    this.potSymtEmlSmsService.updateEmlSend(this.detlVo).subscribe(res => {
      if(res.resultVo.resultNm === 'success'){
        this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
        this.potSymtEmlSmsService_selectEmlList(this.searchVo.pageIndex);
      } else {
        const msg = this.localeService.messageformat(res.resultVo.resultNm);
        this.formUtil.modalMessage('warning', msg, 'T_WARN');
      }
    });
  }

  /**
   * 발송일시 변경
   */
  public event_changedRange(value: Array<string>){
    this.searchVo.searSndrDttmStrt = value[0];
    this.searchVo.searSndrDttmEnd = value[1];
  }

  /**
   * 이력정보 표시
   */
  public click_History(){
    this.formUtil.showHistory(this.detlVo);
  }

}
