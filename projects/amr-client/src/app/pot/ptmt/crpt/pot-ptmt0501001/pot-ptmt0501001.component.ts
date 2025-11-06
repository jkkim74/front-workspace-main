import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { Component, Injectable, OnInit, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';

import * as wjcCore from '@grapecity/wijmo';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';

import { ArrayUtil, WijmoUtil } from 'cmm-lib';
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
import { ObjectUtil } from 'cmm-lib';
import { PageHeaderVo } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { PotPtmtCrptService } from '../service/pot-ptmt-crpt.service';
import { PotPtmtCrptDclrVo } from '../model/pot-ptmt-crptdclr-vo';

@Injectable()
export class PotPtmt0501001ResolveService {
  constructor(
    private comCodeService: CmmCodeService
  ) { }

  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return Promise.all([
      this.comCodeService.setComCodeList('COM_0043,COM_0045,COM_9308')
    ]);
  }
}

/**
 * !==부패신고관리 관리==!
 */
@Component({
  selector: 'pot-ptmt0501001',
  templateUrl: './pot-ptmt0501001.component.html',
  styleUrls: ['./pot-ptmt0501001.component.css']
})
export class PotPtmt0501001Component extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;

  public searchVo: PotPtmtCrptDclrVo = new PotPtmtCrptDclrVo();
  public searchForm: FormGroup;
  public searchRange: Array<string>;

  public detlVo: PotPtmtCrptDclrVo = new PotPtmtCrptDclrVo();
  public detlForm: FormGroup;

  public gridList: wjcCore.CollectionView;

  public isRegist = false;

  @ViewChild('paging') private paging: CmmPagingComponent;
  @ViewChild('fileUploader') uploader: CmmFileMultiUploadComponent;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmFileService: CmmFileService,
    private potPtmtCrptService: PotPtmtCrptService,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.pageHeader.title = 'T_COMP_DCLR_MGMT';
    this.pageHeader.scrnId = this.scrnId;

    this.searchForm = this.formUtil.getFormGroup(this.searchVo);
    this.detlForm = this.formUtil.getFormGroup(this.detlVo, this.detlVo.registerValid);
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_Reset(); // 검색조건 초기화
    });
  }

  /**
   * Réinitialiser
   * !== 초기화 ==!
   */
  public click_Reset() {
    this.searchVo = new PotPtmtCrptDclrVo();
    this.searchVo.acapDttmFrom = DateUtil.getToday(-7);
    this.searchVo.acapDttmTo = DateUtil.getToday();
    this.searchRange = [this.searchVo.acapDttmFrom, this.searchVo.acapDttmTo];

    this.gridList = new wjcCore.CollectionView<any>([]);
    this.paging.init();

    this.detlVo = new PotPtmtCrptDclrVo();
    this.isRegist = false;
  }

  /**
   * !==부패신고관리 그리드==!
   */
  public event_initGrid(gridList: WjFlexGrid) {
    const gridHeader = [
      {header: 'L_NO',                binding: 'rnum',               width: 60,   align: 'center'}, // N° !==번호==!
      {header: 'L_COMP_TTLE',         binding: 'crptDclrTtleVal',    width: '3*', align: 'left'}, //  !==민원제목==!
      {header: 'L_COMP_TP_CD',        binding: 'crptDclrTpCd',       width: '*',  align: 'left', dataMap: WijmoUtil.buildDataMap('COM_0043')}, // !==민원구분코드명==!
      {header: 'L_COMP_PRCS_STTS_CD', binding: 'crptDclrPrcsSttsCd', width: '2*', align: 'center', dataMap: WijmoUtil.buildDataMap('COM_9308')}, // !==민원처리상태코드명==!
      {header: 'L_SAVE_TP_CD',        binding: 'crptDclrSaveTpCd',   width: '*',  align: 'center', dataMap: WijmoUtil.buildDataMap('COM_0045')} // !==저장구분코드명==!
    ];
    const grid = new ColumnProvider(gridList, gridHeader);
  }

  /**
   * !==부패신고관리 조회==!
   */
  public click_Search() {
    const validResult = this.formUtil.formValidMessage(this.searchForm, this.searchVo);
    if(validResult === 'true') {
      this.potiPmCompService_selectCrptDclrList(0);
    } else {
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * !==부패신고관리 목록 조회==!
   */
  public potiPmCompService_selectCrptDclrList(pageIndex: number) {
    this.searchVo.pageIndex = pageIndex;
    this.potPtmtCrptService.selectCrptDclrList(this.searchVo).subscribe(res => {
      if(ArrayUtil.isNotEmpty(res.resultList)) {
        this.gridList = new wjcCore.CollectionView(res.resultList);
        this.paging.pagingInfo = res.paginationInfo;
      } else {
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.gridList = new wjcCore.CollectionView<any>([]);
        this.paging.init();
      }
      this.gridList.currentPosition = -1;
      this.detlVo = new PotPtmtCrptDclrVo();
      this.uploader.setDownloader([]);
    });
  }

  /**
   * !==부패신고관리 페이지 이동==!
   */
  public event_changedPagingInfo(pagingInfo: PaginationInfoVo) {
    this.formUtil.pagingToVo(this.searchVo, pagingInfo);
    if(pagingInfo.totalRecordCount > 0) { 
      this.potiPmCompService_selectCrptDclrList(this.searchVo.pageIndex);
    }
  }

  /**
   * !==부패신고관리 그리드 선택==!
   */
  public event_selectGrid(value:any) {
    if(value.row >= 0) {
      this.detlVo = ObjectUtil.copy(this.gridList.currentItem); 
      this.selectFileInfo();
      // COM_9308(민원처리상태코드): N01(접수), N02(처리중), N03(완료), N04(보류)
      if( this.detlVo.crptDclrSaveTpCd === 'A' // 자동저장
       || this.detlVo.crptDclrPrcsSttsCd === 'N03'
       || this.detlVo.crptDclrPrcsSttsCd === 'N04' ) {
        this.isRegist = false;
      } else {
        if(this.detlVo.crptDclrPrcsSttsCd === 'N01') {
          this.detlVo.crptDclrPrcsSttsCd = '';
        }
        this.isRegist = true;
      }
    }
  }

  /**
   * !==부패신고관리 처리==!
   */
  public click_crptDclrPrcs() {
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if(validResult === 'true') {
      this.potPtmtCrptService.updateCrptDclrPrcs(this.detlVo).subscribe(res => {
        this.formUtil.toastrMessage('info', 'msg.00116', 'T_INFO');
        this.potiPmCompService_selectCrptDclrList(this.searchVo.pageIndex);
      });
    } else { // 이상이 있는 경우
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * !==첨부파일 조회==!
   */
  private selectFileInfo() {
    const fileList = [];
    if(this.detlVo.atchFileId) {
      this.cmmFileService.selectFiles(this.detlVo.atchFileId).subscribe(res => {
        const resItems = res.result;
        for (const item of resItems) {
          const fileVo = <FileVo>item;
          fileList.push(fileVo);
        }
        this.uploader.setDownloader(fileList);
      });
    } else {
      this.uploader.setDownloader(fileList);
    }
  }

  /**
   * !==부패신고관리 범위달력 이벤트==!
   */
  public event_changedRange(value: Array<string>): void {
    this.searchVo.acapDttmFrom = value[0];
    this.searchVo.acapDttmTo = value[1];
  }

  /**
   * !== 부조리신고 history 조회 ==!
   */
  public click_History() {
    this.formUtil.showHistory(this.detlVo);
  }
}
