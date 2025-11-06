import { Component, OnInit, AfterViewInit, ViewChild, ElementRef } from '@angular/core';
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
import { ObjectUtil } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
import { ItemInf } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { CmmGatewayService } from 'cmm-lib';

@Component({
  selector: 'smp-form010',
  templateUrl: './smp-form010.component.html',
  styleUrls: ['./smp-form010.component.css']
})
export class SmpForm010Component extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;

  public searchVo: CmmCodeVo = new CmmCodeVo();
  public searchForm!: FormGroup;

  public detlVo: CmmCodeVo = new CmmCodeVo();
  public detlForm!: FormGroup;
  public gridList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public codeYN: Array<ItemInf> = [];
  
  public isRegist = false;
  public detlEdit = false;
  
  @ViewChild('paging') private paging!: CmmPagingComponent;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmCodeService: CmmCodeService,
    private cmmGateway: CmmGatewayService,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  /**
   * Screen Initialize : 초기값 설정
   */
  ngOnInit() {
    this.pageHeader.title = 'Button';
    this.pageHeader.scrnId = this.scrnId;

    this.searchForm = this.formUtil.getFormGroup(this.searchVo);
    this.detlForm = this.formUtil.getFormGroup(this.detlVo);
    // 여부코드
    this.codeYN = [
      {item: 'Y', itemNm: 'Yes'},
      {item: 'N', itemNm: 'NO'}
    ];
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      // this.click_Reset();
    }); 
  }

  /**
   * grid Initialize : 그리드 초기화
   * 헤더 및 컬럼의 레이아웃을 정의한다.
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
   * Search Form Initialize : 조회영역 초기화
   */
  public click_Reset(){
    let message = '1. 조회조건을 초기화한다.<br>';
    message += '2. 목록 및 페이징을 초기화한다.<br>';
    message += '3. 상세영역 및 버튼상태를 초기화한다.<br>';
    this.formUtil.toastrMessage('info', message, '화면초기화');

    this.searchVo.comnCd = '';
    this.searchVo.comnCdNm = '';
    this.searchVo.useYn = 'Y';

    this.gridList = new wjcCore.CollectionView<any>([]); // 목록 비우기
    this.detlVo = new CmmCodeVo(); // 상세영역 지우기
    this.paging.init();
  }

  /**
   * Search Form Send : 목록 조회
   */
  public click_Search(){
    let message = '1. 목록을 조회한다.<br>';
    message += '2. 상세영역 및 버튼상태를 초기화한다.<br>';
    this.formUtil.toastrMessage('info', message, '목록조회');

    const validResult = this.formUtil.formValidMessage(this.searchForm, this.searchVo);
    if(validResult === 'true'){
      this.cmmCodeService_selectListCode(0);
    }else{
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  public click_callBatch(){
    console.log('click_callbatch');
    this.cmmGateway.get(`api/sam/batch/getScdfAPIList.do`).subscribe(res => {
      console.log("res="+res);
    });
  }

  public click_callBatch2(){
    console.log('click_callbatch2');
    this.cmmGateway.post(`api/sam/batch/executeTask.do`, 'DB to DB').subscribe(res => {
      if(res.resultVo.resultNm === 'success'){// 배치 정상 실행에 따른 메세지 출력
        alert('정상 실행됨');
      }else if(res.resultVo.resultNm === 'fail'){// 배치 비정상 실행에 따른 메세지 출력
        alert('배치 실행 오류 발생함');
      }
    });
  }

  /**
   * cmmCodeService.selectListCode
   */
  public cmmCodeService_selectListCode(pageIndex: number){
    this.searchVo.pageIndex = pageIndex;
    this.cmmCodeService.selectListCode(this.searchVo).subscribe(res => {
      if(res.resultList.length > 0){
        this.gridList = new wjcCore.CollectionView(res.resultList);
        this.paging.pagingInfo = res.paginationInfo;
      }else{
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.gridList = new wjcCore.CollectionView<any>([]);
        this.paging.init();
      }
      this.gridList.currentPosition = -1; // 목록 select 해제
      this.detlVo = new CmmCodeVo(); // Detail 초기화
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
      this.detlEdit = true;
      this.detlVo = ObjectUtil.copy(this.gridList.currentItem); // 상세영역 데이터와 그리드 데이터의 바인딩을 해제하기 위해 데이터 복제
    }
  }

  /**
   * Grid Control Button Event
   */
  public click_newGrid(){
    const message = '그리드 상세영역을 등록대기상태로 한다.<br>';
    this.formUtil.toastrMessage('info', message, '그리드 신규버튼');
  }

  public click_saveGrid(){
    let message = '1. [신규버튼]->[내역기재]->[저장] : 그리드 상세내역을 신규등록한다.<br>';
    message += '2. [그리드Row선택]->[내역수정]->[저장] : 그리드 상세내역을 수정한다.';
    this.formUtil.toastrMessage('info', message, '그리드 저장버튼');
  }

  public click_delGrid(){
    let message = '1. [신규등록건]->[삭제] : 그리드 목록에서 삭제한다.<br>';
    message += '2. [기존등록건]->[삭제] : 그리드 목록에서 처리상태를 삭제로 표시한다.';
    this.formUtil.toastrMessage('info', message, '그리드 삭제버튼');
  }

  public click_addRowGrid(){
    let message = '그리드에 새로운 행을 추가한다.';
    message += '그리드에 직접 에디팅을 할때 적용한다.';
    this.formUtil.toastrMessage('info', message, '행추가');
  }

  public click_delRowGrid(){
    let message = '그리드에 선택된 행을 삭제한다.';
    message += '그리드에 직접 에디팅을 할때 적용한다.';
    this.formUtil.toastrMessage('info', message, '행삭제');
  }

  public click_etcActionGrid(){
    const message = '기타 그리드를 제어하는 버튼';
    this.formUtil.toastrMessage('info', message, '기타');
  }

  /**
   * [New]Button 처리 : 등록작업 준비
   */
  public click_New(){
    const message = '등록작업을 위해 상세영역을 등록대기상태로 전환한다.';
    this.formUtil.toastrMessage('info', message, '신규버튼');

    this.detlVo = new CmmCodeVo(); // 입력폼 초기화
    this.isRegist = true; // 버튼활성화여부 처리
    this.detlEdit = true;
  }

  /**
   * [Regist]Button 처리 : cmmCodeService.insertCode 호출
   */
  public click_Regist(){
    const message = '데이터를 서버로 전송하여 등록작업을 수행한다.';
    this.formUtil.toastrMessage('info', message, '등록버튼');
  }

  /**
   * [Update]Button 처리 : cmmCodeService.updateCode 호출
   */
  public click_Update(){
    const message = '데이터를 서버로 전송하여 수정작업을 수행한다.';
    this.formUtil.toastrMessage('info', message, '수정버튼');
  }

  /**
   * [Delete]Button 처리 : cmmCodeService.deleteCode 호출
   */
  public click_Delete(){
    const message = '데이터를 서버로 전송하여 삭제작업을 수행한다.';
    this.formUtil.toastrMessage('info', message, '삭제버튼');
  }

  /**
   * History icon 클릭시 이력정보 표시
   */
  public click_History(){
    this.formUtil.showHistory(this.detlVo);
  }

  /**
   * 좌측버튼
   */
  public click_routeLink(){
    const message = 'route를 통해 특정화면으로 이동한다.';
    this.formUtil.toastrMessage('info', message, '화면이동 버튼');
  }

  public click_searchPopup(){
    let message = '1. 조회성 팝업버튼에 적용한다.<br>';
    message += '2. 결재와 같이 등록용 팝업의 경우에는 트랜잭션버튼 기준을 따른다.';
    this.formUtil.toastrMessage('info', message, '조회팝업 버튼');
  }

  public click_exportExcel(){
    const message = '엑셀 다운로드시 적용';
    this.formUtil.toastrMessage('info', message, '엑셀다운로드 버튼');
  }

  public click_buttonInForm(){
    const message = '폼영역 안에 버튼삽입';
    this.formUtil.toastrMessage('info', message, '폼안에 버튼');
  }

  /**
   * 버튼컬러
   */
  public click_primary(){
    let message = '개별 화면에서 가장 주요한 메인버튼을 표시<br>';
    message += '예) 등록화면의 [등록], 심사화면의 [심사]';
    this.formUtil.toastrMessage('info', message, '주요메인 버튼');
  }

  public click_success(){
    const message = '엑셀처리와 관련된 버튼 표시';
    this.formUtil.toastrMessage('info', message, '엑셀처리 버튼');
  }

  public click_info(){
    const message = '메인버튼과 삭제버튼 외의 서버로 전송되는 처리버튼';
    this.formUtil.toastrMessage('info', message, '수정 버튼');
  }

  public click_warning(){
    const message = '취소처리나 삭제처리를 서버로 요청하는 버튼';
    this.formUtil.toastrMessage('info', message, '삭제 버튼');
  }

  public click_danger(){
    const message = '시스템에서 필요시 사용. 응용팀 미사용';
    this.formUtil.toastrMessage('info', message, '시스템 버튼');
  }

  public click_result(){
    const message = '검색영역 조회 및 신규(등록대기상태) 설정시 적용';
    this.formUtil.toastrMessage('info', message, '신규 버튼');
  }

  public click_grid(){
    const message = '행추가, 행삭제 등 그리드를 제어하는 경우 적용';
    this.formUtil.toastrMessage('info', message, '그리드 제어 버튼');
  }

  public click_popup(){
    let message = '조회용 팝업에 적용<br>';
    message += '심사 및 결재와 같이 등록작업을 위한 팝업의 경우, 메인 및 수정버튼 적용';
    this.formUtil.toastrMessage('info', message, '팝업 버튼');
  }

  public click_link(){
    const message = 'route를 통해 특정화면으로 이동한다.';
    this.formUtil.toastrMessage('info', message, '화면이동 버튼');
  }

  public click_default(){
    let message = '기타 정의되지 않은 버튼에 적용';
    message += '초기화, 인쇄, 탐색기, 히스토리, 기타';
    this.formUtil.toastrMessage('info', message, '기본 버튼');
  }

  public click_print(event){
    console.log(event);
  }

  public click_checkClick(){
    console.log('=click=');
    // this.formUtil.toastrMessage('info', 'click!!', '[cmmBlur]');
  }


}
