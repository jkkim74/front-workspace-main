import { Component, OnInit, ViewChild, ElementRef, OnDestroy, AfterViewInit, Injectable } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { BsModalService } from 'ngx-bootstrap/modal';

import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';

import { CmmCheckboxComponent, CmmCheckynComponent, CmmCodeService, CmmDetailCodeVo, CmmPrintBtnComponent, CmmPrintPdfPopupComponent, CmmPrintService, CmmPrtmPblsVo, CmmTextinputComponent, CmmWjFlexGridComponent, ObjectUtil, PipeUtil, StringUtil } from 'cmm-lib';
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
import { CheckVo } from 'projects/sample/model/check-vo';
import { VerifySig } from 'projects/amr-client/src/app/sigcaptx/verify';
import { PotRtmtReceService } from '../service/pot-rtmt-rece.service';
import { RtPoti0401004q01Component } from 'projects/sample/com/print/rt-poti-0401-004q01/rt-poti-0401-004q01.component';
import { RtClri0103013s01Component } from 'projects/sample/com/print/rt-clri-0103-013s01/rt-clri-0103-013s01.component';
import { PrintService } from '../service/print.service';

@Injectable()
export class RtmtReceDlvryDtPopupResolveService {

  constructor(
    private comCodeService?: CmmCodeService
  ) { }
  // RTM_0001 교육상태
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return Promise.all([
      this.comCodeService.setComCodeList('POT_0078, POT_0070, COM_0107, POT_0065, POT_0071')
    ]);
  }
}

@Component({
  selector: 'rtmt-rece-dlvryDt-popup',
  templateUrl: './rtmt-rece-dlvryDt-popup.component.html',
  styleUrls: ['./rtmt-rece-dlvryDt-popup.component.css']
})

export class RtmtReceDlvryDtPopupComponent implements OnInit, AfterViewInit, OnDestroy {
  public title = '';
  public scrnId = '';
  private formUtil: FormUtil;

  /** inputParameter */
  public inputParam: any;
  public uprComnCd: any;
  public uprCdVdval: any;
  public userRate: any;
  public eventRate: any;
  public printParam: any;
  public rtPoti0401004q01 = RtPoti0401004q01Component;
  public rtClri0103013s01 = RtClri0103013s01Component;

  public dataItem: any;
  public checkyn2: any;
  public all: any;
  public one: any;

  /** outputParameter */
  public outputParam: any;

  /** Grid List */
  public codeDetlList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  /** VO, FROM */
  public searchForm!: FormGroup;
  public checkForm!: FormGroup;
  public searchVo: PotRtmtReceVo = new PotRtmtReceVo();
  public detlVo: PotRtmtReceVo = new PotRtmtReceVo();
  public conVo: PotRtmtReceVo = new PotRtmtReceVo();
  public checkVo: CheckVo = new CheckVo();

  public isFirstChk = false;
  public siSgin = false;
  public payAmtBefore = 0;
  public dlvryMmBefore = '';
  public prePaid: any;

  @ViewChild('flexGrid') private flexGrid!: CmmWjFlexGridComponent;
  @ViewChild('paging') private paging!: CmmPagingComponent;
  @ViewChild('textinputUserNm') public textinputUserNm?: CmmTextinputComponent;
  @ViewChild('checkyn') public checkyn?: CmmCheckynComponent;

  constructor(
    public toastr: ToastrService,
    public localeService: CmmLocaleService,
    public modalService: BsModalService,
    private cmmCodeService: CmmCodeService,
    public potRtmtReceService: PotRtmtReceService,
    private printService: PrintService,
    private cmmPrintService: CmmPrintService,
    public bsModalRef: BsModalRef,
    public elRef: ElementRef,
    public popupRef?: BsModalRef,
  ) {
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.title = '출고시간입력';
    this.scrnId = this.elRef.nativeElement.tagName.toUpperCase();
    this.searchForm = this.formUtil.getFormGroup(this.searchVo);
    this.checkForm = this.formUtil.getFormGroup(this.checkVo, this.checkVo.inputValid);
    this.detlVo = this.dataItem;
    console.log("this.detlVo.discCode",this.detlVo.discCode);
    if (this.prePaid) {
      this.detlVo.payAmt = this.detlVo.rentlAmtTotal;
    }
    else {
      this.detlVo.payAmt = 0;
    }
    console.log(this.detlVo);
    this.detlVo.basicRentlAmtDis = this.detlVo.rentlAmt / this.detlVo.rentlPerd;
    this.payAmtBefore = this.detlVo.payAmt;
    this.dlvryMmBefore = this.detlVo.dlvryMm;
    this.checkVo = new CheckVo();
    this.checkVo.checkyn1 = this.cmmCodeService.getParam("P_BULK_OUTPUT");
    const newDate = new Date();
    this.detlVo.dlvryDt = PipeUtil.timestamp(newDate);
  }

  ngAfterViewInit(): void {
    if (this.detlVo.userSign != '') {
      this.siSgin = true;
    }

    setTimeout(() => {
      this.click_Search(); // 화면 시작시 조회 한다.
    }, 50);
  }

  ngOnDestroy() {
    if (this.bsModalRef.content) {
      this.bsModalRef.content.closePopup = this.scrnId;
    }
  }

  /**
   * grid Initialize : 그리드 초기화
   */
  public event_initGrid(flexGrid: WjFlexGrid) {
    const gridLayout = [
      { header: 'L_PART_ID', binding: 'partsId', width: 100, align: 'center' },
      { header: 'L_PART_NAME', binding: 'partsNm', width: '2*', align: 'center' },
      { header: 'L_PART_SPEC', binding: 'partsSpec', width: '*', align: 'center' },
      { header: 'L_PART_MODEL_NM', binding: 'mchnGrpAlias', width: '*', align: 'center' },
      { header: 'L_PART_INVENT_QUA', binding: 'inventory', width: '*', align: 'center' },
      { header: 'L_PART_INVENT_UNIT_QUA', binding: 'purchsUnitAmtLast', width: '*', align: 'center' },
      { header: 'L_PART_INVENT_AMOUNT', binding: 'purchsUnitAmtLast', width: '*', align: 'center' },
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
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
      this.outputParam = this.codeDetlList.currentItem as PotRtmtReceVo;
      this.click_Confirm();
    }
  }

  /**
   * 모달창을 닫는다.
   */
  public click_Close(event: any) {
    this.detlVo.payAmt = this.payAmtBefore;
    this.detlVo.dlvryMm = this.dlvryMmBefore;
    this.bsModalRef.hide();
  }


  public click_printPopup() {


  }

  public event_published(): void {
    console.log('published : ');
  }



  public click_ConfirmAll() {
    this.bsModalRef.content.confirm = true;
    this.bsModalRef.content.outputParam = this.detlVo;
    this.detlVo.dlvryDt = this.toTimestamp(this.detlVo.dlvryDt);
    const selectedRowData = this.detlVo;
    if(this.one){
      this.printService.processAndPrintOne(selectedRowData);
    }else{
      this.printService.processAndPrintAll(selectedRowData);
    }
    this.bsModalRef.hide();
  }



  public click_Confirm() {
    // if (SigCapture.sigObj != undefined || this.siSgin == true) {
    this.bsModalRef.content.confirm = true;
    this.bsModalRef.content.outputParam = this.detlVo;
    this.detlVo.dlvryDt = this.toTimestamp(this.detlVo.dlvryDt);
    const selectedRowData = this.detlVo;
    this.printService.processAndPrint(selectedRowData);
    this.bsModalRef.hide();
  }

  public toTimestamp(value: string | null | undefined): number {
    if (!value) {
      // 입력 값이 빈 값이라면 현재 시간을 반환
      return Date.now();
    }

    // 입력 값을 Date 객체로 변환
    const date = new Date(value);
    if (isNaN(date.getTime())) {
      console.warn('Invalid date format. Using current time instead.'); // 경고 출력
      return Date.now(); // 잘못된 값일 경우 현재 시간 반환
    }

    // 타임스탬프 반환 (밀리초 단위)
    return date.getTime();
  }

}
