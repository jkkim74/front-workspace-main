import { AfterViewInit, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import * as wjcCore from '@grapecity/wijmo';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import { ToastrService } from 'ngx-toastr';

import { ItemInf, PageHeaderVo } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { CmmPagingComponent } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { CmmCodeVo } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { DateUtil } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { BsModalService } from 'ngx-bootstrap/modal';
import { CmmCodeService } from 'cmm-lib';
import { CmmMergeManager  } from 'cmm-lib';
import { CmmColumnMergeManager } from 'cmm-lib';
import { CmmRowMergeManager } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';

import { WijmoDateinputComponent } from 'com-lib';
import { WijmoTextinputComponent } from 'com-lib';
import { WijmoCodeDetlPopupComponent } from 'com-lib';
import { WijmoSelectboxComponent } from 'com-lib';
import { WijmoNumberinputComponent } from 'com-lib';
import { WijmoDatetimeComponent } from 'com-lib';
import { WijmoUtil } from 'cmm-lib';

@Component({
  selector: 'smp-grid011',
  templateUrl: './smp-grid011.component.html',
  styleUrls: ['./smp-grid011.component.css']
})
export class SmpGrid011Component extends CmmBase implements OnInit, AfterViewInit {
  /** 페이지 헤더 */
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;

  public searchVo: CmmCodeVo = new CmmCodeVo();

  public gridList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public codeList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  public wijmoDateinputComponent = WijmoDateinputComponent;
  public wijmoDatetimeComponent = WijmoDatetimeComponent;
  public wijmoTextinputComponent = WijmoTextinputComponent;
  public wijmoNumberinputComponent = WijmoNumberinputComponent;
  public wijmoSelectboxComponent = WijmoSelectboxComponent;
  public wijmoCodeDetlPopupComponent = WijmoCodeDetlPopupComponent;

  public itemSource = [
    {rnum: '1', mon: 'Walker',    tue: 'Morning Show',wed: 'Morning Show', thu: 'Sport',   fri: 'Weather',     sat: 'N/A', sun: 'N/A'},
    {rnum: '2', mon: 'Today Show',tue: 'Today Show',  wed: 'Sesame Street',thu: 'Football',fri: 'Market Watch',sat: 'N/A', sun: 'N/A'},
    {rnum: '3', mon: 'Today Show',tue: 'Today Show',  wed: 'Kid Zone',     thu: 'Football',fri: 'Soap Opera',  sat: 'N/A', sun: 'N/A'},
    {rnum: '4', mon: 'News',      tue: 'News',        wed: 'News',         thu: 'News',    fri: 'News',        sat: 'N/A', sun: 'N/A'},
    {rnum: '5', mon: 'News',      tue: 'News',        wed: 'News',         thu: 'News',    fri: 'News',        sat: 'N/A', sun: 'N/A'},
    {rnum: '6', mon: 'Monday',    tue: 'Tuesday',     wed: 'Wednesday',    thu: 'Thursday',fri: 'Friday', sat: 'Saturday', sun: 'Sunday'},
  ];

  public codeYN: Array<ItemInf> = [];

  @ViewChild('paging') private paging!: CmmPagingComponent;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmCodeService: CmmCodeService,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  /**
   * Screen Initialize : 초기값 설정
   */
  ngOnInit() {
    this.pageHeader.title = 'Cell Merge';
    this.pageHeader.scrnId = this.scrnId;
    this.pageHeader.pageGuide = [
      'CmmMergeManager: 상하좌우 동일한 값을 갖는 Cell Merge',
      'CmmColumnMergeManager: 상하 동일한 값을 갖는 Cell Merge',
      'CmmRowMergeManager: 좌우 동일한 값을 갖는 Cell Merge'
    ];

    this.codeYN = [
      {item: 'Y', itemNm: 'Yes'},
      {item: 'N', itemNm: 'No'}
    ];
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_Reset(); // 검색조건 초기화
    });  
  }

  /**
   * Search Form Initialize
   */
   public click_Reset(){
    this.gridList = new wjcCore.CollectionView(this.itemSource);

    this.searchVo = new CmmCodeVo();
    this.searchVo.useYn = 'Y';
    this.searchVo.searchKeywordFrom = DateUtil.getToday(-7);
    this.searchVo.searchKeywordTo = DateUtil.getToday();

    this.codeList = new wjcCore.CollectionView<any>([]); // 목록 비우기
    this.paging.init(); // 페이징 초기화
  }

  /**
   *  Row and Column Merge Grid
   */
  public event_initGrid(flexGrid: WjFlexGrid){
    const gridLayout = [
      {header: 'Monday',   binding: 'mon',  width: '*'},
      {header: 'Tuesday',  binding: 'tue',  width: '*'},
      {header: 'Wednesday',binding: 'wed',  width: '*'},
      {header: 'Thursday', binding: 'thu',  width: '*'},
      {header: 'Friday',   binding: 'fri',  width: '*'},
      {header: 'Saturday', binding: 'sat',  width: '*'},
      {header: 'Sunday',   binding: 'sun',  width: '*'}
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
    flexGrid.rowHeaders.columns.defaultSize = 40; //rowHeader를 지정한 경우
    flexGrid.mergeManager = new CmmMergeManager(); // row and column Merge
  }

  /**
   * Column Merge Grid
   */
  public event_initColumnMergeGrid(mergeGrid: WjFlexGrid){
    const gridLayout = [
      {header: 'L_NO',     binding: 'rnum',  width: 40, align: 'center'},
      {header: 'Monday',   binding: 'mon',  width: '*'},
      {header: 'Tuesday',  binding: 'tue',  width: '*'},
      {header: 'Wednesday',binding: 'wed',  width: '*'},
      {header: 'Thursday', binding: 'thu',  width: '*'},
      {header: 'Friday',   binding: 'fri',  width: '*'},
      {header: 'Saturday', binding: 'sat',  width: '*', align: 'center'},
      {header: 'Sunday',   binding: 'sun',  width: '*'}
    ];
    const grid = new ColumnProvider(mergeGrid, gridLayout);
    mergeGrid.mergeManager = new CmmColumnMergeManager([2, 4, 6]); // index 2번 4번, 6번 컬럼 Merge
  }

  /**
   * Row Merge Grid
   */
   public event_initRowMergeGrid(mergeGrid: WjFlexGrid){
    const gridLayout = [
      {header: 'L_NO',     binding: 'rnum', width: 40, align: 'center'},
      {header: 'Monday',   binding: 'mon',  width: '*'},
      {header: 'Tuesday',  binding: 'tue',  width: '*'},
      {header: 'Wednesday',binding: 'wed',  width: '*'},
      {header: 'Thursday', binding: 'thu',  width: '*'},
      {header: 'Friday',   binding: 'fri',  width: '*'},
      {header: 'Saturday', binding: 'sat',  width: '*'},
      {header: 'Sunday',   binding: 'sun',  width: '*'}
    ];
    const grid = new ColumnProvider(mergeGrid, gridLayout);
    mergeGrid.mergeManager = new CmmRowMergeManager();
  }

  /**
   * Component inline Grid
   */
   public event_initCompGrid(compgrid: WjFlexGrid){
    WijmoUtil.setGridHeader(compgrid);
    compgrid.mergeManager = new CmmColumnMergeManager([5]); // index 5번 컬럼 Merge
  }

  /**
   * Search Form Send : 목록 조회
   */
  public click_Search(){
    this.cmmCodeService_selectListCode(0); // 목록 조회
  }

  /**
   * cmmCodeService.selectListCode
   * 서비스호출 메소드는 [서비스명_메소드명]으로 명명한다.
   */
  public cmmCodeService_selectListCode(pageIndex: number){
    this.searchVo.pageIndex = pageIndex;
    this.cmmCodeService.selectListCode(this.searchVo).subscribe(res => {
      if(res.resultList.length > 0){
        this.codeList = new wjcCore.CollectionView(res.resultList); // 조회결과 Grid세팅
        this.paging.pagingInfo = res.paginationInfo;
      }else{
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.codeList = new wjcCore.CollectionView<any>([]);
        this.paging.init();
      }
      this.codeList.currentPosition = -1; // 목록 select 해제
    });
  }

  /**
   * PagingInfo Change Event
   */
  public event_changedPagingInfo(pagingInfo: PaginationInfoVo){
    this.formUtil.pagingToVo(this.searchVo, pagingInfo); // 페이지정보 SearchVo에 세팅
    if(pagingInfo.totalRecordCount > 0){
      this.cmmCodeService_selectListCode(this.searchVo.pageIndex); // 목록 재조회
    }
  }

}

