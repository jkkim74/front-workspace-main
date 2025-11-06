
import { Component, OnInit, ViewChild, ElementRef, OnDestroy, AfterViewInit, Injectable } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { BsModalService } from 'ngx-bootstrap/modal';

import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';

import { CmmCheckboxComponent, CmmCheckynComponent, CmmCodeService, CmmDetailCodeVo, CmmTextinputComponent, CmmWjFlexGridComponent, DateUtil, ObjectUtil, PipeUtil } from 'cmm-lib';
import { ArrayUtil } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { CmmPagingComponent } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { ComPtmtPartsMasterService } from 'projects/com-lib/src/lib/services/com-ptmt-parts-master.service';
import { PotRtmtReceVo } from '../../../rtmt/rece/model/pot-rtmt-rece-vo';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { HTMLIds } from 'projects/amr-client/src/app/sigcaptx/SigCaptX-Globals';
import { SigCapture } from 'projects/amr-client/src/app/sigcaptx/capture';
import { SessionControl } from 'projects/amr-client/src/app/sigcaptx/SigCaptX-SessionControl';
import { CheckVo } from 'projects/sample/model/check-vo';
import { VerifySig } from 'projects/amr-client/src/app/sigcaptx/verify';
import { PotRtmtReceService } from '../../../rtmt/rece/service/pot-rtmt-rece.service';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { replace } from 'lodash';
import { PotRtmtReceCardVo } from '../../../rtmt/rece/model/pot-rtmt-rece-card-vo';
import { getOltpMessageKr } from '../../../rtmt/card/rtmt-ar-mgr/oltp-response-codes';
import { PotPtmtRepaToursVo } from '../ptmt-repa-mgr-tours/model/pot-ptmt-repa-tours-vo';
import { PotPtmtRepaToursService } from '../ptmt-repa-mgr-tours/service/pot-ptmt-repa-tours.service';
import { DateVo } from 'projects/sample/model/date-vo';

@Injectable()
export class PtmtReprPayPopupResolveService {

  constructor(
    private comCodeService?: CmmCodeService,
  ) { }
  // RTM_0001 교육상태
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return Promise.all([
      this.comCodeService.setComCodeList('POT_0078, POT_0070, COM_0107, POT_0065, POT_0071')
    ]);
  }
}

@Component({
  selector: 'ptmt-repr-pay-popup',
  templateUrl: './ptmt-repr-pay-popup.component.html',
  styleUrls: ['./ptmt-repr-pay-popup.component.css']
})

export class PtmtReprPayPopupComponent implements OnInit, AfterViewInit, OnDestroy {
  public title = '';
  public scrnId = '';
  private formUtil: FormUtil;

  /** inputParameter */
  public inputParam: any;
  public uprComnCd: any;
  public uprCdVdval: any;

  public dataItem: any;

  /** outputParameter */
  public outputParam: any;

  /** Grid List */
  public codeDetlList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  /** VO, FROM */
  public searchForm!: FormGroup;
  public checkForm!: FormGroup;
  public searchVo: PotPtmtRepaToursVo = new PotPtmtRepaToursVo();
  public detlVo: PotPtmtRepaToursVo = new PotPtmtRepaToursVo();
  public conVo: PotPtmtRepaToursVo = new PotPtmtRepaToursVo();
  public checkVo: CheckVo = new CheckVo();

  public isPayAll = false;
  public isFirstChk = false;
  public siSgin = false;
  public ispayCan = false;
  public depoAmtBefore = 0;

  @ViewChild('flexGrid') private flexGrid!: CmmWjFlexGridComponent;
  @ViewChild('paging') private paging!: CmmPagingComponent;
  @ViewChild('textinputUserNm') public textinputUserNm?: CmmTextinputComponent;
  @ViewChild('checkyn') public checkyn?: CmmCheckynComponent;

  constructor(
    public toastr: ToastrService,
    public localeService: CmmLocaleService,
    public modalService: BsModalService,
    private cmmCodeService: CmmCodeService,
    public potPtmtRepaToursService: PotPtmtRepaToursService,
    public bsModalRef: BsModalRef,
    public elRef: ElementRef,
    public http: HttpClient,
  ) {
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.title = '결제';
    this.scrnId = this.elRef.nativeElement.tagName.toUpperCase();
    this.searchForm = this.formUtil.getFormGroup(this.searchVo);
    this.checkForm = this.formUtil.getFormGroup(this.checkVo, this.checkVo.inputValid);
    if (this.dataItem.depoAmt == "") {
      this.dataItem.depoAmt = 0;
    }
    this.detlVo = this.dataItem;
    this.detlVo.payMethCd = "PAY002";
    this.detlVo.outAmt = this.detlVo.unfreeAmt - this.detlVo.depoAmt;

    if (this.detlVo.depoYmd == '') {
      this.detlVo.depoYmd = DateUtil.getToday();
    }

    if (!this.detlVo.depoNm) {
      this.detlVo.depoNm = this.detlVo.userNm;
    }
    console.log(this.detlVo);
  }

  ngAfterViewInit(): void {

    const codeVo = new CmmDetailCodeVo();
    codeVo.comnCd = 'POT_0065';
    this.cmmCodeService.selectCodeList(codeVo).subscribe(res => {
      // console.log(res);
      res.resultList.forEach(element => {
        if (element.cdVdval === this.detlVo.discCode) {
          this.detlVo.discCode = String(100 - (Number(element.userDefnVdval1) * 100));
        }

      });
    });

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
   * PagingInfo Change Event
   */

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
    if (this.detlVo.outAmt + this.detlVo.depoAmt > this.detlVo.paidAmt) {
      this.formUtil.toastrMessage('warning', '총 납부금액이 총 임대료보다 큽니다.', 'T_WARN');
      return;
    }
    console.log(this.detlVo);
    this.conVo = JSON.parse(JSON.stringify(this.detlVo));
    this.conVo.depoAmt = this.conVo.depoAmt + this.conVo.outAmt;
    this.potPtmtRepaToursService.reprPay(this.conVo).subscribe(res => {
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



  public click_payCalcelPopup(event: any) {
    this.conVo = new PotPtmtRepaToursVo;
    this.conVo.reprRcptId = this.detlVo.reprRcptId;
    this.formUtil.confirmMessage(
      (confirmResult) => {
        if (confirmResult) {
          this.potPtmtRepaToursService
            .reprPayCancel(this.conVo)
            .subscribe((res) => {
              if (ObjectUtil.isNotEmpty(res.resultVo)) {
                this.formUtil.toastrMessage("info", "msg.00085", "T_INFO");
              } else {
                this.formUtil.toastrMessage("warning", "msg.01424", "T_WARN");
              }
              this.bsModalRef.content.confirm = true;
              this.bsModalRef.content.outputParam = this.detlVo;
              this.bsModalRef.hide();
            });
        }
      },
      "msg.03608",
      "T_WARN"
    );
  }

}
