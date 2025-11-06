import { Component, OnInit, ViewChild, ElementRef, OnDestroy, AfterViewInit, Injectable } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { BsModalService } from 'ngx-bootstrap/modal';

import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';

import { CmmCheckboxComponent, CmmCheckynComponent, CmmCodeService, CmmDetailCodeVo, CmmTextinputComponent, CmmWjFlexGridComponent, ObjectUtil, PipeUtil } from 'cmm-lib';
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

@Injectable()
export class RtmtWorkInPopupResolveService {

  constructor(
    private comCodeService?: CmmCodeService
  ) { }
  // RTM_0001 교육상태
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return Promise.all([
      this.comCodeService.setComCodeList('POT_0078, POT_0070, COM_0107, POT_0065, COM_0090')
    ]);
  }
}

@Component({
  selector: 'rtmt-work-in-popup',
  templateUrl: './rtmt-work-in-popup.component.html',
  styleUrls: ['./rtmt-work-in-popup.component.css']
})

export class RtmtWorkInPopupComponent implements OnInit, AfterViewInit, OnDestroy {
  public title = '';
  public scrnId = '';
  private formUtil: FormUtil;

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
  public searchVo: PotRtmtWorkVo = new PotRtmtWorkVo();
  public detlVo: PotRtmtWorkVo = new PotRtmtWorkVo();
  public conVo: PotRtmtWorkVo = new PotRtmtWorkVo();
  public checkVo: CheckVo = new CheckVo();

  public isFirstChk = false;
  public siSgin = false;
  public payAmtBefore = 0;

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
    public bsModalRef: BsModalRef,
    public elRef: ElementRef
  ) {
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.title = 'B_RECE_OUT';
    this.scrnId = this.elRef.nativeElement.tagName.toUpperCase();
    this.searchForm = this.formUtil.getFormGroup(this.searchVo);
    this.checkForm = this.formUtil.getFormGroup(this.checkVo, this.checkVo.inputValid);
    if(this.dataItem.payAmt == ""){
      this.dataItem.payAmt = 0;
    }
    this.detlVo = this.dataItem;
    if (this.detlVo.amdNm == '농기계용사다리') {
      this.detlVo.rentlAmtTotal = this.detlVo.rentlAmt;
    } else {
      this.detlVo.rentlAmtTotal = this.detlVo.rentlAmt * this.detlVo.rentlPerd;
    }
    // this.detlVo.basicRentlAmtDis = this.detlVo.rentlAmt / this.detlVo.rentlPerd;
    this.payAmtBefore = this.detlVo.payAmt;
    this.detlVo.dlvryDt = PipeUtil.timestamp(this.detlVo.dlvryDt);
    this.checkVo = new CheckVo();
    this.checkVo.checkyn1 = 'Y';
    const newDate = new Date()
    this.detlVo.storDt = PipeUtil.timestamp(newDate);
  }

  ngAfterViewInit(): void {

    const codeVo = new CmmDetailCodeVo();
    codeVo.comnCd = 'POT_0065';
    this.cmmCodeService.selectCodeList(codeVo).subscribe(res => {
      console.log(res);
      res.resultList.forEach(element => {
        if (element.cdVdval === this.detlVo.discCode) {
          this.detlVo.discCode = String(100 - (Number(element.userDefnVdval1) * 100));
        }
        
      });
    });
    if (this.detlVo.dlayRsnCd == "") {
      this.detlVo.dlayRsnCd = "SD0000";
    }

    // setTimeout(() => {
    // }, 50);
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


  public click_ConfirmAll(event: any) {
    const name = '#tm_detlForm_storDt';
    const dt_name = '#dt_detlForm_storDt';
    const name2 = '#tm_detlForm_dlvryDt';
    const dt_name2 = '#dt_detlForm_dlvryDt';
    console.log($(dt_name).val());
    console.log($(name).val());

    // 서명 여부 확인
    // TODO: 서명제외
    // if (SigCapture.sigObj != undefined || this.siSgin == true) {
    this.detlVo.storDt = $(dt_name).val() + ' ' + $(name).val();
    this.detlVo.dlvryDt = $(dt_name2).val() + ' ' + $(name2).val();
    this.conVo = JSON.parse(JSON.stringify(this.detlVo));
    this.conVo.storDt = new Date(this.conVo.storDt);
    this.conVo.dlvryDt = new Date(this.conVo.dlvryDt);
    this.conVo.rcptDt = new Date(this.conVo.dlvryDt);
    this.potRtmtWorkService.cancelWorkInAll(this.conVo).subscribe(res => {
      if (ObjectUtil.isNotEmpty(res.resultVo)) {
        this.bsModalRef.content.confirm = true;
        this.bsModalRef.content.outputParam = this.detlVo;
        this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
        console.log('confirm');
        this.bsModalRef.hide();
      } else {
        this.formUtil.toastrMessage('warning', 'msg.01424', 'T_WARN');
        this.codeDetlList = new wjcCore.CollectionView();
        // this.paging.init();
      }
    });
  }

  /**
   * Parent Component로 보낼 값을 세팅한 후 모달창을 닫는다.
   */
  public click_Confirm(event: any) {
    // console.log(this.checkyn.changed);

    const name = '#tm_detlForm_storDt';
    const dt_name = '#dt_detlForm_storDt';
    const name2 = '#tm_detlForm_dlvryDt';
    const dt_name2 = '#dt_detlForm_dlvryDt';
    console.log($(dt_name).val());
    console.log($(name).val());

    // 서명 여부 확인
    // TODO: 서명제외
    // if (SigCapture.sigObj != undefined || this.siSgin == true) {
    this.detlVo.storDt = $(dt_name).val() + ' ' + $(name).val();
    this.detlVo.dlvryDt = $(dt_name2).val() + ' ' + $(name2).val();
    this.conVo = JSON.parse(JSON.stringify(this.detlVo));
    this.conVo.storDt = new Date(this.conVo.storDt);
    this.conVo.dlvryDt = new Date(this.conVo.dlvryDt);
    this.conVo.rcptDt = new Date(this.conVo.dlvryDt);
    this.potRtmtWorkService.cancelWorkIn(this.conVo).subscribe(res => {
      if (ObjectUtil.isNotEmpty(res.resultVo)) {
        this.bsModalRef.content.confirm = true;
        this.bsModalRef.content.outputParam = this.detlVo;
        this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
        console.log('confirm');
        this.bsModalRef.hide();
      } else {
        this.formUtil.toastrMessage('warning', 'msg.01424', 'T_WARN');
        this.codeDetlList = new wjcCore.CollectionView();
        // this.paging.init();
      }
    });

    // if (this.detlVo.rentlAmtTotal > this.detlVo.payAmt) {
    //   this.formUtil.confirmMessage((confirmResult) => {
    //     if (confirmResult) {
    //       this.potRtmtWorkService.cancelWorkIn(this.conVo).subscribe(res => {
    //         if (ObjectUtil.isNotEmpty(res.resultVo)) {
    //           this.bsModalRef.content.confirm = true;
    //           this.bsModalRef.content.outputParam = this.detlVo;
    //           this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
    //           console.log('confirm');
    //           this.bsModalRef.hide();
    //         } else {
    //           this.formUtil.toastrMessage('warning', 'msg.01424', 'T_WARN');
    //           this.codeDetlList = new wjcCore.CollectionView();
    //           // this.paging.init();
    //         }
    //       });
    //     }
    //   }, 'msg.03606', 'T_WARN');
    // } else if (this.detlVo.payAmt > this.detlVo.rentlAmtTotal) {
    //     this.detlVo.payAmt = this.payAmtBefore;
    //     this.formUtil.modalMessage('warning', 'msg.03613', 'T_WARN');
    // } else {
    //   this.potRtmtWorkService.cancelWorkIn(this.conVo).subscribe(res => {
    //     if (ObjectUtil.isNotEmpty(res.resultVo)) {
    //       this.bsModalRef.content.confirm = true;
    //       this.bsModalRef.content.outputParam = this.detlVo;
    //       this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
    //       console.log('confirm');
    //       this.bsModalRef.hide();
    //     } else {
    //       this.formUtil.toastrMessage('warning', 'msg.01424', 'T_WARN');
    //       this.codeDetlList = new wjcCore.CollectionView();
    //       // this.paging.init();
    //     }
    //   });
    // }
    // } else {
    //   this.formUtil.modalMessage('warning', 'msg.03528', 'T_WARN');
    // }
      // this.bsModalRef.content.confirm = true;
      // this.bsModalRef.content.outputParam = this.detlVo;
      // this.bsModalRef.hide();
  }
}
