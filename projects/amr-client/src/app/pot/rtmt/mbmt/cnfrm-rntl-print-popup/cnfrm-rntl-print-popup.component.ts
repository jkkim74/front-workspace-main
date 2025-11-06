import { BsModalRef } from 'ngx-bootstrap/modal';
import { BsModalService } from 'ngx-bootstrap/modal';
import { Component, OnInit, ViewChild, ElementRef, OnDestroy, AfterViewInit, Injectable, Pipe } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';

import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import { KeyAction } from '@grapecity/wijmo.grid';

import { ArrayUtil, CmmDetailCodeVo, CmmPagingComponent, DateUtil, LocaleConstants, PipeUtil, WijmoUtil } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
// import { ComCoVo } from '../../model/com-co-vo';
import { FormUtil } from 'cmm-lib';
import { ItemInf } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { PageHeaderVo } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { ComPopupService } from 'com-lib';
import { PotMbmtMemberVo } from '../model/pot-mbmt-member-vo';
import { CmmFileSingleUploadComponent } from 'cmm-lib';
import { FileItem, FileUploader, FileUploaderOptions } from 'ng2-file-upload';
import { CookieService } from 'ngx-cookie-service';
import { PotRtmtReceComListVo } from '../../rece/model/pot-rtmt-rece-com-list-vo';
import { PotRtmtReceComService } from '../../rece/service/pot-rtmt-rececom.service';
import { ComPrintService } from '../../../com/service/com-print.service';
import { lastValueFrom } from 'rxjs';
import { CmmLoginService } from 'projects/amr-client/src/app/cmm/services/cmm-login.service';

@Injectable()
export class cnfrmRntlPrintPopupResolveService {
  constructor(
    private cmmCodeService: CmmCodeService
  ) { }

  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return Promise.all([
      this.cmmCodeService.setComCodeList('COM_0027, POT_0065, COM_0082, COM_0016')
    ]);
  }
}
@Component({
  selector: 'cnfrm-rntl-print-popup',
  templateUrl: './cnfrm-rntl-print-popup.component.html',
  styleUrls: ['./cnfrm-rntl-print-popup.component.css']
})
export class cnfrmRntlPrintPopupComponent implements OnInit, AfterViewInit, OnDestroy {
  public title = '임대사실확인서';
  public scrnId = '';
  private formUtil: FormUtil;

  /** inputParameter */
  public userNo: any;
  /** outputParameter */
  public outputParam: any;

  public value: any;
  public valueNm: any;

  /** Grid List */
  public gridList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  /** VO, FROM */
  public searchForm!: FormGroup;
  public searchVo: PotRtmtReceComListVo = new PotRtmtReceComListVo();
  public searchRange: Array<string>;
  // public searchVo: ComCoVo = new ComCoVo();

  /** select, checkbox */
  public tinTpCdList: Array<ItemInf> = new Array<ItemInf>();


  constructor(
    public toastr: ToastrService,
    public localeService: CmmLocaleService,
    public modalService: BsModalService,
    public cmmCodeService: CmmCodeService,
    public comPopupService: ComPopupService,
    public bsModalRef: BsModalRef,
    public elRef: ElementRef,
    public cookieService: CookieService,
    public comPrintService: ComPrintService,
    public potRtmtReceComService: PotRtmtReceComService,
    public cmmLoginService: CmmLoginService,
  ) {
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.scrnId = this.elRef.nativeElement.tagName.toUpperCase();
    this.searchForm = this.formUtil.getFormGroup(this.searchVo);
  }

  ngAfterViewInit(): void {
    this.click_Reset();
  }

  ngOnDestroy() {
    if (this.bsModalRef.content) {
      this.bsModalRef.content.closePopup = this.scrnId;
    }
  }

  public event_changedRange(value: Array<string>) {
    this.searchVo.searchKeywordFrom = value[0];
    this.searchVo.searchKeywordTo = value[1];
  }

  /**
   * Search Form Initialize : 조회영역 초기화
   */
  public click_Reset() {
    this.searchVo.searchKeywordFrom = DateUtil.getToday(-30);
    this.searchVo.searchKeywordTo = DateUtil.getToday(+30);
    this.searchRange = [this.searchVo.searchKeywordFrom, this.searchVo.searchKeywordTo];
  }

  /**
   * Search Form Send : 목록 조회
   */
  public click_Search() {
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
    this.bsModalRef.content.confirm = true;
    this.searchVo.ycgMbrNo = this.userNo;
    this.searchVo.odrStsCd = "ODR003,ODR004,ODR006";
    let rentlAmtTotalAll = 0;
    let rentlPerdTotal = 0;
    let wkLoadAll: number = 0;
    this.potRtmtReceComService.selectRcecComList(this.searchVo).subscribe(async res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        let conVo = JSON.parse(JSON.stringify(res.resultList));
        conVo.forEach(element => {
          if (element.wkLoadUnitCd == 'RLU001') {
            element.wkLoad = element.wkLoad * 0.0001;
          } else if (element.wkLoadUnitCd == 'RLU002') {
            element.wkLoad = element.wkLoad * 0.00033058
          } else if (element.wkLoadUnitCd == 'RLU003') {
            element.wkLoad = element.wkLoad
          }
          console.log("wkLoadAll",wkLoadAll);
          wkLoadAll += parseFloat(element.wkLoad);
          console.log("wkLoadAll",wkLoadAll);
          element.wkLoad = Math.round(element.wkLoad * 10000) / 10000;
          rentlAmtTotalAll += element.rentlAmt * element.rentlPerd;
          rentlPerdTotal += element.rentlPerd;
          wkLoadAll = Math.round(wkLoadAll * 10000) / 10000;
          element.rentlPerd = PipeUtil.number(element.rentlPerd);
          element.rentlAmtBasic = PipeUtil.number(element.rentlAmt * element.rentlPerd);
          element.mobileNumber = this.mobileFormatter(element);
          element.phoneNumber = this.phoneFormatter(element);
        });
        conVo[0].rentlAmtTotalAll = PipeUtil.number(rentlAmtTotalAll);
        conVo[0].rentlPerdTotal = PipeUtil.number(rentlPerdTotal);
        conVo[0].wkLoadAll = wkLoadAll;
        const codeVo = new CmmDetailCodeVo();
        codeVo.comnCd = 'POT_0070';
        const fi = await lastValueFrom(this.cmmCodeService.selectCodeList(codeVo));
        fi.resultList.forEach(element => {
          if (element.cdVdval === this.cmmLoginService.loginVo.rentlOffCd) {
            conVo[0].rentlOffCdjuso = element.userDefnVdval2;
            conVo[0].rentlOffCdNm = element.userDefnVdval3;
          }
        });
        this.comPrintService.CnfrmRntlPrint(conVo);
      }
      else {
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
      }
    });

    this.bsModalRef.hide();
  }

  private mobileFormatter(outputParam: any): string {
    var formatValue = '';

    formatValue = outputParam.celPhFst + '-' + outputParam.celPhMdl + '-' + outputParam.celPhLst;
    if (formatValue === '--') formatValue = '';
    return formatValue;
  }

  private phoneFormatter(outputParam: any): string {
    var formatValue = '';

    formatValue = outputParam.phNoFst + '-' + outputParam.phNoMdl + '-' + outputParam.phNoLst;
    if (formatValue === '--') formatValue = '';
    return formatValue;
  }
}
