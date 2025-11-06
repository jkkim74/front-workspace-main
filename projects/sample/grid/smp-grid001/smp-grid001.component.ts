import { Component, Injectable, OnInit, AfterViewInit, ViewChild, ElementRef } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';

import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';

import { ObjectUtil } from 'cmm-lib';
import { ArrayUtil } from 'cmm-lib';
import { DateUtil } from 'cmm-lib';
import { StringUtil } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { WijmoUtil } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { ItemInf } from 'cmm-lib';
import { PageHeaderVo } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { CmmCodeVo } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { CmmPagingComponent } from 'cmm-lib';
import { SmpCodeVo } from '../../model/smp-code-vo';

@Injectable()
export class SmpGrid001ResolveService {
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
 * Échantillon standard CRUD.
 * !==표준 CRUD샘플입니다.==!
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'smp-grid001',
  templateUrl: './smp-grid001.component.html',
  styleUrls: ['./smp-grid001.component.css']
})
export class SmpGrid001Component extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo(); // 페이지 헤더 : Template에서 호출되는 속성은 public 선언
  private formUtil: FormUtil; // Component 내부에서 호출되는 속성은 private 선언
  
  /** VO, FROM */
  public searchVo: CmmCodeVo = new CmmCodeVo(); // Vo관련 주석표준은 CmmCodeVo를 확인하세요.
  public searchForm!: FormGroup;
  public detlVo: SmpCodeVo = new SmpCodeVo();
  public detlForm!: FormGroup;

  /** Grid List */
  public gridList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  /** Search Range */
  public searchRange: Array<string> = [];
  
  /** Custom code: 여부코드 */
  public codeYN: Array<ItemInf> = [];

  /** General Variable */
  public isRegist = false; // 등록준비상태: string, number, boolean에 대해서는 초기값 선언시에는 type을 지정하지 않음
  public detlEdit = false; // 상세영역 수정상태
  
  /** Paging Info : Template에서 선언된 DOM은 ViewChild로 읽어옴  */
  @ViewChild('paging') private paging!: CmmPagingComponent;

  /**
   * Le service est déclaré dans le constructeur.
   * !==서비스는 생성자에서 선언한다.==!
   */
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
  ngOnInit(): void {
    this.pageHeader.title = 'Simple List';
    this.pageHeader.scrnId = this.scrnId;
    this.pageHeader.pageGuide = [
      'CRUD 표준화면',
      'selectbox는 fieldset이 disable인 상태라도 비활성화되지 않음. readOnly속성으로 처리해야 함.'
    ];

    // FormGroup 생성시 validation Rule을 지정한다.
    this.searchForm = this.formUtil.getFormGroup(this.searchVo, this.searchVo.searchValid);
    this.detlForm = this.formUtil.getFormGroup(this.detlVo, this.detlVo.inputValid);
    
    // 여부코드: 코드를 직접 생성하는 경우
    this.codeYN = [
      {item: 'Y', itemNm: 'Yes'},
      {item: 'N', itemNm: 'No'}
    ];
  }

  /**
   * Template이 생성된 이후 View Component를 초기화
   */
  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_Reset();
    });
  }

  /**
   * Search Form Initialize : 조회영역 초기화
   * 버튼처리와 같은 마우스클릭에 의한 처리메소드는 접두어로 [click_]을 가진다.
   */
  public click_Reset(){
    this.searchVo = new CmmCodeVo();
    this.searchVo.searchKeywordFrom = DateUtil.getToday(-7);
    this.searchVo.searchKeywordTo = DateUtil.getToday();
    this.searchRange = [this.searchVo.searchKeywordFrom, this.searchVo.searchKeywordTo];
    this.searchVo.useYn = 'Y';    

    this.gridList = new wjcCore.CollectionView<any>([]); // 목록 비우기
    this.paging.init();

    this.detlVo = new SmpCodeVo(); // 상세영역 지우기
    this.detlVo.testCheck = ['Y'];

    this.isRegist = false;
    this.detlEdit = false;
  }

  /**
   * grid Initialize : 그리드 초기화
   */
  public event_initGrid(flexGrid: WjFlexGrid){
    const gridLayout = [
      {header: 'L_COMN_CD_ID',    binding: 'comnCd',       width: '*', minWidth: 100, align: 'center'},
      {header: 'L_COMN_CD_NM',    binding: 'comnCdNm',     width: '*'},
      {header: 'L_COMN_CD_DESC',  binding: 'cdDesc',       width: '2*'},
      {header: 'L_BSOP_CLSF_CD',  binding: 'bsopClsfCd',   width: '*', align: 'center', dataMap: WijmoUtil.buildDataMap('COM_0022')},
      {header: 'L_UPR_COMN_CD',   binding: 'uprComnCd',    width: '*', align: 'center'},
      {header: 'L_XTRN_OFR_YN',   binding: 'xtrnOfrYn',    width: '*', align: 'center', dataMap: WijmoUtil.buildDataMap('COM_0016')},
      {header: '*L_USE_YN!(%)',   binding: 'useYn',        width: '*', align: 'center', dataMap: WijmoUtil.buildDataMap('COM_0016')},
      {header: 'L_REGST',         binding: 'frstRegstId',  width: '*', align: 'center'},
      {header: 'L_RGSR_DT',       binding: 'frstRgsrDttm', width: '*', align: 'center'}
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
  public cmmCodeService_selectListCode(pageIndex: number){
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
      this.detlVo = new SmpCodeVo(); // Detail 초기화
      this.isRegist = false;
      this.detlEdit = false;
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
      this.detlVo = ObjectUtil.copy(this.gridList.currentItem); // 상세영역 데이터와 그리드 데이터의 바인딩을 해제하기 위해 데이터 복제
      this.detlEdit = true;
    }
  }

  /**
   * [New]Button 처리 : 등록작업 준비
   */
  public click_New(){
    this.gridList.currentPosition = -1;
    this.detlVo = new SmpCodeVo(); // 입력폼 초기화
    this.detlVo.testCheck = ['Y'];
    this.detlVo.useYn = 'Y';
    this.isRegist = true; // 버튼활성화여부 처리
    this.detlEdit = true;
  }

  /**
   * [Regist]Button 처리 : cmmCodeService.insertCode 호출
   */
  public click_Regist(){
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if(validResult !== 'true'){ // Form Validation 결과 이상이 있는 경우
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
      return;
    }
    // 샘플에서 코드테이블로 CUD하지 마세요.
    /*this.cmmCodeService.insertCode(this.detlVo).subscribe(res => {
      this.formUtil.toastrMessage('info', 'msg.00084', 'T_INFO');
      this.cmmCodeService_selectListCode(0); // 첫번째 페이지 조회
    });*/
    this.formUtil.toastrMessage('info', 'msg.00084', 'T_INFO');
    this.cmmCodeService_selectListCode(0); // 첫번째 페이지 조회
  }

  /**
   * [Update]Button 처리 : cmmCodeService.updateCode 호출
   */
  public click_Update(){
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if(validResult !== 'true'){ // Form Validation 결과 이상이 있는 경우
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
      return;
    }
    if(this.businessValidation(this.detlVo)){ // 추가 Business Validation
      // 샘플에서 코드테이블로 CUD하지 마세요.
      /*this.cmmCodeService.updateCode(this.detlVo).subscribe(res => {
        this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
        this.cmmCodeService_selectListCode(this.searchVo.pageIndex); // 현재 페이지 조회
      });*/
      this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
      this.cmmCodeService_selectListCode(this.searchVo.pageIndex); // 현재 페이지 조회
    }
  }

  /**
   * Business Validation이 필요한 경우, Form Validation 이후 별도 진행
   */
  private businessValidation(vo: SmpCodeVo){
    let message = '';
    if(StringUtil.isBlank(vo.cdDesc)){
      message = '코드에 대한 설명을 달아주세요.';
      this.formUtil.modalMessage('warning', message, 'T_CFRM_RSLT');
      return false;
    }
    return true;
  }

  /**
   * [Delete]Button 처리 : cmmCodeService.deleteCode 호출
   */
  public click_Delete(){
    if(StringUtil.isBlank(this.detlVo.comnCd)){
      this.formUtil.modalMessage('warning', 'msg.00087', 'T_WARN'); // 삭제대상을 확인할 수 없습니다.
      return;
    }
    this.formUtil.confirmMessage((confirmResult: boolean)=>{ 
      if(confirmResult){ // 확인버튼 클릭의 경우
        // 샘플에서 코드테이블로 CUD하지 마세요.
        /*this.cmmCodeService.deleteCode(this.detlVo).subscribe(res => {
          this.formUtil.modalMessage('info', 'msg.00086', 'T_INFO');
          this.cmmCodeService_selectListCode(0); // 첫번째 페이지 조회
        });*/
        this.formUtil.modalMessage('info', 'msg.00086', 'T_INFO');
        this.cmmCodeService_selectListCode(0); // 첫번째 페이지 조회
      }
    }, 'msg.00004', 'L_CFRM'); // 삭제하시겠습니까?
  }

  /**
   * History icon 클릭시 이력정보 표시
   */
  public click_History(){
    this.formUtil.showHistory(this.detlVo);
  }

  /**
   * SearchRange Change Event : 범위달력 처리 이벤트
   */
  public event_changedRange(value: Array<string>): void{
    this.searchVo.searchKeywordFrom = value[0];
    this.searchVo.searchKeywordTo = value[1];
  }

}

