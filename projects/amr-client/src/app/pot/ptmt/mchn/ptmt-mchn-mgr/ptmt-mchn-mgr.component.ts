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
import {
  ArrayUtil, CmmBase, CmmCodeService, CmmExcelExportComponent, CmmFileService, CmmLocaleService, CmmPagingComponent,
  CmmPrintBtnComponent,
  CmmWjFlexGridComponent, ColumnProvider,
  DateUtil,
  FormUtil, ObjectUtil, PageHeaderVo, PaginationInfoVo,
  PipeUtil,
  StringUtil,
  WijmoUtil
} from 'cmm-lib';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';
import { LoginUserInfoVo } from '../../../../cmm/model/login-user-info-vo';
import { CmmLoginService } from '../../../../cmm/services/cmm-login.service';
import { PotPtmtMchnVo } from '../model/pot-ptmt-mchn-vo';
import { PotPtmtMchnService } from '../service/pot-ptmt-mchn.service';
import { PlatformLocation } from '@angular/common';
import { PrintService } from '../../../rtmt/rece/service/print.service';
import { RtPoti0401004q01Component } from "projects/sample/com/print/rt-poti-0401-004q01/rt-poti-0401-004q01.component";
import { PrintmchnService } from '../service/printmchn.service';
import { RtPoti0122004a01Component } from 'projects/sample/com/print/rt-poti-0122-004a01/rt-poti-0122-004a01.component';
@Injectable()
export class MchnMgrResolveService {
  constructor(
    private comCodeService?: CmmCodeService
  ) { }
  // RTM_0001 교육상태
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return Promise.all([
      this.comCodeService.setComCodeList('RTM_0001, POT_0070, COM_0096, COM_0108, COM_0101,COM_0103,COM_0116,COM_0102,COM_0016')
    ]);
  }
}

@Component({
  selector: 'ptmt-mchn-mgr',
  templateUrl: './ptmt-mchn-mgr.component.html',
  styleUrls: ['./ptmt-mchn-mgr.component.css']
})
export class MchnMgrComponent extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;

  public searchVo: PotPtmtMchnVo = new PotPtmtMchnVo();
  public searchVoBefore: PotPtmtMchnVo = new PotPtmtMchnVo();
  public searchForm: FormGroup;
  public searchRange: Array<string>;
  public RtPoti0401004q01Component = RtPoti0401004q01Component;
  public RtPoti0122004a01Component = RtPoti0122004a01Component;

  public gridList: wjcCore.CollectionView;
  public gridLayout;

  public detlVo: PotPtmtMchnVo = new PotPtmtMchnVo();


  public loginUserInfoVo: LoginUserInfoVo;
  public isRegist = false; // 등록준비상태
  public detlEdit = false; // 상세영역 수정상태
  public isBack = true;
  public isScroll = true;
  public printParam: any;
  public snum = 0;
  public popupRef: BsModalRef;
  public isContractPrint = false;
  public isCheckPrint = false;
  public isOilPrint = false;
  public isConPrint = false;
  public isTranPrint = false;
  public isPersonalPrint = false;

  public coContractPrint = false;
  public coCheckPrint = false;
  public coOilPrint = false;
  public coConPrint = false;
  public coTranPrint = false;
  public coPersonalPrint = false;

  public reserveRentl = false;
  public reserveButton = false;

  public isReceCan = false;
  public isPay = false;
  public isPayCan = false;
  public isReceOut = false;
  public isReceOutCan = false;
  public isReceIn = false;
  public isReceInCan = false;
  public isGps = false;
  public isGpsdisabled = false;
  public isMod = false;
  public isUser = false;
  public isTransport = false;
  public isReceDelInCan = false;
  public coreal = false;

  @ViewChild('flexGrid') private flexGrid: CmmWjFlexGridComponent;
  @ViewChild('paging') private paging: CmmPagingComponent;
  @ViewChild('columnPicker', { static: true }) columnPicker: ListBox;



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
    private cmmCodeService: CmmCodeService,
    private cmmLoginService: CmmLoginService,
    private cmmFileService: CmmFileService,
    private printmchnService: PrintmchnService,
    private router: Router,
    private PlatformLocation: PlatformLocation,
    private route: ActivatedRoute,

    private potPtmtMchnService: PotPtmtMchnService,

    private cdr: ChangeDetectorRef,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.loginUserInfoVo = this.cmmLoginService.loginUserInfoVo;
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }
  ngOnInit() {
    this.pageHeader.title = 'T_MCHN_INVTY_STS';
    this.pageHeader.scrnId = this.scrnId;

    this.searchForm = this.formUtil.getFormGroup(this.searchVo, this.searchVo.searchValid);
  }


  ngAfterViewInit(): void {
    setTimeout(() => {
      this.click_Reset();
    });
  }


  /**
   *그리드 초기화
   */
  public event_initGrid(flexGrid: WjFlexGrid) {
    // var s = 'trnStrYmd'.concat('trnEndYmd');
    flexGrid.columnFooters.rows.push(new wjcGrid.GroupRow());
    const gridLayout = [
      { header: this.localeService.translate('L_PCMG_NO'), binding: 'mchnId', width: 100, align: 'center', aggregate: 'Cnt' },
      { header: this.localeService.translate('L_MCHN_NM'), binding: 'amdNm', width: '*', align: 'left' },
      { header: this.localeService.translate('L_MCHN_JOB'), binding: 'workNm', width: '*', align: 'left' },
      { header: this.localeService.translate('형식'), binding: 'formNm', width: '*', align: 'left' },
      { header: this.localeService.translate('규격'), binding: 'amdType', width: '*', align: 'left' },
      { header: this.localeService.translate('이용용도'), binding: 'usgTpCdDis', width: '*', align: 'left' },
      { header: this.localeService.translate('작물'), binding: 'spptCrps', width: '*', align: 'left' },
      { header: this.localeService.translate('L_EXPTN_NO'), binding: 'mchnIdntNo', width: '*', align: 'left' },
      { header: this.localeService.translate('L_MCHN_GRP'), binding: 'mchnGrpNm', width: '*', align: 'left' },
      { header: this.localeService.translate('L_MCHN_DTL'), binding: 'mchnDtlNm', width: '*', align: 'left' },
      { header: this.localeService.translate('용도구분'), binding: 'wrkTpCdDis', width: '*', align: 'center' },
      { header: this.localeService.translate('L_MDL_NM'), binding: 'formNm', width: '*', align: 'center' },
      { header: this.localeService.translate('제조사'), binding: 'companyNm', width: '*', align: 'center' },
      { header: this.localeService.translate('임대금액'), binding: 'rentlAmt', width: '*', align: 'right', aggregate: 'Sum' },
      { header: this.localeService.translate('구매금액'), binding: 'purchsAmt', width: '*', align: 'right', aggregate: 'Sum' },
      { header: this.localeService.translate('L_PURCHS_DT'), binding: 'purchsYmd', width: '*', align: 'center' },
      { header: this.localeService.translate('보험시작일자'), binding: 'insrSbjtStrYmd', width: '*', align: 'center' },
      { header: this.localeService.translate('보험만료일자'), binding: 'insrSbjtEndYmd', width: '*', align: 'center' },
      { header: this.localeService.translate('유종'), binding: 'dutyFreeFuelDis', width: '*', align: 'center' },
      { header: this.localeService.translate('폐기일자'), binding: 'disposalDt', width: '*', align: 'center' },
      { header: this.localeService.translate('L_RENT_TYPE'), binding: 'rentlTpCdDis', width: '*', align: 'center' },
      { header: this.localeService.translate('L_EQMT_STS'), binding: 'mchnStsCdDis', width: '*', align: 'center' },
      { header: this.localeService.translate('L_RTL_OFFC'), binding: 'rentlOffCdDis', width: '*', align: 'center' },
      // { header: 'L_OPRT_STS', binding: 'oprtTpCd', width: '*', align: 'center' },
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
    this.gridLayout = gridLayout;
    this.gridFilter = new wjGridFilter.FlexGridFilter(this.flexGrid);

    this.gridFilter.filterChanged.addHandler(() => {
      this.onSaveStateClick();
    });

    this.gridFilter.filterApplied.addHandler(() => {
      this.gridFilter.grid.columns.forEach(col => {
        const colFilter = this.gridFilter.getColumnFilter(col);
        if (colFilter?.valueFilter) {
          colFilter.valueFilter.maxValues = 1000;
        }
      });
    });

    flexGrid.itemFormatter = this.flexGrid_itemFormatter;
    if (this.flexGrid) {
      console.log("visible");
      this.columnPicker.itemsSource = this.flexGrid.columns;
      this.columnPicker.checkedMemberPath = 'visible';
      this.columnPicker.displayMemberPath = 'header';
      this.columnPicker.lostFocus.addHandler(() => {
        hidePopup(this.columnPicker.hostElement);
      });
      this.columnPicker.formatItem.addHandler((s, e) => {
        this._enableDragItem(e.item, this._isDragEnabled);
      });
    }

    if (this.flexGrid) {
      this.flexGrid.formatItem.addHandler((s: FlexGrid, e: FormatItemEventArgs) => {
        if (e.panel == s.topLeftCells) {
          e.cell.innerHTML = '<span class="column-picker-icon fa fa-gear"></span>';
        }
      });

      // show the column picker when the user clicks the top-left cell
      let ref = this.flexGrid.hostElement.querySelector('.wj-topleft');
      ref.addEventListener('mousedown', (e) => {
        if (hasClass(<Element>e.target, 'column-picker-icon')) {
          let host = this.columnPicker.hostElement;
          // console.log(this.columnPicker);
          // this.columnPicker._items.forEach(element => {
          //   element._hdr = this.localeService.translate(element._hdr);
          //   console.log(element);
          // });
          if (!host.offsetHeight) {
            showPopup(host, ref, false, true, false);
            this.columnPicker.focus();
          } else {
            hidePopup(host, true, true);
            this.flexGrid.focus();
          }
          e.preventDefault();
          this.onSaveStateClick();
        }
      });

      // work around Safari/IOS bug (TFS 321525, 361500, 402670)
      // https://developer.mozilla.org/en-US/docs/Web/Events/click#Safari_Mobile
      // window.addEventListener('touchstart', (e) => {
      //   let host = this.columnPicker.hostElement;
      //   if (!contains(host, e.target) && !closest(e.target, '.wj-flexgrid')) {
      //       hidePopup(host, true, true);
      //   }
      // });
    }

    flexGrid.selectionChanged.addHandler((s, e) => {
      if (e.col >= 0 && e.row >= 0) {
        if (this.flexGrid.selectedRows[0].dataItem.mchnId) {
          this.coreal = true;
        }
      }
    });

    // flexGrid.formatItem.addHandler(function (s, e) {
    //   // 행 헤더에 번호 추가
    //   if (e.panel === s.rowHeaders) {
    //     e.cell.textContent = (e.row + 1).toString(); // 1부터 시작하는 번호
    //   }
    // });
  }




  private flexGrid_itemFormatter(p: wjcGrid.GridPanel, r: number, c: number, cell: HTMLElement) {
    if (p.cellType === wjcGrid.CellType.Cell) { // regular cells
      const cellValue = p.getCellData(r, c, false);
      const binding = p.columns[c].binding;
      var formatValue = p.getCellData(r, c, true);
      const rowData = p.rows[r].dataItem;
      let html = '';

      switch (binding) {
        // case 'ycgNo':
        //   formatValue = parseInt(rowData.ycgNo);
        //   if (formatValue === '--') formatValue = '';
        //   break;
        case 'phoneNumber':
          formatValue = rowData.phNoFst + '-' + rowData.phNoMdl + '-' + rowData.phNoLst;
          if (formatValue === '--') formatValue = '';
          break;
        case 'mobileNumber':
          formatValue = rowData.celPhFst + '-' + rowData.celPhMdl + '-' + rowData.celPhLst;
          if (formatValue === '--') formatValue = '';
          break;
        case 'frstRgsrDttm':
          formatValue = PipeUtil.timestampYYYYMMDD(rowData.frstRgsrDttm);
          break;
        default:
          break;
      }

      html = '<div>' + formatValue + '</div>';
      if (cell.innerHTML !== html) {
        cell.innerHTML = html;
      }
    }
  }

  /**
 * 버튼 클릭시 수행
 */
  public click_linkButton(value: string) {
    this.toastr.success(`value : ${value}`, '[click_linkButton]');
  }


  /**
   * 조회영역 초기화
   */
  public click_Reset() {
    if (this.isBack && StringUtil.isNotEmpty(this.PlatformLocation.getState()["searchVo"])) {
      const rawSearchVo = this.PlatformLocation.getState()["searchVo"];

      try {
        if (typeof rawSearchVo === 'string') {
          this.searchVo = JSON.parse(rawSearchVo);
        } else if (typeof rawSearchVo === 'object' && rawSearchVo !== null) {
          this.searchVo = rawSearchVo;
        } else {
          this.searchVo = new PotPtmtMchnVo; // 혹시나 이상한 값이 들어올 경우 기본값 처리
        }
      } catch (err) {
        console.error('searchVo 파싱 오류:', err);
        this.searchVo = new PotPtmtMchnVo; // 파싱 실패 시 기본값 처리
      }
      this.searchRange = [this.searchVo.searchKeywordFrom, this.searchVo.searchKeywordTo];
      this.isBack = false;
    } else {
      this.gridFilter.clear();
      this.searchVo = new PotPtmtMchnVo();
      this.searchRange = [this.searchVo.searchKeywordFrom, this.searchVo.searchKeywordTo];
      this.searchVo.delYn = 'N';
      this.searchVo.useYn = 'N';
      // this.searchVo.rentlTpCd = 'RTM001';
    }
    this.gridList = new wjcCore.CollectionView<any>([]);
    this.paging.init();
    this.click_Search();
  }

  /**
   * 목록 조회
   */
  public click_Search() {
    const validResult = this.formUtil.formValidMessage(this.searchForm, this.searchVo);
    if (validResult === 'true') {
      this.selectList(0);
    } else {
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * 조회 리스트
   */
  public selectList(pageIndex: number) {
    this.searchVo.pageIndex = pageIndex;
    this.searchVoBefore = JSON.parse(JSON.stringify(this.searchVo));
    this.potPtmtMchnService.selectMchnMgrListNoImg(this.searchVo).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        res.resultList.forEach(element => {
          for (let index = 0; index < res.resultList.length; index++) {
            element.wrkTpCdDis = this.cmmCodeService.getCode("COM_0103", element.wrkTpCd);
            element.dutyFreeFuelDis = this.cmmCodeService.getCode("COM_0116", element.dutyFreeFuel);
            element.rentlTpCdDis = this.cmmCodeService.getCode("COM_0101", element.rentlTpCd);
            element.mchnStsCdDis = this.cmmCodeService.getCode("COM_0096", element.mchnStsCd);
            element.rentlOffCdDis = this.cmmCodeService.getCode("POT_0070", element.rentlOffCd);
            element.usgTpCdDis = this.cmmCodeService.getCode("COM_0102", element.usgTpCd);
          }
          if (element.disposalDt != "") {
            const date = new Date(element.disposalDt);
            element.disposalDt = date.toISOString().split('T')[0];
          }
        });
        this.gridList = new wjcCore.CollectionView(res.resultList);
        this.paging.pagingInfo.totalRecordCount = res.resultList.length;

        if (this.isScroll && StringUtil.isNotEmpty(this.PlatformLocation.getState()["rnum"])) {
          console.log(this.PlatformLocation.getState()["rnum"]);
          setTimeout(() => {
            try {
              for (let index = 0; index < res.resultList.length; index++) {
                const element = res.resultList[index];
                if (element.mchnId == this.PlatformLocation.getState()["rnum"]) {
                  this.gridList.moveCurrentToPosition(index);
                }
              }
              setTimeout(() => {
                this.onRestoreClick();
              });
            } catch (error) {

            }
          }, 50);
          this.isScroll = false;
        } else {
          setTimeout(() => {
            this.onRestoreClick();
          });
        }
      } else {
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.gridList = new wjcCore.CollectionView<any>([]);
        this.paging.init();
      }
      this.gridList.currentPosition = -1; // 목록 select 해제
      this.detlVo = new PotPtmtMchnVo(); // Detail 초기화
      //      this.uploader.setDownloader([]);

      // this.scmiVo = new PotMyptNtarScmiVo();

      this.isRegist = false;
      this.detlEdit = false;
    });
  }



  /**
   * PagingInfo Change Event
   */
  public event_changedPagingInfo(pagingInfo: PaginationInfoVo) {
    this.formUtil.pagingToVo(this.searchVo, pagingInfo);
    if (pagingInfo.totalRecordCount > 0) {
      this.selectList(this.searchVo.pageIndex);
    }
  }

  /**
  * 그리드 선택
  */
  //  public event_clickGrid(e: MouseEvent) {
  //   const ht: wjcGrid.HitTestInfo = this.flexGrid.hitTest(e);
  //   console.log('ht=' + ht);
  //   console.log('wjcGrid.CellType[ht.cellType]=' + wjcGrid.CellType[ht.cellType]);
  //   if (wjcGrid.CellType.ColumnHeader !== ht.cellType) {
  //     this.detlVo = ObjectUtil.copy(this.gridList.currentItem);
  //     this.router.navigate(['./d', this.detlVo.mchnId], { relativeTo: this.route });
  //   }
  // }

  public event_clickGrid(e: MouseEvent) {
    const ht: wjcGrid.HitTestInfo = this.flexGrid.hitTest(e);
    //console.log('ht='+ht);
    console.log('wjcGrid.CellType[ht.cellType]=' + wjcGrid.CellType[ht.cellType]);
    if (wjcGrid.CellType.Cell === ht.cellType) {
      try {
        this.detlVo = ObjectUtil.copy(this.gridList.currentItem);
        let rnum = this.gridList.items[this.gridList._idx].mchnId;
        const mchnIdList = this.gridList.items.map(item => item.mchnId);
        this.PlatformLocation.replaceState({ searchVo: JSON.stringify(this.searchVoBefore), rnum: rnum }, null, null);
        this.router.navigate(['../ptmt-mchn-mgr-d/d', this.detlVo.mchnId], { relativeTo: this.route, state: { mchnIdList: mchnIdList, searchVo: this.searchVoBefore } });
      } catch (error) {

      }
    }
  }

  /**
   * 신규 버튼
   */
  public click_New() {
    this.PlatformLocation.replaceState({ searchVo: JSON.stringify(this.searchVoBefore) }, null, null);
    this.router.navigate(['../ptmt-mchn-mgr-d/d/_new'], { relativeTo: this.route });
  }

  /**
   * 등록일자 조회
   */
  public event_changedRange(value: Array<string>) {
    this.searchVo.searchKeywordFrom = value[0];
    this.searchVo.searchKeywordTo = value[1];
  }
  /**
* Excel 출력: 목록형태로 출력
*/
  public click_exportListGroupExcel(excelExport: CmmExcelExportComponent) {
    const excelLayout = [
      { header: 'L_PCMG_NO', binding: 'mchnId', width: 100, align: 'center' }, // 농기계 ID
      { header: 'L_MCHN_NM', binding: 'amdNm', width: 200, align: 'center' }, // 동력기
      { header: 'L_MCHN_JOB', binding: 'workNm', width: 200, align: 'center' }, // 작업기
      { header: 'L_MCHN_GRP', binding: 'mchnGrpNm', width: 150, align: 'center' }, // 농기계 그룹
      { header: 'L_MCHN_DTL', binding: 'mchnDtlNm', width: 250, align: 'center' }, // 상세기종
      { header: 'L_EQMT_STS', binding: 'mchnStsCd', width: 150, align: 'center', dataMap: WijmoUtil.buildDataMap('COM_0096') }, // 장비상태
      { header: 'L_RTL_OFFC', binding: 'rentlOffCd', width: 200, align: 'center', dataMap: WijmoUtil.buildDataMap('POT_0070') }, // 사업장명
    ];
    // const excelLayout = this.gridLayout;
    excelExport.initialize(excelLayout); // 출력형식 지정
    excelExport.dataList = this.gridList; // 조회결과 세팅 및 출력
    excelExport.fileName = this.localeService.translate('T_MCHN_INVTY_STS') + '.xlsx';
    excelExport.download();
  }

  /**
 * GridList PDF 출력
 */
  public exportPDF_Grid(flexGrid: WjFlexGrid) {
    const grid = new wjcGrid.FlexGrid('#grid'); // 헤더및 목록
    try {
      const columns = [ // Detail 목록 설정
        { header: this.localeService.translate('L_PCMG_NO'), binding: 'mchnId', width: 80, align: 'center' }, // 농기계 ID
        { header: this.localeService.translate('L_MCHN_NM'), binding: 'amdNm', width: 200, align: 'center' }, // 동력기
        { header: this.localeService.translate('L_MCHN_JOB'), binding: 'workNm', width: 200, align: 'center' }, // 작업기
        { header: this.localeService.translate('L_MCHN_GRP'), binding: 'mchnGrpNm', width: 300, align: 'center' }, // 농기계 그룹
        { header: this.localeService.translate('L_MCHN_DTL'), binding: 'mchnDtlNm', width: 300, align: 'center' }, // 상세기종
        { header: this.localeService.translate('L_EQMT_STS'), binding: 'mchnStsCd', width: 150, align: 'center', dataMap: WijmoUtil.buildDataMap('COM_0096') }, // 장비상태
        { header: this.localeService.translate('L_RTL_OFFC'), binding: 'rentlOffCd', width: 180, align: 'center', dataMap: WijmoUtil.buildDataMap('POT_0070') }, // 사업장명
      ];
      // const gridTitle = '[ FlexGrid Title ]';
      // const grid = new wjcGrid.FlexGrid('#grid'); // 헤더및 목록

      grid.initialize({
        autoGenerateColumns: false,
        allowMerging: wjcGrid.AllowMerging.All,
        columns: columns,
        headersVisibility: wjcGrid.HeadersVisibility.Column,
        itemsSource: this.gridList // 조회결과 세팅 및 출력
      });


      wjcGridPdf.FlexGridPdfConverter.export(grid, this.localeService.translate('T_MCHN_INVTY_STS') + '.pdf', {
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






  public click_printAllPopup() {
    const selectedRowData = this.flexGrid.selectedRows[0].dataItem;
    if (selectedRowData != '' && selectedRowData != null) {
      this.printmchnService.processAndPrint(selectedRowData);
    }
  }

  public click_mchnManagement() {
    const selectedRowData = this.flexGrid.selectedRows[0].dataItem;
    if (selectedRowData != '' && selectedRowData != null) {
      this.printmchnService.mchnManagePrint(selectedRowData);
    }
  }


  ////////////////////////////////// 그리드 레이아웃 저장 ///////////////////////////////////

  onResetStateClick() {
    window.localStorage.removeItem('ptmt-mchn-mgr-gridState-20241021');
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

    localStorage['ptmt-mchn-mgr-gridState-20241021'] = JSON.stringify(state);
    // this.formUtil.toastrMessage('info', 'msg.03607', 'T_INFO');
  }


  ////////////////////////////////// 그리드 레이아웃 불러오기 ///////////////////////////////////

  onRestoreClick() {
    var json = localStorage['ptmt-mchn-mgr-gridState-20241021'];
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

  ////////////////////////////////// 열 선택 끝 ///////////////////////////////////

}
