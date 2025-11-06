import { Component, OnInit, ViewChild, ElementRef, OnDestroy, AfterViewInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { BsModalService } from 'ngx-bootstrap/modal';

import * as wjcCore from '@grapecity/wijmo';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';

import { CmmCodeService, ItemInf, ObjectUtil, WijmoUtil } from 'cmm-lib';
import { ArrayUtil } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { CmmPagingComponent } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { ComPtmtMchnMasterVo } from '../../model/com-ptmt-mchn-master-vo';
import { ComPtmtMchnMasterService } from '../../services/com-ptmt-mchn-master.service';

/**
 *
 * !==공통코드상세 팝업==!
 *
 * Hwang yong ha
 */
@Component({
  selector: 'com-mchn-master-popup',
  templateUrl: './com-mchn-master-popup.component.html',
  styleUrls: ['./com-mchn-master-popup.component.css']
})

export class ComMchnMasterPopupComponent implements OnInit, AfterViewInit, OnDestroy {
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
  public rentlOffCd: any;

  /** Grid List */
  public codeDetlList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  /** VO, FROM */
  public searchForm!: FormGroup;
  public searchVo: ComPtmtMchnMasterVo = new ComPtmtMchnMasterVo();

  public isFirstChk = false;
  public tinTpCdList: Array<ItemInf> = new Array<ItemInf>();

  @ViewChild('paging') private paging!: CmmPagingComponent;

  constructor(
    public toastr: ToastrService,
    public localeService: CmmLocaleService,
    public modalService: BsModalService,
    public comPopupService: ComPtmtMchnMasterService,
    public cmmCodeService: CmmCodeService,
    public bsModalRef: BsModalRef,
    public elRef: ElementRef
  ) {
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.scrnId = this.elRef.nativeElement.tagName.toUpperCase();
    this.searchForm = this.formUtil.getFormGroup(this.searchVo);
    this.cmmCodeService.setCode('POT_0070, COM_0016, COM_0101').subscribe(data => this.tinTpCdList = data);
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      // this.click_Reset(); // 검색조건 초기화
      this.searchVo.rentlTpCd = 'RTM001';
      this.searchVo.mchnDtlNm = this.dataItem;
      this.searchVo.rentlOffCd = this.rentlOffCd;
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
      { header: 'L_PCMG_NO', binding: 'mchnId', width: 80, align: 'center' },
      { header: 'L_MCHN_CD', binding: 'mchnCd', width: '*', align: 'center' },
      { header: 'L_MCHN_NM', binding: 'amdNm', width: '*', align: 'left' },
      { header: 'L_MCHN_JOB', binding: 'workNm', width: '*', align: 'left' },
      { header: 'L_FRM', binding: 'formNm', width: '*', align: 'left' },
      { header: 'L_STSZ', binding: 'amdType', width: '*', align: 'left' },
      { header: 'L_MCHN_GRP', binding: 'mchnGrpNm', width: '*', align: 'left' },
      { header: 'L_MCHN_DTL', binding: 'mchnDtlNm', width: '2*', align: 'left' },
      { header: 'L_RTL_OFFC', binding: 'rentlOffCd', width: '*', align: 'center', dataMap: WijmoUtil.buildDataMap('POT_0070') },
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
  }

  /**
   * Search Form Initialize : 조회영역 초기화
   */
  public click_Reset() {
    this.searchVo.amdNm = '';
    this.searchVo.workNm = '';
    this.searchVo.mchnGrpNm = '';
    this.searchVo.mchnDtlNm = '';
    this.codeDetlList = new wjcCore.CollectionView<any>([]);
    this.paging.init();
    this.comPopupService_selectCodeDetlPopList(0);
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

    this.comPopupService.selectMachineMasterList(this.searchVo).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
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
    this.outputParam = this.codeDetlList.currentItem as ComPtmtMchnMasterVo;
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
