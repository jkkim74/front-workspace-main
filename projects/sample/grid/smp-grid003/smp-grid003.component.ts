import { Component, OnInit, AfterViewInit, ViewChild, ElementRef, Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';

import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';
import { WjMultiRow } from '@grapecity/wijmo.angular2.grid.multirow';

import { FormUtil } from 'cmm-lib';
import { DateUtil } from 'cmm-lib';
import { ArrayUtil } from 'cmm-lib';
import { ObjectUtil } from 'cmm-lib';
import { WijmoUtil } from 'cmm-lib';
import { MultiRowProvider } from 'cmm-lib';
import { PageHeaderVo } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { CmmCodeVo } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { CmmPagingComponent } from 'cmm-lib';

@Injectable()
export class SmpGrid003ResolveService {
  constructor(
    private cmmCodeService: CmmCodeService
  ) { }

  public codeSet = 'COM_0016, COM_0022';
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return this.cmmCodeService.setCodeList(this.codeSet);
  }
}

/**
 * Multi Row Grid Sample
 *
 * Jeong SeungJin
 */
 @Component({
  selector: 'smp-grid003',
  templateUrl: './smp-grid003.component.html',
  styleUrls: ['./smp-grid003.component.css']
})
export class SmpGrid003Component extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;

  public searchVo: CmmCodeVo = new CmmCodeVo();
  public searchForm!: FormGroup;
  public detlVo: CmmCodeVo = new CmmCodeVo();
  public detlForm!: FormGroup;

  public gridList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  public searchRange: Array<string> = [];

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

  ngOnInit() {
    this.pageHeader.title = 'Multi Grid';
    this.pageHeader.scrnId = this.scrnId;
    this.pageHeader.pageGuide = [
      '그리드 컴포넌트는 cmm-wj-multi-row로 지정',
      '체크박스: 첫번째 Cell의 binding변수는 chkSel로 지정. 그리드 isReadOnly는 false, Cell의 ReadOnly는 개별 지정',
      '페이징 변경: pageSize, sizeArr옵션 세팅'
    ];

    this.searchForm = this.formUtil.getFormGroup(this.searchVo);
    this.detlForm = this.formUtil.getFormGroup(this.detlVo);
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_Reset();
    });
  }

  /**
   * Search Form Initialize : 조회영역 초기화
   */
  public click_Reset(){
    this.searchVo = new CmmCodeVo();
    this.searchVo.searchKeywordFrom = DateUtil.getToday(-7);
    this.searchVo.searchKeywordTo = DateUtil.getToday();
    this.searchRange = [this.searchVo.searchKeywordFrom, this.searchVo.searchKeywordTo];

    this.gridList = new wjcCore.CollectionView<any>([]); // 목록 비우기
    this.paging.pageSize = 5;
    this.paging.init();
    this.formUtil.pagingToVo(this.searchVo, this.paging.pagingInfo); // 페이징 적용
    
    this.detlVo = new CmmCodeVo(); // 상세영역 지우기
  }

  /**
   * Grid initailize : 그리드 초기화
   */
  public event_initGrid(multiGrid: WjMultiRow){
    const gridLayout = [
      { cells: [
        { header: '',   binding: 'chkSel',    width: 40, align: 'center' }
      ]},
      { cells: [
        { header: 'L_COMN_CD_ID', binding: 'comnCd',    width: 100, align: 'center', isReadOnly:true},
        { header: 'L_COMN_CD_NM', binding: 'comnCdNm',  width: 100, align: 'center', isReadOnly:true}
      ]},
      { cells: [
        { header: 'L_BSOP_CLSF_CD', binding: 'bsopClsfCd',width: 100, align: 'center', isReadOnly:true, dataMap: WijmoUtil.buildDataMap('COM_0022')},
        { header: '*L_USE_YN!(%)',  binding: 'useYn',     width: 100, align: 'center', isReadOnly:true, dataMap: WijmoUtil.buildDataMap('COM_0016')}
      ]},
      { cells: [
        { header: 'L_REGST',    binding: 'frstRegstId',  width: '*', align: 'center', isReadOnly:true},
        { header: 'L_RGSR_DT',  binding: 'frstRgsrDttm', width: '*', align: 'center', isReadOnly:true}
      ]},
      { cells: [
        { header: 'Updater',     binding: 'lastChprId',  width: 100, align: 'center', isReadOnly:true},
        { header: 'Update Date', binding: 'lastChgDttm', width: 100, align: 'center', isReadOnly:true}
      ]},
      { cells: [
        { header: 'L_COMN_CD_DESC', binding: 'cdDesc', width: '*', align: 'left', isReadOnly:true}
      ]}
    ];

    multiGrid.rowHeaders.columns.clear();
    const grid = new MultiRowProvider(multiGrid, gridLayout);
  }

  /**
   * Search Form Send : 목록 조회
   */
  public click_Search(){
    const validResult = this.formUtil.formValidMessage(this.searchForm, this.searchVo);
    if(validResult === 'true'){ // Form Validation 결과 이상이 없는 경우
      this.formUtil.pagingToVo(this.searchVo, this.paging.pagingInfo);
      this.cmmCodeService_selectListCode(0); // 목록 조회
    }else{ // 이상이 있는 경우
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * cmmCodeService.selectListCode
   */
  public cmmCodeService_selectListCode(pageIndex:number){
    this.searchVo.pageIndex = pageIndex;
    this.cmmCodeService.selectListCode(this.searchVo).subscribe(res => {
      if(ArrayUtil.isNotEmpty(res.resultList)){
        const resultList = ArrayUtil.fill(res.resultList, 'chkSel', false); // 체크박스 해제
        this.gridList = new wjcCore.CollectionView(resultList); // 조회결과 Grid세팅
        this.paging.pagingInfo = res.paginationInfo; // 페이징정보 세팅
      }else{
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.gridList = new wjcCore.CollectionView<any>([]);
        this.paging.init();
      }
      this.gridList.currentPosition = -1; // 목록 select 해제
      this.detlVo = new CmmCodeVo(); // Detail 초기화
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
    }
  }


  /**
   * Grid initailize : 셀 그루핑
   * 항목의 앞에 선언되는 colspan은 컬럼의 갯수를 가리킴
   * cells항목 내에 선언되는 colspan은 개별 컬럼이 차지하는 cell의 갯수를 가리킴
   */
  public event_initCellGroupGrid(multiGrid: WjMultiRow){
    const gridLayout = [
      { colspan: 2,
        cells: [
        { header: 'Code ID',      binding: 'comnCd',    width: '*', align: 'center' },
        { header: 'Code ID Name', binding: 'comnCdNm',  width: '*', align: 'right' },
        { header: 'Code Description',  binding: 'cdDesc', colspan: 2, align: 'left' }
      ]},
      { cells: [
        { header: 'Code Class',   binding: 'bsopClsfCd',    width: '*', align: 'center' }
      ]},
      { cells: [
        { header: 'Use YN',       binding: 'useYn',     width: '*', align: 'center' }
      ]},
      { cells: [
        { header: 'Register',     binding: 'frstRegstId',  width: '*', align: 'center' },
        { header: 'Regist Date',  binding: 'frstRgsrDttm', width: '*', align: 'center' }
      ]},
      { cells: [
        { header: 'Updater',     binding: 'lastChprId',  width: '*', align: 'center' },
        { header: 'Update Date',  binding: 'lastChgDttm', width: '*', align: 'center' }
      ]}
    ];
    multiGrid.rowHeaders.columns.clear();
    const grid = new MultiRowProvider(multiGrid, gridLayout);
  }

  /**
   * Grid initailize : 그리드 초기화
   * 항목의 앞에 선언되는 colspan은 컬럼의 갯수를 가리킴
   * cells항목 내에 선언되는 colspan은 개별 컬럼이 차지하는 cell의 갯수를 가리킴
   */
  public event_initCellGroupGrid2(multiGrid: WjMultiRow){
    const gridLayout = [
      { colspan: 4,
        cells: [
        { header: 'Code ID',      binding: 'comnCd',    width: '*', align: 'center' }, // 1번줄
        { header: 'Code ID Name', binding: 'comnCdNm',  width: '*', align: 'center' }, // 1번줄
        { header: 'Code Class',   binding: 'bsopClsfCd',width: '*', align: 'center' }, // 1번줄
        { header: 'Use YN',       binding: 'useYn',     width: '*', align: 'center' }, // 1번줄
        { header: 'CODE DESCRIPTION',  binding: 'cdDesc', colspan: 2, align: 'left' }, // 2번줄(2칸)
        { header: 'CODE CLASS',   binding: 'bsopClsfCd',width: '*', align: 'center' }, // 2번줄
        { header: 'USE YN',       binding: 'useYn',     width: '*', align: 'center' }, // 2번줄
        { header: '[Code ID]',    binding: 'comnCd',    width: '*', align: 'center' }, // 3번줄
        { header: '[Code ID Name]', binding: 'comnCdNm',width: '*', align: 'center' }, // 3번줄
        { header: '[Code Description]',  binding: 'cdDesc', colspan: 2, align: 'left' } // 3번줄(2칸)
      ]},
      { cells: [
        { header: 'Code Class',   binding: 'bsopClsfCd',    width: '*', align: 'center' }
      ]},
      { cells: [
        { header: 'Use YN',       binding: 'useYn',     width: '*', align: 'center' }
      ]},
      { cells: [
        { header: 'Code ID',      binding: 'comnCd',          width: '*', align: 'center' },
        { header: 'Register',     binding: 'frstRegstId',  width: '*', align: 'center' },
        { header: 'Regist Date',  binding: 'frstRgsrDttm', width: '*', align: 'center' }
      ]},
      { cells: [
        { header: 'Code ID Name', binding: 'comnCdNm',      width: '*', align: 'center' },
        { header: 'Updater',      binding: 'lastChprId',  width: '*', align: 'center' },
        { header: 'Update Date',  binding: 'lastChgDttm', width: '*', align: 'center' }
      ]}
    ];
    multiGrid.rowHeaders.columns.clear();
    const grid = new MultiRowProvider(multiGrid, gridLayout);
  }
}

