import { Component, OnInit, ViewChild, ElementRef, OnDestroy, AfterViewInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { BsModalService } from 'ngx-bootstrap/modal';

import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';

import { CmmCodeService, ItemInf, ObjectUtil, WijmoUtil } from 'cmm-lib';
import { ArrayUtil } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { CmmPagingComponent } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { ComPtmtMchnMasterService } from 'projects/com-lib/src/lib/services/com-ptmt-mchn-master.service';
import { ComPtmtMchnMasterVo } from 'projects/com-lib/src/lib/model/com-ptmt-mchn-master-vo';
import { PotPtmtMchnMasterVo } from '../model/pot-ptmt-mchn-master-vo';

/**
 *
 * !==공통코드상세 팝업==!
 *
 * Hwang yong ha
 */
@Component({
  selector: 'com-mchn-master-popup',
  templateUrl: './pot-mchn-master-popup.component.html',
  styleUrls: ['./pot-mchn-master-popup.component.css']
})

export class PotMchnMasterPopupComponent implements OnInit, AfterViewInit, OnDestroy {
  public title = '';
  public scrnId = '';
  private formUtil: FormUtil;

  /** inputParameter */
  public inputParam: any;
  public uprComnCd: any;
  public uprCdVdval: any;
  public items: any;
  /** outputParameter */
  public outputParam: any;
  public dataItem: any;
  public rentlOffCd: any;

  /** Grid List */
  public codeDetlList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  /** VO, FROM */
  public searchForm!: FormGroup;
  public searchVo: ComPtmtMchnMasterVo = new ComPtmtMchnMasterVo();

  public itemArray: Array<PotPtmtMchnMasterVo> = new Array<PotPtmtMchnMasterVo>();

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
      { header: '', binding: 'chkSel', width: 40 },
      { header: 'L_PCMG_NO', binding: 'mchnId', width: 80, align: 'center', isReadOnly: true },
      { header: 'L_MCHN_CD', binding: 'mchnCd', width: '*', align: 'center', isReadOnly: true },
      { header: 'L_MCHN_NM', binding: 'amdNm', width: '*', align: 'left', isReadOnly: true },
      { header: 'L_MCHN_JOB', binding: 'workNm', width: '*', align: 'left', isReadOnly: true },
      { header: 'L_FRM', binding: 'formNm', width: '*', align: 'left', isReadOnly: true },
      { header: 'L_STSZ', binding: 'amdType', width: '*', align: 'left', isReadOnly: true },
      { header: 'L_MCHN_GRP', binding: 'mchnGrpNm', width: '*', align: 'left', isReadOnly: true },
      { header: 'L_MCHN_DTL', binding: 'mchnDtlNm', width: '2*', align: 'left', isReadOnly: true },
      { header: 'L_RTL_OFFC', binding: 'rentlOffCd', width: '*', align: 'center', dataMap: WijmoUtil.buildDataMap('POT_0070'), isReadOnly: true },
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
    this.setOutParameter();
    // this.searchVo.comnCd = this.inputParam;
    // this.searchVo.pageIndex = pageIndex;
    // this.searchVo.uprComnCd = this.uprComnCd;
    // this.searchVo.uprCdVdval = this.uprCdVdval;

    this.comPopupService.selectMachineMasterList(this.searchVo).subscribe(res => {
      console.log(this.items)
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        for (let index = 0; index < res.resultList.length; index++) {
          const element = res.resultList[index];
          element.chkSel = false;
          element.rnum = index + 1;
        }
        this.codeDetlList = new wjcCore.CollectionView(res.resultList); // 조회결과 Grid세팅
        this.paging.pagingInfo.totalRecordCount = res.resultList.length;
        this.bsModalRef.content.outputParam = res.resultList[0];

        // 타이틀은 한번만 지정 한다.
        if (this.isFirstChk === false) {
          this.title = res.resultList[0].comnCdNm;
          this.isFirstChk = true;
        }
        // 선택이 되어 있던 대상은 페이지 이동 후 체크 한다.
        for (let i = 0; i < this.codeDetlList.items.length; i++) {
          for (let j = 0; j < this.items.length; j++) {
            if (this.codeDetlList.items[i].mchnId === this.items[j].mchnId) {
              this.codeDetlList.items[i].chkSel = true;
            }
          }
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
  public click_selectGrid(flexGrid: WjFlexGrid, event: MouseEvent) {
    const ht: wjcGrid.HitTestInfo = flexGrid.hitTest(event);
    //console.log('ht='+ht);
    // console.log('wjcGrid.CellType[ht.cellType]=' + wjcGrid.CellType[ht.cellType]);
    if (wjcGrid.CellType.Cell === ht.cellType) {
      if (flexGrid.selectedRows[0].dataItem.chkSel) {
        flexGrid.selectedRows[0].dataItem.chkSel = false;
      } else {
        flexGrid.selectedRows[0].dataItem.chkSel = true;
      }
      // 그리드의 화면을 갱신합니다.
      flexGrid.invalidate(); // 셀의 변경 사항이 반영되도록 무효화
      flexGrid.refresh();    // 그리드 다시 그리기 
      this.setOutParameter();

      // 또는, 데이터가 collectionView에 바인딩되어 있다면
      flexGrid.collectionView.refresh();
      // this.outputParam = this.codeDetlList.currentItem as ComPtmtPartsMasterVo;
      // this.click_Confirm(event);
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

      this.setOutParameter();


      let mchnId: any[] = [];
      let mchnDtlNm: any[] = [];


      for (let i = 0; i < this.itemArray.length; i++) {
        mchnId.push(this.itemArray[i].mchnId);
        mchnDtlNm.push(this.itemArray[i].mchnDtlNm);
        // reprUnitAmt.push(this.itemArray[i].reprUnitAmt);
      }


      this.outputParam.mchnId = mchnId;
      this.outputParam.mchnDtlNm = mchnDtlNm;


      // this.outputParam.partsId = reprUnitAmt;
      this.outputParam.itemArray = this.itemArray;
      this.bsModalRef.content.confirm = true;
      this.bsModalRef.content.outputParam = this.outputParam;
      this.bsModalRef.hide();
    }
  }

  public setOutParameter() {
    // console.log(this.codeDetlList);
    for (let i = 0; i < this.codeDetlList.items.length; i++) {
      const item = this.codeDetlList.items[i];
      // 체크 박스 선택
      if (item.chkSel) {
        let isDupChk = false;

        for (let j = 0; j < this.itemArray.length; j++) {
          if (this.itemArray[j].mchnId === item.mchnId) {
            isDupChk = true;
          }
        }

        if (!isDupChk) {
          const newItem: PotPtmtMchnMasterVo = {
            mchnId: item.mchnId,
            mchnDtlNm: item.mchnDtlNm,
          };
          this.itemArray.push(newItem);
        }
      } else { // 체크 박스 미 선택
        for (let j = 0; j < this.itemArray.length; j++) {
          if (this.itemArray[j].mchnId === item.mchnId) {
            if (!item.chkSel) {
              this.itemArray.splice(j, 1);
            }
          }
        }
      }
    }
  }
}
