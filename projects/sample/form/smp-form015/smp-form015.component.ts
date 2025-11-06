import { Component, Injectable, OnInit, AfterViewInit, ViewChild, ElementRef } from '@angular/core';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';

import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';

import { PageHeaderVo } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { CmmPagingComponent } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { CmmCodeVo } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { DateUtil } from 'cmm-lib';
import { ObjectUtil } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';

@Injectable()
export class SmpForm015ResolveService {
  constructor(
    private cmmCodeService: CmmCodeService
  ) { }

  public codeSet = 'COM_0016, COM_0022';
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return this.cmmCodeService.setCodeList(this.codeSet);
  }
}

@Component({
  selector: 'smp-form015',
  templateUrl: './smp-form015.component.html',
  styleUrls: ['./smp-form015.component.css']
})
export class SmpForm015Component extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;
  
  public searchVo: CmmCodeVo = new CmmCodeVo();
  public searchForm!: FormGroup;
  public searchRange: Array<string> = ['', ''];
  
  public bfCmmCodeVo: CmmCodeVo = new CmmCodeVo();
  public detlVo: CmmCodeVo = new CmmCodeVo();
  public detlForm!: FormGroup;
  
  public gridList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public isRegist = false;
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
    this.pageHeader.title = '정정화면';
    this.pageHeader.scrnId = this.scrnId;
    this.pageHeader.pageGuide = [
      
    ];
    console.log(this.pageHeader);
    this.searchForm = this.formUtil.getFormGroup(this.searchVo, this.searchVo.searchValid);
    this.detlForm = this.formUtil.getFormGroup(this.detlVo, this.detlVo.inputValid);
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
    this.searchVo.useYn = 'Y';
    this.searchVo.searchKeywordFrom = DateUtil.getToday(-7);
    this.searchVo.searchKeywordTo = DateUtil.getToday();
    this.searchRange = [this.searchVo.searchKeywordFrom, this.searchVo.searchKeywordTo];

    this.gridList = new wjcCore.CollectionView<any>([]); // 목록 비우기
    this.detlVo = new CmmCodeVo(); // 상세영역 지우기
    this.paging.init(); // 페이징 초기화
  }

  /**
   * grid Initialize : 그리드 초기화
   */
  public event_initGrid(flexGrid: WjFlexGrid){
    const gridLayout = [
      {header: 'CODE ID',           binding: 'comnCd',       width: '*', align: 'center'},
      {header: 'CODE ID NAME',      binding: 'comnCdNm',     width: '*'},
      {header: 'CODE DESCRIPTION',  binding: 'cdDesc',       width: '2*'},
      {header: 'CLS CODE',          binding: 'bsopClsfCd',   width: '*', align: 'center'},
      {header: 'UPPER CODE',        binding: 'uprComnCd',    width: '*', align: 'center'},
      {header: 'EXTERN YN',         binding: 'xtrnOfrYn',    width: '*', align: 'center'},
      {header: 'USE YN',            binding: 'useYn',        width: '*', align: 'center'},
      {header: 'REGISTER ID',       binding: 'frstRegstId',  width: '*', align: 'center'},
      {header: 'REGIST DATE',       binding: 'frstRgsrDttm', width: '*', align: 'center'}
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
  }

  /**
   * SearchRange Change Event : 범위달력 처리 이벤트
   */
  public event_changedSearchRange(value){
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
   */
  public cmmCodeService_selectListCode(pageIndex: number){
    this.searchVo.pageIndex = pageIndex;
    this.cmmCodeService.selectListCode(this.searchVo).subscribe(res => {
      if(res.resultList.length > 0){
        this.gridList = new wjcCore.CollectionView(res.resultList); // 조회결과 Grid세팅
        this.paging.pagingInfo = res.paginationInfo; // 페이징정보 세팅
      }else{
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.gridList = new wjcCore.CollectionView<any>([]);
        this.paging.init();
      }
      this.gridList.currentPosition = -1; // 목록 select 해제
      this.detlVo = new CmmCodeVo(); // Detail 초기화
      this.isRegist = false;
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
    this.isRegist = false; // 등록모드 해제
    if(event.row >= 0){
      this.detlVo = ObjectUtil.copy(this.gridList.currentItem);
      this.bfCmmCodeVo = ObjectUtil.copy(this.gridList.currentItem);
    }
  }

  /**
   * [Update]Button 처리 : cmmCodeService.updateCode 호출
   */
  public click_Update(){
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if(validResult === 'true'){ // Form Validation 결과 이상이 없는 경우
      // this.cmmCodeService.updateCode(this.comCodeVo).subscribe(res => {
        this.formUtil.modalMessage('warning', 'msg.00085', 'T_INFO');
        this.cmmCodeService_selectListCode(0); // 첫번째 페이지 조회
      // });
    }else{ // 이상이 있는 경우
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * History icon 클릭시 이력정보 표시
   */
  public click_History(){
    this.formUtil.showHistory(this.detlVo);
  }

}
