import { Component, OnInit, ViewChild, Injectable, ElementRef, AfterViewInit } from '@angular/core';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';

import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';

import { ArrayUtil, PipeUtil } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { CmmFileMultiUploadComponent } from 'cmm-lib';
import { CmmFileService } from 'cmm-lib';
import { CmmPagingComponent } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
import { DateUtil } from 'cmm-lib';
import { FileVo } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { PageHeaderVo } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { PotMyptNtcMtrService } from '../service/pot-mypt-ntcmtr.service';
import { PotMyptNtcMtrVo } from '../model/pot-mypt-ntcmtr-vo';
import { StringUtil } from 'cmm-lib';
import { WijmoUtil } from 'cmm-lib';
import { TabsetComponent } from 'ngx-bootstrap/tabs';

@Injectable()
export class PotMypt0105001ResolveService {
  constructor(
    private comCodeService: CmmCodeService
  ){}
  public codeSet = 'POT_0004, COM_0016, COM_0033';
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot){
    return this.comCodeService.setCodeList(this.codeSet);
  }
}

/**
 * 공지사항 게시판
 *
 * jsj
 */
@Component({
  selector: 'pot-mypt0105001',
  templateUrl: './pot-mypt0105001.component.html',
  styleUrls: ['./pot-mypt0105001.component.css']
})
export class PotMypt0105001Component extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;
  
  public searchVo: PotMyptNtcMtrVo = new PotMyptNtcMtrVo();
  public searchForm: FormGroup;
  public searchRange: Array<string>;
  
  public detlVo: PotMyptNtcMtrVo = new PotMyptNtcMtrVo();
  public detlForm: FormGroup;

  public gridList: wjcCore.CollectionView;
  public indivList: wjcCore.CollectionView;

  @ViewChild('paging') private paging: CmmPagingComponent;
  @ViewChild('indivPaging') private indivPaging: CmmPagingComponent;
  @ViewChild('fileUploader') uploader: CmmFileMultiUploadComponent;
  @ViewChild('tabSet') public tabSet: TabsetComponent;
  @ViewChild('flexGrid') private flexGrid: WjFlexGrid;
  @ViewChild('indivGrid') private indivGrid: WjFlexGrid;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmFileService: CmmFileService,
    private potMyptNtcMtrService: PotMyptNtcMtrService,
    public  elRef: ElementRef
  ) {
    super(elRef);
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.pageHeader.title = 'T_NTC';
    this.pageHeader.scrnId = this.scrnId;

    this.searchForm = this.formUtil.getFormGroup(this.searchVo, this.searchVo.searchValid);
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
    this.searchVo = new PotMyptNtcMtrVo();
    this.searchVo.makeDttmFrom = DateUtil.getToday(-30);
    this.searchVo.makeDttmTo = DateUtil.getToday();
    this.searchRange = [this.searchVo.makeDttmFrom, this.searchVo.makeDttmTo];

    this.gridList = new wjcCore.CollectionView<any>([]);
    this.indivList = new wjcCore.CollectionView<any>([]);
    this.paging.init();
    this.indivPaging.init();
    this.detlVo = new PotMyptNtcMtrVo();
    this.uploader.setDownloader([]);
  }

  /**
   * Tab 선택시 이벤트
   */
  public event_selectTab(tabIndex: number, event: any){
    if(!event.hasOwnProperty('tabset')){
      return;
    }

    if(tabIndex === 0){
      this.flexGrid.invalidate();
      this.potMyptNtcMtrService_selectNtcmtrList(0);
    }else if(tabIndex === 1){
      this.indivGrid.invalidate();
      this.potMyptNtcMtrService_selectIndivNtcmtrList(0);
    }
  }

  /**
   * 그리드 초기화
   */
  public event_initGrid(flexGrid: WjFlexGrid){
    const gridLayout = [
      {header: 'L_NO',          binding: 'drnum',         width: 50,    align: 'center'},
      {header: 'L_NTCN_TP',     binding: 'ntcTpCd',       width: '*',   align: 'center', dataMap: WijmoUtil.buildDataMap('POT_0004')},
      {header: 'L_TTLE',        binding: 'ntcTtle',       width: '2*',  align: 'left'  },
      {header: 'L_MDPN',        binding: 'mdpnNm',        width: '*',   align: 'left'  },
      {header: 'L_MAKE_DT',     binding: 'makeDttm',      width: '*',   align: 'center'},
      {header: 'L_INQT_CNT',    binding: 'inqtCnt',       width: '*',   align: 'center'}
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
    flexGrid.itemFormatter = this.flexGrid_itemFormatter;
  }

  private flexGrid_itemFormatter(p: wjcGrid.GridPanel, r: number, c: number, cell: HTMLElement) {
    if(p.cellType === wjcGrid.CellType.Cell){ // regular cells
      const cellValue = p.getCellData(r, c, false);
      const binding = p.columns[c].binding;
      var formatValue = p.getCellData(r, c, true);
      switch (binding){
        case 'makeDttm' :
          formatValue = PipeUtil.timestamp(cellValue);
          break;
        default :
          break;
      }

      let html = '';

      if( p.rows[r].dataItem.emrgNtcYn === 'Y' ){
          html = '<div><font color="red">' + formatValue + '</font></div>';
      }else{
          html = '<div>' + formatValue + '</div>';
      }

      // 셀 적용
      if (cell.innerHTML !== html) {
        cell.innerHTML = html;
      }
    }
  }

  /**
   * 목록 조회
   */
  public click_Search(){
    const validResult = this.formUtil.formValidMessage(this.searchForm, this.searchVo);
    if(validResult === 'true'){ // Form Validation
      if(this.tabSet.tabs[1].active){
        this.potMyptNtcMtrService_selectIndivNtcmtrList(0);
      }else{
        this.potMyptNtcMtrService_selectNtcmtrList(0);
      }
    }else{
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * PagingInfo Change Event
   */
  public event_changedPagingInfo(pagingInfo: PaginationInfoVo){
    this.formUtil.pagingToVo(this.searchVo, pagingInfo);
    if(pagingInfo.totalRecordCount > 0){ 
      this.potMyptNtcMtrService_selectNtcmtrList(this.searchVo.pageIndex);
    }
  }

  /**
   * PagingInfo Change Event
   */
  public event_indiv_changedPagingInfo(pagingInfo: PaginationInfoVo){
    this.formUtil.pagingToVo(this.searchVo, pagingInfo);
    if(pagingInfo.totalRecordCount > 0){ 
      this.potMyptNtcMtrService_selectIndivNtcmtrList(this.searchVo.pageIndex);
    }
  }

  /**
   * 그리드 선택
   */
  public event_selectGrid(value: any){
    if(value.row >= 0){
      this.detlVo = this.gridList.currentItem;
      this.potMyptNtcMtrService.selectNtcmtr(this.detlVo).subscribe(res => {
        if(StringUtil.isNotEmpty(res.resultVo)){
          this.detlVo = res.resultVo;
          this.selectFileInfo();
        }
      });
    }
  }

  /**
   * 그리드 선택
   */
  public event_selectIndivGrid(value: any){
    if(value.row >= 0){
      this.detlVo = this.indivList.currentItem;
      this.potMyptNtcMtrService.selectNtcmtr(this.detlVo).subscribe(res => {
        if(StringUtil.isNotEmpty(res.resultVo)){
          this.detlVo = res.resultVo;
          this.selectFileInfo();
        }
      });
    }
  }

  /**
   *  조회 리스트
   */
  public potMyptNtcMtrService_selectNtcmtrList(pageIndex: number){
    this.searchVo.pageIndex = pageIndex;
    this.searchVo.indivYn = 'N';
    this.potMyptNtcMtrService.selectNtcmtrList(this.searchVo).subscribe(res => {
      if(ArrayUtil.isNotEmpty(res.resultList)){
        this.gridList = new wjcCore.CollectionView(res.resultList);
        this.paging.pagingInfo = res.paginationInfo;
      }else{
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.gridList = new wjcCore.CollectionView<any>([]);
        this.paging.init();
      }
      this.gridList.currentPosition = -1;
      this.detlVo = new PotMyptNtcMtrVo();
      this.uploader.setDownloader([]);
    });
  }

  /**
   *  조회 리스트
   */
  public potMyptNtcMtrService_selectIndivNtcmtrList(pageIndex: number){
    this.searchVo.pageIndex = pageIndex;
    this.searchVo.indivYn = 'Y';
    this.potMyptNtcMtrService.selectNtcmtrList(this.searchVo).subscribe(res => {
      if(ArrayUtil.isNotEmpty(res.resultList)){
        this.indivList = new wjcCore.CollectionView(res.resultList);
        this.indivPaging.pagingInfo = res.paginationInfo;
      }else{
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.indivList = new wjcCore.CollectionView<any>([]);
        this.indivPaging.init();
      }
      this.indivList.currentPosition = -1;
      this.detlVo = new PotMyptNtcMtrVo();
      this.uploader.setDownloader([]);
    });
  }

  /**
   * 첨부파일 조회
   */
  private selectFileInfo() {
    const fileList = [];
    if (this.detlVo.atchFileId) {
      this.cmmFileService.selectFiles(this.detlVo.atchFileId).subscribe(res => {
        const resItems = res.result;
        for (const item of resItems) {
          const fileVo = <FileVo>item;
          fileList.push(fileVo);
        }
        this.uploader.setDownloader(fileList);
      });
    }else {
      this.uploader.setDownloader(fileList);
    }
  }

  /**
   * 이력정보 표시
   */
  public click_History(){
    this.formUtil.showHistory(this.detlVo);
  }

  /**
   * 등록일자 조회
   */
   public event_changedRange(value){
    this.searchVo.makeDttmFrom = value[0];
    this.searchVo.makeDttmTo = value[1];
  }

}
