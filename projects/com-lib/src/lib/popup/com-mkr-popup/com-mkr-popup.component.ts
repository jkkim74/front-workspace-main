import { Component, OnInit, ViewChild, ElementRef, OnDestroy, AfterViewInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { BsModalService } from 'ngx-bootstrap/modal';

import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';

import { CmmWjFlexGridComponent, ObjectUtil } from 'cmm-lib';
import { ArrayUtil } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { CmmPagingComponent } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { ComPopupService } from '../../services/com-popup.service';
import { ComPtmtPartsMasterService } from '../../services/com-ptmt-parts-master.service';
import { ComRtmtMkrService } from '../../services/com-rtmt-mkr.service';
import { COmRtmtMkrVo } from '../../model/com-rtmt-mkr-vo';

/**
 *
 * !==공통코드상세 팝업==!
 *
 * Hwang yong ha
 */
@Component({
  selector: 'com-mkr-popup',
  templateUrl: './com-mkr-popup.component.html',
  styleUrls: ['./com-mkr-popup.component.css']
})

export class ComMkrPopupComponent implements OnInit, AfterViewInit, OnDestroy {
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
  public searchVo: COmRtmtMkrVo = new COmRtmtMkrVo();

  public isFirstChk = false;

  @ViewChild('flexGrid') private flexGrid!: CmmWjFlexGridComponent;
  @ViewChild('paging') private paging!: CmmPagingComponent;

  constructor(
    public toastr: ToastrService,
    public localeService: CmmLocaleService,
    public modalService: BsModalService,
    public comPopupService: ComPtmtPartsMasterService,
    private comRtmtMkrService: ComRtmtMkrService,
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
      { header: 'L_MKR_CD', binding: 'mkrId', width: 100, align: 'center' ,format: 'd4' },
      { header: 'L_MKR_NM', binding: 'mkrNm', width: '3*', align: 'left' },
      { header: 'L_BUP_CEO', binding: 'reptNm', width: '*', align: 'left' },
      { header: 'L_BUP_NUM', binding: 'bizRegNo', width: '*', align: 'center' },
      { header: 'L_BUP_PNUM', binding: 'reptPhNo', width: '*', align: 'center' },
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
  }

  /**
   * Search Form Initialize : 조회영역 초기화
   */
  public click_Reset() {
    this.searchVo = new COmRtmtMkrVo();
    this.codeDetlList = new wjcCore.CollectionView<any>([]);
    this.paging.init();
    this.potRtmtMkrService_selectMgrList(0);
  }

  /**
   * Search Form Send : 목록 조회
   */
  public click_Search() {
    this.potRtmtMkrService_selectMgrList(0);
  }

  /**
   * Search Form Send : 목록 조회
   */
  public potRtmtMkrService_selectMgrList(pageIndex: number) {
    this.searchVo.pageIndex = pageIndex;
    this.comRtmtMkrService.selectMkrList(this.searchVo).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        this.codeDetlList = new wjcCore.CollectionView(res.resultList);
        this.paging.pagingInfo.totalRecordCount = res.resultList.length;
      } else {
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.codeDetlList = new wjcCore.CollectionView<any>([]);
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
      this.potRtmtMkrService_selectMgrList(this.searchVo.pageIndex);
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
      this.outputParam = this.codeDetlList.currentItem as COmRtmtMkrVo;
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
    if (ObjectUtil.isNotEmpty(this.outputParam)) {
      this.bsModalRef.content.confirm = true;
      this.bsModalRef.content.outputParam = this.outputParam;
      this.bsModalRef.hide();
    }
  }
}
