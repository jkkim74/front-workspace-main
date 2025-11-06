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
import { PotRtmtWorkVo } from '../model/pot-rtmt-work-vo';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { HTMLIds } from 'projects/amr-client/src/app/sigcaptx/SigCaptX-Globals';
import { SigCapture } from 'projects/amr-client/src/app/sigcaptx/capture';
import { SessionControl } from 'projects/amr-client/src/app/sigcaptx/SigCaptX-SessionControl';
import { CheckVo } from 'projects/sample/model/check-vo';
import { VerifySig } from 'projects/amr-client/src/app/sigcaptx/verify';
import { PotRtmtWorkService } from '../service/pot-work-rece.service';
import { RtPoti0401004q01Component } from 'projects/sample/com/print/rt-poti-0401-004q01/rt-poti-0401-004q01.component';
import { PrintService } from '../../rece/service/print.service';

@Injectable()
export class RtmtWorkOutPopupResolveService {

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
  selector: 'rtmt-work-out-popup',
  templateUrl: './rtmt-work-out-popup.component.html',
  styleUrls: ['./rtmt-work-out-popup.component.css']
})

export class RtmtWorkOutPopupComponent implements OnInit, AfterViewInit, OnDestroy {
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

  public dataItem: any;
  public checkyn2: any;

  /** outputParameter */
  public outputParam: any;

  /** Grid List */
  public codeDetlList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  /** VO, FROM */
  public searchForm!: FormGroup;
  public checkForm!: FormGroup;
  public searchVo: PotRtmtWorkVo = new PotRtmtWorkVo();
  public detlVo: PotRtmtWorkVo = new PotRtmtWorkVo();
  public conVo: PotRtmtWorkVo = new PotRtmtWorkVo();
  public checkVo: CheckVo = new CheckVo();

  public isFirstChk = false;
  public siSgin = false;
  public payAmtBefore = 0;
  public dlvryMmBefore = '';

  @ViewChild('flexGrid') private flexGrid!: CmmWjFlexGridComponent;
  @ViewChild('paging') private paging!: CmmPagingComponent;
  @ViewChild('textinputUserNm') public textinputUserNm?: CmmTextinputComponent;
  @ViewChild('checkyn') public checkyn?: CmmCheckynComponent;

  constructor(
    public toastr: ToastrService,
    public localeService: CmmLocaleService,
    public modalService: BsModalService,
    private cmmCodeService: CmmCodeService,
    public potRtmtWorkService: PotRtmtWorkService,
    private printService: PrintService,
    private cmmPrintService: CmmPrintService,
    public bsModalRef: BsModalRef,
    public elRef: ElementRef,
    public popupRef?: BsModalRef,
  ) {
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.title = 'B_RECE_OUT';
    this.scrnId = this.elRef.nativeElement.tagName.toUpperCase();
    this.searchForm = this.formUtil.getFormGroup(this.searchVo);
    this.checkForm = this.formUtil.getFormGroup(this.checkVo, this.checkVo.inputValid);
    if (this.dataItem.payAmt == "") {
      this.dataItem.payAmt = 0;
    }
    this.detlVo = this.dataItem;
    // this.detlVo.rentlAmtTotal = this.detlVo.rentlAmt * this.detlVo.rentlPerd;
    console.log(this.detlVo);
    if (this.detlVo.amdNm == '농기계용사다리') {
      this.detlVo.rentlAmtTotal = this.detlVo.rentlAmt;
    } else {
      this.detlVo.rentlAmtTotal = this.detlVo.rentlAmt * this.detlVo.rentlPerd;
    }
    if (this.detlVo.payAmt == 0) {
      this.detlVo.payAmt = this.detlVo.rentlAmtTotal;
    }
    // this.detlVo.basicRentlAmtDis = this.detlVo.rentlAmt / this.detlVo.rentlPerd;
    this.payAmtBefore = this.detlVo.payAmt;
    this.dlvryMmBefore = this.detlVo.dlvryMm;
    this.checkVo = new CheckVo();
    this.checkVo.checkyn1 = 'N';
    const newDate = new Date()
    this.detlVo.dlvryDt = PipeUtil.timestamp(newDate);
  }

  ngAfterViewInit(): void {
    SigCapture.HTMLTagIds = new HTMLIds();

    if (window.sdkPtr === undefined || window.sdkPtr.running === false) {
      SessionControl.actionWhenRestarted();
    }


    const codeVo = new CmmDetailCodeVo();
    codeVo.comnCd = 'POT_0065';
    this.cmmCodeService.selectCodeList(codeVo).subscribe(res => {
      console.log(res);
      res.resultList.forEach(element => {
        if (element.cdVdval === this.detlVo.discCode) {

          const codeVo = new CmmDetailCodeVo();
          codeVo.comnCd = 'COM_0107';
          this.cmmCodeService.selectCodeList(codeVo).subscribe(res1 => {
            if (res1.resultList.length > 0) {
              const element1 = res1.resultList[0];
              console.log(res1);
              this.userRate = Number(element.userDefnVdval1);
              this.eventRate = Number(element1.userDefnVdval1);
              if (this.userRate > this.eventRate) {
                this.detlVo.discCode = String(100 - (this.eventRate * 100));
              } else {
                this.detlVo.discCode = String(100 - (this.userRate * 100));
              }
            } else {
              this.userRate = Number(element.userDefnVdval1);
              this.detlVo.discCode = String(100 - (this.userRate * 100));
            }

          });
        }

      });
    });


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
      this.outputParam = this.codeDetlList.currentItem as PotRtmtWorkVo;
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
    const name = '#tm_detlForm_dlvryDt';
    const dt_name = '#dt_detlForm_dlvryDt';
    console.log($(dt_name).val());
    console.log($(name).val());

    const signImg = SigCapture.HTMLTagIds.imageBox.firstChild;
    this.detlVo.userSign = signImg === null ? '' : signImg.src;
    // 서명 여부 확인
    console.log(SigCapture.sigObj, this.siSgin);
    // TODO: 서명제외
    // if (SigCapture.sigObj != undefined || this.siSgin == true) {
    this.detlVo.dlvryDt = $(dt_name).val() + ' ' + $(name).val();
    this.conVo = JSON.parse(JSON.stringify(this.detlVo));
    this.conVo.dlvryDt = new Date(this.conVo.dlvryDt);
    this.conVo.rcptDt = new Date(this.conVo.dlvryDt);


    this.potRtmtWorkService.cancelWorkOutAll(this.conVo).subscribe(res => {
      if (ObjectUtil.isNotEmpty(res.resultVo)) {
        this.bsModalRef.content.confirm = true;
        this.bsModalRef.content.outputParam = this.detlVo;
        this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
        if (this.checkVo.checkyn1 == 'Y') {
          const selectedRowData = this.detlVo;
          this.printService.processAndPrintAll(selectedRowData);
        }
        this.bsModalRef.hide();
      } else {
        this.formUtil.toastrMessage('warning', 'msg.01424', 'T_WARN');
        this.codeDetlList = new wjcCore.CollectionView();
        // this.paging.init();
      }
    });
  }



  public click_Confirm() {
    const name = '#tm_detlForm_dlvryDt';
    const dt_name = '#dt_detlForm_dlvryDt';
    console.log($(dt_name).val());
    console.log($(name).val());

    const signImg = SigCapture.HTMLTagIds.imageBox.firstChild;
    this.detlVo.userSign = signImg === null ? '' : signImg.src;
    // 서명 여부 확인
    console.log(SigCapture.sigObj, this.siSgin);
    // TODO: 서명제외
    // if (SigCapture.sigObj != undefined || this.siSgin == true) {
    this.detlVo.dlvryDt = $(dt_name).val() + ' ' + $(name).val();
    this.conVo = JSON.parse(JSON.stringify(this.detlVo));
    this.conVo.dlvryDt = new Date(this.conVo.dlvryDt);
    this.conVo.rcptDt = new Date(this.conVo.dlvryDt);


    this.potRtmtWorkService.cancelWorkOut(this.conVo).subscribe(res => {
      if (ObjectUtil.isNotEmpty(res.resultVo)) {
        this.bsModalRef.content.confirm = true;
        this.bsModalRef.content.outputParam = this.detlVo;
        this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');

        if (this.checkVo.checkyn1 == 'Y') {
          const selectedRowData = this.detlVo;
          this.printService.processAndPrintAll(selectedRowData);
        }
        this.bsModalRef.hide();
      } else {
        this.formUtil.toastrMessage('warning', 'msg.01424', 'T_WARN');
        this.codeDetlList = new wjcCore.CollectionView();
        // this.paging.init();
      }
    });
  }

  public click_sign() {
    SigCapture.fullName = this.detlVo.userNm;
    const imageBox = (<HTMLElement>document.getElementById("imageBox"));

    if (null != imageBox.firstChild) {
      imageBox.removeChild(imageBox.firstChild);
    }
    if (window.sdkPtr && window.sdkPtr.running) {
      SigCapture.Capture();
    }
    else {
      SessionControl.actionWhenRestarted();
      return;
    }
  }
}
