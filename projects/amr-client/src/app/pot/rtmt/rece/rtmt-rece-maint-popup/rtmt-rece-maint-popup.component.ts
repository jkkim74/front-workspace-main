import { Component, OnInit, ViewChild, ElementRef, OnDestroy, AfterViewInit, Injectable } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { BsModalService } from 'ngx-bootstrap/modal';

import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import * as wjInput from '@grapecity/wijmo.input';
import * as wjGrid from '@grapecity/wijmo.grid';
import * as wijmo from '@grapecity/wijmo';
import * as input from '@grapecity/wijmo.input';
import { CellMaker } from '@grapecity/wijmo.grid.cellmaker';

import { CmmCheckboxComponent, CmmCheckynComponent, CmmCodeService, CmmDetailCodeVo, CmmTextinputComponent, CmmWjFlexGridComponent, DateUtil, ItemInf, ObjectUtil, PipeUtil, StringUtil, WijmoUtil } from 'cmm-lib';
import { ArrayUtil } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { CmmPagingComponent } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { ComPtmtPartsMasterService } from 'projects/com-lib/src/lib/services/com-ptmt-parts-master.service';
import { PotRtmtReceVo } from '../model/pot-rtmt-rece-vo';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { HTMLIds } from 'projects/amr-client/src/app/sigcaptx/SigCaptX-Globals';
import { SigCapture } from 'projects/amr-client/src/app/sigcaptx/capture';
import { SessionControl } from 'projects/amr-client/src/app/sigcaptx/SigCaptX-SessionControl';
import { CheckVo } from 'projects/sample/model/check-vo';
import { VerifySig } from 'projects/amr-client/src/app/sigcaptx/verify';
import { PotRtmtReceService } from '../service/pot-rtmt-rece.service';
import { PotPtmtMchnVo } from '../../../ptmt/mchn/model/pot-ptmt-mchn-vo';
import { PotPtmtMchnService } from '../../../ptmt/mchn/service/pot-ptmt-mchn.service';
import { TabsetComponent } from 'ngx-bootstrap/tabs';
import { CmmLoginService } from '../../../../cmm/services/cmm-login.service';
import { size } from 'lodash';
import { PotPtmtMaintVo } from '../../../ptmt/mchn/model/pot-ptmt-mchn-main-vo';
import { ComSymtHoildayVo } from '../../../symt/hoilday/model/com-symt-holiday-vo';
import { ComSymtHolidayService } from '../../../symt/hoilday/service/com-symt-holiday-service.service';

@Injectable()
export class RtmtReceMaintPopupResolveService {

  constructor(
    private comCodeService?: CmmCodeService
  ) { }
  // RTM_0001 교육상태
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return Promise.all([
      this.comCodeService.setComCodeList('POT_0078, POT_0070, COM_0107, POT_0065')
    ]);
  }
}

@Component({
  selector: 'rtmt-rece-maint-popup',
  templateUrl: './rtmt-rece-maint-popup.component.html',
  styleUrls: ['./rtmt-rece-maint-popup.component.css']
})

export class RtmtReceMaintPopupComponent implements OnInit, AfterViewInit, OnDestroy {
  public title = '';
  public scrnId = '';
  private formUtil: FormUtil;

  public itemSource: Array<ItemInf> = [];
  public workItemSource: Array<ItemInf> = [];
  public groupItemSource: Array<ItemInf> = [];
  public fileObj: any;
  public imgLoaded = false;
  public imgArr: Array<any> = [];
  public imgSrc: any;
  public imgUrl = '';
  public wonders: any;
  public userRate = 1;
  public isLadder = false;
  public isLadderInit = true;
  public maxPerd = 14;

  public calendarInstances: Map<string, HTMLElement> = new Map();
  public currentTargetId: string | null = null;

  public detlForm: FormGroup;

  data: any;
  grid;

  public init = false;

  /** inputParameter */
  public inputParam: any;
  public uprComnCd: any;
  public uprCdVdval: any;

  public dataItem: any;
  public checkyn2: any;

  /** outputParameter */
  public outputParam: any;

  /** Grid List */
  public codeDetlList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  /** VO, FROM */
  public searchForm!: FormGroup;
  public checkForm!: FormGroup;
  public searchVo: PotPtmtMchnVo = new PotPtmtMchnVo();
  public detlVo: PotRtmtReceVo = new PotRtmtReceVo();
  public conVo: PotRtmtReceVo = new PotRtmtReceVo();
  public checkVo: CheckVo = new CheckVo();
  public gridList: wjcCore.CollectionView;

  public trngList: any;
  public isFirstChk = false;
  public siSgin = false;
  public payAmtBefore = 0;
  public isRegist = false; // 등록준비상태
  public detlEdit = false; // 상세영역 수정상태
  public isNew = false;
  public isOut = false;
  public isChangeRange = false;
  public isMod = false;
  public firstDay: Date;
  public lastDay: Date;
  private _tooltip: wjcCore.Tooltip;
  public isCellFocused = false;
  public isDown = false;
  public lastScrollTop = 0;
  public holidayList: any;
  public rentlTpCd: any;
  private _events: any[];
  private defaultBgMaps = new Map<string, Map<string, string>>();

  @ViewChild('flexGrid') private flexGrid!: CmmWjFlexGridComponent;
  @ViewChild('flexGrid2') private flexGrid2!: CmmWjFlexGridComponent;
  @ViewChild('paging') private paging!: CmmPagingComponent;
  @ViewChild('textinputUserNm') public textinputUserNm?: CmmTextinputComponent;
  @ViewChild('checkyn') public checkyn?: CmmCheckynComponent;
  @ViewChild('tabSet') public tabSet!: TabsetComponent;

  public gridList2: wjcCore.CollectionView;

  public insrList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public certList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public trnList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public mchnList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  tplImage = CellMaker.makeImage({

    // label: 'image for ${item.country}',
    // click: (e, ctx) => alert('Clicked image for ' + ctx.item.country)
  });

  constructor(
    public toastr: ToastrService,
    public localeService: CmmLocaleService,
    private potPtmtMchnService: PotPtmtMchnService,
    public modalService: BsModalService,
    private cmmCodeService: CmmCodeService,
    private cmmLoginService: CmmLoginService,
    public potRtmtReceService: PotRtmtReceService,
    public comSymtHolidayService: ComSymtHolidayService,
    public bsModalRef: BsModalRef,
    public elRef: ElementRef
  ) {
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.title = '보류일 관리';
    const searchVo = new ComSymtHoildayVo();
    searchVo.searchKeywordFrom = DateUtil.getToday(-30);
    searchVo.searchKeywordTo = DateUtil.getToday(+90);
    this.comSymtHolidayService.selectHolidayList(searchVo).subscribe(res => {
      this.holidayList = res.resultList;
    });
    this.scrnId = this.elRef.nativeElement.tagName.toUpperCase();
    this.searchForm = this.formUtil.getFormGroup(this.searchVo);
    this.detlForm = this.formUtil.getFormGroup(this.detlVo, this.detlVo.inputValid);
    this.checkForm = this.formUtil.getFormGroup(this.checkVo, this.checkVo.inputValid);
    this.maxPerd = Number(this.cmmCodeService.getParam("P_RENTL_MAX_PERD"));


    this.detlVo.rentlOffCd = 'OFF001';
    this.detlVo.rentlOffCd = this.cmmLoginService.loginVo.rentlOffCd;
    this.detlVo.rcptUsrId = this.cmmLoginService.loginVo.name;
  }

  ngAfterViewInit() {
    setTimeout(async () => {
      this.detlVo = new PotRtmtReceVo(); // 
      this.detlVo.fromDay = DateUtil.getToday();
      this.detlVo.rentlOffCd = this.cmmLoginService.loginVo.rentlOffCd;
      this.detlVo.rcptUsrId = this.cmmLoginService.loginVo.name;
      this.searchTotal();
      this.selectInsrsList(0);
    }, 50);
  }

  ngOnDestroy() {
    if (this.bsModalRef.content) {
      this.bsModalRef.content.closePopup = this.scrnId;
    }
  }

  public event_initGrid(flexGrid: WjFlexGrid) {
    flexGrid.columns[0].visible = false;
    flexGrid.columns[1].visible = false;
    flexGrid.columns[2].visible = false;
    flexGrid.columns[3].visible = false;
    flexGrid.columns[4].visible = false;
    flexGrid.columns[5].visible = false;


    flexGrid.selectionChanged.addHandler((s, e) => {
      setTimeout(() => {
        try {
          const calendarId = 'calendar_' + this.flexGrid.selectedRows[0].index;
          this.updateCalendarSelection(calendarId);
          this.detlVo.mchnId = this.flexGrid.selectedRows[0].dataItem.mchnId;
          this.detlVo.mchnGrpNm = this.flexGrid.selectedRows[0].dataItem.mchnGrpNm;
          this.detlVo.mchnDtlNm = this.flexGrid.selectedRows[0].dataItem.mchnDtlNm;
          this.detlVo.examTrm = this.flexGrid.selectedRows[0].dataItem.examTrm;
          console.log(this.detlVo.examTrm);

        } catch (error) {
          this.detlVo.mchnId = undefined;
          this.detlVo.mchnGrpNm = "";
          this.detlVo.mchnDtlNm = "";
          this.detlVo.examTrm = 0;
        }
      });
    });

    flexGrid.gotFocus.addHandler((s, e) => {
      setTimeout(() => {
        try {
          const calendarId = 'calendar_' + this.flexGrid.selectedRows[0].index;
          this.updateCalendarSelection(calendarId);
          this.detlVo.mchnId = this.flexGrid.selectedRows[0].dataItem.mchnId;
          this.detlVo.mchnGrpNm = this.flexGrid.selectedRows[0].dataItem.mchnGrpNm;
          this.detlVo.mchnDtlNm = this.flexGrid.selectedRows[0].dataItem.mchnDtlNm;
          this.detlVo.examTrm = this.flexGrid.selectedRows[0].dataItem.examTrm;
          console.log(this.detlVo.examTrm);
        } catch (error) {
          this.detlVo.mchnId = undefined;
          this.detlVo.mchnGrpNm = "";
          this.detlVo.mchnDtlNm = "";
          this.detlVo.examTrm = 0;
        }
      });
    });

    let colCnt = flexGrid.rowHeaders.columns.length;
    // flexGrid.rowHeaders.columns.removeAt(colCnt - 1);

    flexGrid.isReadOnly = true;

    let scrollArea = document.querySelectorAll('[wj-part="root"]')[6];
    // console.log(document.querySelectorAll('[wj-part="root"]'));
    window.addEventListener(
      'scroll',
      (e) => {
        if (this.isCellFocused) {
          this.isCellFocused = false;
          document.documentElement.scrollTop = this.lastScrollTop;
        }
      },
      true
    );

    try {
      scrollArea.addEventListener(
        'mousedown',
        (e) => {
          this.isDown = true;
          this.isCellFocused = true;
          this.lastScrollTop = document.documentElement.scrollTop;
        },
        true
      );

      scrollArea.addEventListener(
        'mousemove',
        (e) => {
          if (this.isDown) {
            console.log(this.isDown, this.isCellFocused);
            this.isCellFocused = true;
            this.lastScrollTop = document.documentElement.scrollTop;
            // isCellFocused = true;
            // lastScrollTop = document.documentElement.scrollTop;
          }
          // isCellFocused = true;
          // lastScrollTop = document.documentElement.scrollTop;
        },
        true
      );

      scrollArea.addEventListener(
        'mouseup',
        (e) => {
          this.isDown = false;
          this.isCellFocused = true;
          this.lastScrollTop = document.documentElement.scrollTop;
        },
        true
      );
    } catch (error) {

    }
  }


  private selectInsrsList(mchnId: number) {
    this.searchVo.rentlTpCd = this.rentlTpCd
    this.potPtmtMchnService.selectInsrListParam(this.searchVo).subscribe(res => {
      for (let index = 0; index < res.resultList.length; index++) {
        const element = res.resultList[index];
        element.formNm = element.formNm + ' / ' + element.amdType;
        element.del = '';
      }
      this.gridList2 = new wjcCore.CollectionView(ArrayUtil.fill(res.resultList, 'chkSel', false)); // 조회결과 Grid세팅
      console.debug('res=' + res);
    });
  }

  public event_initGrid2(flexGrid: WjFlexGrid) {
    const gridLayout = [
      { header: '동력기', binding: 'amdNm', width: '*', align: 'left' },
      { header: '작업기', binding: 'workNm', width: '*', align: 'left' },
      { header: '형식 / 규격', binding: 'formNm', width: '2*', align: 'left' },
      { header: '농기계그룹', binding: 'mchnGrpNm', width: '*', align: 'left' },
      { header: '상세기종', binding: 'mchnDtlNm', width: '2*', align: 'left' },
      { header: '보류시작일', binding: 'maintFromYmd', width: '*', align: 'center' },
      { header: '보류종료일', binding: 'maintToYmd', width: '*', align: 'center' },
      { header: '코멘트', binding: 'comments', width: '2*', align: 'left' },
      { header: '임대사업소', binding: 'rentlOffCd', width: '*', align: 'center', dataMap: WijmoUtil.buildDataMap('POT_0070') },
      // { header: '삭제', binding: 'del', width: '*', align: 'center'},
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
    flexGrid.itemFormatter = this.flexGrid_itemFormatter2;
  }


  private flexGrid_itemFormatter2(p: wjcGrid.GridPanel, r: number, c: number, cell: HTMLElement) {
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
        case 'del':
          // formatValue = '<cmm-button [type]="\'DEL\'" [label]="\'B_DEL\'" (click)="click_Delete()"></cmm-button>';
          formatValue = '<button class="btn btn-warning btn-sm" onclikck="click_Delete()">삭제</button>';
          // formatValue = '123123';
          if (formatValue === '--') formatValue = '';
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

  public click_Delete() {
    console.log(this.flexGrid2.selectedRows[0].dataItem);
    let conVo = new PotPtmtMaintVo();
    conVo.maintId = this.flexGrid2.selectedRows[0].dataItem.maintId;
    this.potRtmtReceService.deleteMaint(conVo).subscribe(res => {
      // this.selectMchnMgrListPopup(this.searchVo.pageIndex);
      this.selectInsrsList(0);
      this.formUtil.toastrMessage('info', 'msg.00086', 'T_INFO');
      // this._click_List();
    });
  }

  /**
   * Search Form Send : 목록 조회
   */
  public click_Search() {
    this.comPopupService_selectCodeDetlPopList(0);
  }

  /**
   * Search Form Send : 목록 조회
   */
  public comPopupService_selectCodeDetlPopList(pageIndex: number) {
    // this.searchVo.comnCd = this.inputParam;
    // this.searchVo.pageIndex = pageIndex;
    // this.searchVo.uprComnCd = this.uprComnCd;
    // this.searchVo.uprCdVdval = this.uprCdVdval;

    // this.comPopupService.selectPartMasterList(this.searchVo).subscribe(res => {
    //   if (ArrayUtil.isNotEmpty(res.resultList)) {
    //     this.codeDetlList = new wjcCore.CollectionView(res.resultList); // 조회결과 Grid세팅
    //     // this.paging.pagingInfo = res.paginationInfo; // 페이징정보 세팅
    //     this.paging.pagingInfo.totalRecordCount = res.resultList.length;
    //     this.bsModalRef.content.outputParam = res.resultList[0];

    //     // 타이틀은 한번만 지정 한다.
    //     if (this.isFirstChk === false) {
    //       this.title = res.resultList[0].comnCdNm;
    //       this.isFirstChk = true;
    //     }
    //   } else {
    //     this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
    //     this.codeDetlList = new wjcCore.CollectionView();
    //     this.paging.init();
    //   }
    // });
  }

  /**
   * PagingInfo Change Event
   */
  public event_changedPagingInfo(pagingInfo: PaginationInfoVo) {
    this.formUtil.pagingToVo(this.searchVo, pagingInfo);
    if (pagingInfo.totalRecordCount > 0) {
      this.selectMchnMgrListPopup(this.searchVo.pageIndex);
    }
  }

  /**
   * Grid Select Event
   */
  public event_selectGrid(value: any) {
    this.outputParam = this.codeDetlList.currentItem; // 그리드 선택시 입력폼 세팅
  }

  /**
   * Grid Select Event
   */
  public click_selectGrid(event) {
    const ht: wjcGrid.HitTestInfo = this.flexGrid.hitTest(event);
    //console.log('ht='+ht);
    console.log('wjcGrid.CellType[ht.cellType]=' + wjcGrid.CellType[ht.cellType]);
    if (wjcGrid.CellType.Cell === ht.cellType) {
      this.outputParam = this.codeDetlList.currentItem as PotRtmtReceVo;
      this.click_Confirm(event);
    }
  }

  /**
   * 모달창을 닫는다.
   */
  public click_Close(event: any) {
    this.bsModalRef.hide();
  }

  /**
   * Parent Component로 보낼 값을 세팅한 후 모달창을 닫는다.
   */
  public click_Confirm(event: any) {
    this.conVo = JSON.parse(JSON.stringify(this.detlVo));
    this.conVo.dlvryDt = new Date(this.conVo.dlvryDt);
    this.conVo.rcptDt = new Date(this.conVo.dlvryDt);
    this.potRtmtReceService.cancelRcecPay(this.conVo).subscribe(res => {
      if (ObjectUtil.isNotEmpty(res.resultVo)) {
        this.bsModalRef.content.confirm = true;
        this.bsModalRef.content.outputParam = this.detlVo;
        this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
        this.bsModalRef.hide();
      } else {
        this.formUtil.toastrMessage('warning', 'msg.01424', 'T_WARN');
        this.codeDetlList = new wjcCore.CollectionView();
        // this.paging.init();
      }
    });
  }

  public click_searchTotal(e: any) {
    this.searchTotal();
  }

  public searchTotal() {
    let totalVo = new PotPtmtMchnVo();
    totalVo.searchTotal = this.detlVo.searchTotal;
    totalVo.rentlOffCd = this.detlVo.rentlOffCd;
    totalVo.rentlTpCd = this.rentlTpCd
    this.workItemSource = [];
    this.groupItemSource = [];
    let workItemSource = [];
    this.potPtmtMchnService.selectMchnWorkListPopup(totalVo).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        for (let index = 0; index < res.resultList.length; index++) {
          const element = res.resultList[index];
          if (element.amdNm == element.workNm) {
            workItemSource.push({ item: element.amdCd + '-' + element.workCd, itemNm: element.workNm });
          } else {
            workItemSource.push({ item: element.amdCd + '-' + element.workCd, itemNm: element.workNm + '(' + element.amdNm + ')' });
          }
        }
        this.workItemSource = workItemSource;
        this.detlVo.searchWork = res.resultList[0].amdCd + '-' + res.resultList[0].workCd;
        this.changed_searchWork(this.detlVo.searchWork);
      } else {
        this.mchnList = new wjcCore.CollectionView();
      }
    });
  }

  public changed_searchWork(e: any) {
    // console.log(e);
    var codes = e.split('-');
    let totalVo = new PotPtmtMchnVo();
    totalVo.amdCd = codes[0];
    totalVo.workCd = codes[1];
    totalVo.rentlOffCd = this.detlVo.rentlOffCd;
    totalVo.searchTotal = this.detlVo.searchTotal;
    totalVo.rentlTpCd = this.rentlTpCd
    let groupItemSource = [];
    this.potPtmtMchnService.selectMchnGroupListPopup(totalVo).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        for (let index = 0; index < res.resultList.length; index++) {
          const element = res.resultList[index];
          groupItemSource.push({ item: element.mchnGrpNm, itemNm: element.mchnGrpNm });
        }
        this.groupItemSource = groupItemSource;
        this.detlVo.mchnId = res.resultList[0].mchnId;
        this.detlVo.searchGroup = res.resultList[0].mchnGrpNm;
        this.changed_searchGroup(this.detlVo.searchGroup);
      }

    });
  }

  public changed_searchGroup(e: any) {
    console.log(this.detlVo.searchWork);
    var codes = this.detlVo.searchWork.split('-');

    this.searchVo.amdCd = codes[0];
    this.searchVo.workCd = codes[1];
    this.searchVo.mchnGrpNm = this.detlVo.searchGroup;
    this.searchVo.rentlOffCd = this.detlVo.rentlOffCd;
    this.searchVo.rentlTpCd = this.rentlTpCd;
    this.init = true;
    this.selectMchnMgrListPopup(0);



    // console.log(this.flexGrid.hostElement);
    this.flexGrid.itemFormatter = this.flexGrid_itemFormatter;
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
        case 'calendar':
          formatValue = '<div class="container-fluid">' +
            '<wj-calendar [showHeader]="false" [min] = "firstDay"[max] = "lastDay" >' +
            '</wj-calendar>' +
            '</div>';
          html = '<div>' + formatValue + '</div>';
          cell.innerHTML = html;
          break;
      }
    }
  }


  public selectMchnMgrListPopup(pageIndex: number) {
    this.calendarInstances.clear();
    this.potPtmtMchnService.selectMchnMgrListPopup(this.searchVo).subscribe((res) => {
      this.mchnList = new wjcCore.CollectionView();
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        this.isChangeRange = false;
        this.paging.pagingInfo.totalRecordCount = res.resultList.length;
        for (let index = 0; index < res.resultList.length; index++) {
          const id = `calendar_${index}`;
          const element = res.resultList[index];
          this.trngList = element;

          try {
            element.picFilepath = element.picFilepath || '/amr/angular/assets/img/no-image.gif';
          } catch (error) { }

          const commonDetails =
            `<span style="font-size: 23px;">상세기종: ${element.mchnDtlNm.replace(/\r?\n/g, '')}</span>\n` +
            `<span>농기계그룹 : ${element.mchnGrpNm.replace(/\r?\n/g, '')}</span>\n` +
            `<span>형식           : ${element.formNm.replace(/\r?\n/g, '')}</span>\n` +
            `<span>규격           : ${element.amdType.replace(/\r?\n/g, '')}</span>\n` +
            `<span>일 임대료  : ${PipeUtil.number(element.rentlAmt)}</span>\n` +
            `<span>간략설명   : ${element.briefNm.replace(/\r?\n/g, '')}</span>`;

          if (element.oprtTpCd !== 'OP0001') {
            element.dtlMm =
              `${commonDetails}\n` +
              `<span>임작업 단위: ${this.cmmCodeService.getCode("POT_0079", element.wrkUnit)}</span>`;
          } else {
            element.dtlMm = commonDetails;
          }

          this.detlVo.mchnId = (element.mchnId).toString();
          this.mchnList = new wjcCore.CollectionView(res.resultList);

          let calVo = JSON.parse(JSON.stringify(this.detlVo));
          calVo.mobileNumber = "";

          this.potRtmtReceService.calSelectMainDate(calVo).subscribe(resMaint => {
            this.firstDay = new Date(this.detlVo.fromDay);
            this.lastDay = DateUtil.addMonths(new Date(this.detlVo.fromDay), 2);

            let events: any[] = [];
            for (let i = 0; i < resMaint.resultList.length; i++) {
              const maint = resMaint.resultList[i];
              const dt = new Date(maint.dt);
              const ymd = PipeUtil.timestampYYYYMMDD(dt);

              let resolvedType = maint.type;

              const existing = events.find(e => e.date === ymd && e.type === resolvedType);
              if (existing) {
                existing.msg += '|' + maint.comments;
                existing.ship += '|' + maint.ship;
                continue;
              }

              events.push({
                date: ymd,
                type: resolvedType,
                msg: maint.comments,
                ship: maint.ship
              });
            }

            this._events = events;

            const calendarElement = document.querySelector(`#${id}`);
            const startDate = new Date(this.detlVo.fromDay);
            const period = this.maxPerd;

            const customCalendar = this.generateCustomCalendarHTML(startDate, period, events, id);

            setTimeout(() => {
              const maxRetry = 20;  // 최대 20번까지 재시도 (대략 1초 정도)
              let retryCount = 0;

              const tryInsertCalendar = () => {
                const calendarElement = document.querySelector(`#${id}`);
                if (calendarElement) {
                  calendarElement.replaceChildren(customCalendar);
                  this.calendarInstances.set(id, customCalendar);
                  console.log(`✅ ${id} 캘린더 생성 완료`);
                } else {
                  retryCount++;
                  if (retryCount <= maxRetry) {
                    setTimeout(tryInsertCalendar, 50); // 50ms 후 재시도
                  } else {
                    console.warn(`❗ ${id} 캘린더 생성 실패 - 최대 재시도 초과`);
                  }
                }
              };

              tryInsertCalendar();
            }, 0);
          });
        }
      } else {
        this.paging.init();
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.mchnList = new wjcCore.CollectionView();
      }

      this.data = res.resultList;
      this.detlEdit = false;
      this.mchnList = new wjcCore.CollectionView(res.resultList);

      setTimeout(() => {
        const cell = this.flexGrid.cells.getCellElement(0, 11);
        if (cell) {
          cell.classList.add("wj-state-active");
        }
      }, 100);

      this.flexGrid.hostElement.blur();
    });
  }

  public changed_rentlOffCd(e: any) {
    this.searchTotal();
  }

  public changed_fromDay(e: any) {
    console.log(this.init, this.isMod);
    if (this.init) {
      this.selectMchnMgrListPopup(this.searchVo.pageIndex);
    }
  }

  public change_rentlPerd() {
    if (this.detlVo.rentBgnYmd && this.currentTargetId) {
      const calendarEl = document.querySelector(`#${this.currentTargetId}`);
      if (!calendarEl) return;

      const table = calendarEl.querySelector('table');
      if (!table) return;

      const bgMap = this.defaultBgMaps.get(this.currentTargetId);
      const prevCells = this.allSelectedCalendarCellsMap.get(this.currentTargetId) || [];

      // 기존 셀 배경 복원
      prevCells.forEach(c => {
        const restoreYmd = c.dataset['date'];
        if (restoreYmd && bgMap?.has(restoreYmd)) {
          c.style.backgroundColor = bgMap.get(restoreYmd)!;
        } else {
          c.style.backgroundColor = 'white';
        }
      });

      const selectedCells: HTMLTableCellElement[] = [];
      const startDate = new Date(this.detlVo.rentBgnYmd);
      const perd = this.detlVo.rentlPerd;
      let validCount = 0;
      let curDate = new Date(startDate);
      let actualEndDate = new Date(startDate);

      while (validCount < perd) {
        const curYmd = PipeUtil.timestampYYYYMMDD(curDate);
        const td = table.querySelector(`td[data-date="${curYmd}"]`) as HTMLTableCellElement | null;

        if (td) {
          td.style.backgroundColor = '#a8e6a2';
          selectedCells.push(td);
        }

        // ✅ 시각적 표시 여부와 관계없이 날짜는 증가
        validCount++;
        actualEndDate = new Date(curDate);
        curDate.setDate(curDate.getDate() + 1);
      }

      this.allSelectedCalendarCellsMap.set(this.currentTargetId, selectedCells);
      this.detlVo.rentEndYmd = PipeUtil.timestampYYYYMMDD(actualEndDate);
    }
  }

  public event_cellEditEnded(editGrid: WjFlexGrid, event: wjcGrid.CellRangeEventArgs) {
  }

  public changed_wkType(e: any) {
    // if (e == "직접입력") {
    //   // this.wkTypeSelf.readOnly = false;
    // } else {
    //   this.wkTypeSelf.value = '';
    //   this.wkTypeSelf.readOnly = true;
    // }
  }

  public click_Regist() {

    // let calendar = document.querySelector('#calendar');
    // console.log(calendar);
    // let calendars = document.querySelectorAll('#calendar');
    // console.log(calendars);
    // this.data = new wjcCore.CollectionView(this.getData(50));
    // this._events = this.getEvents();
    // this._tooltip = new wjcCore.Tooltip();
    // this.mchnList = new wjcCore.CollectionView(this.data);
    this.detlVo.userId = "temp";
    this.detlVo.mchnId = this.flexGrid.selectedRows[0].dataItem.mchnId;
    console.log(this.detlVo.mchnId);
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if (validResult === 'true') {
      this.conVo = JSON.parse(JSON.stringify(this.detlVo));
      if (this.conVo.wkType == "직접입력") {
        this.conVo.wkType == this.conVo.wkTypeSelf;
      }
      this.potRtmtReceService.insertMchnMainTain(this.conVo).subscribe(res => {
        this.formUtil.toastrMessage('info', 'msg.00084', 'T_INFO');
        this.selectMchnMgrListPopup(this.searchVo.pageIndex);
        // this.selectInsrsList(0);
      });
    } else {
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  public click_RegistAdd() {
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if (validResult === 'true') {
      this.conVo = JSON.parse(JSON.stringify(this.detlVo));
      if (this.conVo.wkType == "직접입력") {
        this.conVo.wkType == this.conVo.wkTypeSelf;
      }
      this.potRtmtReceService.insertRece(this.conVo).subscribe(res => {
        this.formUtil.toastrMessage('info', 'msg.00084', 'T_INFO');
        this.tabSet.tabs[0].active = true;
        this.isCellFocused = false;
        window.scrollTo({
          top: 0,
          left: 0,
          behavior: 'smooth'
        });
        this.ngAfterViewInit();
      });
    } else {
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }


  public event_selectTab(tabIndex: number) {
    console.log(tabIndex);
    // if (!event.hasOwnProperty('tabset')) {
    //   return;
    // }
    // 상세영역 숨기기
    if (tabIndex == 0) {
      this.selectMchnMgrListPopup(this.searchVo.pageIndex);
    } else if (tabIndex == 1) {
      this.selectInsrsList(0);
    }
  }

  /**
   * 수정
   */
  public click_Update() {
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if (validResult === 'true') {
      if (this.detlVo.payAmt > this.detlVo.rentlAmtTotal) {
        this.formUtil.modalMessage('warning', 'msg.03613', 'T_WARN');
        return;
      }
      this.conVo = JSON.parse(JSON.stringify(this.detlVo));
      this.conVo.storDt = new Date(this.conVo.storDt); if (this.conVo.wkType == "직접입력") {
        this.conVo.wkType == this.conVo.wkTypeSelf;
      }
      this.conVo.dlvryDt = new Date(this.conVo.dlvryDt);
      this.potRtmtReceService.updateRece(this.conVo).subscribe(res => {
        this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
        // this.selectDetail();
      });
    } else {
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  private allSelectedCalendarCellsMap = new Map<string, HTMLTableCellElement[]>();

  public generateCustomCalendarHTML(
    startDate: Date,
    period: number,
    events: { date: string; type: string; msg: string; ship?: string }[],
    calendarId: string,
    mod: boolean = false
  ): HTMLElement {
    const table = document.createElement('table');
    table.style.width = '100%';
    table.style.borderCollapse = 'collapse';
    table.style.fontSize = '16px';
    table.style.tableLayout = 'fixed';

    table.innerHTML = `
    <thead style="background-color: white; color: black;">
      <tr>
        ${['일', '월', '화', '수', '목', '금', '토'].map((d, i) => {
      const color = i === 0 ? 'red' : i === 6 ? 'blue' : 'black';
      return `<th style="border: 1px solid #ccc; padding: 2px; text-align: center; height: 20px; background-color: white; color: ${color};">${d}</th>`;
    }).join('')}
      </tr>
    </thead>
    <tbody></tbody>
  `;

    const tbody = table.querySelector('tbody')!;
    const today = new Date(this.detlVo.fromDay);
    today.setHours(0, 0, 0, 0);

    const visibleStart = new Date(startDate);
    const visibleEnd = new Date(startDate);
    visibleEnd.setDate(visibleStart.getDate() + this.maxPerd);

    const clickableStart = new Date(today);
    const clickableEnd = new Date(today);
    clickableEnd.setDate(today.getDate() + this.maxPerd + 1);

    const priorityMap = { Outage: 1, Maintenance: 2, Incident: 3 };
    let temp = new Date(visibleStart);
    let row = document.createElement('tr');
    const defaultBgMap = new Map<string, string>();

    if (!this._tooltip) {
      this._tooltip = new wjcCore.Tooltip();
    }

    // 👉 첫째주 앞부분 빈칸 만들 때도 흰색 배경 추가
    for (let i = 0; i < temp.getDay(); i++) {
      const emptyTd = document.createElement('td');
      emptyTd.style.border = '1px solid #ccc';
      emptyTd.style.width = '14.2%';
      emptyTd.style.height = '20px';
      emptyTd.style.backgroundColor = 'white';
      row.appendChild(emptyTd);
    }

    while (temp <= visibleEnd) {
      const cell = document.createElement('td');
      const ymd = PipeUtil.timestampYYYYMMDD(temp);
      const day = temp.getDay();
      const isOutOfRange = temp < clickableStart || temp > clickableEnd;
      const isHoliday = this.holidayList?.some(h => PipeUtil.timestampYYYYMMDD(new Date(h.holiYmd)) === ymd);

      const dayEvents = events.filter(e => e.date === ymd);
      const event = dayEvents.sort((a, b) => (priorityMap[a.type] || 99) - (priorityMap[b.type] || 99))[0];

      cell.style.border = '1px solid #ccc';
      cell.style.textAlign = 'center';
      cell.style.padding = '2px';
      cell.style.width = '14.2%';
      cell.style.height = '30px';
      cell.style.color = isHoliday ? 'red' : day === 0 ? 'red' : day === 6 ? 'blue' : 'black';
      cell.style.cursor = isOutOfRange ? 'default' : 'pointer';

      let bgColor = isOutOfRange ? 'darkgray' : 'white';
      if (!isOutOfRange && event?.type) {
        switch (event.type) {
          case 'Outage': bgColor = '#ffcccc'; break;
          case 'Maintenance': bgColor = '#cceeff'; break;
          case 'Incident': bgColor = '#fff9cc'; break;
        }
      }
      cell.style.backgroundColor = bgColor;
      defaultBgMap.set(ymd, bgColor);

      if (event?.type === 'Outage') {
        const msg = event.msg.split('|');
        const ship = event.ship?.split('|') || [];
        cell.innerHTML = `
        <div style="display: flex; align-items: center; justify-content: center;">
          <div>${temp.getDate()}&nbsp;</div>
          <span style="color: red;">[${msg[0]}${msg.length > 1 ? ` 외 ${msg.length - 1}` : ''}]</span>
          <img class="event-icon" src="/amr/angular/assets/img/${ship[0] === 'DLI001' ? 'TableOutage' : 'TableShip'}.png" style="height: 16px; margin-left: 4px;" />
        </div>
      `;
      } else if (event?.type) {
        cell.innerHTML = `
        <div style="display: inline-flex; align-items: center;">
          <span>${temp.getDate()}</span>
          <img class="event-icon" src="/amr/angular/assets/img/Table${event.type}.png" style="height: 16px; margin-left: 4px;" />
        </div>
      `;
      } else {
        cell.innerHTML = `
        <div style="display: inline-flex; align-items: center;">
          <span>${temp.getDate()}</span>
        </div>
      `;
      }

      if (event) {
        const tipHtml = `
        <div class="event-tip">
          <div>${ymd}</div>
          <div class="event">${event.msg}</div>
          <div>${this.cmmCodeService.getCode('RTM_0002', event.ship || '')}</div>
        </div>
      `;
        this._tooltip.setTooltip(cell, tipHtml);
      }

      if (!isOutOfRange) {
        cell.dataset['date'] = ymd;
        cell.onclick = () => {
          this.allSelectedCalendarCellsMap.forEach((cells, calId) => {
            const bgMap = this.defaultBgMaps.get(calId);
            cells.forEach(c => {
              const restoreYmd = c.dataset['date'];
              if (restoreYmd && bgMap?.has(restoreYmd)) {
                c.style.backgroundColor = bgMap.get(restoreYmd)!;
              } else {
                c.style.backgroundColor = 'white';
              }
            });
            this.allSelectedCalendarCellsMap.set(calId, []);
          });

          this.currentTargetId = calendarId;
          const selectedCells: HTMLTableCellElement[] = [];

          const dateStr = cell.dataset['date']!;
          const clickedDate = new Date(dateStr);
          this.detlVo.rentBgnYmd = dateStr;

          const perd = this.detlVo.rentlPerd;
          const endDate = new Date(clickedDate);
          endDate.setDate(endDate.getDate() + perd - 1);
          this.detlVo.rentEndYmd = PipeUtil.timestampYYYYMMDD(endDate);

          let curDate = new Date(clickedDate);
          while (true) {
            const curYmd = PipeUtil.timestampYYYYMMDD(curDate);
            const td = table.querySelector(`td[data-date="${curYmd}"]`) as HTMLTableCellElement | null;

            if (!td) break;

            const bgMap = this.defaultBgMaps.get(calendarId);
            const baseColor = bgMap?.get(curYmd);
            if (baseColor === 'darkgray') break;

            td.style.backgroundColor = '#a8e6a2';
            selectedCells.push(td);

            curDate.setDate(curDate.getDate() + 1);
            if (selectedCells.length >= perd) break;
          }

          this.allSelectedCalendarCellsMap.set(calendarId, selectedCells);
        };
      }

      row.appendChild(cell);

      if (day === 6) {
        tbody.appendChild(row);
        row = document.createElement('tr');
      }

      temp.setDate(temp.getDate() + 1);
    }

    // 👉 마지막 주 부족한 칸 보정: 항상 토요일까지 채우기
    if (row.children.length > 0) {
      for (let i = row.children.length; i < 7; i++) {
        const emptyTd = document.createElement('td');
        emptyTd.style.border = '1px solid #ccc';
        emptyTd.style.width = '14.2%';
        emptyTd.style.height = '20px';
        emptyTd.style.backgroundColor = 'white';
        row.appendChild(emptyTd);
      }
      tbody.appendChild(row);
    }

    this.defaultBgMaps.set(calendarId, defaultBgMap);

    if (this.detlVo.rentBgnYmd && this.detlVo.rentEndYmd && mod) {
      const selectedCells: HTMLTableCellElement[] = [];
      const bgnDate = new Date(this.detlVo.rentBgnYmd);
      const endDate = new Date(this.detlVo.rentEndYmd);

      let cur = new Date(bgnDate);
      while (cur <= endDate) {
        const ymd = PipeUtil.timestampYYYYMMDD(cur);
        const td = table.querySelector(`td[data-date="${ymd}"]`) as HTMLTableCellElement | null;
        if (td) {
          const bgMap = this.defaultBgMaps.get(calendarId);
          const baseColor = bgMap?.get(ymd);
          if (baseColor !== 'darkgray') {
            td.style.backgroundColor = '#a8e6a2';
            selectedCells.push(td);
          }
        }
        cur.setDate(cur.getDate() + 1);
      }

      this.allSelectedCalendarCellsMap.set(calendarId, selectedCells);
    }

    return table;
  }

  public updateCalendarSelection(calendarId: string) {

    this.allSelectedCalendarCellsMap.forEach((cells) => {
      cells.forEach(c => {
        const restoreYmd = c.dataset['date'];
        const bgMap = this.defaultBgMaps.values().next().value;  // 그냥 첫번째 map 사용 (어차피 하나니까)
        if (restoreYmd && bgMap?.has(restoreYmd)) {
          c.style.backgroundColor = bgMap.get(restoreYmd)!;
        }
      });
    });

    const selectedCells: HTMLTableCellElement[] = [];

    const bgnDate = new Date(this.detlVo.rentBgnYmd);
    const endDate = new Date(this.detlVo.rentEndYmd);
    let cur = new Date(bgnDate);

    while (cur <= endDate) {
      const ymd = PipeUtil.timestampYYYYMMDD(cur);
      const td = document.querySelector(`div[id="${calendarId}"] td[data-date="${ymd}"]`) as HTMLTableCellElement;
      if (td) {
        td.style.backgroundColor = '#a8e6a2';
        selectedCells.push(td);
      }
      cur.setDate(cur.getDate() + 1);
    }

    this.allSelectedCalendarCellsMap.set(calendarId, selectedCells);
  }
}
