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
import { PageHeaderVo } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { CmmCodeVo } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { CmmPagingComponent } from 'cmm-lib';
import { SmpCodeVo } from '../../model/smp-code-vo';
import { SmpDynamicService } from '../../services/smp-dynamic.service';
import { ComDynamicInputComponent } from 'com-lib';

@Injectable()
export class SmpDynamic003ResolveService {
  constructor(
    private cmmCodeService: CmmCodeService
  ) { }

  public codeSet = 'COM_0016, COM_0022';
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return this.cmmCodeService.setCodeList(this.codeSet);
  }
}

/**
 * Dynamic Column 적용 예제
 * Jeong SeungJin
 */
@Component({
  selector: 'smp-dynamic003',
  templateUrl: './smp-dynamic003.component.html',
  styleUrls: ['./smp-dynamic003.component.css']
})
export class SmpDynamic003Component extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;
  
  public searchVo: CmmCodeVo = new CmmCodeVo();
  public searchForm!: FormGroup;
  public detlVo: SmpCodeVo = new SmpCodeVo();
  // public detlForm: FormGroup;

  public gridList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  public searchRange: Array<string> = [];
  public dynamicLayout = [];
  public isRegist = false; // 등록준비상태
  public detlEdit = false; // 상세영역 수정상태
  
  @ViewChild('paging') private paging!: CmmPagingComponent;
  @ViewChild('dynamicInput') private dynamicInput!: ComDynamicInputComponent;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmCodeService: CmmCodeService,
    private smpDynamicService: SmpDynamicService,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit(): void {
    this.pageHeader.title = 'Dynamic Column Sample';
    this.pageHeader.scrnId = this.scrnId;
    this.pageHeader.pageGuide = [];

    this.searchForm = this.formUtil.getFormGroup(this.searchVo, this.searchVo.searchValid);
    // this.detlForm = this.formUtil.getFormGroup(this.detlVo, this.detlVo.inputValid);

    this.smpDynamicService.selectLayout('form018')?.subscribe((res: any) => {
      this.dynamicLayout = res.resultList;
    });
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
    this.searchVo.useYn = 'Y';    

    this.gridList = new wjcCore.CollectionView<any>([]); // 목록 비우기
    this.paging.init();

    this.detlVo = new SmpCodeVo(); // 상세영역 지우기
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
   * 조회버튼 클릭
   */
  public click_Search(){
    const validResult = this.formUtil.formValidMessage(this.searchForm, this.searchVo);
    if(validResult === 'true'){
      this.cmmCodeService_selectListCode(0);
    }else{
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * 목록 조회
   */
  public cmmCodeService_selectListCode(pageIndex: number){
    this.searchVo.pageIndex = pageIndex;
    this.cmmCodeService.selectListCode(this.searchVo).subscribe(res => {
      if(ArrayUtil.isNotEmpty(res.resultList)){
        this.gridList = new wjcCore.CollectionView(res.resultList);
        this.paging.pagingInfo = res.paginationInfo;
      }else{
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.gridList = new wjcCore.CollectionView<any>([]);
        this.paging.init();
      }
      this.gridList.currentPosition = -1;
      this.detlVo = new SmpCodeVo();
      this.isRegist = false;
      this.detlEdit = false;
    });
  }

  /**
   * PagingInfo Change Event
   */
  public event_changedPagingInfo(pagingInfo: PaginationInfoVo){
    this.formUtil.pagingToVo(this.searchVo, pagingInfo);
    if(pagingInfo.totalRecordCount > 0){
      this.cmmCodeService_selectListCode(this.searchVo.pageIndex);
    }
  }

  /**
   * Grid Select Event
   */
  public event_selectGrid(event: wjcGrid.CellRangeEventArgs){
    this.isRegist = false;
    if(event.row >= 0){
      this.detlVo = this.smpDynamicService.selectDetlData(this.gridList.currentItem); // 상세데이터 매핑
      // this.detlVo = ObjectUtil.copy(this.gridList.currentItem);
      this.detlEdit = true;
    }
  }

  /**
   * [New]Button 처리 : 등록작업 준비
   */
  public click_New(){
    this.gridList.currentPosition = -1;
    this.detlVo = new SmpCodeVo();
    // 동적컬럼 초기값 세팅
    this.formUtil.setDynamicData(this.detlVo.dynamicData, 'useYn', 'N');
    this.formUtil.setDynamicData(this.detlVo.dynamicData, 'bsopClsfCd', 'COM');
    this.formUtil.setDynamicData(this.detlVo.dynamicData, 'xtrnOfrYn', 'Y');
    this.isRegist = true;
    this.detlEdit = true;
  }

  /**
   * [Regist]Button 처리 : cmmCodeService.insertCode 호출
   */
  public click_Regist(){
    const validResult = this.dynamicInput.validForm(); // 동적컬럼 Validation
    if(validResult !== 'true'){
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
      return;
    }
    
    this.formUtil.toastrMessage('info', 'msg.00084', 'T_INFO');
    this.cmmCodeService_selectListCode(0);
  }

  /**
   * [Update]Button 처리 : cmmCodeService.updateCode 호출
   */
  public click_Update(){
    const validResult = this.dynamicInput.validForm();
    if(validResult !== 'true'){
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
      return;
    }
    
    this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
    this.cmmCodeService_selectListCode(this.searchVo.pageIndex);
  }

  /**
   * [Delete]Button 처리 : cmmCodeService.deleteCode 호출
   */
  public click_Delete(){
    const keyProp = this.detlVo.dynamicData.find(item => item.propNm === 'comnCd');
    if(StringUtil.isBlank(keyProp.value)){
      this.formUtil.modalMessage('warning', 'msg.00087', 'T_WARN'); // 삭제대상을 확인할 수 없습니다.
      return;
    }
    this.formUtil.confirmMessage((confirmResult: boolean)=>{ 
      if(confirmResult){ // 확인버튼 클릭의 경우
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

