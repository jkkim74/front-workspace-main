import { Component, Injectable, OnInit, ViewChild, AfterViewInit, ElementRef } from '@angular/core';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';

import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';

import { ArrayUtil } from 'cmm-lib';
import { DateUtil } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { PageHeaderVo } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { CmmPagingComponent } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { CmmCodeVo } from 'cmm-lib';
import { CmmDetailCodeVo } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';

@Injectable()
export class SmpGrid005ResolveService {
  constructor(
    private cmmCodeService: CmmCodeService
  ) { }

  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    // 화면 컴포넌트에서 사용될 코드목록을 정의한다.
    return this.cmmCodeService.setCodeList('COM_0016');
  }
}

@Component({
  selector: 'smp-grid005',
  templateUrl: './smp-grid005.component.html',
  styleUrls: ['./smp-grid005.component.css']
})
export class SmpGrid005Component extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;

  /** Sample Vo */
  public searchVo: CmmCodeVo = new CmmCodeVo();
  public searchForm!: FormGroup;

  /** Detail Vo */
  public detlVo: CmmDetailCodeVo = new CmmDetailCodeVo();
  public detlForm!: FormGroup;
  
  /** Search Range */
  public searchRange: Array<string> = ['', ''];
  
  /** Grid List */
  public gridList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public detlList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  
  @ViewChild('paging') private paging!: CmmPagingComponent;
  
  constructor(
    private toastr: ToastrService, // Simple Message
    private localeService: CmmLocaleService, // 다국어 처리
    private modalService: BsModalService, // 모달 메세지
    private cmmCodeService: CmmCodeService, // 처리대상 서비스
    public elRef: ElementRef
  ) {
    super(elRef);
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.pageHeader.title = 'Frozen Cell';
    this.pageHeader.scrnId = this.scrnId;
    this.pageHeader.pageGuide = [
      '가로 세로 셀고정에 대한 샘플',
      '목록번호는 목록에 대한 정렬된 식별자가 없는 경우 표시',
      '목록번호는 DB에서 조회된 rnum을 기준으로 매핑'
    ];

    // FormGroup 생성시 validation Rule을 지정한다.
    this.searchForm = this.formUtil.getFormGroup(this.searchVo);
    this.detlForm = this.formUtil.getFormGroup(this.detlVo);
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_Reset(); // 검색조건 초기화
    });
  }

  /**
   * Search Form Initialize : 조회영역 초기화
   * 버튼처리와 같은 마우스클릭에 의한 처리메소드는 접두어로 [click_]을 가진다.
   */
  public click_Reset(){
    this.searchVo = new CmmCodeVo();
    this.searchVo.useYn = 'Y';
    this.searchVo.searchKeywordFrom = DateUtil.getToday(-7);
    this.searchVo.searchKeywordTo = DateUtil.getToday();
    this.searchRange = [this.searchVo.searchKeywordFrom, this.searchVo.searchKeywordTo];

    this.gridList = new wjcCore.CollectionView<any>([]);
    this.paging.init();
    this.detlVo = new CmmDetailCodeVo(); // 상세영역 지우기
    this.detlList = new wjcCore.CollectionView<any>([]);
  }

  /**
   * grid Initialize : 그리드 초기화
   * 헤더 및 컬럼의 레이아웃을 정의한다.
   */
  public event_initGrid(flexGrid: WjFlexGrid){
    const gridLayout = [
      {header: 'L_NO',           binding: 'rnum',         width: 40, align: 'center'},
      {header: 'L_COMN_CD_ID',   binding: 'comnCd',       width: 100, align: 'center'},
      {header: 'L_COMN_CD_NM',   binding: 'comnCdNm',     width: 100},
      {header: 'L_COMN_CD_DESC', binding: 'cdDesc',       width: 400},
      {header: 'L_BSOP_CLSF_CD', binding: 'bsopClsfCd',   width: 200, align: 'center'},
      {header: 'L_USE_YN',       binding: 'useYn',        width: 200, align: 'center'},
      {header: 'L_REGST',        binding: 'frstRegstId',  width: 300, align: 'center'},
      {header: 'L_RGSR_DT',      binding: 'frstRgsrDttm', width: 300, align: 'center'}
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
  }

  /**
   * SearchRange Change Event : 범위달력 처리 이벤트
   * 컴포넌트 처리에 따른 이벤트는 접두어로 [event_]를 가진다. (click 이외의 모든 이벤트)
   */
  public event_changedRange(value){
    this.searchVo.searchKeywordFrom = value[0];
    this.searchVo.searchKeywordTo = value[1];
  }

  /**
   * Search Form Send : 목록 조회
   */
  public click_Search(){
    const validResult = this.formUtil.formValidMessage(this.searchForm, this.searchVo);
    if(validResult === 'true'){ // Form Validation 결과 이상이 없는 경우
      this.cmmCodeService_selectListCode(0); // 목록 조회
    }else{ // 이상이 있는 경우
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * cmmCodeService.selectListCode
   * 서비스호출 메소드는 [서비스명_메소드명]으로 명명한다.
   */
  public cmmCodeService_selectListCode(pageIndex:number){
    this.searchVo.pageIndex = pageIndex;
    this.cmmCodeService.selectListCode(this.searchVo).subscribe(res => {
      if(ArrayUtil.isNotEmpty(res.resultList)){
        this.gridList = new wjcCore.CollectionView(res.resultList); // 조회결과 Grid세팅
        this.paging.pagingInfo = res.paginationInfo; // 페이징정보 세팅
      }else{
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.gridList = new wjcCore.CollectionView<any>([]);
        this.paging.init();
      }
      this.gridList.currentPosition = -1; // 목록 select 해제
    });
  }

  /**
   * PagingInfo Change Event
   */
  public event_changedPagingInfo(pagingInfo: PaginationInfoVo){
    this.formUtil.pagingToVo(this.searchVo, pagingInfo); // 페이지정보 SearchVo에 세팅
    if(pagingInfo.totalRecordCount > 0){ // 기존 조회건이 있는 경우
      this.cmmCodeService_selectListCode(this.searchVo.pageIndex); // 목록 재조회
    }
  }

  /**
   * Grid Select Event
   */
  public event_selectGrid(event: wjcGrid.CellRangeEventArgs){
    if(event.row >= 0){
      this.cmmCodeService_selectCodeList(this.gridList.currentItem.comnCd); // 상세목록 조회
    }
  }


  /**
   * detlGrid
   */
  public event_initDetlGrid(detlGrid: WjFlexGrid){
    const gridLayout = [
      {header: 'CODE ID',           binding: 'comnCd',    width: 100, align: 'center'},
      {header: 'CODE ID NAME',      binding: 'cdVdval',   width: '*'},
      {header: 'CODE DESCRIPTION',  binding: 'cdVdvalNm', width: '2*'}
    ];
    const grid = new ColumnProvider(detlGrid, gridLayout);
  }

  /**
   * 상세코드목록 조회
   */
  public cmmCodeService_selectCodeList(comnCd: string){
    const searchVo = new CmmDetailCodeVo();
    searchVo.comnCd = comnCd;
    this.cmmCodeService.selectCodeList(searchVo).subscribe(res => {
      if(res.resultList.length > 0){
        this.detlList = new wjcCore.CollectionView(res.resultList);
      }else{
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.detlList = new wjcCore.CollectionView<any>([]);
      }
    });
  }

}

