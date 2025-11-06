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
import { PotPtmtMchnVo } from '../model/pot-ptmt-mchn-vo';
import { PotPtmtMchnService } from '../service/pot-ptmt-mchn.service';

@Injectable()
export class MchnDtlPopupResolveService {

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
  selector: 'mchn-dtl-popup',
  templateUrl: './mchn-dtl-popup.component.html',
  styleUrls: ['./mchn-dtl-popup.component.css']
})

export class MchnDtlPopupComponent implements OnInit, AfterViewInit, OnDestroy {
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

  public dataItem: any;
  public checkyn2: any;
  public all: any;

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
    public potPtmtMchnService: PotPtmtMchnService,
    private cmmPrintService: CmmPrintService,
    public bsModalRef: BsModalRef,
    public elRef: ElementRef,
    public popupRef?: BsModalRef,
  ) {
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.title = '장비정보 자세히보기';
    this.scrnId = this.elRef.nativeElement.tagName.toUpperCase();
    this.searchForm = this.formUtil.getFormGroup(this.searchVo);
    this.checkForm = this.formUtil.getFormGroup(this.checkVo, this.checkVo.inputValid);
    console.log(this.dataItem);
    this.detlVo = this.dataItem;
    this.checkVo = new CheckVo();
    if(this.detlVo.smplDesc == "(MEMO)"){
      this.detlVo.smplDesc = ""
    }
  }

  ngAfterViewInit(): void {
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
    // this.potPtmtMchnService.selectMchnArp(this.detlVo).subscribe(res => {
    //   this.detlVo = res.resultVo;
    //   this.detlVo.rentlOffCd = this.cmmCodeService.getCode('POT_0070', this.detlVo.rentlOffCd);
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
      this.click_Confirm(event);
    }
  }

  /**
   * 모달창을 닫는다.
   */
  public click_Close(event: any) {
    this.bsModalRef.hide();
  }


  public click_printPopup(printSad: CmmPrintBtnComponent) {


  }

  public event_published(): void {
    console.log('published : ');
  }



  public click_ConfirmAll(printSad: CmmPrintBtnComponent) {
    this.bsModalRef.content.confirm = true;
    this.bsModalRef.content.outputParam = this.detlVo;
    const selectedRowData = this.detlVo;
    this.bsModalRef.hide();
  }



  public click_Confirm(printSad: CmmPrintBtnComponent) {
    // if (SigCapture.sigObj != undefined || this.siSgin == true) {
    this.bsModalRef.content.confirm = true;
    this.bsModalRef.content.outputParam = this.detlVo;
    const selectedRowData = this.detlVo;
    this.bsModalRef.hide();
  }

  isTimestamp(value: any): boolean {
    // 값이 숫자인지 확인
    if (typeof value !== 'number') {
        return false;
    }

    // 숫자의 범위 확인
    const now = Date.now(); // 현재 시간 (밀리초 단위)
    return value > 0 && value <= now + 1000 * 60 * 60 * 24 * 365; // 최대 1년 후까지만 유효
}
}
