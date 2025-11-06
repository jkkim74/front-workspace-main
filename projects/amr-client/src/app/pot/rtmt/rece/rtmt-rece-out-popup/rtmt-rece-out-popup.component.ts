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
import { SigCapture } from 'projects/amr-client/src/app/sigcaptx/capture';
import { SessionControl } from 'projects/amr-client/src/app/sigcaptx/SigCaptX-SessionControl';
import { CheckVo } from 'projects/sample/model/check-vo';
import { VerifySig } from 'projects/amr-client/src/app/sigcaptx/verify';
import { PotRtmtReceService } from '../service/pot-rtmt-rece.service';
import { RtPoti0401004q01Component } from 'projects/sample/com/print/rt-poti-0401-004q01/rt-poti-0401-004q01.component';
import { PrintService } from '../service/print.service';
import { replace, stubString } from 'lodash';
import { PotRtmtReceCardVo } from '../model/pot-rtmt-rece-card-vo';
import { ComBaseInfoExcelVo } from 'com-lib';
import { RtClri0103017s01Component } from 'projects/sample/com/print/rt-clri-0103-017s01/rt-clri-0103-017s01.component';
import { getOltpMessageKr } from '../../card/rtmt-ar-mgr/oltp-response-codes';
import { PotSymtMemberService } from '../../../symt/mbmt/service/pot-symt-member.service';
import { PotRtmtTrngService } from '../../trng/service/pot-rtmt-trng.service';
import { PotMbmtMemberService } from '../../mbmt/service/pot-mbmt-member.service';

@Injectable()
export class RtmtReceOutPopupResolveService {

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
  selector: 'rtmt-rece-out-popup',
  templateUrl: './rtmt-rece-out-popup.component.html',
  styleUrls: ['./rtmt-rece-out-popup.component.css']
})

export class RtmtReceOutPopupComponent implements OnInit, AfterViewInit, OnDestroy {
  public title = '';
  public scrnId = '';
  private formUtil: FormUtil;
  public create = '';

  /** inputParameter */
  public inputParam: any;
  public uprComnCd: any;
  public uprCdVdval: any;
  public userRate: any;
  public eventRate: any;
  public printParam: any;
  public rtPoti0401004q01 = RtPoti0401004q01Component;
  public rtClri0103017s01 = RtClri0103017s01Component;

  public dataItem: any;
  public checkyn2: any;

  public imgSrc: any;

  /** outputParameter */
  public outputParam: any;
  public rentltpcd = true;
  public signDisabled = false;
  public isNoPrint = false;

  /** Grid List */
  public codeDetlList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  /** VO, FROM */
  public searchForm!: FormGroup;
  public checkForm!: FormGroup;
  public searchVo: PotRtmtReceVo = new PotRtmtReceVo();
  public detlVo: PotRtmtReceVo = new PotRtmtReceVo();
  public conVo: PotRtmtReceVo = new PotRtmtReceVo();
  public conCardVo: PotRtmtReceCardVo = new PotRtmtReceCardVo();
  public checkVo: CheckVo = new CheckVo();

  public credit = '';
  public creditHTML = false;
  public isFirstChk = false;
  public siSgin = false;
  public payAmtBefore = 0;
  // public payAmtPaid = 0;
  public dlvryMmBefore = '';
  public prePaid: any;
  public color = 'Black';
  public insrCheck = this.cmmCodeService.getParam("P_INSR_CHECK");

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
    public potMbmtMemberService: PotMbmtMemberService,
    public potRtmtTrngService: PotRtmtTrngService,
    private printService: PrintService,
    private cmmPrintService: CmmPrintService,
    public bsModalRef: BsModalRef,
    public elRef: ElementRef,
    public popupRef?: BsModalRef,
  ) {
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }
  // this.coContractPrint = Number(this.cmmCodeService.getParam("P_PRE_PAID"))
  ngOnInit() {
    this.title = 'B_RECE_OUT';
    this.scrnId = this.elRef.nativeElement.tagName.toUpperCase();
    this.searchForm = this.formUtil.getFormGroup(this.searchVo);
    this.checkForm = this.formUtil.getFormGroup(this.checkVo, this.checkVo.inputValid);
    this.credit = this.cmmCodeService.getParam("P_CARD_TERMINAL_USED");
    if (this.dataItem.payAmt == "") {
      this.dataItem.payAmt = 0;
    }
    this.detlVo = this.dataItem;
    // this.detlVo.rentlAmtTotal = this.detlVo.rentlAmt * this.detlVo.rentlPerd;
    console.log(this.detlVo);
    // this.detlVo.basicRentlAmtDis = this.detlVo.rentlAmt / this.detlVo.rentlPerd;
    // console.log("this.dataItem.payAmt", this.dataItem.payAmt, this.detlVo.rentlAmtTotal);
    // this.payAmtPaid = this.detlVo.payAmt;
    if (this.prePaid) {
      this.detlVo.outAmt = this.detlVo.rentlAmtTotal - this.detlVo.payAmt;
    }
    else {
      this.detlVo.outAmt = 0;
    }
    if (this.credit == 'Y' && this.detlVo.payMethCd == 'PAY002' && (this.detlVo.payAmt < this.detlVo.rentlAmtTotal)) {
      this.creditHTML = true;
    } else {
      this.creditHTML = false;
    }
    this.payAmtBefore = JSON.parse(JSON.stringify(this.detlVo.rentlAmtTotal));
    this.dlvryMmBefore = this.detlVo.dlvryMm;
    this.checkVo = new CheckVo();
    this.checkVo.checkyn1 = this.cmmCodeService.getParam("P_BULK_OUTPUT");
    const newDate = new Date()
    this.detlVo.dlvryDt = PipeUtil.timestamp(newDate);
    this.detlVo.odrStsCd = "ODR003";

    this.potRtmtReceService.selectMember(this.detlVo).subscribe(res => {
      this.imgSrc = res.resultVo?.picFilepath ?? null;

      console.log("image", this.imgSrc);
      console.log("picFilepath : ", res.resultVo?.picFilepath);
    });

    if(this.dataItem.rentlTpCd === "RTM003"){
      this.isNoPrint = true;
      this.checkVo.checkyn1 = 'N';
    }

    this.potMbmtMemberService.selectInsrList(this.detlVo.ycgNo).subscribe((resinsr) => {
      this.potMbmtMemberService.selectCertList(this.detlVo.ycgNo).subscribe((rescert) => {
        this.potRtmtTrngService.selectMemberTrngListAll(parseInt(this.detlVo.ycgNo)).subscribe((restrn) => {
          const isInsrExpired =
            !resinsr.resultList?.some(
              (item: { valdEndYmd: string }) =>
                new Date(item.valdEndYmd) >= new Date(this.detlVo.rentEndYmd)
            );
          if (isInsrExpired && this.insrCheck == "Y") {
            this.formUtil.modalMessage('warning', 'msg.03623', 'T_WARN');
          }
          const isCertExpired =
            StringUtil.isNotEmpty(this.detlVo.certiNm) &&
            !rescert.resultList?.some(
              (item: { certiCd: string; valdEndYmd: string }) =>
                item.certiCd === this.detlVo.certiNm && new Date(item.valdEndYmd) >= new Date()
            );

          const isTrnExpired =
            StringUtil.isNotEmpty(this.detlVo.trnCrsNm) &&
            !restrn.resultList?.some(
              (item: { trnCrsCd: string; effEndYmd: string; trnComStat: string }) =>
                item.trnCrsCd === this.detlVo.trnCrsNm && new Date(item.effEndYmd) >= new Date() && item.trnComStat == "Y"
            );

          let warningMessage = "";

          if (isCertExpired && isTrnExpired) {
            warningMessage = "자격증명과 교육실적이 만료된 회원입니다. 임대신청을 하시겠습니까?";
          } else if (isCertExpired) {
            warningMessage = "자격증명이 만료된 회원입니다. 임대신청을 하시겠습니까?";
            if (StringUtil.isNotEmpty(this.detlVo.trnCrsNm) && !isTrnExpired) {
              warningMessage = "";
            }
          } else if (isTrnExpired) {
            warningMessage = "교육실적이 만료된 회원입니다. 임대신청을 하시겠습니까?";
            if (StringUtil.isNotEmpty(this.detlVo.certiNm) && !isCertExpired) {
              warningMessage = "";
            }
          }
          if (StringUtil.isNotEmpty(warningMessage)) {
            this.formUtil.modalMessage('warning', warningMessage, 'T_WARN');
          }
        });
      });
    });
    if (this.detlVo.userDesc2 != '') {
      this.color = 'red';
    } else {
      this.color = 'Black';
    }
  }

  ngAfterViewInit(): void {
    SigCapture.HTMLTagIds = new HTMLIds();

    if (this.credit == 'Y') {
    } else {
      if (window.sdkPtr === undefined || window.sdkPtr.running === false) {
        SessionControl.actionWhenRestarted();
      }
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
      this.outputParam = this.codeDetlList.currentItem as PotRtmtReceVo;
      this.click_Confirm();
    }
  }

  public sixteen() {
    this.create = this.detlVo.dlvryDt.substring(0, 11) + "16:00:00";
    this.detlVo.dlvryDt = this.create;

  }

  public nine() {
    this.create = this.detlVo.dlvryDt.substring(0, 11) + "09:00:00";
    this.detlVo.dlvryDt = this.create;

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
    this.detlVo.userSign = signImg?.src && !signImg.src.endsWith('no_background.png') ? signImg.src : '';
    // 서명 여부 확인
    console.log(SigCapture.sigObj, this.siSgin);
    // TODO: 서명제외
    // if (SigCapture.sigObj != undefined || this.siSgin == true) {
    this.detlVo.dlvryDt = $(dt_name).val() + ' ' + $(name).val();
    this.conVo = JSON.parse(JSON.stringify(this.detlVo));
    this.conVo.dlvryDt = new Date(this.conVo.dlvryDt);
    this.conVo.rcptDt = new Date(this.conVo.dlvryDt);


    if (this.credit == 'Y' && this.detlVo.payMethCd == 'PAY002') {
      // 결제 단말 지원
      this.potRtmtReceService.cancelRcecOutCardAll(this.conVo).subscribe(res => {
        if (ObjectUtil.isNotEmpty(res.resultVo)) {
          this.bsModalRef.content.confirm = true;
          this.bsModalRef.content.outputParam = this.detlVo;
          this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
          if (this.checkVo.checkyn1 == 'Y') {
            const selectedRowData = this.detlVo;
            if (this.detlVo.rentlTpCd === "RTM002") {
              this.printService.processAndPrintAgency(selectedRowData);
            } else {
              this.printService.processAndPrintAll(selectedRowData);
            }
          }
          this.bsModalRef.hide();
        } else {
          this.formUtil.toastrMessage('warning', 'msg.01424', 'T_WARN');
          this.codeDetlList = new wjcCore.CollectionView();
          // this.paging.init();
        }
      });
    } else {
      this.conVo.payAmt = this.conVo.payAmt + this.conVo.outAmt;
      // 결제 단말 미지원
      if (this.prePaid) {
        this.potRtmtReceService.cancelRcecOutAll(this.conVo).subscribe(res => {
          if (ObjectUtil.isNotEmpty(res.resultVo)) {
            this.bsModalRef.content.confirm = true;
            this.bsModalRef.content.outputParam = this.detlVo;
            this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
            if (this.checkVo.checkyn1 == 'Y') {
              const selectedRowData = this.detlVo;
              if (this.detlVo.rentlTpCd === "RTM002") {
                this.printService.processAndPrintAgency(selectedRowData);
              } else {
                this.printService.processAndPrintAll(selectedRowData);
              }
            }
            this.bsModalRef.hide();
          } else {
            this.formUtil.toastrMessage('warning', 'msg.01424', 'T_WARN');
            this.codeDetlList = new wjcCore.CollectionView();
            // this.paging.init();
          }
        });
      } else {
        this.potRtmtReceService.cancelRcecOutAllDeferred(this.conVo).subscribe(res => {
          if (ObjectUtil.isNotEmpty(res.resultVo)) {
            this.bsModalRef.content.confirm = true;
            this.bsModalRef.content.outputParam = this.detlVo;
            this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
            if (this.checkVo.checkyn1 == 'Y') {
              const selectedRowData = this.detlVo;
              if (this.detlVo.rentlTpCd === "RTM002") {
                this.printService.processAndPrintAgency(selectedRowData);
              } else {
                this.printService.processAndPrintAll(selectedRowData);
              }
            }
            this.bsModalRef.hide();
          } else {
            this.formUtil.toastrMessage('warning', 'msg.01424', 'T_WARN');
            this.codeDetlList = new wjcCore.CollectionView();
            // this.paging.init();
          }
        });
      }
    }

  }



  public click_Confirm() {
    const name = '#tm_detlForm_dlvryDt';
    const dt_name = '#dt_detlForm_dlvryDt';
    console.log($(dt_name).val());
    console.log($(name).val());

    const signImg = SigCapture.HTMLTagIds.imageBox.firstChild;
    this.detlVo.userSign = signImg?.src && !signImg.src.endsWith('no_background.png') ? signImg.src : '';

    // 서명 여부 확인
    console.log(SigCapture.sigObj, this.siSgin);
    // TODO: 서명제외
    // if (SigCapture.sigObj != undefined || this.siSgin == true) {
    this.detlVo.dlvryDt = $(dt_name).val() + ' ' + $(name).val();
    this.conVo = JSON.parse(JSON.stringify(this.detlVo));
    this.conVo.dlvryDt = new Date(this.conVo.dlvryDt);
    this.conVo.rcptDt = new Date(this.conVo.dlvryDt);

    if (this.credit == 'Y' && this.detlVo.payMethCd == 'PAY002') {
      // 결제 단말 지원
      this.potRtmtReceService.cancelRcecOutCard(this.conVo).subscribe(res => {
        if (ObjectUtil.isNotEmpty(res.resultVo)) {
          this.bsModalRef.content.confirm = true;
          this.bsModalRef.content.outputParam = this.detlVo;
          this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
          if (this.checkVo.checkyn1 == 'Y') {
            const selectedRowData = this.detlVo;
            if (this.detlVo.rentlTpCd === "RTM002") {
              this.printService.processAndPrintAgency(selectedRowData);
            } else {
              this.printService.processAndPrintOne(selectedRowData);
            }
          }
          this.bsModalRef.hide();
        } else {
          this.formUtil.toastrMessage('warning', 'msg.01424', 'T_WARN');
          this.codeDetlList = new wjcCore.CollectionView();
          // this.paging.init();
        }
      });
    } else {
      // 결제 단말 미지원
      this.conVo.payAmt = this.conVo.payAmt + this.conVo.outAmt;
      if (this.prePaid) {
        this.potRtmtReceService.cancelRcecOut(this.conVo).subscribe(res => {
          if (ObjectUtil.isNotEmpty(res.resultVo)) {
            this.bsModalRef.content.confirm = true;
            this.bsModalRef.content.outputParam = this.detlVo;
            this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
            if (this.checkVo.checkyn1 == 'Y') {
              const selectedRowData = this.detlVo;
              if (this.detlVo.rentlTpCd === "RTM002") {
                this.printService.processAndPrintAgency(selectedRowData);
              } else {
                this.printService.processAndPrintOne(selectedRowData);
              }
            }
            this.bsModalRef.hide();
          } else {
            this.formUtil.toastrMessage('warning', 'msg.01424', 'T_WARN');
            this.codeDetlList = new wjcCore.CollectionView();
            // this.paging.init();
          }
        });
      } else {
        this.potRtmtReceService.cancelRcecOutDeferred(this.conVo).subscribe(res => {
          if (ObjectUtil.isNotEmpty(res.resultVo)) {
            this.bsModalRef.content.confirm = true;
            this.bsModalRef.content.outputParam = this.detlVo;
            this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
            if (this.checkVo.checkyn1 == 'Y') {
              const selectedRowData = this.detlVo;
              if (this.detlVo.rentlTpCd === "RTM002") {
                this.printService.processAndPrintAgency(selectedRowData);
              } else {
                this.printService.processAndPrintOne(selectedRowData);
              }
            }
            this.bsModalRef.hide();
          } else {
            this.formUtil.toastrMessage('warning', 'msg.01424', 'T_WARN');
            this.codeDetlList = new wjcCore.CollectionView();
            // this.paging.init();
          }
        });
      }
    }
  }

  public click_sign() {
    this.signDisabled = true;

    // 3초 후 다시 활성화
    setTimeout(() => {
      this.signDisabled = false;
    }, 3000);
    if (this.credit == 'Y') {

      var ecurl = 'http://127.0.0.1:8090';
      var signseed = '0700081 404154457717160204154457';
      var s = "SR^";
      const self = this;
      const timestampInSeconds = Math.floor(Date.now() / 1000);
      const jsonpCallback = "jsonp" + timestampInSeconds;
      $.ajax({
        url: ecurl,
        jsonp: "callback",
        jsonpCallback: jsonpCallback, // 직접 콜백 이름 지정
        data: { callback: "jsonp" + timestampInSeconds, "REQ": "SB^" },
        success: function (data) {
          data = data.replace(jsonpCallback + "(", "");
          let result = data.slice(0, -1); // 마지막 문자 ')' 제거
          result = result.replace(/'/g, '"');
          const obj = JSON.parse(result);
          self.detlVo.userSign = "data:image/bmp;base64," + self.hexToBase64(obj.MSG.replace('$', ''));
          console.log(self.detlVo.userSign);

          // console.log(data);
          // if (data.SUC == "00") {
          //   self.formUtil.toastrMessage('info', '서명정보 가져오기 성공', 'T_INFO');
          // } else {
          //   self.formUtil.toastrMessage('warning', '서명정보 가져오기 실패', 'T_WARN');
          // }
        }
      });
    } else {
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

  public hexToBase64(hexString) {
    // Hex 문자열을 바이트 배열로 변환
    const bytes = new Uint8Array(hexString.match(/.{1,2}/g).map(byte => parseInt(byte, 16)));

    // 바이트 배열을 Base64로 변환
    let binaryString = "";
    bytes.forEach(byte => binaryString += String.fromCharCode(byte));

    // Base64 인코딩
    return btoa(binaryString);
  }

  public click_PayConfirm(event: any) {
    if (this.detlVo.outAmt + this.detlVo.payAmt > this.detlVo.rentlAmtTotal) {
      this.formUtil.toastrMessage('warning', '총 납부금액이 총 임대료보다 큽니다.', 'T_WARN');
      return;
    }
    console.log(this.detlVo);
    var credit = this.cmmCodeService.getParam("P_CARD_TERMINAL_USED");
    if (credit == 'Y' && this.detlVo.payMethCd == 'PAY002') {
      var ecurl = 'http://127.0.0.1:8090';
      var comm_string = "";
      comm_string += "D1" + "^";                // *전문구분[2]
      comm_string += "" + "^";                  // 현금영수증용도[2]
      comm_string += this.detlVo.outAmt + "^";  // *금액[9]
      comm_string += "00" + "^";                // *할부[2]
      comm_string += "" + "^";                  // (취소시) 원승인일자[6]
      comm_string += "" + "^";                  // (취소시) 원승인번호[12]
      comm_string += "" + "^";                  // 상품코드[2]
      comm_string += "" + "^";                  // 임시판매번호[10]
      comm_string += "" + "^";                  // 웹전송메세지[N]
      comm_string += "" + "^";                  // 키인허용[1]
      comm_string += "" + "^";                  // 멀티사업자 단말기D[N]
      comm_string += "30" + "^";                // 타임아웃[2]
      comm_string += "A" + "^";                 // 부가세
      comm_string += "" + "^";                  // 추가필드
      comm_string += "" + "^";                  // 수신핸들값
      comm_string += "" + "^";                  // 단말기구분
      comm_string += "" + "^";                  // 할인/적립구분
      comm_string += "" + "^";                  // 비밀번호
      comm_string += "" + "^";                  // 거래확장옵션
      comm_string += "" + "^";                  // (취소시) 거래고유번호
      comm_string += "";                        // 동글 Flag

      const timestampInSeconds = Math.floor(Date.now() / 1000);
      // console.log(encodeURI(comm_string));
      const self = this;
      const jsonpCallback = "jsonp" + timestampInSeconds;
      $.ajax({
        url: ecurl,
        // dataType: "jsonp",
        jsonp: "callback",
        jsonpCallback: jsonpCallback, // 직접 콜백 이름 지정
        data: { callback: "jsonp" + timestampInSeconds, "REQ": self.stringformat(encodeURI(comm_string)) },
        success: function (data) {
          // var results = [];
          // for (var property in data) {
          //   var value = data[property];
          //   if (value)
          //     results.push(property.toString() + ': ' + value);
          // }
          // console.log('{' + results.join(', ') + '}');
          // console.log(jsonpCallback);
          data = data.replace(jsonpCallback + "(", "");
          let result = data.slice(0, -1); // 마지막 문자 ')' 제거
          result = result.replace(/'/g, '"');
          const obj = JSON.parse(result);
          // console.log(obj);
          // console.log(data.SUC);
          if (obj.SUC == "00" && obj.RS04 == "0000") {
            self.formUtil.toastrMessage('info', '결제 성공', 'T_INFO');
            // this.conCardVo = JSON.parse(JSON.stringify(this.detlVo));
            self.conVo = JSON.parse(JSON.stringify(self.detlVo));
            Object.assign(self.conCardVo, self.conVo);
            self.conCardVo.dlvryDt = new Date(self.conCardVo.dlvryDt);
            self.conCardVo.rcptDt = new Date(self.conCardVo.dlvryDt);

            // self.conCardVo.rcptSeqCard = self.conCardVo.rcptSeq;
            self.conCardVo.rcptSeq = self.detlVo.rcptSeq;
            self.conCardVo.payAmt = obj.RQ07;
            self.conCardVo.reqTpFlag = "D1";
            self.conCardVo.payAmtCard = obj.RQ07;
            self.conCardVo.rspDate = obj.RS07;
            self.conCardVo.approvalNo = obj.RS09;
            self.conCardVo.txnId = obj.RS08;
            self.conCardVo.cardCmpy = obj.RS12;
            self.conCardVo.acqrCmpy = obj.RS14;
            self.conCardVo.reqInvce = "REQ=" + comm_string;
            self.conCardVo.rspInvce = result;
            delete self.conCardVo.cardTransSeq;
            var seed = obj.RS20;
            // TODO: 5만원 이상 서명데이터 호출시 hex 데이터가 아니라 변환 불가능
            // if (obj.RQ07 >= 50000) {
            //   $.ajax({
            //     url: ecurl,
            //     jsonp: "callback",
            //     jsonpCallback: jsonpCallback, // 직접 콜백 이름 지정
            //     data: { callback: "jsonp" + timestampInSeconds, "REQ": "SG&SEED=" + seed + "^" },
            //     success: function (data) {
            //       data = data.replace(jsonpCallback + "(", "");
            //       let result = data.slice(0, -1); // 마지막 문자 ')' 제거
            //       result = result.replace(/'/g, '"');
            //       const obj = JSON.parse(result);
            //       self.detlVo.userSign = "data:image/bmp;base64," + self.hexToBase64(obj.MSG.replace('$', '').replace(seed, ''));
            //       console.log(self.hexToBase64(obj.MSG.replace('$', '').replace(seed, '')));
            //       console.log(self.detlVo.userSign);

            //       // console.log(data);
            //       // if (data.SUC == "00") {
            //       //   self.formUtil.toastrMessage('info', '서명정보 가져오기 성공', 'T_INFO');
            //       // } else {
            //       //   self.formUtil.toastrMessage('warning', '서명정보 가져오기 실패', 'T_WARN');
            //       // }
            //     }
            //   });
            // }


            self.potRtmtReceService.cancelRcecPayCard(self.conCardVo).subscribe(res => {
              if (ObjectUtil.isNotEmpty(res.resultVo)) {
                self.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
                self.detlVo.payAmt = self.detlVo.payAmt + self.detlVo.outAmt;
                self.detlVo.outAmt = self.detlVo.rentlAmtTotal - self.detlVo.payAmt;
                if (self.credit == 'Y' && self.detlVo.payMethCd == 'PAY002' && (self.detlVo.payAmt < self.detlVo.rentlAmtTotal)) {
                  self.creditHTML = true;
                } else {
                  self.creditHTML = false;
                }
              } else {
                self.formUtil.toastrMessage('warning', 'msg.01424', 'T_WARN');
                self.codeDetlList = new wjcCore.CollectionView();
              }
            });
          } else {
            self.formUtil.toastrMessage('warning', getOltpMessageKr(obj.RS04), 'T_WARN');
          }
        }
      });
    } else {
      this.conVo = JSON.parse(JSON.stringify(this.detlVo));
      this.conVo.dlvryDt = new Date(this.conVo.dlvryDt);
      this.conVo.rcptDt = new Date(this.conVo.dlvryDt);
      this.conVo.payAmt = this.conVo.payAmt + this.conVo.outAmt;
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
  }


  public click_PayConfirmAll(event: any) {
    this.conCardVo = JSON.parse(JSON.stringify(this.detlVo));
    this.conCardVo.dlvryDt = new Date(this.conCardVo.dlvryDt);
    this.conCardVo.rcptDt = new Date(this.conCardVo.dlvryDt);
    this.potRtmtReceService.selectRecePayTotal(this.conCardVo).subscribe(res => {
      if (ObjectUtil.isNotEmpty(res.resultVo)) {
        this.bsModalRef.content.confirm = true;
        var credit = this.cmmCodeService.getParam("P_CARD_TERMINAL_USED");
        if (credit == 'Y' && this.detlVo.payMethCd == 'PAY002') {
          var ecurl = 'http://127.0.0.1:8090';
          var comm_string = "";
          comm_string += "D1" + "^";                // *전문구분[2]
          comm_string += "" + "^";                  // 현금영수증용도[2]
          comm_string += res.resultVo.rentlAmtTotal + "^";  // *금액[9]
          comm_string += "00" + "^";                // *할부[2]
          comm_string += "" + "^";                  // (취소시) 원승인일자[6]
          comm_string += "" + "^";                  // (취소시) 원승인번호[12]
          comm_string += "" + "^";                  // 상품코드[2]
          comm_string += "" + "^";                  // 임시판매번호[10]
          comm_string += "" + "^";                  // 웹전송메세지[N]
          comm_string += "" + "^";                  // 키인허용[1]
          comm_string += "" + "^";                  // 멀티사업자 단말기D[N]
          comm_string += "30" + "^";                // 타임아웃[2]
          comm_string += "A" + "^";                 // 부가세
          comm_string += "" + "^";                  // 추가필드
          comm_string += "" + "^";                  // 수신핸들값
          comm_string += "" + "^";                  // 단말기구분
          comm_string += "" + "^";                  // 할인/적립구분
          comm_string += "" + "^";                  // 비밀번호
          comm_string += "" + "^";                  // 거래확장옵션
          comm_string += "" + "^";                  // (취소시) 거래고유번호
          comm_string += "";                        // 동글 Flag

          const timestampInSeconds = Math.floor(Date.now() / 1000);
          // console.log(encodeURI(comm_string));
          const self = this;
          const jsonpCallback = "jsonp" + timestampInSeconds;
          $.ajax({
            url: ecurl,
            // dataType: "jsonp",
            jsonp: "callback",
            jsonpCallback: jsonpCallback, // 직접 콜백 이름 지정
            data: { callback: "jsonp" + timestampInSeconds, "REQ": self.stringformat(encodeURI(comm_string)) },
            success: function (data) {
              // var results = [];
              // for (var property in data) {
              //   var value = data[property];
              //   if (value)
              //     results.push(property.toString() + ': ' + value);
              // }
              // console.log('{' + results.join(', ') + '}');
              // console.log(jsonpCallback);
              data = data.replace(jsonpCallback + "(", "");
              let result = data.slice(0, -1); // 마지막 문자 ')' 제거
              // console.log(result);
              result = result.replace(/'/g, '"');
              const obj = JSON.parse(result);
              // console.log(obj);
              // console.log(data.SUC);
              if (obj.SUC == "00" && obj.RS04 == "0000") {
                self.formUtil.toastrMessage('info', '결제 성공', 'T_INFO');
                // this.conCardVo = JSON.parse(JSON.stringify(this.detlVo));
                self.conVo = JSON.parse(JSON.stringify(self.detlVo));
                Object.assign(self.conCardVo, self.conVo);
                self.conCardVo.dlvryDt = new Date(self.conCardVo.dlvryDt);
                self.conCardVo.rcptDt = new Date(self.conCardVo.dlvryDt);

                // self.conCardVo.rcptSeqCard = self.conCardVo.rcptSeq;
                self.conCardVo.rcptSeq = self.detlVo.rcptSeq;
                self.conCardVo.payAmt = obj.RQ07;
                self.conCardVo.reqTpFlag = "D1";
                self.conCardVo.payAmtCard = obj.RQ07;
                self.conCardVo.rspDate = obj.RS07;
                self.conCardVo.approvalNo = obj.RS09;
                self.conCardVo.txnId = obj.RS08;
                self.conCardVo.cardCmpy = obj.RS12;
                self.conCardVo.acqrCmpy = obj.RS14;
                self.conCardVo.reqInvce = "REQ=" + comm_string;
                self.conCardVo.rspInvce = result;
                delete self.conCardVo.cardTransSeq;

                self.potRtmtReceService.cancelRcecPayCardAll(self.conCardVo).subscribe(res => {
                  if (ObjectUtil.isNotEmpty(res.resultVo)) {
                    self.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
                    self.detlVo.payAmt = self.detlVo.payAmt + self.detlVo.outAmt;
                    self.detlVo.outAmt = self.detlVo.rentlAmtTotal - self.detlVo.payAmt;
                    if (self.credit == 'Y' && self.detlVo.payMethCd == 'PAY002' && (self.detlVo.payAmt < self.detlVo.rentlAmtTotal)) {
                      self.creditHTML = true;
                    } else {
                      self.creditHTML = false;
                    }
                  } else {
                    self.formUtil.toastrMessage('warning', 'msg.01424', 'T_WARN');
                    self.codeDetlList = new wjcCore.CollectionView();
                  }
                });
              } else {
                self.formUtil.toastrMessage('warning', getOltpMessageKr(obj.RS04), 'T_WARN');
              }
            }
          });
        } else {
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
      } else {
        this.formUtil.toastrMessage('warning', 'msg.01424', 'T_WARN');
        this.codeDetlList = new wjcCore.CollectionView();
        // this.paging.init();
      }
    });
  }

  public goprint_sign2() {
    // cleanAll();
    var ecurl = 'http://127.0.0.1:8090';
    var signseed = '0700081 404154457717160204154457';
    var s;
    s = "SG";
    $.ajax({
      url: ecurl,
      type: "GET", dataType: "jsonp", jsonp: "callback",
      data: {
        "REQ": this.stringformat(encodeURI(s)),
        "SEED": signseed
      }, success: function (data) {
        var results = [];
        for (var property in data) {
          var value = data[property];
          if (value)
            results.push(property.toString() + ': ' + value);
        }
        console.log('{' + results.join(', ') + '}');
      }
    });
  }



  public stringformat(text) {
    if (arguments.length <= 1) return text;

    for (var i = 0; i <= arguments.length - 2; i++) {
      text = text.replace(new RegExp("\\{" + i + "\\}", "gi"), arguments[i + 1]);
    }

    return text;
  }
}
