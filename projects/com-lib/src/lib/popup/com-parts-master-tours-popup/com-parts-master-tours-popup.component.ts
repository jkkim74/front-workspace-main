import { Component, OnInit, ViewChild, ElementRef, OnDestroy, AfterViewInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { BsModalService } from 'ngx-bootstrap/modal';

import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';

import { CmmWjFlexGridComponent, ObjectUtil, PipeUtil } from 'cmm-lib';
import { ArrayUtil } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { CmmPagingComponent } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { ComPopupService } from '../../services/com-popup.service';
import { ComPtmtPartsMasterToursService } from '../../services/com-ptmt-parts-master-tours.service';
import { ComPtmtPartsMasterVo } from '../../model/com-ptmt-part-master-vo';
import { ActivatedRoute, Router } from '@angular/router';

/**
 *
 * !==공통코드상세 팝업==!
 *
 * Hwang yong ha
 */
@Component({
  selector: 'com-parts-master-tours-popup',
  templateUrl: './com-parts-master-tours-popup.component.html',
  styleUrls: ['./com-parts-master-tours-popup.component.css']
})

export class ComPartsMasterToursPopupComponent implements OnInit, AfterViewInit, OnDestroy {
  public title = '부품 검색창';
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
  public searchVo: ComPtmtPartsMasterVo = new ComPtmtPartsMasterVo();

  public isFirstChk = false;

  @ViewChild('flexGrid') private flexGrid!: CmmWjFlexGridComponent;
  @ViewChild('paging') private paging!: CmmPagingComponent;

  constructor(
    public toastr: ToastrService,
    public localeService: CmmLocaleService,
    public modalService: BsModalService,
    public comPopupService: ComPtmtPartsMasterToursService,
    public bsModalRef: BsModalRef,
    private router: Router,
    private route: ActivatedRoute,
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
      console.log(this.dataItem);
      // this.click_Reset(); // 검색조건 초기화
      this.searchVo.partsNm = this.dataItem;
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
      { header: this.localeService.translate('No'), binding: 'rnum', width: 70, align: 'center' },
      { header: this.localeService.translate('L_PART_ID'), binding: 'partsId', width: 100, align: 'center' },
      { header: this.localeService.translate('L_PART_NAME'), binding: 'partsNm', width: '2*', align: 'left' },
      { header: this.localeService.translate('L_PART_SPEC'), binding: 'partsSpec', width: '*', align: 'left' },
      { header: this.localeService.translate('L_MDL_NM'), binding: 'mchnFormAlias', width: '*', align: 'left' },
      { header: this.localeService.translate('L_PART_MODEL_NM'), binding: 'mchnGrpAlias', width: '*', align: 'left' },
      { header: this.localeService.translate('L_MKR_NM'), binding: 'mchnCmpny', width: '*', align: 'left' },
      { header: this.localeService.translate('L_RGSR_DT'), binding: 'frstRgsrDttm', width: '*', align: 'center' },
      // { header: 'L_PART_INVENT_QUA', binding: 'inventory', width: '*', align: 'center' },
      // { header: 'L_PART_INVENT_UNIT_QUA', binding: 'purchsUnitAmtLast', width: '*', align: 'center' },
      // { header: 'L_PART_INVENT_AMOUNT', binding: 'purchsUnitAmtLast', width: '*', align: 'center' },
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
  }

  /**
   * Search Form Initialize : 조회영역 초기화
   */
  public click_Reset() {
    this.searchVo.partsNm = '';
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

    this.comPopupService.selectPartMasterList(this.searchVo).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        for (let index = 0; index < res.resultList.length; index++) {
          res.resultList[index].rnum = index + 1;
          res.resultList[index].frstRgsrDttm = PipeUtil.timestampYYYYMMDD(res.resultList[index].frstRgsrDttm);
        }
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
    const ht: wjcGrid.HitTestInfo = this.flexGrid.hitTest(event);
    //console.log('ht='+ht);
    console.log('wjcGrid.CellType[ht.cellType]=' + wjcGrid.CellType[ht.cellType]);
    if (wjcGrid.CellType.Cell === ht.cellType) {
      this.outputParam = this.codeDetlList.currentItem as ComPtmtPartsMasterVo;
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

  public click_newPartsMaster(event: any) {
    // this.bsModalRef.content.outputParam = this.outputParam;
    this.router.navigate(['/pot/ptmt/part/ptmt-parts-mgr-tours-d/d/_new'], { relativeTo: this.route });
    this.bsModalRef.hide();
  }
}
