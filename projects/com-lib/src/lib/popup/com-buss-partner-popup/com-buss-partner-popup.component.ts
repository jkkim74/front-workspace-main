import { Component, OnInit, ViewChild, ElementRef, OnDestroy, AfterViewInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { BsModalService } from 'ngx-bootstrap/modal';

import * as wjcCore from '@grapecity/wijmo';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';

import { ObjectUtil, PipeUtil } from 'cmm-lib';
import { ArrayUtil } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { CmmPagingComponent } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { ComPrtmtBupaService } from '../../services/com-prtmt-bupa.service';
import { ComPrtmtBupaVo } from '../../model/com-prtmt-bupa-vo';

/**
 *
 * !==공통코드상세 팝업==!
 *
 * Hwang yong ha
 */
@Component({
  selector: 'com-buss-partner-popup',
  templateUrl: './com-buss-partner-popup.component.html',
  styleUrls: ['./com-buss-partner-popup.component.css']
})

export class ComBussPartnerPopupComponent implements OnInit, AfterViewInit, OnDestroy {
  public title = '';
  public scrnId = '';
  private formUtil: FormUtil;

  /** inputParameter */
  public inputParam: any;
  public uprComnCd: any;
  public uprCdVdval: any;
  /** outputParameter */
  public outputParam: any;
  public dataItem: any;

  /** Grid List */
  public codeDetlList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  /** VO, FROM */
  public searchForm!: FormGroup;
  public searchVo: ComPrtmtBupaVo = new ComPrtmtBupaVo();

  public isFirstChk = false;

  @ViewChild('paging') private paging!: CmmPagingComponent;

  constructor(
    public toastr: ToastrService,
    public localeService: CmmLocaleService,
    public modalService: BsModalService,
    public comPopupService: ComPrtmtBupaService,
    public bsModalRef: BsModalRef,
    public elRef: ElementRef
  ) {
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.scrnId = this.elRef.nativeElement.tagName.toUpperCase();
    this.searchForm = this.formUtil.getFormGroup(this.searchVo);
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      // this.click_Reset(); // 검색조건 초기화
      this.searchVo.agncyNm = this.dataItem;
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
      { header: 'L_BUP_VDCD', binding: 'agncyId', width: 50, align: 'center' },
      { header: 'L_BUP_NAME', binding: 'agncyNm', width: '*', align: 'center' },
      { header: 'L_BUP_CEO', binding: 'reptNm', width: '*', align: 'center' },
      { header: 'L_BUP_NUM', binding: 'bizRegNo', width: '*', align: 'center' },
      { header: 'L_BUP_ESTB', binding: 'roadNoAddr', width: '1.5*', align: 'center' },
      { header: 'L_BUP_PNUM', binding: 'reptPhNo', width: '*', align: 'center' },
      { header: 'L_BUP_FNUM', binding: 'faxNo', width: '*', align: 'center' },
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
  }

  /**
   * Search Form Initialize : 조회영역 초기화
   */
  public click_Reset() {
    this.searchVo.agncyNm = '';
    this.codeDetlList = new wjcCore.CollectionView<any>([]);
    this.paging.init();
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
    this.searchVo.delYn = 'N';
    this.comPopupService.selectTrngList(this.searchVo).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        for (let index = 0; index < res.resultList.length; index++) {
          const element = res.resultList[index];
          element.reptPhNo = atob(element.reptPhNo);
          element.chrgrPhNo = atob(element.chrgrPhNo);
          element.faxNo = atob(element.faxNo);

          element.reptPhNo = PipeUtil.phone(element.reptPhNo, 'normal');
          element.chrgrPhNo = PipeUtil.phone(element.chrgrPhNo, 'normal');
          element.faxNo = PipeUtil.phone(element.faxNo, 'normal');
          element.bizRegNo = PipeUtil.BusinessNumber(element.bizRegNo);
        }
        this.codeDetlList = new wjcCore.CollectionView(res.resultList); // 조회결과 Grid세팅
        this.paging.pagingInfo.totalRecordCount = res.resultList.length;
        this.bsModalRef.content.outputParam = res.resultList[0];

        // 타이틀은 한번만 지정 한다.
        if (this.isFirstChk === false) {
          this.title = res.resultList[0].comnCdNm;
          this.isFirstChk = true;
        }
      } else {
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.codeDetlList = new wjcCore.CollectionView();
        this.paging.init();
      }
    });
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
    this.outputParam = this.codeDetlList.currentItem as ComPrtmtBupaVo;
    this.click_Confirm(event);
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
    if (ObjectUtil.isNotEmpty(this.outputParam)) {
      this.bsModalRef.content.confirm = true;
      this.bsModalRef.content.outputParam = this.outputParam;
      this.bsModalRef.hide();
    }
  }
}
