
import { Component, OnInit, Injectable, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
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

import { PotMyptFaqService } from '../service/pot-mypt-faq.service';
import { PotMyptFaqVo } from '../model/pot-mypt-faq-vo';

@Injectable()
export class PotMypt0106001ResolveService {
  constructor(
    private comCodeService: CmmCodeService
  ){}
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot){
    return this.comCodeService.setCodeList('COM_0022');
  }
}

/**
 * FAQ 게시판입니다.
 *
 * jsj
 */
@Component({
  selector: 'pot-mypt0106001',
  templateUrl: './pot-mypt0106001.component.html',
  styleUrls: ['./pot-mypt0106001.component.css']
})
export class PotMypt0106001Component extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;
  
  public searchVo: PotMyptFaqVo = new PotMyptFaqVo();
  public searchForm: FormGroup;
  public searchRange: Array<string>;
  
  public detlVo: PotMyptFaqVo = new PotMyptFaqVo();
  public detlForm: FormGroup;

  public gridList: wjcCore.CollectionView;

  @ViewChild('paging') private paging: CmmPagingComponent;
  @ViewChild('fileUploader') uploader: CmmFileMultiUploadComponent;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmFileService: CmmFileService,
    private potMyptFaqService: PotMyptFaqService,
    public  elRef: ElementRef
  ) {
    super(elRef);
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.pageHeader.title = 'T_FAQ';
    this.pageHeader.scrnId = this.scrnId;

    this.searchForm = this.formUtil.getFormGroup(this.searchVo, this.searchVo.searchValid);
    this.detlForm = this.formUtil.getFormGroup(this.detlVo, this.detlVo.inputValid);
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_Reset(); // 검색조건 초기화
    });
  }

  /**
   * grid Initialize : 그리드 초기화
   */
  public event_initGrid(flexGrid: WjFlexGrid){
    const gridLayout = [
      {header: 'L_NO',      binding: 'faqSrno',        width: 50,    align: 'center'},
      {header: 'L_FAQ_TP',  binding: 'faqTpCd',     width: '*',   align: 'center', dataMap: WijmoUtil.buildDataMap('COM_0022')},
      {header: 'L_TTLE',    binding: 'faqTtle',     width: '2*',  align: 'left'  },
      {header: 'L_ATCH',    binding: 'atchFileNm',  width: '2*',  align: 'left'  },
      {header: 'L_MDPN',    binding: 'mdpnNm',      width: '*',   align: 'left'  },
      {header: 'L_MAKE_DTTM', binding: 'makeDttm',  width: 140,   align: 'center'}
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
    this.searchVo = new PotMyptFaqVo();
    
    this.gridList = new wjcCore.CollectionView<any>([]);
    this.paging.init();
    this.detlVo = new PotMyptFaqVo();
    this.uploader.setDownloader([]);
  }

  /**
   * 조회
   */
  public click_Search(){
    const validResult = this.formUtil.formValidMessage(this.searchForm, this.searchVo);
    if(validResult === 'true'){ 
      this.potMyptFaqService_selectFaqList(0); // 목록 조회
    }else{
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * FAQ 목록 조회
   */
  public potMyptFaqService_selectFaqList(pageIndex: number){
    this.searchVo.pageIndex = pageIndex;
    this.potMyptFaqService.selectFaqList(this.searchVo).subscribe(res => {
      if(ArrayUtil.isNotEmpty(res.resultList)){
        this.gridList = new wjcCore.CollectionView(res.resultList);
        this.paging.pagingInfo = res.paginationInfo;
      }else{
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.gridList = new wjcCore.CollectionView<any>([]);
        this.paging.init();
      }
      this.gridList.currentPosition = -1;
      this.detlVo = new PotMyptFaqVo();
      this.uploader.setDownloader([]);
    });
  }

  /**
   * PagingInfo Change Event
   */
  public event_changedPagingInfo(pagingInfo: PaginationInfoVo){
    this.formUtil.pagingToVo(this.searchVo, pagingInfo); // 페이지정보 SearchVo에 세팅
    if(pagingInfo.totalRecordCount > 0){ 
      this.potMyptFaqService_selectFaqList(this.searchVo.pageIndex); // 목록 재조회
    }
  }

  /**
   * Grid Select Event
   */
  public event_selectGrid(value: any){
    if(value.row >= 0){
      this.detlVo = ObjectUtil.copy(this.gridList.currentItem);
      this.potMyptFaqService.selectFaq(this.detlVo).subscribe(res => {
        this.detlVo = res.resultVo;
        this.selectFileInfo();
      });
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

}
