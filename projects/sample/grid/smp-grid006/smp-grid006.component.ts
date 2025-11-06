import { Component, Injectable, OnInit, ViewChild, AfterViewInit, ElementRef } from '@angular/core';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';
import { TabsetComponent } from 'ngx-bootstrap/tabs';

import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';
import * as wjcGridDetail from '@grapecity/wijmo.grid.detail';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';

import { PageHeaderVo } from 'cmm-lib';
import { CmmPagingComponent } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { CmmCodeVo } from 'cmm-lib';
import { CmmDetailCodeVo } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { DateUtil } from 'cmm-lib';
import { ObjectUtil } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';


@Injectable()
export class SmpGrid006ResolveService {
  constructor(
    private cmmCodeService: CmmCodeService
  ) { }

  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    // 화면 컴포넌트에서 사용될 코드목록을 정의한다.
    return this.cmmCodeService.setCodeList('COM_0016');
  }
}

@Component({
  selector: 'smp-grid006',
  templateUrl: './smp-grid006.component.html',
  styleUrls: ['./smp-grid006.component.css']
})
export class SmpGrid006Component extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;
  
  /** Sample Vo */
  public searchVo: CmmCodeVo = new CmmCodeVo();
  public searchForm!: FormGroup;
  
  /** Detail Vo */
  public detlVo: CmmCodeVo = new CmmCodeVo();
  public detlForm!: FormGroup;

  /** ComDetailCode Vo */
  public cmmDetailCodeVo: CmmDetailCodeVo = new CmmDetailCodeVo();

  /** Search Range */
  public searchRange: Array<string> = ['', ''];
  
  /** Grid List */
  public gridList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public detlList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public detlRowNum = 1;
  
  @ViewChild('paging') private paging!: CmmPagingComponent;
  @ViewChild('tabPaging') private tabPaging!: CmmPagingComponent;

  /**
   *  DetailGrid의 표시옵션
   * Selection : 선택항목을 펼침
   * ExpandSingle : 한줄씩 펼침
   * ExpandMulti : 여러줄을 펼칠 수 있음
   */
  public detailMode = wjcGridDetail.DetailVisibilityMode.ExpandSingle;

  @ViewChild('tabSet') public tabSet!: TabsetComponent;
  // @ViewChild('flexGrid') private flexGrid: WjFlexGrid;
  // @ViewChild('detlGrid') private detlGrid: WjFlexGrid;
  // @ViewChild('tabGrid') private tabGrid: WjFlexGrid;
  // @ViewChild('tab2Grid') private tab2Grid: WjFlexGrid;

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
    this.pageHeader.title = 'Master/Detail';
    this.pageHeader.scrnId = this.scrnId;
    this.pageHeader.pageGuide = [
      'TAB1: 마스터 목록과 상세 목록은 상하단으로 위치하는 것을 표준으로 함.',
      'TAB2: 필요에 따라 상세 목록을 마스터 목록의 행에 삽입할 수 있음',
      'TAB3: 상세내역을 마스터 목록의 행에 삽입할 수 있음'
    ];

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
    this.tabPaging.init();

    this.detlVo = new CmmCodeVo(); // 상세영역 지우기
    this.detlList = new wjcCore.CollectionView<any>([]);
    this.cmmDetailCodeVo = new CmmDetailCodeVo(); // 상세영역 지우기
  }

  /**
   * grid Initialize : 그리드 초기화
   * 헤더 및 컬럼의 레이아웃을 정의한다.
   */
  public event_initGrid(flexGrid: WjFlexGrid){
    const gridLayout = [
      {header: 'CODE ID',           binding: 'comnCd',       width: 100, align: 'center'},
      {header: 'CODE ID NAME',      binding: 'comnCdNm',     width: '2*'},
      {header: 'CODE DESCRIPTION',  binding: 'cdDesc',       width: '2*'},
      {header: 'CL CODE',           binding: 'bsopClsfCd',   width: '*', align: 'center'},
      {header: 'USE AT',            binding: 'useYn',        width: '*', align: 'center'},
      {header: 'REGISTER ID',       binding: 'frstRegstId',  width: '*', align: 'center'},
      {header: 'REGIST DATE',       binding: 'frstRgsrDttm', width: '*', align: 'center'}
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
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
      if(res.resultList.length > 0){
        this.gridList = new wjcCore.CollectionView(res.resultList); // 조회결과 Grid세팅
        this.paging.pagingInfo = res.paginationInfo; // 페이징정보 세팅
        this.tabPaging.pagingInfo = res.paginationInfo; // 페이징정보 세팅
      }else{
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.gridList = new wjcCore.CollectionView<any>([]);
        this.paging.init();
        this.tabPaging.init();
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
      this.detlVo = ObjectUtil.copy(this.gridList.currentItem);
      this.cmmCodeService_selectListDetailCode(this.detlVo.comnCd);
    }
  }

  /**
   * Tab 선택시 이벤트
   * Tab 이동시 wijmo grid를 초기화시켜야 함
   */
  public event_selectTab(tabIndex:number, event: any){
    if(!event.hasOwnProperty('tabset')){ // grid click시에 tab select이벤트 타는 부분 제거
      return;
    }
    this.formUtil.changeWinSize();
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
   * Code Detail Grid
   */
  public event_initDetlGrid(detlGrid: WjFlexGrid){
    const gridLayout = [
      {header: 'CODE ID',           binding: 'comnCd',       width: 100, align: 'center'},
      {header: 'CODE',              binding: 'cdVdval',      width: 100, align: 'center'},
      {header: 'LANG',              binding: 'langCd',       width: 100, align: 'center'},
      {header: 'CODE NAME',         binding: 'cdVdvalNm',    width: '2*'},
      {header: 'CODE DESCRIPTION',  binding: 'comnCdNm',     width: '2*'},
      {header: 'USE AT',            binding: 'useYn',        width: 100, align: 'center'},
      {header: 'REGISTER ID',       binding: 'frstRegstId',  width: '*', align: 'center'},
      {header: 'REGIST DATE',       binding: 'frstRgsrDttm', width: '*', align: 'center'}
    ];
    const grid = new ColumnProvider(detlGrid, gridLayout);
  }
  
  public cmmCodeService_selectListDetailCode(codeId: string){
    const searchVo: CmmDetailCodeVo = new CmmDetailCodeVo();
    searchVo.comnCd = codeId;

    this.cmmCodeService.selectListDetailCode(searchVo).subscribe(res => {
      if(res.resultList.length > 0){
        this.detlList = new wjcCore.CollectionView(res.resultList);
        this.detlRowNum = res.resultList.length;
      }else{
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.detlList = new wjcCore.CollectionView();
        this.detlRowNum = 1;
      }
    });
  }



  /**
   * tabGrid Initialize : 그리드 초기화
   */
  public event_initTabGrid(tabGrid: WjFlexGrid){
    const gridLayout = [
      {header: 'CODE ID',           binding: 'comnCd',       width: 100, align: 'center'},
      {header: 'CODE ID NAME',      binding: 'comnCdNm',     width: '2*'},
      {header: 'CODE DESCRIPTION',  binding: 'cdDesc',       width: '2*'},
      {header: 'CL CODE',           binding: 'bsopClsfCd',   width: '*', align: 'center'},
      {header: 'USE AT',            binding: 'useYn',        width: '*', align: 'center'},
      {header: 'REGISTER ID',       binding: 'frstRegstId',  width: '*', align: 'center'},
      {header: 'REGIST DATE',       binding: 'frstRgsrDttm', width: '*', align: 'center'}
    ];
    const grid = new ColumnProvider(tabGrid, gridLayout);
  }

}
