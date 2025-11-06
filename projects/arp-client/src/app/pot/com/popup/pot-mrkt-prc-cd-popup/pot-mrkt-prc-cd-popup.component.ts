import { Component, OnInit, ViewChild, ElementRef, AfterViewInit, OnDestroy } from '@angular/core';
import { FormGroup } from '@angular/forms';
import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';

import { FormUtil } from 'cmm-lib';
import { PageHeaderVo } from 'cmm-lib';
import { CmmPagingComponent } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { WijmoUtil } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { ObjectUtil } from 'cmm-lib';

import { PotComMrktPrcCdVo } from '../../model/pot-com-mrkt-prc-cd-vo';
import { PotPopupService } from '../../service/pot-popup.service';


@Component({
  selector: 'pot-mrkt-prc-cd-popup',
  templateUrl: './pot-mrkt-prc-cd-popup.component.html',
  styleUrls: ['./pot-mrkt-prc-cd-popup.component.css']
})
export class PotMrktPrcCdPopupComponent implements OnInit, AfterViewInit, OnDestroy {
  public title = 'T_MRKT_PRC';
  public scrnId = '';

  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;
  /** inputParameter */
  public inputParam: any;
  /** outputParameter */
  public outputParam: any;
  /** Grid List */
  public gridList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  /** VO, FROM */
  public searchForm!: FormGroup;
  public searchVo: PotComMrktPrcCdVo = new PotComMrktPrcCdVo();

  //public isFirstChk = false;
  //public isSrchReadonly = false;

  @ViewChild('paging') private paging!: CmmPagingComponent;

  constructor(
    public toastr: ToastrService,
    public localeService: CmmLocaleService,
    public modalService: BsModalService,
    public cmmCodeService: CmmCodeService,
    public potPopupService: PotPopupService,
    public bsModalRef: BsModalRef,
    public elRef: ElementRef
  ) {
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.searchForm = this.formUtil.getFormGroup(this.searchVo, this.searchVo.searchValid);
    this.scrnId = this.elRef.nativeElement.tagName.toUpperCase();
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_Reset(); // 검색조건 초기화
      this.click_Search(); // 화면 시작시 조회 한다.
    });
  }

  ngOnDestroy(){
    if(this.bsModalRef.content){
      this.bsModalRef.content.closePopup = this.scrnId;
    }
  }

    /**
   * grid Initialize : 그리드 초기화
   */
    public event_initGrid(gridList: WjFlexGrid){
      const gridHeader = [
        {header: 'L_MRKT_PRC_CD',  binding: 'mrktPrcCd',          width: 150, minWidth: 150, align: 'center'},
        {header: 'L_MRKT_PRC_NM',  binding: 'mrktPrcNm',          width: '*', minWidth: 100,   align: 'left'},
        {header: 'L_APLY_STRT_DT', binding: 'mrktPrcAplyStrtDt',  width: 200, minWidth: 200,   align: 'center'},
        {header: 'L_APLY_END_DT',  binding: 'mrktPrcAplyEndDt',   width: 200, minWidth: 200,   align: 'center'}
      ];
      const grid = new ColumnProvider(gridList, gridHeader);
      WijmoUtil.setTooltip(gridList, [4]);      
    }

    /**
     * Search Form Initialize : 조회영역 초기화
     */
    public click_Reset(){
      this.searchVo.mrktPrcCd = '';
      this.searchVo.mrktPrcNm = '';
      this.searchVo.mrktPrcAplyStrtDt = '';
      this.searchVo.mrktPrcAplyEndDt = '';      
      this.gridList = new wjcCore.CollectionView<any>([]);
      this.paging.init();
    }

    /**
     * Search Form Send : 목록 조회
     */
    public click_Search(){
      this.potPopupService_selectComMrktPrcCdList(0);
    }

    /**
     * Search Form Send : 목록 조회
     */
    public potPopupService_selectComMrktPrcCdList(pageIndex: number){
      this.searchVo.pageIndex = pageIndex;      
      this.potPopupService.selectMrktPrcCdList(this.searchVo).subscribe(res => {
        if(res.resultList.length > 0){
          this.gridList = new wjcCore.CollectionView(res.resultList); // 조회결과 Grid세팅
          this.paging.pagingInfo = res.paginationInfo; // 페이징정보 세팅
          this.bsModalRef.content.outputParam = res.resultList[0];
        }else{
          this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
          this.gridList = new wjcCore.CollectionView();
          this.paging.init();
        }
      });
  }

  /**
   * PagingInfo Change Event
   */
  public event_changedPagingInfo(pagingInfo: PaginationInfoVo){
    this.formUtil.pagingToVo(this.searchVo, pagingInfo);
    if(pagingInfo.totalRecordCount > 0){
      this.potPopupService_selectComMrktPrcCdList(this.searchVo.pageIndex);
    }
  }

  /**
   * Grid Select Event
   */
  public event_selectGrid(event: wjcGrid.CellRangeEventArgs){
    if(event.row >= 0){
      this.outputParam = this.gridList.currentItem as PotComMrktPrcCdVo;
    }
  }

  /**
   * Grid Select Event
   */
  public click_selectGrid(event: MouseEvent){
    if(this.gridList.currentPosition >= 0){
      this.outputParam = this.gridList.currentItem as PotComMrktPrcCdVo;
      this.click_Confirm(event);
    }
  }

  /**
   * 모달창을 닫는다.
   */
  public click_Close(event: any){
    this.bsModalRef.hide();
  }

  /**
   * Parent Component로 보낼 값을 세팅한 후 모달창을 닫는다.
   */
  public click_Confirm(event: any){
    if(ObjectUtil.isNotEmpty(this.outputParam)) {
      this.bsModalRef.content.confirm = true;
      this.bsModalRef.content.outputParam = this.outputParam;
      this.bsModalRef.hide();
    }
  }


}
