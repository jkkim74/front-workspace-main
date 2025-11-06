import { Component, OnInit, ElementRef, OnDestroy, AfterViewInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { saveAs } from 'file-saver';

import * as wjcCore from '@grapecity/wijmo';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import * as wjcGridXlsx from '@grapecity/wijmo.grid.xlsx';

import { ObjectUtil } from 'cmm-lib';
import { WijmoUtil } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
import { CmmSpinnerService } from 'cmm-lib';
import { CmmGatewayService } from 'cmm-lib';
import { CmmInjector } from 'cmm-lib';

import { PotComVrfcBaseDtlVo } from '../../model/pot-com-vrfc-base-dtl-vo';
import { PotComVrfcBaseVo } from '../../model/pot-com-vrfc-base-vo';
import { PotPopupService } from '../../service/pot-popup.service';

/**
 * 검증기준 일괄등록 팝업
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'pot-vrfc-all-set-popup',
  templateUrl: './pot-vrfc-all-set-popup.component.html',
  styleUrls: ['./pot-vrfc-all-set-popup.component.css']
})
export class PotVrfcAllSetPopupComponent implements OnInit, AfterViewInit, OnDestroy {
  public title = 'T_VRFC_BASE_INFO_BNDL_RGSR';
  public scrnId = '';
  private formUtil: FormUtil;

  /** inputParameter */
  public inputParam: any;
  /** outputParameter */
  public outputParam: any;

  public docCd = '';
  public docDtlCd = '';
  public docRprsCd = '';

  /** Grid List */
  public gridExcelList: wjcCore.CollectionView;
  public gridExportExcelList: wjcCore.CollectionView;

  /** VO, FROM */
  public searchForm: FormGroup;
  public searchVo: PotComVrfcBaseDtlVo = new PotComVrfcBaseDtlVo();

  public vrfcBaseVo: PotComVrfcBaseVo = new PotComVrfcBaseVo();

  private excelFile: File;

  public code0016 = [];
  private spinner = <CmmSpinnerService>CmmInjector.get(CmmSpinnerService);

  public importExcelLayout = [];
  public importExcelLayoutBase = [];

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    public cmmGateway: CmmGatewayService,
    private cmmCodeService: CmmCodeService,
    private potPopupService: PotPopupService,
    public bsModalRef: BsModalRef,
    private elRef: ElementRef
  ) {
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.scrnId = this.elRef.nativeElement.tagName.toUpperCase();
    this.searchForm = this.formUtil.getFormGroup(this.searchVo);
    
    this.code0016 = this.cmmCodeService.codeList.get('COM_0016');
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.formUtil.changeWinSize(); // selectBox resize
      this.click_Reset(); // 검색조건 초기화
      this.potPopupService_selectListVrfcDtlList();    
    });
  }
 
  ngOnDestroy(){
    if(this.bsModalRef.content){
      this.bsModalRef.content.closePopup = this.scrnId;
    }
  }

  /**
   * grid Initialize : 그리드 초기화
   * 헤더 및 컬럼의 레이아웃을 정의한다.
   */
  public event_initGrid(gridExcelList: WjFlexGrid){
    const gridHeader = [
      {header: 'L_ITRN',                  binding: 'itemSn',            width: '0.5*', minWidth: 50, align: 'center'},              // Ordre !==순번 ==!
      {header: 'L_TRGT_TBL_NM',           binding: 'trgtTblNm',         width: '1.5*', minWidth: 150, align: 'center'},              // 번역필요 !==대상테이블명 ==!
      {header: 'L_TRGT_COL_NM',           binding: 'trgtColNm',         width: '1.5*', minWidth: 150, align: 'center'},              // 번역필요 !==대상컬럼명 ==!
      {header: 'L_TRGT_ITEM_LBL_ID',      binding: 'bfhnVrfcClusLblId',    width: '*', minWidth: 150, align: 'center'},              // 번역필요 !==대상항목명 ==!
      {header: 'L_TRGT_ITEM_NM',          binding: 'bfhnVrfcClusNm',    width: '1.5*', minWidth: 150, align: 'center'},              // 번역필요 !==대상항목명 ==!
      // {header: 'L_BFHN_VRFC_CLUS_NM_FR',          binding: 'bfhnVrfcClusNmFr',    width: '1.5*', minWidth: 150, align: 'center'},              // 번역필요 !==대상항목명 ==!
      // {header: 'L_BFHN_VRFC_CLUS_NM_EN',          binding: 'bfhnVrfcClusNmEn',    width: '1.5*', minWidth: 150, align: 'center'},              // 번역필요 !==대상항목명 ==!
      // {header: 'L_BFHN_VRFC_CLUS_NM_KO',          binding: 'bfhnVrfcClusNmKo',    width: '1.5*', minWidth: 150, align: 'center'},              // 번역필요 !==대상항목명 ==!
      {header: 'L_CLUS_SORT_ORDR',        binding: 'clusSortOrdr',      width: '*', minWidth: 100, align: 'center'},              // 번역필요 !==항목정렬순서 ==!
      {header: 'L_COMN_CD_VRFC_YN',       binding: 'comnCdVrfcYn',      width: '1.2*', minWidth: 120, align: 'center', dataMap: WijmoUtil.buildDataMap(this.code0016)},
      {header: 'L_COMN_CD',               binding: 'comnCd',            width: '*', minWidth: 100, align: 'center'},              // Table de référence !==공통코드 ==!
      {header: 'L_INDV_CD_VRFC_YN',       binding: 'indvCdVrfcYn',      width: '1.2*', minWidth: 120, align: 'center', dataMap: WijmoUtil.buildDataMap(this.code0016)},              // 번역필요 !==개별코드검증여부 ==!
      {header: 'L_INDV_CD',               binding: 'indvCd',            width: '*', minWidth: 100, align: 'center'},              // 번역필요 !==개별코드테이블명 ==!
      {header: 'L_INDV_CD_TBL_NM',        binding: 'indvCdTblNm',       width: '1.2*', minWidth: 120, align: 'center'},              // 번역필요 !==개별코드컬럼명 ==!
      {header: 'L_INDV_CD_COL_NM',        binding: 'indvCdColNm',       width: '1.2*', minWidth: 120, align: 'center'},              // 번역필요 !==순번 ==!
      {header: 'L_INDV_CD_ADIT_QURY_CN',  binding: 'indvCdAditQuryCn',  width: '1.2*', minWidth: 120, align: 'center'},              // 번역필요 !==개별코드추가쿼리내용 ==!
      {header: 'L_ESNT_INP_VRFC_YN',      binding: 'esntInpVrfcYn',     width: '1.2*', minWidth: 120, align: 'center', dataMap: WijmoUtil.buildDataMap(this.code0016)},              // 번역필요 !==필수입력검증여부 ==!
      {header: 'L_AMT_QTY_VRFC_YN',       binding: 'amtQtyVrfcYn',      width: '1.2*', minWidth: 120, align: 'center', dataMap: WijmoUtil.buildDataMap(this.code0016)},              // 번역필요 !==금액수량검증여부 ==!
      {header: 'L_DT_VLDT_VRFC_YN',       binding: 'dtVldtVrfcYn',      width: '1.2*', minWidth: 120, align: 'center', dataMap: WijmoUtil.buildDataMap(this.code0016)},              // 번역필요 !==일자유효성검증여부 ==!
      {header: 'L_DT_VLDT_TP_CN',         binding: 'dtVldtTpCn',        width: '1.2*', minWidth: 120, align: 'center'},              // 번역필요 !==일자유효성검증형식 ==!
      {header: 'L_NUM_VLDT_VRFC_YN',      binding: 'numVldtVrfcYn',     width: '1.2*', minWidth: 120, align: 'center', dataMap: WijmoUtil.buildDataMap(this.code0016)},              // 번역필요 !==숫자유효성검증여부 ==!
      {header: 'L_CLUS_LEN_VRFC_YN',      binding: 'clusLenVrfcYn',     width: '1.2*', minWidth: 120, align: 'center', dataMap: WijmoUtil.buildDataMap(this.code0016)},              // 번역필요 !==항목길이검증여부 ==!
      {header: 'L_CLUS_LEN',              binding: 'clusLen',           width: '*', minWidth: 120, align: 'center'},              // 번역필요 !==항목길이 ==!
      {header: 'L_NUM_RSCO_VRFC_YN',      binding: 'numRscoVrfcYn',     width: '1.2*', minWidth: 120, align: 'center', dataMap: WijmoUtil.buildDataMap(this.code0016)},              // 번역필요 !==숫자자릿수검증여부 ==!
      {header: 'L_AL_RSCO',               binding: 'alRsco',            width: '*', minWidth: 120, align: 'center'},              // 번역필요 !==전체자릿수 ==!
      {header: 'L_DCML_UNDR_RSCO',        binding: 'dcmlUndrRsco',      width: '1.2*', minWidth: 120, align: 'center'},              // 번역필요 !==소수점미만자랏수 ==!
      {header: 'L_ERKY_ORDR',             binding: 'erkyOrdr',          width: '*', minWidth: 120, align: 'center'}              // 번역필요 !==오류키순서 ==!
    ];
    const gridExcel = new ColumnProvider(gridExcelList, gridHeader);
      gridExcelList.columnHeaders.rows.defaultSize = 52;
  }
  public event_initExcelGrid(gridExcelList: WjFlexGrid){
    const gridHeader = [
      {header: 'L_ITRN',                  binding: 'itemSn',            width: '0.5*', minWidth: 50, align: 'center'},              // Ordre !==순번 ==!
      {header: 'L_TRGT_TBL_NM',           binding: 'trgtTblNm',         width: '1.5*', minWidth: 150, align: 'left'},              // 번역필요 !==대상테이블명 ==!
      {header: 'L_TRGT_COL_NM',           binding: 'trgtColNm',         width: '1.5*', minWidth: 150, align: 'left'},              // 번역필요 !==대상컬럼명 ==!
      {header: 'L_TRGT_ITEM_LBL_ID',      binding: 'bfhnVrfcClusLblId',    width: '*', minWidth: 150, align: 'center'}, 
      //{header: 'L_BFHN_VRFC_CLUS_NM_FR',          binding: 'bfhnVrfcClusNmFr',    width: '1.5*', minWidth: 150, align: 'left'},              // 번역필요 !==대상항목명 ==!
      //{header: 'L_BFHN_VRFC_CLUS_NM_EN',          binding: 'bfhnVrfcClusNmEn',    width: '1.5*', minWidth: 150, align: 'left'},              // 번역필요 !==대상항목명 ==!
      //{header: 'L_BFHN_VRFC_CLUS_NM_KO',          binding: 'bfhnVrfcClusNmKo',    width: '1.5*', minWidth: 150, align: 'left'},
      {header: 'L_CLUS_SORT_ORDR',        binding: 'clusSortOrdr',      width: '*', minWidth: 100, align: 'center'},              // 번역필요 !==항목정렬순서 ==!
      {header: 'L_COMN_CD_VRFC_YN',       binding: 'comnCdVrfcYn',      width: '1.2*', minWidth: 120, align: 'center'},
      {header: 'L_COMN_CD',               binding: 'comnCd',            width: '*', minWidth: 100, align: 'center'},              // Table de référence !==공통코드 ==!
      {header: 'L_INDV_CD_VRFC_YN',       binding: 'indvCdVrfcYn',      width: '1.2*', minWidth: 120, align: 'center'},              // 번역필요 !==개별코드검증여부 ==!
      {header: 'L_INDV_CD',               binding: 'indvCd',            width: '*', minWidth: 100, align: 'center'},              // 번역필요 !==개별코드테이블명 ==!
      {header: 'L_INDV_CD_TBL_NM',        binding: 'indvCdTblNm',       width: '1.2*', minWidth: 120, align: 'left'},              // 번역필요 !==개별코드컬럼명 ==!
      {header: 'L_INDV_CD_COL_NM',        binding: 'indvCdColNm',       width: '1.2*', minWidth: 120, align: 'left'},              // 번역필요 !==순번 ==!
      {header: 'L_INDV_CD_ADIT_QURY_CN',  binding: 'indvCdAditQuryCn',  width: '1.2*', minWidth: 120, align: 'left'},              // 번역필요 !==개별코드추가쿼리내용 ==!
      {header: 'L_ESNT_INP_VRFC_YN',      binding: 'esntInpVrfcYn',     width: '1.2*', minWidth: 120, align: 'center'},              // 번역필요 !==필수입력검증여부 ==!
      {header: 'L_AMT_QTY_VRFC_YN',       binding: 'amtQtyVrfcYn',      width: '1.2*', minWidth: 120, align: 'center'},              // 번역필요 !==금액수량검증여부 ==!
      {header: 'L_DT_VLDT_VRFC_YN',       binding: 'dtVldtVrfcYn',      width: '1.2*', minWidth: 120, align: 'center'},              // 번역필요 !==일자유효성검증여부 ==!
      {header: 'L_DT_VLDT_TP_CN',         binding: 'dtVldtTpCn',        width: '1.2*', minWidth: 120, align: 'center'},              // 번역필요 !==일자유효성검증형식 ==!
      {header: 'L_NUM_VLDT_VRFC_YN',      binding: 'numVldtVrfcYn',     width: '1.2*', minWidth: 120, align: 'center'},              // 번역필요 !==숫자유효성검증여부 ==!
      {header: 'L_CLUS_LEN_VRFC_YN',      binding: 'clusLenVrfcYn',     width: '1.2*', minWidth: 120, align: 'center'},              // 번역필요 !==항목길이검증여부 ==!
      {header: 'L_CLUS_LEN',              binding: 'clusLen',           width: '*', minWidth: 120, align: 'center'},              // 번역필요 !==항목길이 ==!
      {header: 'L_NUM_RSCO_VRFC_YN',      binding: 'numRscoVrfcYn',     width: '1.2*', minWidth: 120, align: 'center'},              // 번역필요 !==숫자자릿수검증여부 ==!
      {header: 'L_AL_RSCO',               binding: 'alRsco',            width: '*', minWidth: 120, align: 'center'},              // 번역필요 !==전체자릿수 ==!
      {header: 'L_DCML_UNDR_RSCO',        binding: 'dcmlUndrRsco',      width: '1.2*', minWidth: 120, align: 'center'},              // 번역필요 !==소수점미만자랏수 ==!
      {header: 'L_ERKY_ORDR',             binding: 'erkyOrdr',          width: '*', minWidth: 120, align: 'center'}              // 번역필요 !==오류키순서 ==!
    ];
    const gridExcel = new ColumnProvider(gridExcelList, gridHeader);
  }
  /**
   * Search Form Initialize : 조회영역 초기화
   */
  public click_Reset(){
    this.searchVo = new PotComVrfcBaseDtlVo();
    this.vrfcBaseVo = new PotComVrfcBaseVo();
    this.searchVo = this.inputParam;
    this.vrfcBaseVo = this.inputParam;
    this.docCd = this.vrfcBaseVo.docCd;
    this.docDtlCd = this.vrfcBaseVo.docDtlCd;
    this.docRprsCd = this.vrfcBaseVo.docRprsCd;
    this.gridExcelList = new wjcCore.CollectionView<any>([]);
    this.gridExportExcelList = new wjcCore.CollectionView<any>([]);
    
    this.importExcelLayout = [
      {header: 'L_ITRN',                  binding: 'itemSn',            width: '0.5*', minWidth: 50, align: 'center'},              // Ordre !==순번 ==!
      {header: 'L_TRGT_TBL_NM',           binding: 'trgtTblNm',         width: '1.5*', minWidth: 150, align: 'left'},              // 번역필요 !==대상테이블명 ==!
      {header: 'L_TRGT_COL_NM',           binding: 'trgtColNm',         width: '1.5*', minWidth: 150, align: 'left'},              // 번역필요 !==대상컬럼명 ==!
      {header: 'L_TRGT_ITEM_LBL_ID',      binding: 'bfhnVrfcClusLblId',     width: '*', minWidth: 150, align: 'center'}, 
      // {header: 'L_BFHN_VRFC_CLUS_NM_FR',  binding: 'bfhnVrfcClusNmFr',  width: '1.5*', minWidth: 150, align: 'left'},              // 번역필요 !==대상항목명 ==!
      // {header: 'L_BFHN_VRFC_CLUS_NM_EN',  binding: 'bfhnVrfcClusNmEn',  width: '1.5*', minWidth: 150, align: 'left'},              // 번역필요 !==대상항목명 ==!
      // {header: 'L_BFHN_VRFC_CLUS_NM_KO',  binding: 'bfhnVrfcClusNmKo',  width: '1.5*', minWidth: 150, align: 'left'},
      {header: 'L_CLUS_SORT_ORDR',        binding: 'clusSortOrdr',      width: '*', minWidth: 100, align: 'center'},              // 번역필요 !==항목정렬순서 ==!
      {header: 'L_COMN_CD_VRFC_YN',       binding: 'comnCdVrfcYn',      width: '1.2*', minWidth: 120, align: 'center', dataMap: WijmoUtil.buildDataMap(this.code0016)},
      {header: 'L_COMN_CD',               binding: 'comnCd',            width: '*', minWidth: 100, align: 'center'},              // Table de référence !==공통코드 ==!
      {header: 'L_INDV_CD_VRFC_YN',       binding: 'indvCdVrfcYn',      width: '1.2*', minWidth: 120, align: 'center', dataMap: WijmoUtil.buildDataMap(this.code0016)},              // 번역필요 !==개별코드검증여부 ==!
      {header: 'L_INDV_CD',               binding: 'indvCd',            width: '*', minWidth: 100, align: 'center'},              // 번역필요 !==개별코드테이블명 ==!
      {header: 'L_INDV_CD_TBL_NM',        binding: 'indvCdTblNm',       width: '1.2*', minWidth: 120, align: 'left'},              // 번역필요 !==개별코드컬럼명 ==!
      {header: 'L_INDV_CD_COL_NM',        binding: 'indvCdColNm',       width: '1.2*', minWidth: 120, align: 'left'},              // 번역필요 !==순번 ==!
      {header: 'L_INDV_CD_ADIT_QURY_CN',  binding: 'indvCdAditQuryCn',  width: '1.2*', minWidth: 120, align: 'left'},              // 번역필요 !==개별코드추가쿼리내용 ==!
      {header: 'L_ESNT_INP_VRFC_YN',      binding: 'esntInpVrfcYn',     width: '1.2*', minWidth: 120, align: 'center', dataMap: WijmoUtil.buildDataMap(this.code0016)},              // 번역필요 !==필수입력검증여부 ==!
      {header: 'L_AMT_QTY_VRFC_YN',       binding: 'amtQtyVrfcYn',      width: '1.2*', minWidth: 120, align: 'center', dataMap: WijmoUtil.buildDataMap(this.code0016)},              // 번역필요 !==금액수량검증여부 ==!
      {header: 'L_DT_VLDT_VRFC_YN',       binding: 'dtVldtVrfcYn',      width: '1.2*', minWidth: 120, align: 'center', dataMap: WijmoUtil.buildDataMap(this.code0016)},              // 번역필요 !==일자유효성검증여부 ==!
      {header: 'L_DT_VLDT_TP_CN',         binding: 'dtVldtTpCn',        width: '1.2*', minWidth: 120, align: 'center'},              // 번역필요 !==일자유효성검증형식 ==!
      {header: 'L_NUM_VLDT_VRFC_YN',      binding: 'numVldtVrfcYn',     width: '1.2*', minWidth: 120, align: 'center', dataMap: WijmoUtil.buildDataMap(this.code0016)},              // 번역필요 !==숫자유효성검증여부 ==!
      {header: 'L_CLUS_LEN_VRFC_YN',      binding: 'clusLenVrfcYn',     width: '1.2*', minWidth: 120, align: 'center', dataMap: WijmoUtil.buildDataMap(this.code0016)},              // 번역필요 !==항목길이검증여부 ==!
      {header: 'L_CLUS_LEN',              binding: 'clusLen',           width: '*', minWidth: 120, align: 'center'},              // 번역필요 !==항목길이 ==!
      {header: 'L_NUM_RSCO_VRFC_YN',      binding: 'numRscoVrfcYn',     width: '1.2*', minWidth: 120, align: 'center', dataMap: WijmoUtil.buildDataMap(this.code0016)},              // 번역필요 !==숫자자릿수검증여부 ==!
      {header: 'L_AL_RSCO',               binding: 'alRsco',            width: '*', minWidth: 120, align: 'center'},              // 번역필요 !==전체자릿수 ==!
      {header: 'L_DCML_UNDR_RSCO',        binding: 'dcmlUndrRsco',      width: '1.2*', minWidth: 120, align: 'center'},              // 번역필요 !==소수점미만자랏수 ==!
      {header: 'L_ERKY_ORDR',             binding: 'erkyOrdr',          width: '*', minWidth: 120, align: 'center'}              // 번역필요 !==오류키순서 ==!
    ];
    
    this.importExcelLayoutBase = [
      {header: 'C01',  binding: 'itemSn',            width: '0.5*', minWidth: 50, align: 'center'},              // Ordre !==순번 ==!
      {header: 'C02',  binding: 'trgtTblNm',         width: '1.5*', minWidth: 150, align: 'left'},              // 번역필요 !==대상테이블명 ==!
      {header: 'C03',  binding: 'trgtColNm',         width: '1.5*', minWidth: 150, align: 'left'},              // 번역필요 !==대상컬럼명 ==!
      {header: 'C04',  binding: 'bfhnVrfcClusLblId',     width: '1.5*', minWidth: 150, align: 'left'},              // 번역필요 !==대상항목명 ==!
      {header: 'C05',  binding: 'clusSortOrdr',      width: '*',    minWidth: 100, align: 'center'},              // 번역필요 !==항목정렬순서 ==!
      {header: 'C06',  binding: 'comnCdVrfcYn',      width: '1.2*', minWidth: 120, align: 'center', dataMap: WijmoUtil.buildDataMap(this.code0016)},
      {header: 'C07',  binding: 'comnCd',            width: '*',    minWidth: 100, align: 'center'},              // Table de référence !==공통코드 ==!
      {header: 'C08',  binding: 'indvCdVrfcYn',      width: '1.2*', minWidth: 120, align: 'center', dataMap: WijmoUtil.buildDataMap(this.code0016)},              // 번역필요 !==개별코드검증여부 ==!
      {header: 'C09',  binding: 'indvCd',            width: '*',    minWidth: 100, align: 'center'},              // 번역필요 !==개별코드테이블명 ==!
      {header: 'C10',  binding: 'indvCdTblNm',       width: '1.2*', minWidth: 120, align: 'left'},              // 번역필요 !==개별코드컬럼명 ==!
      {header: 'C11',  binding: 'indvCdColNm',       width: '1.2*', minWidth: 120, align: 'left'},              // 번역필요 !==순번 ==!
      {header: 'C12',  binding: 'indvCdAditQuryCn',  width: '1.2*', minWidth: 120, align: 'left'},              // 번역필요 !==개별코드추가쿼리내용 ==!
      {header: 'C13',  binding: 'esntInpVrfcYn',     width: '1.2*', minWidth: 120, align: 'center', dataMap: WijmoUtil.buildDataMap(this.code0016)},              // 번역필요 !==필수입력검증여부 ==!
      {header: 'C14',  binding: 'amtQtyVrfcYn',      width: '1.2*', minWidth: 120, align: 'center', dataMap: WijmoUtil.buildDataMap(this.code0016)},              // 번역필요 !==금액수량검증여부 ==!
      {header: 'C15',  binding: 'dtVldtVrfcYn',      width: '1.2*', minWidth: 120, align: 'center', dataMap: WijmoUtil.buildDataMap(this.code0016)},              // 번역필요 !==일자유효성검증여부 ==!
      {header: 'C16',  binding: 'dtVldtTpCn',        width: '1.2*', minWidth: 120, align: 'center'},              // 번역필요 !==일자유효성검증형식 ==!
      {header: 'C17',  binding: 'numVldtVrfcYn',     width: '1.2*', minWidth: 120, align: 'center', dataMap: WijmoUtil.buildDataMap(this.code0016)},              // 번역필요 !==숫자유효성검증여부 ==!
      {header: 'C18',  binding: 'clusLenVrfcYn',     width: '1.2*', minWidth: 120, align: 'center', dataMap: WijmoUtil.buildDataMap(this.code0016)},              // 번역필요 !==항목길이검증여부 ==!
      {header: 'C19',  binding: 'clusLen',           width: '*',    minWidth: 120, align: 'center'},              // 번역필요 !==항목길이 ==!
      {header: 'C20',  binding: 'numRscoVrfcYn',     width: '1.2*', minWidth: 120, align: 'center', dataMap: WijmoUtil.buildDataMap(this.code0016)},              // 번역필요 !==숫자자릿수검증여부 ==!
      {header: 'C21',  binding: 'alRsco',            width: '*',    minWidth: 120, align: 'center'},              // 번역필요 !==전체자릿수 ==!
      {header: 'C22',  binding: 'dcmlUndrRsco',      width: '1.2*', minWidth: 120, align: 'center'},              // 번역필요 !==소수점미만자랏수 ==!
      {header: 'C23',  binding: 'erkyOrdr',          width: '*',    minWidth: 120, align: 'center'}              // 번역필요 !==오류키순서 ==!
    ];
   
  }
  public potPopupService_selectListVrfcDtlList(){
    this.potPopupService.selectListComVrfcBaseDtl(this.searchVo).subscribe(res => {
      if(res.resultList.length > 0){
        this.gridExcelList = new wjcCore.CollectionView(res.resultList); // 조회결과 Grid세팅
        this.gridExportExcelList = new wjcCore.CollectionView(res.resultList); // 조회결과 Grid세팅
      }
    });
  }

  /**
   * 모달창을 닫는다.
   */
  public click_Close($event){
    this.bsModalRef.hide();
  }

  /**
   * Parent Component로 보낼 값을 세팅한 후 모달창을 닫는다.
   */
  public click_Confirm($event){
    if(ObjectUtil.isNotEmpty(this.docCd) || !this.gridExcelList.isEmpty) {
      this.vrfcBaseVo.vrfcBaseDtlList = this.gridExcelList.items;
      if(this.vrfcBaseVo.vrfcBaseDtlList === null || this.vrfcBaseVo.vrfcBaseDtlList.length < 1){
        this.formUtil.modalMessage('warning', this.localeService.messageformat('msg.00706',[this.localeService.translate('T_COMN_VRFC_BASE_DTL_BRKD')]), 'T_INFO');
        return;
      }
      this.formUtil.confirmMessage((confirmResult)=>{
        if(confirmResult){
          this.potPopupService.insertComVrfcBaseDtlInfoMulti(this.vrfcBaseVo).subscribe(res => {
            this.formUtil.modalMessage('info', this.localeService.messageformat('msg.00084'), 'T_INFO');
            this.bsModalRef.content.confirm = true;
            this.bsModalRef.hide();
          });
        }
      }, 'msg.00723', 'L_CFRM');
    }else{
      this.formUtil.modalMessage('warning', this.localeService.messageformat('msg.00724'), 'T_INFO');
    }
  }

  /**
   * Excel 출력의 포매팅 형식을 지정
   */
  public exportFormatItem(args: wjcGridXlsx.XlsxFormatItemEventArgs) {
    const p = args.panel;
    const row = args.row;
    const col = args.col;
    const xlsxCell = args.xlsxCell;
    let cell: HTMLElement;
    // let color: string;

    cell = args.getFormattedCell(); // 다국어처리
    xlsxCell.value = cell.textContent.trim();
  }
  /**
   * Excel 출력
   */
  public click_ExportGridExcel(gridExcelList: WjFlexGrid) {
    if(!this.gridExcelList.isEmpty){
      wjcGridXlsx.FlexGridXlsxConverter.saveAsync(gridExcelList, {
        includeColumnHeaders: true,
        includeCellStyles: true, // 화면출력 포맷팅을 정의한 itemFormatter의 내용이 반영되지 않음
        formatItem: this.exportFormatItem
      }, 'ExcelTemplate_Gérer les références communes de vérification.xlsx');
    }else{
       this.click_excelTemplate();
    }
  }
   /**
   * @TODO:번역필요
   * !== 엑셀템플릿 다운로드 ==!
   */
  public click_excelTemplate(){
    const excelNm = 'ExcelTemplate_Gérer les références communes de vérification.xlsx';
    const excelUrl: string = 'down/excel/poti/pm/dcshmgmt/' + excelNm;

    this.cmmGateway.getAssets(excelUrl, { responseType: 'blob' }).subscribe({
      next: (res) => {
        saveAs(res, excelNm);
      },
      error: (error)=>{
        // Fichier introuvable. !==파일을 찾을 수 없습니다.==!
        this.formUtil.toastrMessage('warning', 'msg.00141', 'T_WARN');
      },
      complete: ()=>{}
    });
  }
  public onChangeFile(event){
    // this.excelFile = event.srcElement.files[0];
    this.excelFile = event.target.files[0];
  }

  public async importExcel(excelGrid: WjFlexGrid) {
    if(!this.excelFile){
      this.formUtil.toastrMessage('warning', 'msg.00141', 'T_WARN');
      return;
    }

      this.spinner.start();
      const columnLayout = excelGrid.columnLayout;
      if (this.excelFile) {
        wjcGridXlsx.FlexGridXlsxConverter.loadAsync(excelGrid,
          this.excelFile,
          { includeColumnHeaders: true, includeCellStyles: false , sheetIndex: 0},
          ()=>{ // callback
            // const itemSource = WijmoUtil.getImportedCVData(excelGrid, columnLayout);
            const itemSource = this.getImportedCVDataAdd(excelGrid, columnLayout);
            const excel = new ColumnProvider(excelGrid, this.importExcelLayout);
            this.gridExcelList = new wjcCore.CollectionView(itemSource);
            this.spinner.stop();
          },
          (error) => { // onError
            this.spinner.stop();
          }
        );
      }

  }

  /**
   * Afficher les données chargées lors de l'importation d'Excel
   * !==Excel import시 Load된 데이터를 조회==!
   */
  public getImportedCVDataAdd(flexGrid: WjFlexGrid, columnLayout: string, headerRows?: number): Array<any>{
    if(ObjectUtil.hasNoValue(headerRows)){
      headerRows = 1;
    }
    const itemList = [];
    const layout =   this.importExcelLayoutBase;
    let startFlag = false;
    for(let r = 0; r<flexGrid.rows.length; r++){
      const item = {};
      if(!startFlag && flexGrid.getCellData(r, 0, false) === 1){
        startFlag = true;
      }
      if(startFlag){
        for(let c = 0; c<flexGrid.columns.length; c++){
          const binding = this.getLayoutBinding(layout, layout[c].header);
          item[binding] = flexGrid.getCellData(r, c, false);
        }
        itemList.push(item);
      }
    }
    return itemList;
  }
  /**
   * Extraction de l'en-tête de correspondance des informations de liaison à partir de columnLayout de FlexGrid
   * !==FlexGrid의 columnLayout으로 부터 header와 매칭되는 binding 정보를 추출==!
   */
  public getLayoutBinding(layout: Array<any>, header: string): string{
    const localeService = <CmmLocaleService>CmmInjector.get(CmmLocaleService);
    let tranLabel = null;
    for(const item of layout){
      tranLabel = localeService.translate(item['header']); // translated header
      if(tranLabel === header){
        return item['binding'];
      }
    }
    return '';
  }
}
