import { Component, OnInit, Injectable, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { RouterStateSnapshot, ActivatedRouteSnapshot } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';

import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import * as wjcGrid from '@grapecity/wijmo.grid';
import * as wjcCore from '@grapecity/wijmo';

import { ObjectUtil, PipeUtil } from 'cmm-lib';
import { ArrayUtil } from 'cmm-lib';
import { DateUtil } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { WijmoUtil } from 'cmm-lib';
import { PageHeaderVo } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { FileVo } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
import { CmmFileService } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { CmmFileMultiUploadComponent } from 'cmm-lib';
import { CmmPagingComponent } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';

import { PotMyptSrrmVo } from '../model/pot-mypt-srrm-vo';
import { PotMyptSrrmService } from '../service/pot-mypt-srrm.service';

@Injectable()
export class PotMypt0105005ResolveService {

  constructor(
    private comCodeService: CmmCodeService
  ){}

  public codeSet = 'COM_0033, POT_0003';
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot){
    return this.comCodeService.setCodeList(this.codeSet);
  }
}

/**
 * 자료실 게시판
 *
 * jsj
 */
@Component({
  selector: 'pot-mypt0105005',
  templateUrl: './pot-mypt0105005.component.html',
  styleUrls: ['./pot-mypt0105005.component.css']
})

export class PotMypt0105005Component extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;

  public searchVo: PotMyptSrrmVo = new PotMyptSrrmVo();
  public searchForm: FormGroup;
  public searchRange: Array<string>;

  public detlVo: PotMyptSrrmVo = new PotMyptSrrmVo();
  public detlForm: FormGroup;

  public gridList: wjcCore.CollectionView;

  @ViewChild('paging') private paging: CmmPagingComponent;
  @ViewChild('fileUploader') uploader: CmmFileMultiUploadComponent;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmFileService: CmmFileService,
    private potMyptSrrmService: PotMyptSrrmService,
    public  elRef: ElementRef
  ) {
    super(elRef);
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  /**
   * 초기값 설정
   */
  ngOnInit() {
    this.pageHeader.title = 'T_SRRM';
    this.pageHeader.scrnId = this.scrnId;

    this.searchForm = this.formUtil.getFormGroup(this.searchVo, this.searchVo.searchValid);
    this.detlForm = this.formUtil.getFormGroup(this.detlVo, this.detlVo.inputValid);
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_Reset();
    });
  }

  /**
   * 그리드 초기화
   */
  public event_initGrid(flexGrid: WjFlexGrid){
    const gridLayout = [
      {header: 'L_NO',        binding: 'drnum',       width: 50,    align: 'center'},
      {header: 'L_DTA_TP',    binding: 'srrmTpCd',    width: '*',   align: 'center', dataMap: WijmoUtil.buildDataMap('POT_0003')},
      {header: 'L_TTLE',      binding: 'srrmTtle',    width: '2*',  align: 'left'  },
      {header: 'L_ATCH',      binding: 'atchFileNm',  width: '2*',  align: 'left'  },
      {header: 'L_MDPN',      binding: 'mdpnNm',      width: '*',   align: 'left'  },
      {header: 'L_MAKE_DTTM', binding: 'makeDttm',    width: 140,   align: 'center'}
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
    flexGrid.itemFormatter = this.flexGrid_itemFormatter;
  }

  private flexGrid_itemFormatter(p: wjcGrid.GridPanel, r: number, c: number, cell: HTMLElement) {
    if(p.cellType === wjcGrid.CellType.Cell){ // regular cells
      const cellValue = p.getCellData(r, c, false);
      const binding = p.columns[c].binding;
      switch (binding){
        case 'makeDttm' :
          cell.textContent = PipeUtil.timestamp(cellValue);
          break;
        default :
          break;
      }
    }
  }

  /**
   * 조회영역 초기화
   */
  public click_Reset(){
    this.searchVo = new PotMyptSrrmVo();
    this.searchVo.searchKeywordFrom = DateUtil.getToday(-30);
    this.searchVo.searchKeywordTo = DateUtil.getToday();
    this.searchRange = [this.searchVo.searchKeywordFrom, this.searchVo.searchKeywordTo];

    this.gridList = new wjcCore.CollectionView<any>([]);
    this.paging.init();
    this.detlVo = new PotMyptSrrmVo();
    this.uploader.setDownloader([]);
  }

  /**
   * 목록 조회
   */
  public click_Search(){
    const validResult = this.formUtil.formValidMessage(this.searchForm, this.searchVo);
    if(validResult === 'true') {
      this.potMyptSrrmService_selectSrrmList(0);
    }else{
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   *  조회 리스트
   */
  public potMyptSrrmService_selectSrrmList(pageIndex: number){
    this.searchVo.pageIndex = pageIndex;
    this.potMyptSrrmService.selectSrrmList(this.searchVo).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        this.gridList = new wjcCore.CollectionView(res.resultList);
        this.paging.pagingInfo = res.paginationInfo;
      } else {
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.gridList = new wjcCore.CollectionView<any>([]);
        this.paging.init();
      }
      this.gridList.currentPosition = -1; // 목록 select 해제
      this.detlVo = new PotMyptSrrmVo(); // Detail 초기화
      this.uploader.setDownloader([]);
    });
  }

  /**
   * PagingInfo Change Event
   */
  public event_changedPagingInfo(pagingInfo: PaginationInfoVo){
    this.formUtil.pagingToVo(this.searchVo, pagingInfo);
    if(pagingInfo.totalRecordCount > 0){ 
      this.potMyptSrrmService_selectSrrmList(this.searchVo.pageIndex);
    }
  }

  /**
   * Grid Select Event
   */
  public event_selectGrid(value:any){
    if(value.row >= 0){
      this.detlVo = ObjectUtil.copy(this.gridList.currentItem);
      this.potMyptSrrmService.selectSrrm(this.detlVo).subscribe(res => {
        this.detlVo = res.resultVo;
        this.selectFileInfo();
      });
    }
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
  public event_changedRange(value: Array<string>){
    this.searchVo.searchKeywordFrom = value[0];
    this.searchVo.searchKeywordTo = value[1];
  }

}
