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
import { WjChartAnimationModule } from '@grapecity/wijmo.angular2.chart.animation';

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
import { ItemInf } from 'cmm-lib';
import * as wjChart from '@grapecity/wijmo.chart';
@Injectable()
export class SymtReliStResolveService {
  constructor(
    private comCodeService?: CmmCodeService
  ) { }
  // RTM_0001 교육상태
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return Promise.all([
      this.comCodeService.setComCodeList('POT_0070, COM_0102, COM_0103, COM_0100, COM_0099, POT_0080, COM_0101, COM_0096, COM_0114, COM_0016')
    ]);
  }
}



@Component({
  selector: 'symtLtle',
  templateUrl: './symt-stle.component.html',
  styleUrls: ['./symt-stle.component.css']
})
export class SymtStleComponent extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;
  public dateForm!: FormGroup;
  public dataList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  seriesName: string = '관리번호';
  axisTitle: string = '임대건수';
  chartHeader: string = "임대건수 통계"
  public searchVo: SymtReliStleVo = new SymtReliStleVo();
  public searchVoBefore: SymtReliStleVo = new SymtReliStleVo();
  public detlVo: SymtReliStleVo = new SymtReliStleVo();
  public graphArray = new Array
  public searchForm: FormGroup;
  public searchRange: Array<string> = [];

  public gridList: wjcCore.CollectionView;
  public gridLayout;

  public lastLoad = 0;
  public isBack = true;
  public isScroll = true;
  public display = 'none';
  public snum = 0;
  public allListCount: any;
  public dateVo: DateVo = new DateVo();
  public itemSource: Array<ItemInf> = [];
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
    private cmmCodeService: CmmCodeService,
    private cmmFileService: CmmFileService,
    private PlatformLocation: PlatformLocation,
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
    this.pageHeader.title = '단기 임대'; 
    this.pageHeader.scrnId = this.scrnId;
    this.rentloffcdCode = this.cmmCodeService.getParam('P_RENTLOFFCD_CODE');
    this.searchForm = this.formUtil.getFormGroup(this.searchVo, this.searchVo.searchValid);
    this.dateForm = this.formUtil.getFormGroup(this.dateVo, this.dateVo.inputValid);
  }

  /**
   *그리드 초기화
   */
  public event_initGrid(flexGrid: WjFlexGrid) {
    flexGrid.columnFooters.rows.push(new wjcGrid.GroupRow());
    const gridLayout = [
      { header: '관리번호', binding: 'managementNo', width: 300, align: 'center', aggregate: 'Cnt' },
      {
        header: '농기계 기종', columns: [
          { header: '동력원 및 기종', binding: 'amdNm', width: 150 },
          { header: this.localeService.translate("L_STSZ"), binding: 'amdType', width: 150 },
          { header: this.localeService.translate("L_MCHN_JOB"), binding: 'workNm', width: 150 },
          { header: this.localeService.translate("L_FRM"), binding: 'mchnFormNm', width: 150 },
        ]
      },
      {
        header: '위치', columns: [
          { header: '본소 분소', binding: 'rentlOffCd', width: 200, dataMap: WijmoUtil.buildDataMap('POT_0070'), align: 'center' },
          {
            header: '농기계 장소 비중', columns: [
              { header: '1', binding: 'location1', width: 50 },
              { header: '2', binding: 'location2', width: 50 },
              { header: '3', binding: 'location3', width: 50 },
              { header: '4', binding: 'location4', width: 50 },
              { header: '5', binding: 'location5', width: 50 },
              { header: '6', binding: 'location6', width: 50 },
              { header: '7', binding: 'location7', width: 50 },
              { header: '8', binding: 'location8', width: 50 },
              { header: '9', binding: 'zero', width: 50 },
              { header: '10', binding: 'zero', width: 50 },
              { header: '11', binding: 'zero', width: 50 },
              { header: '12', binding: 'zero', width: 50 },
              { header: '13', binding: 'zero', width: 50 },
              { header: '14', binding: 'zero', width: 50 },
              { header: '15', binding: 'zero', width: 50 },
            ]
          },
        ]
      },
      { header: this.localeService.translate("L_OBJT_UTZTN"), binding: 'usgTpCd', width: 150, dataMap: WijmoUtil.buildDataMap('COM_0102'), align: 'center' },
      { header: this.localeService.translate("L_MCHN_USG"), binding: 'wrkTpCd', width: 150, dataMap: WijmoUtil.buildDataMap('COM_0103'), align: 'center' },
      {
        header: this.localeService.translate("L_CROP"), columns: [
          { header: '농기계 용도', binding: '', width: 100 },
          { header: '주작목 특화 농기계 작물', binding: 'spptCrps', width: 100, align: 'center' },
        ]
      },
      { header: '여성친화 농기계', binding: 'womFrndYn', width: 100, align: 'center' },
      { header: '구입시기', binding: 'purchsYmd', width: 100, align: 'center' },
      { header: '실적 1년', binding: '', width: 100 },
      {
        header: '임대사업소 내 사용목적', columns: [
          { header: '목적', binding: 'usgAidCd', width: 150, dataMap: WijmoUtil.buildDataMap('COM_0100'), align: 'center' },
          { header: this.localeService.translate("L_OTHS"), binding: '', width: 100 },
        ]
      },
      { header: this.localeService.translate("L_MNUR"), binding: 'companyNm', width: 200, align: 'center' },
      {
        header: '구입가격', columns: [
          { header: '중앙정부지원(원)', binding: 'govSpptRateOne', width: 150 ,aggregate: 'Sum'},
          {
            header: '지원 받은 중앙정부 사업', columns: [
              { header: '사업이름', binding: 'spptBizCd', width: 300, dataMap: WijmoUtil.buildDataMap('COM_0099'), align: 'center' },
              { header: '기타', binding: '', width: 100 },
              { header: '수요조사', binding: '', width: 100 },
              { header: '사업비 교부 시기', binding: 'spptBizDtl', width: 150, align: 'center' },
            ]
          },
          { header: '지자체지원(원)', binding: 'prvSpptRateOne', width: 150 ,aggregate: 'Sum'},
          { header: '기타(원)', binding: 'etcRateOne', width: 150 ,aggregate: 'Sum'},
          { header: '재원조달방법', binding: '', width: 100 },
          { header: '총구입가격(원)', binding: 'purchsAmt', width: 150, aggregate: 'Sum' },
          { header: '보험가입여부', binding: 'insrSbjtCd', width: 200, dataMap: WijmoUtil.buildDataMap('POT_0080'), align: 'center' },
        ]
      },
      {
        header: '내용연수(연)', columns: [
          { header: '법정연수', binding: 'leglTrm', width: 100 },
          { header: '자체판단연수', binding: '', width: 100 },
        ]
      },
      {
        header: '임대기간', columns: [
          { header: 'L_RENT_TYPE', binding: 'rentlTpCd', width: 100, dataMap: WijmoUtil.buildDataMap('COM_0101'), align: 'center' },
          { header: '사용일수', binding: 'zero', width: 100 },
        ]
      },
      {
        header: '단기 임대 실적', columns: [
          {
            header: '임대일수 및 면적', columns: [
              {
                header: '임대일수 및 작업량(일)', columns: [
                  { header: '일 기준', binding: 'rentlPred', width: 100, aggregate: 'Sum' },
                  { header: '임대 횟수', binding: 'ycgMbrNo', width: 100, aggregate: 'Sum' },
                  { header: '양기준', binding: 'zero', width: 100, aggregate: 'Sum' },
                ]
              },
              { header: '임대가능면적(㎡)', binding: '', width: 100 },
              { header: '일 작업 가능면적(㎡)', binding: '', width: 100 },
            ]
          },
          {
            header: '임대료', columns: [
              { header: '일 기준(원/일)', binding: 'rentlAmt', width: 100, aggregate: 'Sum' },
              { header: '양 기준(원/Kg,롤)', binding: 'zero', width: 100, aggregate: 'Sum' },
              { header: '면적 기준(원/㎡)', binding: 'zero', width: 100, aggregate: 'Sum' },
            ]
          },
          {
            header: '이용농가수(명)', columns: [
              {
                header: '누적 이용 농가수', columns: [
                  { header: '남', binding: 'sumMale', width: 100, aggregate: 'Sum' },
                  { header: '여', binding: 'sumFemale', width: 100, aggregate: 'Sum' },
                  { header: '계', binding: 'totalGender', width: 100, aggregate: 'Sum' },
                ]
              },
              {
                header: '실질 이용 농가수', columns: [
                  { header: '남', binding: 'realSumMale', width: 100, aggregate: 'Sum' },
                  { header: '여', binding: 'realSumFemale', width: 100, aggregate: 'Sum' },
                  { header: '계', binding: 'realTotalGender', width: 100, aggregate: 'Sum' },
                ]
              },
            ]
          },
        ]
      },
      {
        header: '작업대행', columns: [
          {
            header: '작업대행일수 및 면적', columns: [
              {
                header: '작업 대행 일수', columns: [
                  { header: '일', binding: 'zero', width: 50, aggregate: 'Sum' },
                  { header: '임대횟수', binding: 'zero', width: 50, aggregate: 'Sum' },
                  { header: '양', binding: 'zero', width: 50, aggregate: 'Sum' },
                ]
              },
              { header: '작업대행 면적(㎡)', binding: 'zero', width: 50, aggregate: 'Sum' },
            ]
          },
          {
            header: '작업 대행료', columns: [
              { header: '일 기준(원/일)', binding: 'zero', width: 50, aggregate: 'Sum' },
              {
                header: '양 기준', columns: [
                  { header: '원/KG', binding: 'zero', width: 50, aggregate: 'Sum' },
                  { header: '금액', binding: 'zero', width: 50, aggregate: 'Sum' },
                ]
              },
              { header: '면적기준(원/㎡)', binding: 'zero', width: 50, aggregate: 'Sum' },
            ]
          },
          {
            header: '이용농가수(명)', columns: [
              {
                header: '누적 이용 농가수', columns: [
                  { header: '남', binding: 'zero', width: 50, aggregate: 'Sum' },
                  { header: '여', binding: 'zero', width: 50, aggregate: 'Sum' },
                  { header: '계', binding: 'zero', width: 50, aggregate: 'Sum' },
                ]
              },
              {
                header: '실질 이용 농가수', columns: [
                  { header: '남', binding: 'zero', width: 50, aggregate: 'Sum' },
                  { header: '여', binding: 'zero', width: 50, aggregate: 'Sum' },
                  { header: '계', binding: 'zero', width: 50, aggregate: 'Sum' },
                ]
              },
            ]
          },
        ]
      },
      { header: '폐기', binding: 'mchnStsCd', width: 150, dataMap: WijmoUtil.buildDataMap('COM_0096'), align: 'center' },
      { header: '임대 실적 낮은 언인', binding: '', width: 50 },
      { header: '내구 연수 받은 기한', binding: '', width: 50 },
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
    this.searchVo.mchnCd = "N";
    this.gridList = new wjcCore.CollectionView<any>([]);
    this.paging.init();
    this.click_Search();
  }

  public event_seeTrue() {
    this.display = 'block';
  }

  public event_seeFalse() {
    this.display = 'none';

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
    this.symtReliService.selectStleList(this.searchVo).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        res.resultList.forEach(element => {
          element.managementNo = this.rentloffcdCode + "-" + element.managementNo;
        });

        this.paging.pagingInfo.totalRecordCount = res.resultList.length;
        this.gridList = new wjcCore.CollectionView(res.resultList);
      } else {
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.gridList = new wjcCore.CollectionView<any>([]);
      }
      this.gridList.currentPosition = -1; // 목록 select 해제
    });
  }

  public tooltipContent(hti: HitTestInfo) {
    try {
      let item = hti.item;
      return `<b>${item.numNm}</b></br>${item.title} : ${PipeUtil.number(item.sumVal)}`;
    } catch (error) {
      console.log(error);
      return '';
    }
  }

  public changed_getData(event: any) {
    this.getData();
  }

  private getData() {
    const data: Array<any> = [];
    switch (this.searchVo.graphSelect) {
      case "STLE001":
        this.seriesName = '관리번호'
        this.axisTitle = '임대건수(건)'
        this.chartHeader = "임대건수 통계"

        for (let index = 0; index < this.graphArray.length; index++) {
          const element = this.graphArray[index];
          data.push({
            id: index,
            numNm: element.managementNo,
            sumVal: element.ycgMbrNo,
            title: this.axisTitle
          });
        }
        break;
      case "STLE002":
        this.seriesName = '관리번호'
        this.axisTitle = '임대금액(원/일)'
        this.chartHeader = "임대금액 통계"
        for (let index = 0; index < this.graphArray.length; index++) {
          const element = this.graphArray[index];
          data.push({
            id: index,
            numNm: element.managementNo,
            sumVal: element.rentlAmt,
            title: this.axisTitle
          });
        }
        break;
      case "STLE003":
        this.seriesName = '관리번호'
        this.axisTitle = '임대기한(일)'
        this.chartHeader = "임대기한 통계"
        for (let index = 0; index < this.graphArray.length; index++) {
          const element = this.graphArray[index];
          data.push({
            id: index,
            numNm: element.managementNo,
            sumVal: element.rentlPred,
            title: this.axisTitle
          });
        }
        break;
    }
    console.log(data);
    this.dataList = new wjcCore.CollectionView(data);
  }

  /**
   * 그리드 선택
   */
  public event_clickGrid(e: MouseEvent) {
    const ht: wjcGrid.HitTestInfo = this.flexGrid.hitTest(e);
    if (wjcGrid.CellType.Cell === ht.cellType) {
      const newItem = ObjectUtil.copy(this.gridList.currentItem);
      // `managementNo`가 같은 항목이 이미 존재하는지 확인
      if (newItem && newItem.managementNo) {
        console.log("오냐")
        const exists = this.graphArray.some(item => item.managementNo === newItem.managementNo);
        if (!exists) {
          this.graphArray.push(newItem);
        } else {
          console.log('해당 관리 번호가 이미 존재합니다.');
        }
        console.log("graphArray : " + this.graphArray);
        this.getData();
        this.event_seeTrue();
      } else {
        console.log("else")
      }
    }
  }

  public ondeleteGraphData() {
    this.graphArray.pop();
    console.log("graphArray : " + this.graphArray);
    this.getData();
    if (this.graphArray.length === 0) {
      this.event_seeFalse();
    }
  }


  public onResetGraphData() {
    this.graphArray = new Array;
    this.getData();
    this.event_seeFalse();
  }

  export(type: string) {
    this.theChart.saveImageToFile('농기계현황(단기임대) ' + this.chartHeader + ' 그래프.' + type);
  }

  /**
 * Excel 출력: 목록형태로 출력
 */
  public click_exportListGroupExcel(excelExport: CmmExcelExportComponent) {
    const excelLayout = [
      { header: '관리번호', binding: 'managementNo', width: 300, align: 'center', aggregate: 'Cnt' },
      {
        header: '농기계 기종', columns: [
          { header: '동력원 및 기종', binding: 'amdNm', width: 150 },
          { header: '규격', binding: 'amdType', width: 150 },
          { header: '작업기', binding: 'workNm', width: 150 },
          { header: '형식', binding: 'mchnFormNm', width: 150 },
        ]
      },
      {
        header: '위치', columns: [
          { header: '본소 분소', binding: 'rentlOffCd', width: 200, dataMap: WijmoUtil.buildDataMap('POT_0070'), align: 'center' },
          {
            header: '농기계 장소 비중', columns: [
              { header: '1', binding: 'location1', width: 50 },
              { header: '2', binding: 'location2', width: 50 },
              { header: '3', binding: 'zero', width: 50 },
              { header: '4', binding: 'zero', width: 50 },
              { header: '5', binding: 'zero', width: 50 },
              { header: '6', binding: 'zero', width: 50 },
              { header: '7', binding: 'zero', width: 50 },
              { header: '8', binding: 'zero', width: 50 },
              { header: '9', binding: 'zero', width: 50 },
              { header: '10', binding: 'zero', width: 50 },
              { header: '11', binding: 'zero', width: 50 },
              { header: '12', binding: 'zero', width: 50 },
              { header: '13', binding: 'zero', width: 50 },
              { header: '14', binding: 'zero', width: 50 },
              { header: '15', binding: 'zero', width: 50 },
            ]
          },
        ]
      },
      { header: '이용용도', binding: 'usgTpCd', width: 150, dataMap: WijmoUtil.buildDataMap('COM_0102'), align: 'center' },
      { header: '농장업용도', binding: 'wrkTpCd', width: 150, dataMap: WijmoUtil.buildDataMap('COM_0103'), align: 'center' },
      {
        header: '작물', columns: [
          { header: '농기계 용도', binding: '', width: 100 },
          { header: '주작목 특화 농기계 작물', binding: 'spptCrps', width: 100, align: 'center' },
        ]
      },
      { header: '여성친화 농기계', binding: 'womFrndYn', width: 100, align: 'center' },
      { header: '구입시기', binding: 'purchsYmd', width: 100, align: 'center' },
      { header: '실적 1년', binding: '', width: 100 },
      {
        header: '임대사업소 내 사용목적', columns: [
          { header: '목적', binding: 'usgAidCd', width: 150, dataMap: WijmoUtil.buildDataMap('COM_0100'), align: 'center' },
          { header: '기타', binding: '', width: 100 },
        ]
      },
      { header: '제조회사', binding: 'companyNm', width: 200, align: 'center' },
      {
        header: '구입가격', columns: [
          { header: '중앙정부지원(원)', binding: 'govSpptRateOne', width: 150 },
          {
            header: '지원 받은 중앙정부 사업', columns: [
              { header: '사업이름', binding: 'spptBizCd', width: 300, dataMap: WijmoUtil.buildDataMap('COM_0099'), align: 'center' },
              { header: '기타', binding: '', width: 100 },
              { header: '수요조사', binding: '', width: 100 },
              { header: '사업비 교부 시기', binding: 'spptBizDtl', width: 150, align: 'center' },
            ]
          },
          { header: '지자체지원(원)', binding: 'prvSpptRateOne', width: 150 },
          { header: '기타(원)', binding: 'etcRateOne', width: 150 },
          { header: '재원조달방법', binding: '', width: 100 },
          { header: '총구입가격(원)', binding: 'purchsAmt', width: 150, aggregate: 'Sum' },
          { header: '보험가입여부', binding: 'insrSbjtCd', width: 200, dataMap: WijmoUtil.buildDataMap('POT_0080'), align: 'center' },
        ]
      },
      {
        header: '내용연수(연)', columns: [
          { header: '법정연수', binding: 'leglTrm', width: 100 },
          { header: '자체판단연수', binding: '', width: 100 },
        ]
      },
      {
        header: '임대기간', columns: [
          { header: '임대종류', binding: 'rentlTpCd', width: 100, dataMap: WijmoUtil.buildDataMap('COM_0101'), align: 'center' },
          { header: '사용일수', binding: 'zero', width: 100 },
        ]
      },
      {
        header: '단기 임대 실적', columns: [
          {
            header: '임대일수 및 면적', columns: [
              {
                header: '임대일수 및 작업량(일)', columns: [
                  { header: '일 기준', binding: 'rentlPred', width: 100, aggregate: 'Sum' },
                  { header: '임대 횟수', binding: 'ycgMbrNo', width: 100, aggregate: 'Sum' },
                  { header: '양기준', binding: 'zero', width: 100, aggregate: 'Sum' },
                ]
              },
              { header: '임대가능면적(㎡)', binding: '', width: 100 },
              { header: '일 작업 가능면적(㎡)', binding: '', width: 100 },
            ]
          },
          {
            header: '임대료', columns: [
              { header: '일 기준(원/일)', binding: 'rentlAmt', width: 100, aggregate: 'Sum' },
              { header: '양 기준(원/Kg,롤)', binding: 'zero', width: 100, aggregate: 'Sum' },
              { header: '면적 기준(원/㎡)', binding: 'zero', width: 100, aggregate: 'Sum' },
            ]
          },
          {
            header: '이용농가수(명)', columns: [
              {
                header: '누적 이용 농가수', columns: [
                  { header: '남', binding: 'sumMale', width: 100, aggregate: 'Sum' },
                  { header: '여', binding: 'sumFemale', width: 100, aggregate: 'Sum' },
                  { header: '계', binding: 'totalGender', width: 100, aggregate: 'Sum' },
                ]
              },
              {
                header: '실질 이용 농가수', columns: [
                  { header: '남', binding: 'realSumMale', width: 100, aggregate: 'Sum' },
                  { header: '여', binding: 'realSumFemale', width: 100, aggregate: 'Sum' },
                  { header: '계', binding: 'realTotalGender', width: 100, aggregate: 'Sum' },
                ]
              },
            ]
          },
        ]
      },
      {
        header: '작업대행', columns: [
          {
            header: '작업대행일수 및 면적', columns: [
              {
                header: '작업 대행 일수', columns: [
                  { header: '일', binding: 'zero', width: 50, aggregate: 'Sum' },
                  { header: '임대횟수', binding: 'zero', width: 50, aggregate: 'Sum' },
                  { header: '양', binding: 'zero', width: 50, aggregate: 'Sum' },
                ]
              },
              { header: '작업대행 면적(㎡)', binding: 'zero', width: 50, aggregate: 'Sum' },
            ]
          },
          {
            header: '작업 대행료', columns: [
              { header: '일 기준(원/일)', binding: 'zero', width: 50, aggregate: 'Sum' },
              {
                header: '양 기준', columns: [
                  { header: '원/KG', binding: 'zero', width: 50, aggregate: 'Sum' },
                  { header: '금액', binding: 'zero', width: 50, aggregate: 'Sum' },
                ]
              },
              { header: '면적기준(원/㎡)', binding: 'zero', width: 50, aggregate: 'Sum' },
            ]
          },
          {
            header: '이용농가수(명)', columns: [
              {
                header: '누적 이용 농가수', columns: [
                  { header: '남', binding: 'zero', width: 50, aggregate: 'Sum' },
                  { header: '여', binding: 'zero', width: 50, aggregate: 'Sum' },
                  { header: '계', binding: 'zero', width: 50, aggregate: 'Sum' },
                ]
              },
              {
                header: '실질 이용 농가수', columns: [
                  { header: '남', binding: 'zero', width: 50, aggregate: 'Sum' },
                  { header: '여', binding: 'zero', width: 50, aggregate: 'Sum' },
                  { header: '계', binding: 'zero', width: 50, aggregate: 'Sum' },
                ]
              },
            ]
          },
        ]
      },
      { header: '폐기', binding: 'mchnStsCd', width: 150, dataMap: WijmoUtil.buildDataMap('COM_0096'), align: 'center' },
      { header: '임대 실적 낮은 언인', binding: '', width: 50 },
      { header: '내구 연수 받은 기한', binding: '', width: 50 },
    ];
    // const excelLayout = this.gridLayout;
    excelExport.initialize(excelLayout); // 출력형식 지정
    excelExport.dataList = this.gridList; // 조회결과 세팅 및 출력

    excelExport.fileName = '농기계현황(단기임대)' + '.xlsx';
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
          header: '농기계 기종', columns: [
            { header: '동력원 및 기종', binding: 'amdNm', width: 150 },
            { header: '규격', binding: 'amdType', width: 150 },
            { header: '작업기', binding: 'workNm', width: 150 },
            { header: '형식', binding: 'mchnFormNm', width: 150 },
          ]
        },
        {
          header: '위치', columns: [
            { header: '본소 분소', binding: 'rentlOffCd', width: 200, dataMap: WijmoUtil.buildDataMap('POT_0070'), align: 'center' },
            {
              header: '농기계 장소 비중', columns: [
                { header: '1', binding: 'location1', width: 50 },
                { header: '2', binding: 'location2', width: 50 },
                { header: '3', binding: 'zero', width: 50 },
                { header: '4', binding: 'zero', width: 50 },
                { header: '5', binding: 'zero', width: 50 },
                { header: '6', binding: 'zero', width: 50 },
                { header: '7', binding: 'zero', width: 50 },
                { header: '8', binding: 'zero', width: 50 },
                { header: '9', binding: 'zero', width: 50 },
                { header: '10', binding: 'zero', width: 50 },
                { header: '11', binding: 'zero', width: 50 },
                { header: '12', binding: 'zero', width: 50 },
                { header: '13', binding: 'zero', width: 50 },
                { header: '14', binding: 'zero', width: 50 },
                { header: '15', binding: 'zero', width: 50 },
              ]
            },
          ]
        },
        { header: '이용용도', binding: 'usgTpCd', width: 150, dataMap: WijmoUtil.buildDataMap('COM_0102'), align: 'center' },
        { header: '농장업용도', binding: 'wrkTpCd', width: 150, dataMap: WijmoUtil.buildDataMap('COM_0103'), align: 'center' },
        {
          header: '작물', columns: [
            { header: '농기계 용도', binding: '', width: 100 },
            { header: '주작목 특화 농기계 작물', binding: 'spptCrps', width: 100, align: 'center' },
          ]
        },
        { header: '여성친화 농기계', binding: 'womFrndYn', width: 100, align: 'center' },
        { header: '구입시기', binding: 'purchsYmd', width: 100, align: 'center' },
        { header: '실적 1년', binding: '', width: 100 },
        {
          header: '임대사업소 내 사용목적', columns: [
            { header: '목적', binding: 'usgAidCd', width: 150, dataMap: WijmoUtil.buildDataMap('COM_0100'), align: 'center' },
            { header: '기타', binding: '', width: 100 },
          ]
        },
        { header: '제조회사', binding: 'companyNm', width: 200, align: 'center' },
        {
          header: '구입가격', columns: [
            { header: '중앙정부지원(원)', binding: 'govSpptRateOne', width: 150 },
            {
              header: '지원 받은 중앙정부 사업', columns: [
                { header: '사업이름', binding: 'spptBizCd', width: 300, dataMap: WijmoUtil.buildDataMap('COM_0099'), align: 'center' },
                { header: '기타', binding: '', width: 100 },
                { header: '수요조사', binding: '', width: 100 },
                { header: '사업비 교부 시기', binding: 'spptBizDtl', width: 150, align: 'center' },
              ]
            },
            { header: '지자체지원(원)', binding: 'prvSpptRateOne', width: 150 },
            { header: '기타(원)', binding: 'etcRateOne', width: 150 },
            { header: '재원조달방법', binding: '', width: 100 },
            { header: '총구입가격(원)', binding: 'purchsAmt', width: 150, aggregate: 'Sum' },
            { header: '보험가입여부', binding: 'insrSbjtCd', width: 200, dataMap: WijmoUtil.buildDataMap('POT_0080'), align: 'center' },
          ]
        },
        {
          header: '내용연수(연)', columns: [
            { header: '법정연수', binding: 'leglTrm', width: 100 },
            { header: '자체판단연수', binding: '', width: 100 },
          ]
        },
        {
          header: '임대기간', columns: [
            { header: '임대종류', binding: 'rentlTpCd', width: 100, dataMap: WijmoUtil.buildDataMap('COM_0101'), align: 'center' },
            { header: '사용일수', binding: 'zero', width: 100 },
          ]
        },
        {
          header: '단기 임대 실적', columns: [
            {
              header: '임대일수 및 면적', columns: [
                {
                  header: '임대일수 및 작업량(일)', columns: [
                    { header: '일 기준', binding: 'rentlPred', width: 100, aggregate: 'Sum' },
                    { header: '임대 횟수', binding: 'ycgMbrNo', width: 100, aggregate: 'Sum' },
                    { header: '양기준', binding: 'zero', width: 100, aggregate: 'Sum' },
                  ]
                },
                { header: '임대가능면적(㎡)', binding: '', width: 100 },
                { header: '일 작업 가능면적(㎡)', binding: '', width: 100 },
              ]
            },
            {
              header: '임대료', columns: [
                { header: '일 기준(원/일)', binding: 'rentlAmt', width: 100, aggregate: 'Sum' },
                { header: '양 기준(원/Kg,롤)', binding: 'zero', width: 100, aggregate: 'Sum' },
                { header: '면적 기준(원/㎡)', binding: 'zero', width: 100, aggregate: 'Sum' },
              ]
            },
            {
              header: '이용농가수(명)', columns: [
                {
                  header: '누적 이용 농가수', columns: [
                    { header: '남', binding: 'sumMale', width: 100, aggregate: 'Sum' },
                    { header: '여', binding: 'sumFemale', width: 100, aggregate: 'Sum' },
                    { header: '계', binding: 'totalGender', width: 100, aggregate: 'Sum' },
                  ]
                },
                {
                  header: '실질 이용 농가수', columns: [
                    { header: '남', binding: 'realSumMale', width: 100, aggregate: 'Sum' },
                    { header: '여', binding: 'realSumFemale', width: 100, aggregate: 'Sum' },
                    { header: '계', binding: 'realTotalGender', width: 100, aggregate: 'Sum' },
                  ]
                },
              ]
            },
          ]
        },
        {
          header: '작업대행', columns: [
            {
              header: '작업대행일수 및 면적', columns: [
                {
                  header: '작업 대행 일수', columns: [
                    { header: '일', binding: 'zero', width: 50, aggregate: 'Sum' },
                    { header: '임대횟수', binding: 'zero', width: 50, aggregate: 'Sum' },
                    { header: '양', binding: 'zero', width: 50, aggregate: 'Sum' },
                  ]
                },
                { header: '작업대행 면적(㎡)', binding: 'zero', width: 50, aggregate: 'Sum' },
              ]
            },
            {
              header: '작업 대행료', columns: [
                { header: '일 기준(원/일)', binding: 'zero', width: 50, aggregate: 'Sum' },
                {
                  header: '양 기준', columns: [
                    { header: '원/KG', binding: 'zero', width: 50, aggregate: 'Sum' },
                    { header: '금액', binding: 'zero', width: 50, aggregate: 'Sum' },
                  ]
                },
                { header: '면적기준(원/㎡)', binding: 'zero', width: 50, aggregate: 'Sum' },
              ]
            },
            {
              header: '이용농가수(명)', columns: [
                {
                  header: '누적 이용 농가수', columns: [
                    { header: '남', binding: 'zero', width: 50, aggregate: 'Sum' },
                    { header: '여', binding: 'zero', width: 50, aggregate: 'Sum' },
                    { header: '계', binding: 'zero', width: 50, aggregate: 'Sum' },
                  ]
                },
                {
                  header: '실질 이용 농가수', columns: [
                    { header: '남', binding: 'zero', width: 50, aggregate: 'Sum' },
                    { header: '여', binding: 'zero', width: 50, aggregate: 'Sum' },
                    { header: '계', binding: 'zero', width: 50, aggregate: 'Sum' },
                  ]
                },
              ]
            },
          ]
        },
        { header: '폐기', binding: 'mchnStsCd', width: 150, dataMap: WijmoUtil.buildDataMap('COM_0096'), align: 'center' },
        { header: '임대 실적 낮은 언인', binding: '', width: 50 },
        { header: '내구 연수 받은 기한', binding: '', width: 50 },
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

      wjcGridPdf.FlexGridPdfConverter.export(grid, '농기계현황(단기임대)' + '.pdf', {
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
