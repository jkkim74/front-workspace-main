import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, Injectable, OnInit, ViewChild } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ActivatedRoute, ActivatedRouteSnapshot, Router, RouterStateSnapshot } from '@angular/router';
import * as wjcCore from '@grapecity/wijmo';
import { closest, contains, createElement, getElement, hasClass, hidePopup, removeChild, showPopup } from '@grapecity/wijmo';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import * as wjcGrid from '@grapecity/wijmo.grid';
import { FlexGrid, FormatItemEventArgs } from '@grapecity/wijmo.grid';
import * as wjGridFilter from '@grapecity/wijmo.grid.filter';
import * as wjcGridPdf from '@grapecity/wijmo.grid.pdf';
import { ListBox } from '@grapecity/wijmo.input';
import * as wjcPdf from '@grapecity/wijmo.pdf';
import { ArrayUtil, CmmBase, CmmCodeService, CmmExcelExportComponent, CmmFileService, CmmLocaleService, CmmPagingComponent, CmmWjFlexGridComponent, ColumnProvider, FormUtil, ObjectUtil, PageHeaderVo, PaginationInfoVo, PipeUtil, StringUtil, WijmoUtil } from 'cmm-lib';
import { BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';
import { CmmLoginService } from 'projects/amr-client/src/app/cmm/services/cmm-login.service';
import { LoginUserInfoVo } from '../../../../cmm/model/login-user-info-vo';
import { PotMbmtMemberVo } from '../../../rtmt/mbmt/model/pot-mbmt-member-vo';
import { SymtReliService } from '../service/symt-reli.service';
import { DateVo } from 'projects/sample/model/date-vo';
import { PlatformLocation } from '@angular/common';
import { DateUtil } from 'cmm-lib';
import { SymtReliStleVo } from '../model/symt-reli-stle-vo';
import { CmmCodeVo } from 'cmm-lib';
import { Palettes, HitTestInfo } from '@grapecity/wijmo.chart';
import { ColumnGroupProvider } from 'cmm-lib';
import * as wjChart from '@grapecity/wijmo.chart';
@Injectable()
export class SymtReliLtResolveService {
  constructor(
    private comCodeService?: CmmCodeService
  ) { }
  // RTM_0001 교육상태
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return Promise.all([
      this.comCodeService.setComCodeList('COM_0103,COM_0110')
    ]);
  }
}



@Component({
  selector: 'symt-ltle',
  templateUrl: './symt-ltle.component.html',
  styleUrls: ['./symt-ltle.component.css']
})
export class SymtLtleComponent extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;
  public dateForm!: FormGroup;
  public dataList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  public searchVo: SymtReliStleVo = new SymtReliStleVo();
  public searchVoBefore: SymtReliStleVo = new SymtReliStleVo();
  public detlVo: SymtReliStleVo = new SymtReliStleVo();
  public searchForm: FormGroup;
  public searchRange: Array<string> = [];

  public gridList: wjcCore.CollectionView;
  public gridLayout;

  public lastLoad = 0;
  public isBack = true;
  public isScroll = true;
  public snum = 0;
  public allListCount: any;
  public dateVo: DateVo = new DateVo();
  public rentloffcdCode;


  public loginUserInfoVo: LoginUserInfoVo;

  @ViewChild('flexGrid') private flexGrid: CmmWjFlexGridComponent;
  @ViewChild('paging') private paging: CmmPagingComponent;
  @ViewChild('columnPicker', { static: true }) columnPicker: ListBox;
  @ViewChild('theChart', { static: true }) theChart: wjChart.FlexChart;

  /** GroupGrid List */
  public groupList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  gridFilter: wjGridFilter.FlexGridFilter;

  private _isDragEnabled: boolean = false;
  private _dragSrc: HTMLElement = null;
  private _dragDst: HTMLElement = null;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmLoginService: CmmLoginService,
    private cmmFileService: CmmFileService,
    private PlatformLocation: PlatformLocation,
    private cmmCodeService: CmmCodeService,
    private router: Router,
    private route: ActivatedRoute,
    private symtReliService: SymtReliService,
    private cdr: ChangeDetectorRef,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.loginUserInfoVo = this.cmmLoginService.loginUserInfoVo;
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit(): void {
    this.pageHeader.title = '장기임대'; // 회원목록 저번에 등록했음. 이것도 없으면 등록해야 함.
    this.pageHeader.scrnId = this.scrnId;
    this.rentloffcdCode = this.cmmCodeService.getParam('P_RENTLOFFCD_CODE');
    this.searchForm = this.formUtil.getFormGroup(this.searchVo, this.searchVo.searchValid);
    this.dateForm = this.formUtil.getFormGroup(this.dateVo, this.dateVo.inputValid);
    this.getData();
  }

  /**
   *그리드 초기화
   */
  public event_initGrid(flexGrid: WjFlexGrid) {
    flexGrid.columnFooters.rows.push(new wjcGrid.GroupRow());
    const gridLayout = [
      { header: '관리번호', binding: 'managementNo', width: 300, align: 'center', aggregate: 'Cnt' },
      {
        header: '단체 형태', columns: [
          { header: '유형코드', binding: 'longgrpTpCd', width: 100, align: 'center', dataMap: WijmoUtil.buildDataMap('COM_0110') },
          { header: '단체명', binding: 'longgrpNm', width: 100, align: 'center' },
        ]
      },
      {
        header: '농기계 기종', columns: [
          { header: '동력원 및 기종', binding: 'amdNm', width: 150 },
          { header: '규격', binding: 'amdType', width: 150 },
          { header: '작업기', binding: 'workNm', width: 150 },
          { header: '형식', binding: 'mchnFormNm', width: 150 },
        ]
      },
      { header: '구입시기', binding: 'purchsYmd', width: 100, align: 'center' },
      { header: '제조회사명', binding: 'companyNm', width: 200, align: 'center' },
      {
        header: '구입가격', columns: [
          { header: '중앙정부지원(원)', binding: 'govSpptRateOne', width: 150, aggregate: 'Sum' },
          { header: '지자체지원(원)', binding: 'prvSpptRateOne', width: 150, aggregate: 'Sum' },
          { header: '기타(원)', binding: 'etcRateOne', width: 150, aggregate: 'Sum' },
          { header: '재원조달방법', binding: '', width: 150},
          { header: '계(원)', binding: 'purchsAmt', width: 150, aggregate: 'Sum' },
        ]
      },
      {
        header: '내용연수', columns: [
          { header: '법정연수', binding: 'leglTrm', width: 100, align: 'center' },
        ]
      },
      {
        header: '계약기간', columns: [
          { header: '계약시작일', binding: 'longStrYmd', width: 100, align: 'center' },
          { header: '계약종료일', binding: 'longEndYmd', width: 100, align: 'center' },
        ]
      },
      {
        header: '계약금', columns: [
          { header: '계약기간 계약금', binding: 'longgrpRentlAmt', width: 100, aggregate: 'Sum' },
          { header: '입금금액', binding: 'zero', width: 100, aggregate: 'Sum' },
        ]
      },
      {
        header: '농작업용도', columns: [
          { header: '용도코드', binding: 'wrkTpCd', width: 100, align: 'center', dataMap: WijmoUtil.buildDataMap('COM_0103') },
        ]
      },
      {
        header: '작물', columns: [
          { header: '작물명', binding: 'spptCrps', width: 100, align: 'center' },
        ]
      },
      {
        header: '임대료', columns: [
          { header: '임의기간 임대료', binding: 'zero', width: 100, aggregate: 'Sum' },
          { header: '적정 임대료', binding: 'zero', width: 100, aggregate: 'Sum' },
          { header: '적정 임대료율', binding: 'zero', width: 100, aggregate: 'Sum' },
        ]
      },
      {
        header: '농기계 임대 이행 실적', columns: [
          { header: '총 임작업일 수(일)', binding: 'zero', width: 100, aggregate: 'Sum' },
          { header: '공동경영체 구성원 농작업 일수(일)', binding: 'zero', width: 100, aggregate: 'Sum' },
          { header: '농작업 대행 작업 일수(일)', binding: 'zero', width: 100, aggregate: 'Sum' },
          { header: '작업면적', binding: 'zero', width: 100, aggregate: 'Sum' },
          { header: '공동경영체 구성원 작업면적', binding: 'zero', width: 100, aggregate: 'Sum' },
          { header: '농작업 대행 작업면적', binding: 'zero', width: 100, aggregate: 'Sum' },
          {
            header: '농작업료', columns: [
              { header: '공동경영체 구성원 농작업료(원)', binding: 'zero', width: 100, aggregate: 'Sum' },
              { header: '농작업 대행 농작업료(원)', binding: 'zero', width: 100, aggregate: 'Sum' },
            ]
          },
          { header: '농작업 대행 받은 농가수', binding: 'zero', width: 100, aggregate: 'Sum' },
        ]
      },
    ];
    const grid = new ColumnGroupProvider(flexGrid, gridLayout);
  }

   /**
   * 조회영역 초기화
   */
   public click_Reset() {
    if (this.isBack && StringUtil.isNotEmpty(this.PlatformLocation.getState()["searchVo"])) {
      this.searchVo = JSON.parse(this.PlatformLocation.getState()["searchVo"]);
      this.searchRange = [this.searchVo.searchKeywordFrom, this.searchVo.searchKeywordTo];
      this.isBack = false;
    } else {
      this.searchVo = new SymtReliStleVo();
      
    }
    this.gridList = new wjcCore.CollectionView<any>([]);
    this.paging.init();
    this.click_Search();
  }

  /**
   * 목록 조회
   */
  public click_Search() {
    this.lastLoad = 0;
    const validResult = this.formUtil.formValidMessage(this.searchForm, this.searchVo);
    if (validResult === 'true') {
      this.selectList(0);
      // this.potSymtMemberService.resetPw(this.searchVo).subscribe(res => {
      // }); 
    } else {
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  private selectList(pageIndex: number) {
    this.searchVo.pageIndex = pageIndex;
    this.searchVoBefore = JSON.parse(JSON.stringify(this.searchVo));
    this.symtReliService.selectLtleList(this.searchVo).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        res.resultList.forEach(element => {
          element.managementNo = this.rentloffcdCode + "-" + element.managementNo;
        });
        this.paging.pagingInfo.totalRecordCount = res.resultList.length;
        this.gridList = new wjcCore.CollectionView(res.resultList);
        // this.gridList = new wjcCore.CollectionView(res.resultList);

      } else {
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.gridList = new wjcCore.CollectionView<any>([]);
      }
      this.gridList.currentPosition = -1; // 목록 select 해제
    });

  }

  tooltipContent(hti: HitTestInfo) {
    try {
      let item = hti.item;
      return `<b>${item.numNm}</b></br>농기계수: ${PipeUtil.number(item.sumVal)}`;
    } catch (error) {
      console.log(error);
      return '';
    }
  } 
  

  private getData() {
    this.symtReliService.selectGraphData(this.searchVo).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        const data: Array<any> = [];
        for (let index = 0; index < res.resultList.length; index++) {
          const element = res.resultList[index];
          data.push({
            id: index,
            numNm: element.longgrpNm,
            sumVal: element.sumMchnId
          });
        }
        console.log(data);
        this.dataList = new wjcCore.CollectionView(data);
      } else {

      }
    });
  }

  export(type: string) {
    this.theChart.saveImageToFile('농기계현황(장기임대)그래프.'+ type);
  }
  /**
 * Excel 출력: 목록형태로 출력
 */
  public click_exportListGroupExcel(excelExport: CmmExcelExportComponent) {
    const excelLayout = [
      { header: '관리번호', binding: 'managementNo', width: 300, align: 'center', aggregate: 'Cnt' },
      {
        header: '단체 형태', columns: [
          { header: '유형코드', binding: 'longgrpTpCd', width: 100, align: 'center', dataMap: WijmoUtil.buildDataMap('COM_0110') },
          { header: '단체명', binding: 'longgrpNm', width: 100, align: 'center' },
        ]
      },
      {
        header: '농기계 기종', columns: [
          { header: '동력원 및 기종', binding: 'amdNm', width: 150 },
          { header: '규격', binding: 'amdType', width: 150 },
          { header: '작업기', binding: 'workNm', width: 150 },
          { header: '형식', binding: 'mchnFormNm', width: 150 },
        ]
      },
      { header: '구입시기', binding: 'purchsYmd', width: 100, align: 'center' },
      { header: '제조회사명', binding: 'companyNm', width: 200, align: 'center' },
      {
        header: '구입가격', columns: [
          { header: '중앙정부지원(원)', binding: 'govSpptRateOne', width: 150, aggregate: 'Sum' },
          { header: '지자체지원(원)', binding: 'prvSpptRateOne', width: 150, aggregate: 'Sum' },
          { header: '기타(원)', binding: 'etcRateOne', width: 150, aggregate: 'Sum' },
          { header: '재원조달방법', binding: '', width: 150},
          { header: '계(원)', binding: 'purchsAmt', width: 150, aggregate: 'Sum' },
        ]
      },
      {
        header: '내용연수', columns: [
          { header: '법정연수', binding: 'leglTrm', width: 100, align: 'center' },
        ]
      },
      {
        header: '계약기간', columns: [
          { header: '계약시작일', binding: 'longStrYmd', width: 100, align: 'center' },
          { header: '계약종료일', binding: 'longEndYmd', width: 100, align: 'center' },
        ]
      },
      {
        header: '계약금', columns: [
          { header: '계약기간 계약금', binding: 'zero', width: 100, aggregate: 'Sum' },
          { header: '입금금액', binding: 'zero', width: 100, aggregate: 'Sum' },
        ]
      },
      {
        header: '농작업용도', columns: [
          { header: '용도코드', binding: 'wrkTpCd', width: 100, align: 'center', dataMap: WijmoUtil.buildDataMap('COM_0103') },
        ]
      },
      {
        header: '작물', columns: [
          { header: '작물명', binding: 'spptCrps', width: 100, align: 'center' },
        ]
      },
      {
        header: '임대료', columns: [
          { header: '임의기간 임대료', binding: 'zero', width: 100, aggregate: 'Sum' },
          { header: '적정 임대료', binding: 'zero', width: 100, aggregate: 'Sum' },
          { header: '적정 임대료율', binding: 'zero', width: 100, aggregate: 'Sum' },
        ]
      },
      {
        header: '농기계 임대 이행 실적', columns: [
          { header: '총 임작업일 수(일)', binding: 'zero', width: 100, aggregate: 'Sum' },
          { header: '공동경영체 구성원 농작업 일수(일)', binding: 'zero', width: 100, aggregate: 'Sum' },
          { header: '농작업 대행 작업 일수(일)', binding: 'zero', width: 100, aggregate: 'Sum' },
          { header: '작업면적', binding: 'zero', width: 100, aggregate: 'Sum' },
          { header: '공동경영체 구성원 작업면적', binding: 'zero', width: 100, aggregate: 'Sum' },
          { header: '농작업 대행 작업면적', binding: 'zero', width: 100, aggregate: 'Sum' },
          {
            header: '농작업료', columns: [
              { header: '공동경영체 구성원 농작업료(원)', binding: 'zero', width: 100, aggregate: 'Sum' },
              { header: '농작업 대행 농작업료(원)', binding: 'zero', width: 100, aggregate: 'Sum' },
            ]
          },
          { header: '농작업 대행 받은 농가수', binding: 'zero', width: 100, aggregate: 'Sum' },
        ]
      },
    ];
    // const excelLayout = this.gridLayout;
    excelExport.initialize(excelLayout); // 출력형식 지정
    excelExport.dataList = this.gridList; // 조회결과 세팅 및 출력

    excelExport.fileName = '농기계현황(장기임대)' + '.xlsx';
    excelExport.download();
  }

  /**
 * GridList PDF 출력
 */

  public exportPDF_Grid(flexGrid: WjFlexGrid) {
    console.log(this.gridList);
    const grid = new wjcGrid.FlexGrid('#grid'); // 헤더및 목록
    console.log(grid);
    try {
      const columns = [
        { header: '관리번호', binding: 'managementNo', width: 300, align: 'center', aggregate: 'Cnt' },
        {
          header: '단체 형태', columns: [
            { header: '유형코드', binding: 'longgrpTpCd', width: 100, align: 'center', dataMap: WijmoUtil.buildDataMap('COM_0110') },
            { header: '단체명', binding: 'longgrpNm', width: 100, align: 'center' },
          ]
        },
        {
          header: '농기계 기종', columns: [
            { header: '동력원 및 기종', binding: 'amdNm', width: 150 },
            { header: '규격', binding: 'amdType', width: 150 },
            { header: '작업기', binding: 'workNm', width: 150 },
            { header: '형식', binding: 'mchnFormNm', width: 150 },
          ]
        },
        { header: '구입시기', binding: 'purchsYmd', width: 100, align: 'center' },
        { header: '제조회사명', binding: 'companyNm', width: 200, align: 'center' },
        {
          header: '구입가격', columns: [
            { header: '중앙정부지원(원)', binding: 'govSpptRateOne', width: 150, aggregate: 'Sum' },
            { header: '지자체지원(원)', binding: 'prvSpptRateOne', width: 150, aggregate: 'Sum' },
            { header: '기타(원)', binding: 'etcRateOne', width: 150, aggregate: 'Sum' },
            { header: '재원조달방법', binding: '', width: 150},
            { header: '계(원)', binding: 'purchsAmt', width: 150, aggregate: 'Sum' },
          ]
        },
        {
          header: '내용연수', columns: [
            { header: '법정연수', binding: 'leglTrm', width: 100, align: 'center' },
          ]
        },
        {
          header: '계약기간', columns: [
            { header: '계약시작일', binding: 'longStrYmd', width: 100, align: 'center' },
            { header: '계약종료일', binding: 'longEndYmd', width: 100, align: 'center' },
          ]
        },
        {
          header: '계약금', columns: [
            { header: '계약기간 계약금', binding: 'zero', width: 100, aggregate: 'Sum' },
            { header: '입금금액', binding: 'zero', width: 100, aggregate: 'Sum' },
          ]
        },
        {
          header: '농작업용도', columns: [
            { header: '용도코드', binding: 'wrkTpCd', width: 100, align: 'center', dataMap: WijmoUtil.buildDataMap('COM_0103') },
          ]
        },
        {
          header: '작물', columns: [
            { header: '작물명', binding: 'spptCrps', width: 100, align: 'center' },
          ]
        },
        {
          header: '임대료', columns: [
            { header: '임의기간 임대료', binding: 'zero', width: 100, aggregate: 'Sum' },
            { header: '적정 임대료', binding: 'zero', width: 100, aggregate: 'Sum' },
            { header: '적정 임대료율', binding: 'zero', width: 100, aggregate: 'Sum' },
          ]
        },
        {
          header: '농기계 임대 이행 실적', columns: [
            { header: '총 임작업일 수(일)', binding: 'zero', width: 100, aggregate: 'Sum' },
            { header: '공동경영체 구성원 농작업 일수(일)', binding: 'zero', width: 100, aggregate: 'Sum' },
            { header: '농작업 대행 작업 일수(일)', binding: 'zero', width: 100, aggregate: 'Sum' },
            { header: '작업면적', binding: 'zero', width: 100, aggregate: 'Sum' },
            { header: '공동경영체 구성원 작업면적', binding: 'zero', width: 100, aggregate: 'Sum' },
            { header: '농작업 대행 작업면적', binding: 'zero', width: 100, aggregate: 'Sum' },
            {
              header: '농작업료', columns: [
                { header: '공동경영체 구성원 농작업료(원)', binding: 'zero', width: 100, aggregate: 'Sum' },
                { header: '농작업 대행 농작업료(원)', binding: 'zero', width: 100, aggregate: 'Sum' },
              ]
            },
            { header: '농작업 대행 받은 농가수', binding: 'zero', width: 100, aggregate: 'Sum' },
          ]
        },
      ];
      // const gridTitle = this.localeService.translate('T_MBMT_LIST');

      grid.initialize({
        autoGenerateColumns: false,
        allowMerging: wjcGrid.AllowMerging.All,
        columns: columns,
        headersVisibility: wjcGrid.HeadersVisibility.Column,
        itemsSource: this.gridList // 조회결과 세팅 및 출력
      });

      // const gridTitle = '[ FlexGrid Title ]';

      wjcGridPdf.FlexGridPdfConverter.export(grid, '농기계 현황(장기임대)' + '.pdf', {
        maxPages: 10,
        exportMode: wjcGridPdf.ExportMode.All,
        scaleMode: wjcGridPdf.ScaleMode.PageWidth,
        // customCellContent: true, // Grid출력시 설정된 itemFormatter 적용 여부
        embeddedFonts: [
          {
            source: "/amr/angular/assets/font/malgun.ttf",
            name: "malgun",
            style: "normal",
            weight: "normal",
            sansSerif: true
          }
        ],
        documentOptions: {
          pageSettings: {
            layout: wjcPdf.PdfPageOrientation.Landscape,
            size: wjcPdf.PdfPageSize.A4,
          },
          header: {

            declarative: {
              // text: gridTitle + '\t&[Page]\\&[Pages]'
              text: '\t&[Page]\\&[Pages]',

            }
          },
          footer: {
            declarative: {
              text: '\t&[Page]\\&[Pages]'
            }
          },
          info: {
            author: 'C1',
            title: 'PdfDocument sample',
            keywords: 'PDF, C1, sample',
            subject: 'PdfDocument'
          }
        },
        styles: {
          cellStyle: {
            backgroundColor: '#ffffff',
            borderColor: '#c6c6c6',
            font: {
              family: "malgun"
            }
          },
          altCellStyle: {
            backgroundColor: '#f9f9f9'
          },
          groupCellStyle: {
            backgroundColor: '#dddddd'
          },
          headerCellStyle: {
            backgroundColor: '#eaeaea'
          }
        }
      });
    } finally {
      if (grid) {
        grid.dispose();
      }
    }
  }
  ////////////////////////////////// 그리드 레이아웃 저장 ///////////////////////////////////

  onResetStateClick() {
    window.localStorage.removeItem('mbmt-member-mgr-gridState');
    history.go(0);
  }

  onSaveStateClick() {
    var state = {
      columns: this.flexGrid.columnLayout,
      filterDefinition: this.gridFilter.filterDefinition,
      sortDescriptions: this.flexGrid.collectionView.sortDescriptions.map(function (sortDesc) {
        return { property: sortDesc.property, ascending: sortDesc.ascending };
      })
    }

    var mapCols = [];
    this.flexGrid.columns.forEach(col => {
      if (col.dataMap) {
        mapCols.push({
          binding: col.binding,
          valuePath: col.dataMap.selectedValuePath,
          displayPath: col.dataMap.displayMemberPath,
          mapData: col.dataMap.collectionView.items
        });
      }
    });

    state['mapCols'] = mapCols;

    localStorage['mbmt-member-mgr-gridState'] = JSON.stringify(state);
    // this.formUtil.toastrMessage('info', 'msg.03607', 'T_INFO');
  }


  ////////////////////////////////// 그리드 레이아웃 불러오기 ///////////////////////////////////

  onRestoreClick() {
    var json = localStorage['mbmt-member-mgr-gridState'];
    if (json) {
      var state = JSON.parse(json);
      //
      // restore column layout (order/width)
      this.flexGrid.columnLayout = state.columns;
      // restore filter definitions
      this.gridFilter.filterDefinition = state.filterDefinition;
      //
      // restore sort state
      var view = this.flexGrid.collectionView;
      console.log(this.flexGrid.collectionView);
      if (view) {
        view.deferUpdate(function () {
          view.sortDescriptions.clear();
          for (var i = 0; i < state.sortDescriptions.length; i++) {
            var sortDesc = state.sortDescriptions[i];
            view.sortDescriptions.push(
              new wjcCore.SortDescription(sortDesc.property, sortDesc.ascending)
            );
          }
        });

      }
      //restore dataMap
      state.mapCols.forEach(map => {
        var col = this.flexGrid.columns.getColumn(map.binding);
        if (col) {
          col.dataMap = new wjcGrid.DataMap(map.mapData, map.valuePath, map.displayPath);
        }
      });

      // let col = this.flexGrid.columns.getColumn('odrStsCd');
      // this._updateColumnMap(col);
    }
  }

  _updateColumnMap(col) {
    if (col.dataMap) {
      col.dataMap.getDisplayValues = this.getMapUpdateFunction(col.dataMap);
    }
  }

  getMapUpdateFunction(dMap) {
    let fun = (item => {
      if (!item) {
        return dMap.collectionView.items.map(item => item[dMap.selectedValuePath]);
      }

      let curDisplay = dMap.collectionView.items.filter((cml) => {
        if (cml.key < item.id) {
          return true;
        }
        return false;
      }).map(pz => pz.name);

      return curDisplay;
    });
    return fun;
  }

  ////////////////////////////////// 열 선택 시작 ///////////////////////////////////

  handleDragStart(e: DragEvent) {
    this._dragSrc = <HTMLElement>closest(e.target, '.wj-listbox-item');
    if (this._dragSrc) {
      e.dataTransfer.setData('text', this._dragSrc.innerHTML);
      e.dataTransfer.effectAllowed = 'move';
    }
  }

  handleDragOver(e: DragEvent) {
    const dragOver = <HTMLElement>closest(e.target, '.wj-listbox-item');
    if (this._dragDst && this._dragDst !== dragOver) {
      this._removeDropMarker();
    }
    if (dragOver && dragOver !== this._dragSrc) {
      e.preventDefault();
      e.dataTransfer.dropEffect = 'move';

      this._dragDst = dragOver;

      const src = this._getElementIndex(this._dragSrc);
      const dst = this._getElementIndex(this._dragDst);
      this._removeDropMarker();
      this._addDropMarker(dst > src);
    } else {
      this._dragDst = null;
    }
  }

  handleDrop(e: DragEvent) {
    if (this._dragSrc && this._dragDst) {
      e.preventDefault();
      const src = this._getElementIndex(this._dragSrc);
      const dst = this._getElementIndex(this._dragDst);
      this.flexGrid.columns.moveElement(src, dst);
    }
  }

  handleDragEnd(e: DragEvent) {
    this._dragSrc = null;
    this._dragDst = null;
    this._removeDropMarker();
  }

  enableDrag(e: Event) {
    const element = <HTMLInputElement>e.target;
    this._isDragEnabled = element.checked;
    const host = this.columnPicker.hostElement;
    const items = host.getElementsByClassName('wj-listbox-item');
    for (let i = 0; i < items.length; i++) {
      this._enableDragItem(items[i], this._isDragEnabled);
    }
  }

  private _enableDragItem(item: Element, enabled: boolean) {
    item.setAttribute('draggable', enabled.toString());
  }

  private _getElementIndex(element: Element): number {
    const parent = element.parentElement;
    const siblings = Array.prototype.slice.call(parent.children);
    return siblings.indexOf(element);
  }

  private _removeDropMarker() {
    removeChild(getElement('.drop-marker'));
  }

  private _addDropMarker(isAfterPos: boolean) {
    const itemsGap = 10;
    const width = 6;
    const margin = itemsGap / width;
    const height = this._dragDst.clientHeight;
    const topPos = this._dragDst.offsetTop;
    const leftPos = isAfterPos
      ? (this._dragDst.offsetLeft + this._dragDst.clientWidth + margin)
      : (this._dragDst.offsetLeft - itemsGap + margin);
    const css = `top:${topPos}px;left:${leftPos}px;height:${height}px;width:${width}px`;
    const html = `<div class="drop-marker" style="${css}">&nbsp</div>`;
    createElement(html, this.columnPicker.hostElement);
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      this.click_Reset();
    });
  }

  public event_changedDate(value) {
    this.formUtil.toastrMessage('info', 'changed: ' + value, 'T_INFO');
  }

  public event_changedDaterange(value) {
    this.formUtil.toastrMessage('info', 'changed: ' + JSON.stringify(value), 'T_INFO');
  }

  public click_routeGrid002() {
    this.formUtil.toastrMessage('success', `목록으로 이동합니다.`, '[linkText]');
    const caller = this.pageHeader.scrnId;
    this.router.navigate(['/sample/grid/smp-grid002'], { queryParams: { caller: caller } });
  }

  public click_checkValid() {
    const validResult = this.formUtil.formValidMessage(this.dateForm, this.dateVo);
    if (validResult === 'true') { // Form Validation 결과 이상이 없는 경우
      this.formUtil.toastrMessage('info', 'Vaidation 결과 이상이 없습니다.', 'EVENT');
    } else { // 이상이 있는 경우
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }


  ////////////////////////////////// 열 선택 끝 ///////////////////////////////////


}

