import { Component, Injectable, OnInit, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { Router, ActivatedRoute, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';

import * as wjcCore from '@grapecity/wijmo';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';

import { ObjectUtil } from 'cmm-lib';
import { ArrayUtil } from 'cmm-lib';
import { DateUtil } from 'cmm-lib';
import { WijmoUtil } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { PageHeaderVo } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { CmmCodeVo } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
import { ColumnGroupProvider } from 'cmm-lib';
import { CmmPagingComponent } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { DicesSampleService } from '../../services/dices-sample.service';
import { SmpCodeVo } from '../../model/smp-code-vo';

@Injectable()
export class SmpGrid002ResolveService {
  constructor(
    private cmmCodeService: CmmCodeService
  ) { }

  public codeSet = 'COM_0016, COM_0022';
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    // 화면 컴포넌트에서 사용될 코드목록을 정의한다.
    return this.cmmCodeService.setCodeList(this.codeSet);
  }
}

/**
 * Grid Header Group Sample
 *
 * Jeong SeungJin
 */
 @Component({
  selector: 'smp-grid002',
  templateUrl: './smp-grid002.component.html',
  styleUrls: ['./smp-grid002.component.css']
})
export class SmpGrid002Component extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;

  public searchVo: CmmCodeVo = new CmmCodeVo();
  public searchForm!: FormGroup;
  public searchRange: Array<string> = ['', ''];
  
  public detlVo: SmpCodeVo = new SmpCodeVo();
  public detlForm!: FormGroup;
  
  public gridList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  public isPopup = false;
  
  @ViewChild('paging') paging!: CmmPagingComponent;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmCodeService: CmmCodeService,
    private dicesSampleService: DicesSampleService, // 화면 라우팅을 위한 공유서비스
    private router: Router,
    private activateRoute: ActivatedRoute,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  /**
   * Screen Initialize : 초기값 설정
   */
  ngOnInit() {
    this.pageHeader.title = 'Header Group';
    this.pageHeader.scrnId = this.scrnId;
    this.pageHeader.pageGuide = [
      '그리드 헤더 그룹: ColumnGroupProvider',
      '그리드 셀 링크: selectionMode: None, click이벤트 적용'
    ];

    this.searchForm = this.formUtil.getFormGroup(this.searchVo, this.searchVo.searchValid);
    this.detlForm = this.formUtil.getFormGroup(this.detlVo);
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      if(ObjectUtil.hasValue(this.dataParameter)){ // ComponentLoader에 의해 로딩된 경우
        this.isPopup = true;
        this.searchVo = this.dataParameter.searchVo;
        this.searchRange = [this.searchVo.searchKeywordFrom, this.searchVo.searchKeywordTo];
        this.click_Search();
      }else{
        this.click_Reset(); // 검색조건 초기화
      }
  
      // 메뉴를 통하지 않고 화면간 이동인 경우
      this.sub = this.activateRoute.queryParams.subscribe(params => {
        const caller = params['caller'];
        console.log('caller: ' + caller);
        if(caller === 'SMP-FORM004' && this.dicesSampleService.grid002Param){
          this.formUtil.modalMessage('info', caller + '로부터 화면이 이동되었습니다. 조회조건이 복구됩니다.');
          this.searchVo = this.dicesSampleService.grid002Param.searchParam;
          this.searchRange = [this.searchVo.searchKeywordFrom, this.searchVo.searchKeywordTo];
          this.click_Search();
        }
      });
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
    this.searchVo.useYn = 'Y';
    
    this.gridList = new wjcCore.CollectionView<any>([]);
    this.paging.init();

    this.detlVo = new SmpCodeVo();
  }

  /**
   * Grid initailize : 그리드 초기화
   */
  public event_initGrid(flexGrid: WjFlexGrid){
    const gridLayout = [
      {header: '*L_COMN_CD_ID',           binding: 'comnCd',        width: '*', minWidth: 100, align: 'center', cssClass: 'grid-link'},
      {header: 'T_COMN_CD_LST', columns: [
        {header: '*L_COMN_CD_NM',         binding: 'comnCdNm',      width: '*', cssClass: 'grid-link'},
        {header: 'T_COMN_CD_DTL_CN!($)',  binding: 'cdDesc',        width: '2*'},
      ]},
      {header: 'USE OPTION', columns: [
        {header: 'L_BSOP_CLSF_CD',        binding: 'bsopClsfCd',    width: '*', dataMap: WijmoUtil.buildDataMap('COM_0022')},
        {header: 'L_USE_YN',              binding: 'useYn',         width: '*', dataMap: WijmoUtil.buildDataMap('COM_0016')},
      ]},
      {header: 'L_REGST',                 binding: 'frstRegstId',   width: '*'},
      {header: 'L_RGSR_DT',               binding: 'frstRgsrDttm',  width: '*'}
    ];
    const grid = new ColumnGroupProvider(flexGrid, gridLayout);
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
   */
  public cmmCodeService_selectListCode(pageIndex:number){
    this.searchVo.pageIndex = pageIndex;
    this.cmmCodeService.selectListCode(this.searchVo).subscribe(res => {
      if(ArrayUtil.isNotEmpty(res.resultList)){
        this.gridList = new wjcCore.CollectionView(res.resultList); // 조회결과 Grid세팅
        this.paging.pagingInfo = res.paginationInfo; // 페이징정보 세팅
      }else{
        this.toastr.info(this.localeService.messageformat('msg.00001'), this.localeService.translate('T_INFO'));
        this.gridList = new wjcCore.CollectionView<any>([]);
        this.paging.init();
      }
      this.gridList.currentPosition = -1; // 목록 select 해제
      this.detlVo = new SmpCodeVo(); // Detail 초기화
    });
  }

  /**
   * PagingInfo Change Event
   */
  public event_changedPagingInfo(pagingInfo: PaginationInfoVo){
    this.formUtil.pagingToVo(this.searchVo, pagingInfo); // 페이지정보 SearchVo에 세팅
    if(pagingInfo.totalRecordCount > 0){ // 기 조회건이 있는 경우
      this.cmmCodeService_selectListCode(this.searchVo.pageIndex); // 목록 재조회
    }
  }

  /**
   * GridCell Click Event
   */
  public click_gridCell(event: MouseEvent){
    const cellItem = WijmoUtil.getCell(event);
    if(cellItem.cellType === 1){ // 0(None), 1(data), 2(Header)
      if(cellItem.binding === 'comnCd'){
        this.detlVo = ObjectUtil.copy(cellItem.rowItem); // 그리드 선택시 입력폼 세팅
      }else if(cellItem.binding === 'comnCdNm'){
        this.formUtil.toastrMessage('info', 'SmpForm004로 연결됩니다.', `[${cellItem.cellValue}]`);
        this.dicesSampleService.grid002Param = {
          searchParam: this.searchVo,
          sendParam: this.detlVo
        };
        const caller = this.scrnId;
        this.router.navigate(['/sample/form/smp-form004'], {queryParams: {caller: caller}});
      }
    }
  }

  /**
   * viewPopup으로 호출될 때 팝업 창을 닫는 이벤트 처리
   */
  public click_Close(){
    this.outputEvent.emit('CLOSE');
  }

  /**
   * SearchRange Change Event : 범위달력 처리 이벤트
   */
  public event_changedRange(value: Array<string>): void{
    this.searchVo.searchKeywordFrom = value[0];
    this.searchVo.searchKeywordTo = value[1];
  }

}

