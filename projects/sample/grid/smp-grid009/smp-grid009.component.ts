import { Component, Injectable, OnInit, ViewChild, AfterViewInit, ElementRef } from '@angular/core';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';
import { saveAs } from 'file-saver';

// FlexGrid
import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import { WjMultiRow } from '@grapecity/wijmo.angular2.grid.multirow';
// Excel
import * as wjcXlsx from '@grapecity/wijmo.xlsx';
import * as wjcGridXlsx from '@grapecity/wijmo.grid.xlsx';

import { CmmDetailCodeVo, PageHeaderVo } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { PipeUtil } from 'cmm-lib';
import { WijmoUtil } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
import { ColumnGroupProvider } from 'cmm-lib';
import { CmmCodeVo } from 'cmm-lib';
import { CmmExcelExportComponent } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { SmpCodeVo } from '../../model/smp-code-vo';
import { ArrayUtil } from 'cmm-lib';
import { ExcelInf } from 'cmm-lib';
import { CmmGatewayService } from 'cmm-lib';
import { CmmExcelImportComponent } from 'cmm-lib';
import { MultiRowProvider } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { CmmSpinnerService } from 'cmm-lib';
import { DicesSampleService } from '../../services/dices-sample.service';
import { SampleXls } from 'projects/sample/model/sample-xls';

@Injectable()
export class SmpGrid009ResolveService {
  constructor(
    private cmmCodeService: CmmCodeService
  ) { }

  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    // 화면 컴포넌트에서 사용될 코드목록을 정의한다.
    return this.cmmCodeService.setCodeList('COM_0016, COM_0009, CAG_0004, CAG_0005');
    // COM_0016 : Y, N
    // COM_0009 : G01, G02, G03...
    // CAG_0004 : S, G, M, C
    // CAG_0005 : M, H
  }
}

@Component({
  selector: 'smp-grid009',
  templateUrl: './smp-grid009.component.html',
  styleUrls: ['./smp-grid009.component.css']
})
export class SmpGrid009Component extends CmmBase implements OnInit, AfterViewInit {
  /** 페이지 헤더 */
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  /** Form Util */
  private formUtil: FormUtil;
  /** Grid List */
  public gridList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  /** GroupGrid List */
  public groupList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  /** multiGroupGrid List */
  public multiGroupList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  /** multiDetailGrid List */
  public multiDetailList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  
  private itemSource = [
    {id: '1', textCol: 'abc',     numCol: '1234567',  perCol: '55.55',  codeCol: 'G01' },
    {id: '2', textCol: 'ABC',     numCol: '0',        perCol: '0.00',   codeCol: 'G02' },
    {id: '3', textCol: '한글',    numCol: '0.123',    perCol: '0',      codeCol: 'G03' },
    {id: '4', textCol: 'abcABC',  numCol: '123.45',   perCol: '100',    codeCol: 'G04' },
    {id: '5', textCol: '!@#$%',   numCol: '-123.45',  perCol: '99.99',  codeCol: 'G05' },
    {id: '6', textCol: '^&*()',   numCol: '-0.5',     perCol: '-1.1',   codeCol: 'G06' }
  ];

  public importLayout_DS = SampleXls.importLayout_DS;
  public importLayout_CS = SampleXls.importLayout_CS;
  public importLayout_MS = SampleXls.importLayout_MS;
  public multiLayout: Array<ExcelInf> = [
    {sheetNm: 'CSheet', layout: SampleXls.importLayout_CS},
    {sheetNm: 'DSheet', layout: SampleXls.importLayout_DS}
  ];
  
  @ViewChild('excelImport') private excelImport!: CmmExcelImportComponent;
  @ViewChild('group_excelImport') private group_excelImport!: CmmExcelImportComponent;
  @ViewChild('multi_excelImport') private multi_excelImport!: CmmExcelImportComponent;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmGateway: CmmGatewayService,
    private cmmCodeService: CmmCodeService,
    private sampleService: DicesSampleService,
    private spinner: CmmSpinnerService,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.pageHeader.title = 'Excel Import/Export';
    this.pageHeader.scrnId = this.scrnId;
    this.pageHeader.pageGuide = [
      '엑셀 다운로드 및 업로드에 대한 샘플'
    ];
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_Reset();
    });
  }

  public click_Reset(){
    this.gridList = new wjcCore.CollectionView<any>([]);
    this.excelImport.reset();
  }

  public click_Search(){
    this.gridList = new wjcCore.CollectionView(this.itemSource); // 조회결과 Grid세팅
  }

  public click_downloadTemplate(fileName: string){
    const excelFileNm = fileName + '.xlsx';
    const excelUrl = 'down/excel/sample/' + excelFileNm;
    this.cmmGateway.getAssets(excelUrl, { responseType: 'blob' }).subscribe({
      next: (res) => {
        saveAs(res, excelFileNm);
      }, 
      error: (error)=>{
        this.formUtil.toastrMessage('warning', 'msg.00141', 'T_WARN');
      },
      complete: ()=>{}
    });
  }

  /**
   * grid Initialize : 그리드 초기화
   * 헤더 및 컬럼의 레이아웃을 정의한다.
   */
  public event_initGrid(flexGrid: WjFlexGrid){
    const gridLayout = [
      {header: 'L_ID',    binding: 'id',      width: 38, align: 'center'},
      {header: 'L_BRNG',  binding: 'textCol', width: '*', align: 'left'},
      {header: 'NUMBER',  binding: 'numCol',  width: '*', align: 'right'},
      {header: 'PERCENT', binding: 'perCol',  width: '*', align: 'right'},
      {header: 'CODE',    binding: 'codeCol', width: '*', align: 'center'},
      {header: 'LABEL',   binding: 'codeCol', width: '*', align: 'center', dataMap: WijmoUtil.buildDataMap('COM_0009')}
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
  }

  public event_excelImported(importList:Array<SmpCodeVo>){
    this.gridList = new wjcCore.CollectionView(importList);
  }

  /**
   * 그리드 목록 Excel 출력
   */
  public click_exportGridExcel(flexGrid: WjFlexGrid) {
    wjcGridXlsx.FlexGridXlsxConverter.saveAsync(flexGrid, {
      includeColumnHeaders: true,
      includeStyles: true, // 화면출력 포맷팅을 정의한 itemFormatter의 내용이 반영되지 않음
      formatItem: this.exportFormatItem
    }, 'FlexGrid.xlsx');
  }

  /**
   * Excel 출력의 포매팅 형식을 지정
   */
  private exportFormatItem(args: wjcGridXlsx.XlsxFormatItemEventArgs) {
    const p = args.panel;
    const row = args.row;
    const col = args.col;
    const xlsxCell = args.xlsxCell;
    let cell: HTMLElement;
    // let color: string;

    if (p.cellType === wjcGrid.CellType.Cell) {
      if (p.columns[col].binding === 'textCol') {
        // color = p.rows[row].dataItem['color']; 바인딩 셀값 지정
        // xlsxCell.style.font.color = 'red'; 셀 스타일 지정
        xlsxCell.value = PipeUtil.lowercase(xlsxCell.value);
        p.columns[col].width = 100;
      } else if (p.columns[col].binding === 'codeCol') {
        //  && p.rows[row] instanceof wjcGrid.GroupRow
        cell = args.getFormattedCell();
        xlsxCell.value = cell.textContent!.trim();
        xlsxCell.style!.hAlign = wjcXlsx.HAlign.Left; // 좌측정렬
        p.columns[col].width = 200;
      }
      
    }else{ // Header
      cell = args.getFormattedCell(); // 다국어처리
      xlsxCell.value = cell.textContent!.trim();
    }
  }

  /**
   * 서버에서 조회된 목록을 Excel 출력
   */
  public click_exportListExcel(excelExport: CmmExcelExportComponent) {
    const exportLayout = SampleXls.exportLayout_CS;
    excelExport.initialize(exportLayout); // 출력형식 지정
    excelExport.excelFormatItem = this.excelFormatItem; // 출력 포매팅 설정

    const searchVo:CmmCodeVo = new CmmCodeVo();
    searchVo.pageUnit = 1000; // -> recordCountPerPage
    this.cmmCodeService.selectListCode(searchVo).subscribe(res => {
      if(res.resultList.length > 0){
        excelExport.dataList = new wjcCore.CollectionView(res.resultList); // 조회결과 세팅 및 출력
        excelExport.fileName = 'codeList.xlsx';
        excelExport.download();
      }else{
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
      }
    });
  }

  private excelFormatItem(args: wjcGridXlsx.XlsxFormatItemEventArgs) {
    const p = args.panel;
    const row = args.row;
    const col = args.col;
    const xlsxCell = args.xlsxCell;
    let cell: HTMLElement;

    if (p.cellType === wjcGrid.CellType.Cell) {
      if (p.columns[col].binding === 'comnCdNm') {
        const codeId = p.rows[row].dataItem['comnCd']; // 바인딩 셀값 지정
        if(codeId.indexOf('POT') === 0){
          xlsxCell.style!.font!.color = 'red'; // 셀 스타일 지정
        }
      }
    }else{ // Header
      cell = args.getFormattedCell(); // 다국어처리
      xlsxCell.value = cell.textContent!.trim();
    }
  }

  







  /**
   * HeaderGroup Example
   */
  public event_initGroupGrid(flexGroupGrid: WjFlexGrid){
    const gridHeader = [
      {header: '', binding: 'chkSel', width: 40},
      {header: 'CODE ID', binding: 'comnCd', width: '*', align: 'center', isReadOnly:true},
      {header: 'L_TRNR_TIN', columns: [
        {header: 'L_RCPN_TRSM_TP', binding: 'comnCdNm', width: '*', isReadOnly:true},
        {header: 'L_PNLT_LVY', binding: 'cdDesc', width: '2*', isReadOnly:true}
      ]},
      {header: 'USE OPTION', columns: [
        {header: 'CL CODE', binding: 'bsopClsfCd', width: '*', isReadOnly:true},
        {header: 'USE AT', binding: 'useYn', width: '*', isReadOnly:true}
      ]},
      {header: 'REGISTER ID', binding: 'frstRegstId', width: '*', isReadOnly:true},
      {header: 'REGIST DATE', binding: 'frstRgsrDttm', width: '*', isReadOnly:true},
      {header: 'Number', binding: 'pageIndex', width: '*', isReadOnly:true, format:'N2'},
      {header: 'Code', binding: 'uprComnCd', width: '*', isReadOnly:true, dataMap: WijmoUtil.buildDataMap('CAG_0004')}
    ];
    const grid = new ColumnGroupProvider(flexGroupGrid, gridHeader);
  }

  public click_groupReset(){
    this.group_excelImport.reset();
    this.groupList = new wjcCore.CollectionView<any>([]); // 조회결과 Grid세팅
  }

  public click_groupSearch(){
    const searchVo:CmmCodeVo = new CmmCodeVo();
    searchVo.pageIndex = 0;
    this.cmmCodeService.selectListCode(searchVo).subscribe(res => {
      const itemSource: Array<SmpCodeVo> = res.resultList;
      itemSource.map(item => item.chkSel = false);
      this.groupList = new wjcCore.CollectionView(itemSource); // 조회결과 Grid세팅
    });
  }

  public event_group_excelImported(importList:Array<SmpCodeVo>){
    importList.map(item => item.chkSel = false);
    this.groupList = new wjcCore.CollectionView(importList);
  }

  /**
   * Excel 출력: 목록형태로 출력
   */
  public click_exportListGroupExcel(excelExport: CmmExcelExportComponent) {
    const excelLayout = SampleXls.exportLayout_CS;
    excelExport.initialize(excelLayout); // 출력형식 지정
    excelExport.dataList = this.groupList; // 조회결과 세팅 및 출력
    excelExport.fileName = 'flatList.xlsx';
    excelExport.download();
  }

  /**
   * Excel 출력: 헤더그룹으로 출력
   */
  public click_exportGroupExcel(excelExport: CmmExcelExportComponent) {
    const excelLayout = SampleXls.exportGroupLayout_CS;
    excelExport.initializeGroup(excelLayout); // 출력형식 지정
    excelExport.dataList = this.groupList; // 조회결과 세팅 및 출력
    excelExport.fileName = 'headerGroup.xlsx';
    excelExport.download();
  }

  





  /**
   * Excel MultiSheet Import
   */
  public click_multiReset(){
    this.multi_excelImport.reset();
    this.multiGroupList = new wjcCore.CollectionView<any>([]); // 조회결과 Grid세팅
    this.multiDetailList = new wjcCore.CollectionView<any>([]); // 조회결과 Grid세팅
  }

  /**
   * Excel 불러오기
   */
  public event_multiSheetImported(multiItemSource:any){
    const CSheet:Array<SmpCodeVo> = multiItemSource['CSheet'];
    const DSheet = multiItemSource['DSheet'];
    
    const itemSource = ArrayUtil.fill(CSheet, 'chkSel', false);
    this.multiGroupList = new wjcCore.CollectionView(itemSource);
    this.multiDetailList = new wjcCore.CollectionView(DSheet);
  }

  public event_loadError(error){
    this.formUtil.toastrMessage('error', error, 'T_ERR');
  }

  public click_multiSheetExport(excelExport: CmmExcelExportComponent){
    excelExport.fileName = 'MultiSheet.xlsx'; // 파일명 지정
    // sheetNm: 워크시트명
    // layout: excel 레이아웃
    // dataList: data 목록
    const excelLayout: Array<ExcelInf> = [
      {sheetNm: 'CSheet', layout: SampleXls.exportLayout_CS, dataList: this.multiGroupList.items},
      {sheetNm: 'DSheet', layout: SampleXls.exportLayout_DS, dataList: this.multiDetailList.items}
    ];
    excelExport.exportMultiSheet(excelLayout); // excel출력
  }










  /**
   * MultiRowGrid initailize : 그리드 초기화
   */
  public event_initMultiGrid(multiGrid: WjMultiRow){
    const gridLayout = [
      { cells: [
        { header: 'L_TRNR_TIN',      binding: 'id',    width: '*', align: 'center' }
      ]},
      { cells: [
        { header: 'L_RCPN_TRSM_TP',     binding: 'textCol', width: '*', align: 'center' },
        { header: 'L_PNLT_LVY',  binding: 'perCol', width: '*', align: 'center' }
      ]},
      { cells: [
        { header: 'NUMBER',     binding: 'numCol', width: '*', align: 'center' },
        { header: 'FORMAT NUM', binding: 'numCol', width: '*', align: 'center', mask: '9999', dataType: 'Number' }
      ]},
      { cells: [
        { header: 'CODE',    binding: 'codeCol', width: '*', align: 'center' },
        { header: 'LABEL',   binding: 'codeCol', width: '*', align: 'center', dataMap: WijmoUtil.buildDataMap('COM_0009') }
      ]}
    ];
    const grid = new MultiRowProvider(multiGrid, gridLayout);
  }

  /**
   * Excel 출력: 목록형태로 출력
   */
  public click_exportMultiExcel(excelExport: CmmExcelExportComponent) {
    const excelLayout = SampleXls.exportMultiRowLayout_DS;
    excelExport.initializeMulti(excelLayout); // 출력형식 지정
    excelExport.dataList = this.gridList; // 조회결과 세팅 및 출력
    excelExport.download();
  }








  /*********************************************
   * MASS DATA IMPORT / EXPORT
   * EXPORT: 최대 60만건 기준: 약 6~8분정도 소요. 16.4Mbyte
   * IMPORT: 60만건 기준 약 20분정도 소요. 1회 전송가능한 최대갯수 1만건(메모리 관리상 1000건 권장)
   *********************************************/
  public click_massExport(excelExport: CmmExcelExportComponent){
    const excelLayout = [
      {header: 'RNUM',        binding: 'rnum',        width: 80, align: 'center'},
      {header: 'COMN_CD',     binding: 'comnCd',      width: 80, align: 'center'},
      {header: 'CD_VALUE',    binding: 'cdVdval',     width: 100, align: 'left'},
      {header: 'VALUE_NAME',  binding: 'cdVdvalNm',   width: 200, align: 'left'},
      {header: 'REGISTER',    binding: 'frstRegstId', width: 100, align: 'center'},
      {header: 'Regist Date', binding: 'frstRgsrDttm',width: 100, align: 'center'},
      {header: 'CHANGER',     binding: 'lastChprId',  width: 100, align: 'center'},
      {header: 'CHANGE Date', binding: 'lastChgDttm', width: 100, align: 'center'},
      {header: 'USE_YN',      binding: 'useYn',       width: 100, align: 'center'},
      {header: 'PAGE_SIZE',   binding: 'pageSize',    width: 100, align: 'right'},
    ];
    
    const searchVo = new CmmDetailCodeVo();
    searchVo.lastIndex = 600000;
    this.sampleService.selectMassDataExcelTest(searchVo).subscribe((res)=>{
      excelExport.initialize(excelLayout); // 출력형식 지정
      excelExport.excelFormatItem = this.excelFormatItem;
      excelExport.dataList = new wjcCore.CollectionView(res.resultList); // 조회결과 세팅 및 출력
      excelExport.fileName = 'massList.xlsx';
      excelExport.download();
    });
  }

  public event_massImport(importList:Array<CmmDetailCodeVo>){
    this.spinner.progress({label: 'data sending...', val: 1});
    this.totalList = importList;
    const totalCnt = importList.length;
    let sendList: Array<any> = [];
    for(let i=0; i<totalCnt; i++){
      sendList.push(importList[i]);
      if(i>1 && i%100 === 0){
        this.sampleService_insertMassDataExcelTest(sendList, totalCnt);
        sendList = [];
      }
    }
    if(sendList.length > 0){ // 미전송 데이터가 있는 경우
      this.sampleService_insertMassDataExcelTest(sendList, totalCnt);
      sendList = [];
    }
    
  }

  private progCnt = 0; // 전송완료 진행 건수
  private sendedList: Array<any> = []; // 전송완료 데이터
  private totalList: Array<any> = []; // 전송대상 전체 데이터
  public massList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  private sampleService_insertMassDataExcelTest(sendList: Array<CmmDetailCodeVo>, totalCnt: number){
    this.sampleService.insertMassDataExcelTest(sendList).subscribe((res)=>{
      ArrayUtil.pushAll(this.sendedList, sendList);  // 전송완료건
      this.progCnt += sendList.length;
      const progress = Math.round(this.progCnt/totalCnt*100);  
      this.spinner.progress({label: progress+'%', val: progress, rLabel: this.progCnt + '/' + totalCnt});
      if(this.spinner.asyncCounter === 0){ // 데이터 처리가 종료된 경우
        const failList = this.totalList.filter(item => !this.sendedList.includes(item)); // 전송실패 데이터
        this.massList = new wjcCore.CollectionView(failList); 
      }
    });
  }

  public event_initMassGrid(flexGrid: WjFlexGrid){
    const gridLayout = [
      {header: 'RNUM',        binding: 'rnum',        width: 80, align: 'center'},
      {header: 'COMN_CD',     binding: 'comnCd',      width: 80, align: 'center'},
      {header: 'CD_VALUE',    binding: 'cdVdval',     width: 100, align: 'left'},
      {header: 'VALUE_NAME',  binding: 'cdVdvalNm',   width: 200, align: 'left'},
      {header: 'REGISTER',    binding: 'frstRegstId', width: 100, align: 'center'},
      {header: 'Regist Date', binding: 'frstRgsrDttm',width: 100, align: 'center'},
      {header: 'CHANGER',     binding: 'lastChprId',  width: 100, align: 'center'},
      {header: 'CHANGE Date', binding: 'lastChgDttm', width: 100, align: 'center'},
      {header: 'USE_YN',      binding: 'useYn',       width: 100, align: 'center'},
      {header: 'PAGE_SIZE',   binding: 'pageSize',    width: 100, align: 'right'},
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
  }

}
