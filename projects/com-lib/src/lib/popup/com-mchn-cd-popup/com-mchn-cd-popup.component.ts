import { Component, OnInit, ViewChild, ElementRef, OnDestroy, AfterViewInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { BsModalService } from 'ngx-bootstrap/modal';

import * as wjcCore from '@grapecity/wijmo';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';

import { ObjectUtil } from 'cmm-lib';
import { ArrayUtil } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { CmmPagingComponent } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { PotPtmtMchnCdVo } from '../../model/com-ptmt-mchn-cd-vo';
import { PotPtmtMchnCdService } from '../../services/com-ptmt-mchn-cd.service';

/**
 *
 * !==공통코드상세 팝업==!
 *
 * Hwang yong ha
 */
@Component({
  selector: 'com-mchn-cd-popup',
  templateUrl: './com-mchn-cd-popup.component.html',
  styleUrls: ['./com-mchn-cd-popup.component.css']
})

export class ComMchnCdPopupComponent implements OnInit, AfterViewInit, OnDestroy {
  public title = '';
  public scrnId = '';
  private formUtil: FormUtil;

  /** inputParameter */
  public inputParam: any;
  public uprComnCd: any;
  public uprCdVdval: any;
  /** outputParameter */
  public outputParam: any;

  /** Grid List */
  public codeDetlList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  /** VO, FROM */
  public searchForm!: FormGroup;
  public searchVo: PotPtmtMchnCdVo = new PotPtmtMchnCdVo();

  public isFirstChk = false;

  @ViewChild('paging') private paging!: CmmPagingComponent;

  constructor(
    public toastr: ToastrService,
    public localeService: CmmLocaleService,
    public modalService: BsModalService,
    public comPopupService: PotPtmtMchnCdService,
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
      this.click_Reset(); // 검색조건 초기화
      // this.click_Search(); // 화면 시작시 조회 한다.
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
    // var s = 'trnStrYmd'.concat('trnEndYmd');
    const gridLayout = [
      { header: 'L_MCHN_CD', binding: 'amdNo', width: '*', align: 'center' },
      { header: 'L_MCHN_NM', binding: 'amdNm', width: '*', align: 'left' },
      // { header: 'L_MCHN_NM_CD', binding: 'amdCd', width: '*', align: 'center' },
      { header: 'L_MCHN_JOB', binding: 'workNm', width: '*', align: 'left' },
      // { header: 'L_MCHN_JOB_CD', binding: 'workCd', width: '*', align: 'center' },
      { header: 'L_FRM', binding: 'formNm', width: '*', align: 'left' },
      // { header: 'L_FRM_CD', binding: 'formCd', width: '*', align: 'center' },
      { header: 'L_STSZ', binding: 'amdType', width: '*', align: 'left' },
      { header: 'L_MKR_NM', binding: 'companyNm', width: '*', align: 'left' },
      // { header: 'L_MKR_CD', binding: 'companyCd', width: '*', align: 'center' },
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
    // this.comPopupService_selectCodeDetlPopList(0);
  }

  /**
   * Search Form Initialize : 조회영역 초기화
   */
  public click_Reset() {
    this.searchVo.amdNm = '';
    this.searchVo.workNm = '';
    this.searchVo.formNm = '';
    this.searchVo.amdType = '';
    this.codeDetlList = new wjcCore.CollectionView<any>([]);
    this.paging.init();
    // this.comPopupService_selectCodeDetlPopList(0);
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

    this.comPopupService.selectTrngList(this.searchVo).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        this.codeDetlList = new wjcCore.CollectionView(res.resultList); // 조회결과 Grid세팅
        // this.paging.pagingInfo = res.paginationInfo; // 페이징정보 세팅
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
    this.outputParam = this.codeDetlList.currentItem as PotPtmtMchnCdVo;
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
