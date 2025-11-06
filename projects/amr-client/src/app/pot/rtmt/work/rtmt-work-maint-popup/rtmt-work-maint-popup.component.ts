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
import { PotRtmtWorkVo } from '../model/pot-rtmt-work-vo';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { HTMLIds } from 'projects/amr-client/src/app/sigcaptx/SigCaptX-Globals';
import { SigCapture } from 'projects/amr-client/src/app/sigcaptx/capture';
import { SessionControl } from 'projects/amr-client/src/app/sigcaptx/SigCaptX-SessionControl';
import { CheckVo } from 'projects/sample/model/check-vo';
import { VerifySig } from 'projects/amr-client/src/app/sigcaptx/verify';
import { PotRtmtWorkService } from '../service/pot-work-rece.service';
import { PotPtmtMchnVo } from '../../../ptmt/mchn/model/pot-ptmt-mchn-vo';
import { PotPtmtMchnService } from '../../../ptmt/mchn/service/pot-ptmt-mchn.service';
import { TabsetComponent } from 'ngx-bootstrap/tabs';
import { CmmLoginService } from '../../../../cmm/services/cmm-login.service';
import { size } from 'lodash';
import { PotPtmtMaintVo } from '../../../ptmt/mchn/model/pot-ptmt-mchn-main-vo';

@Injectable()
export class RtmtWorkMaintPopupResolveService {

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
  selector: 'rtmt-work-maint-popup',
  templateUrl: './rtmt-work-maint-popup.component.html',
  styleUrls: ['./rtmt-work-maint-popup.component.css']
})

export class RtmtWorkMaintPopupComponent implements OnInit, AfterViewInit, OnDestroy {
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

  public calendarInstances = new Map<string, wjInput.Calendar>();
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
  public detlVo: PotRtmtWorkVo = new PotRtmtWorkVo();
  public conVo: PotRtmtWorkVo = new PotRtmtWorkVo();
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
  private _events: any[];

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
    public potRtmtWorkService: PotRtmtWorkService,
    public bsModalRef: BsModalRef,
    public elRef: ElementRef
  ) {
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.title = '보류일 관리';
    this.scrnId = this.elRef.nativeElement.tagName.toUpperCase();
    this.searchForm = this.formUtil.getFormGroup(this.searchVo);
    this.detlForm = this.formUtil.getFormGroup(this.detlVo, this.detlVo.inputValid);
    this.checkForm = this.formUtil.getFormGroup(this.checkVo, this.checkVo.inputValid);


    this.detlVo.rentlOffCd = 'OFF001';
    this.detlVo.rentlOffCd = this.cmmLoginService.loginVo.rentlOffCd;
    this.detlVo.rcptUsrId = this.cmmLoginService.loginVo.name;
  }

  ngAfterViewInit() {
    setTimeout(async () => {
      this.detlVo = new PotRtmtWorkVo(); // 
      this.detlVo.fromDay = DateUtil.getToday();
      this.detlVo.rentlOffCd = this.cmmLoginService.loginVo.rentlOffCd;
      this.detlVo.rcptUsrId = this.cmmLoginService.loginVo.name;
      console.log(this.detlVo.rentlOffCd);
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
          let itemSource = [];
          let wkVo: PotRtmtWorkVo = new PotRtmtWorkVo();
          wkVo.mchnId = this.flexGrid.selectedRows[0].dataItem.mchnId;
          this.potRtmtWorkService.selectWkType(wkVo).subscribe(resWkType => {
            if (StringUtil.isNotEmpty(resWkType.resultList)) {
              let elementWkType = resWkType.resultList;
              for (let index = 0; index < size(elementWkType); index++) {
                // elementWkType[index].wkType
                if (StringUtil.isNotBlank(elementWkType[index].wkType)) {
                  itemSource.push({ item: elementWkType[index].wkType, itemNm: elementWkType[index].wkType });
                }
                // this.itemSource.push({ item: '직접입력', itemNm: '직접입력' });
              }
            }
            itemSource.push({ item: '기타', itemNm: '기타' });
            itemSource.push({ item: '직접입력', itemNm: '직접입력' });
            this.itemSource = itemSource;
            if (this.itemSource.length > 2) {
              this.detlVo.wkType = itemSource[0].item;
            } else {
              this.detlVo.wkType = '직접입력';
            }
          });
        } catch (error) {

        }


        try {
          this.detlVo.mchnId = this.flexGrid.selectedRows[0].dataItem.mchnId;
          this.detlVo.mchnGrpNm = this.flexGrid.selectedRows[0].dataItem.mchnGrpNm;
          this.detlVo.mchnDtlNm = this.flexGrid.selectedRows[0].dataItem.mchnDtlNm;
          this.detlVo.examTrm = this.flexGrid.selectedRows[0].dataItem.examTrm;
          console.log(this.detlVo.examTrm);

        } catch (error) {
          this.detlVo.mbrId = "";
          this.detlVo.mchnGrpNm = "";
          this.detlVo.mchnDtlNm = "";
          this.detlVo.examTrm = 0;
        }
      });
    });


    // flexGrid.columns[5].visible = false;
    // var s = 'trnStrYmd'.concat('trnEndYmd');
    // const gridLayout = [
    //   { header: 'L_CRTFITE_NM', binding: 'comnCd', width: '*', align: 'left' },
    //   { header: 'L_VALD_STRT_DT', binding: 'comnCdNm', width: 100, align: 'center' },
    //   { header: 'L_VALD_END_DT', binding: 'pageSize', width: 100, align: 'center', format: 'n0' },
    // ];
    // const grid = new ColumnProvider(flexGrid, gridLayout);
    // this.selectHistoryList(this.detlVo.ycgNo);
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
    this.searchVo.rentlTpCd = "RTM002"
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
    this.potRtmtWorkService.deleteMaint(conVo).subscribe(res => {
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
      this.comPopupService_selectCodeDetlPopList(this.searchVo.pageIndex);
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
      this.outputParam = this.codeDetlList.currentItem as PotRtmtWorkVo;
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
    // if (this.detlVo.payAmt > this.detlVo.rentlAmtTotal) {
    //   this.formUtil.modalMessage('warning', 'msg.03613', 'T_WARN');
    //   this.detlVo.payAmt = this.payAmtBefore;
    //   return;
    // }
    this.conVo = JSON.parse(JSON.stringify(this.detlVo));
    this.conVo.dlvryDt = new Date(this.conVo.dlvryDt);
    this.conVo.rcptDt = new Date(this.conVo.dlvryDt);
    this.potRtmtWorkService.cancelWorkPay(this.conVo).subscribe(res => {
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
      // this.bsModalRef.content.confirm = true;
      // this.bsModalRef.content.outputParam = this.detlVo;
      // this.bsModalRef.hide();
  }

  public click_searchTotal(e: any) {
    this.searchTotal();
  }

  public searchTotal() {
    let totalVo = new PotPtmtMchnVo();
    totalVo.searchTotal = this.detlVo.searchTotal;
    totalVo.rentlOffCd = this.detlVo.rentlOffCd;
    totalVo.rentlTpCd = "RTM002"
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
    totalVo.rentlTpCd = "RTM002"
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
    this.searchVo.rentlTpCd = "RTM002"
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
    // this.spinner.start();
    this.searchVo.pageSize = 5;
    this.searchVo.recordCountPerPage = 5;
    this.searchVo.pageIndex = pageIndex;
    this.potPtmtMchnService.selectMchnMgrListPopup(this.searchVo).subscribe((res) => {
      this.mchnList = new wjcCore.CollectionView();
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        this.isChangeRange = false;
        const pot0070 = this.cmmCodeService.codeList.get('POT_0070');
        this.paging.pagingInfo = res.paginationInfo;
        // 목록 이미지 호출

        // this.searchVo.mchnId = this.detlVo.mchnId;

        // if (this.isModInit == true) {
        //   this.isModInit = false;
        //   let tmp: any;
        //   let tmpCount = 0;
        //   for (let index = 0; index < res.resultList.length; index++) {
        //     const element = res.resultList[index];
        //     if (element.mchnId == this.detlVo.mchnId) {
        //       tmp = element;
        //       tmpCount = index;
        //     }
        //   }
        //   res.resultList[tmpCount] = res.resultList[0];
        //   res.resultList[0] = tmp;
        // }


        console.log(res.resultList);

        for (let index = 0; index < res.resultList.length; index++) {
          // const dataVo = this.dateVo;
          const id = `month_${index}`;
          const len = res.resultList.length;
          const element = res.resultList[index];
          this.trngList = element;
          try {
            if (element.picFilepath != "") {
              element.picFilepath = 'data:image/png;base64,' + element.picFilepath;
            } else {
              element.picFilepath = '/amr/angular/assets/img/no-image.gif';
            }
          } catch (error) {
            // element.picFilepath = '/amr/angular/assets/img/no-image.gif';
          }

          for (let i = 0; i < pot0070.length; i++) {
            if (pot0070[i].item == element.rentlOffCd) {
              element.rentlOffCd = pot0070[i].itemNm;
            }
          }

          element.dtlMm =
            "상세기종   : " + element.mchnDtlNm +
            "\r\n농기계그룹 : " + element.mchnGrpNm +
            "\r\n형식       : " + element.formNm +
            "\r\n규격       : " + element.amdType +
            "\r\n일 임대료  : " + PipeUtil.number(element.rentlAmt) +
            "\r\n임대사업소 : " + element.rentlOffCd;

          this.detlVo.mchnId = (element.mchnId).toString();
          // console.log(this.detlVo.mchnId);
          // this.dateVo.fromDay = '2024-02-01';



          this.mchnList = new wjcCore.CollectionView(res.resultList);
          let calVo = JSON.parse(JSON.stringify(this.detlVo));
          calVo.mobileNumber = "";
          this.potRtmtWorkService.calSelectMainDate(calVo).subscribe(resMaint => {

            // this.spinner.start();
            // document.getElementById("month").style.visibility = 'hidden';
            // console.log(document.querySelectorAll('#calendar'));
            // try {
            //   document.getElementById("month").style.visibility = 'hidden';
            //   calendars[index].removeChild(document.getElementById("month"));
            // } catch (error) {
            // }
            this.firstDay = new Date(this.detlVo.fromDay);
            this.lastDay = DateUtil.addMonths(new Date(this.detlVo.fromDay), 2);

            // this._events = this.getEvents();
            // 임대가능일 display
            let arr: any[] = [], types = ['Maintenance', 'Incident', 'Notice', 'Outage'], messages = [
              'Connectivity Issues',
              'ISP Reported Problem',
              'Message Server Overflow',
              'Security Alert',
              'Email Failure',
              'Power Instability',
              'Power Outage',
            ];
            //
            for (let i = 0; i < resMaint.resultList.length; i++) {
              const elementMaint = resMaint.resultList[i];
              let dt = new Date(elementMaint.dt);
              arr.push({
                id: i,
                date: dt,
                type: elementMaint.type,
                msg: elementMaint.comments,
              });
            }
            this._events = arr;
            // console.log(arr);
            this._tooltip = new wjcCore.Tooltip();
            // $.extend(tformatItem, this._formatDayCell.bind(this));
            // console.log(JSON.parse(JSON.stringify(tformatItem)));

            // array로 바꿔서 focus 처리 필요
            let month = wijmo.createElement('<div #theCalendar class="month" id="month_ ' + index + '" style="width: 100%; border-style: double;"></div>');
            let cal = new input.Calendar(month, {
              // showHeader: true,
              // selectionMode: 'None',
              handleWheel: false,
              min: DateUtil.addDays(new Date(this.detlVo.fromDay), -1),
              max: DateUtil.addDays(new Date(this.detlVo.fromDay), 14),
              value: new Date(this.detlVo.fromDay),
              // formatItem: tformatItem,
            });



            cal.refresh();
            cal.invalidate();

            cal.refresh();
            // JSON.parse(JSON.stringify(this.insrList));
            setTimeout(() => {
              try {
                let calendars = document.querySelectorAll('#calendar');
                calendars[index].replaceChildren(month);
              } catch (error) {
                console.log(error);
              }
            }, 50);
            cal.formatItem.addHandler((sender: wjInput.Calendar, e: wjInput.FormatItemEventArgs) => {
              // apply styles to weekends and holidays

              let weekday = e.data.getDay();
              wijmo.toggleClass(e.item, 'date-sunday', weekday == 0);
              wijmo.toggleClass(e.item, 'date-saturday', weekday == 6);


              wijmo.toggleClass(e.item, 'wj-state-invalid', (e.data < cal.min || cal.max < e.data));
              wijmo.removeClass(e.item, 'wj-day-othermonth')

              let event: any;
              for (let i = 0; i < arr.length; i++) {
                if (wjcCore.DateTime.sameDate(arr[i].date, e.data)) {
                  event = arr[i];
                  let html = `<div>${e.data.getDate()}</div>`;
                  if (event && (e.data >= cal.min)) {
                    wijmo.toggleClass(e.item, 'date-Maintenance', event.type == 'Maintenance');
                    wijmo.toggleClass(e.item, 'date-Incident', event.type == 'Incident');
                    wijmo.toggleClass(e.item, 'date-Notice', event.type == 'Notice');
                    wijmo.toggleClass(e.item, 'date-Outage', event.type == 'Outage');

                    html += `<img src="/amr/angular/assets/img/Table${event.type}.png"/>`;

                    // format cell content
                    e.item.innerHTML = html;

                    // add tooltip to cell
                    let tip = wjcCore.format(
                      '<div class="event-tip event-type-{eventType}">' +
                      '<div>{date:yyyy-MM-dd}</div>' +
                      '<div class="event">{eventMessage}</div>' +
                      '</div>',
                      {
                        date: e.data,
                        eventMessage: event
                          ? event.msg
                          : '',
                        eventType: event ? event.type.toLocaleLowerCase() : 'none',
                      }
                    );
                    this._tooltip.setTooltip(e.item, tip);
                  } else {
                    html += '<img/>';
                  }



                } else {
                  event = null;
                }
              }


            });

            cal.valueChanged.addHandler((s, e) => {
              console.log("value changeed");
              // 선택된 날짜 가져오기
              this.detlVo.rentBgnYmd = PipeUtil.timestampYYYYMMDD(s.value);

              if (this.detlVo.rentBgnYmd == '') {
                this.detlVo.rentEndYmd = '';
              } else {
                // 종료 날짜 계산
                let startDate = new Date(this.detlVo.rentBgnYmd);
                let endDate = DateUtil.addDays(startDate, Number(this.detlVo.rentlPerd) - 1);
                this.detlVo.rentEndYmd = PipeUtil.timestampYYYYMMDD(endDate);

                // 선택된 범위 스타일 업데이트
                cal.formatItem.addHandler((sender, e) => {
                  let currentDate = e.data;

                  // 선택된 날짜 범위인지 확인
                  if (currentDate >= startDate && currentDate <= endDate) {
                    wijmo.toggleClass(e.item, 'selected-range', true); // 스타일 추가
                  } else {
                    wijmo.toggleClass(e.item, 'selected-range', false); // 스타일 제거
                  }
                });
              }

              // 캘린더 다시 렌더링
              cal.invalidate();
            });

            cal.value = null;

            cal.lostFocus.addHandler((s, e) => {
              // console.log("lost");
              // cal.value = null;
            });

            cal.gotFocus.addHandler((s, e) => {
              this.currentTargetId = id;
              console.log("get", cal.value);
              setTimeout(() => {
                cal.valueChanged.raise(cal, new wjcCore.EventArgs());
              }, 50);
            });

            cal.refresh();
            cal.invalidate();
            this.calendarInstances.set(id, cal);
          });


        };
      } else {
        this.paging.init();
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.mchnList = new wjcCore.CollectionView();
      }
      this.data = res.resultList;
      this.detlEdit = false;
      this.mchnList = new wjcCore.CollectionView(res.resultList);
    });

    // this.spinner.start();

    // setTimeout(async () => {
    //   this.spinner.stop();
    // }, 3000);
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
    if (this.currentTargetId) {
      const targetCal = this.calendarInstances.get(this.currentTargetId);
      if (targetCal) {
        setTimeout(() => {
          targetCal.valueChanged.raise(targetCal, new wjcCore.EventArgs());
        }, 50);
      }
    } else {
      console.log('포커싱된 캘린더가 없습니다.');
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
      this.potRtmtWorkService.insertMchnMainTain(this.conVo).subscribe(res => {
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
      this.potRtmtWorkService.insertWork(this.conVo).subscribe(res => {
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
      this.potRtmtWorkService.updateWork(this.conVo).subscribe(res => {
        this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
        // this.selectDetail();
      });
    } else {
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }
}
