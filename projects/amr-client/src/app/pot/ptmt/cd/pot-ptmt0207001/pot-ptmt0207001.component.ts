import { Component, Injectable, OnInit, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { FormArray, FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';
import { BsModalRef } from 'ngx-bootstrap/modal';

import * as wjcCore from '@grapecity/wijmo';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';

import { ObjectUtil } from 'cmm-lib';
import { ArrayUtil } from 'cmm-lib';
import { StringUtil } from 'cmm-lib';
import { WijmoUtil } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { ItemInf } from 'cmm-lib';
import { PageHeaderVo } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { CmmLangVo } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
import { CmmLocaleService, LocaleConstants } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { CmmPagingComponent } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { PotPtmtComnCdDetlVo } from '../model/pot-ptmt-comncd-detl-vo';
import { PotPtmtComnCdVo } from '../model/pot-ptmt-comncd-vo';
import { PotPtmtComnCdService } from '../service/pot-ptmt-comncd.service';

@Injectable()
export class PotPtmt0207001ResolveService {
  constructor(
    private comCodeService: CmmCodeService
  ) { }

  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return Promise.all([
      this.comCodeService.setComCodeList('COM_0022, COM_0016, COM_0057')
    ]);
  }
}

/**
 * 공통코드 관리
 *
 * jsj
 */
@Component({
  selector: 'pot-ptmt0207001',
  templateUrl: './pot-ptmt0207001.component.html',
  styleUrls: ['./pot-ptmt0207001.component.css']
})
export class PotPtmt0207001Component extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;

  public searchVo: PotPtmtComnCdVo = new PotPtmtComnCdVo();
  public searchForm: FormGroup;

  public comnCdVo: PotPtmtComnCdVo = new PotPtmtComnCdVo();
  public comnCdForm: FormGroup;

  public searchDetlVo: PotPtmtComnCdDetlVo = new PotPtmtComnCdDetlVo();
  public detlCdVo: PotPtmtComnCdDetlVo = new PotPtmtComnCdDetlVo();
  public detlCdForm: FormGroup;
  
  public comLangVo: CmmLangVo = new CmmLangVo();

  public comnCdList: wjcCore.CollectionView;
  public detlCdList: wjcCore.CollectionView;

  public uprComnCdList: Array<ItemInf> = new Array<ItemInf>();
  public uprCdValList: Array<ItemInf> = new Array<ItemInf>();

  public popupRef: BsModalRef;
  public comnRegist = false;
  public detlRegist = false;
  public comnEdit = false;
  public detlEdit = false;
  public pDmscLangCd: string;

  @ViewChild('paging') private paging: CmmPagingComponent;
  @ViewChild('detlPaging') private detlPaging: CmmPagingComponent;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmCodeService: CmmCodeService,
    private potiPmCdService: PotPtmtComnCdService,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  /**
   * Screen Initialize
   */
   ngOnInit() {
    this.pageHeader.title = 'T_COMN_CD_MGMT';
    this.pageHeader.scrnId = this.scrnId;

    this.searchForm = this.formUtil.getFormGroup(this.searchVo, this.searchVo.searchValid);
    this.comnCdForm = this.formUtil.getMultiFormGroup(this.comnCdVo
      , [{field:'langList', validator:this.comLangVo.inputValid, formVo: this.comLangVo}]
      , this.comnCdVo.registerValid);
    this.detlCdForm = this.formUtil.getMultiFormGroup(this.detlCdVo
      , [{field:'langList', validator:this.comLangVo.inputValid, formVo: this.comLangVo}]
      , this.detlCdVo.registerValid);

    this.pDmscLangCd = this.cmmCodeService.getParam('P_DMSC_LANG_CD');
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_Reset(); // 검색조건 초기화
    });
  }

  /**
   * 초기화
   */
   public click_Reset(){
    this.searchVo = new PotPtmtComnCdVo();
    this.searchVo.locale = LocaleConstants.locale;

    this.comnCdList = new wjcCore.CollectionView<any>([]);
    this.paging.init();
    
    this.detl_Reset();
  }

  private detl_Reset(){
    this.comnCdVo = new PotPtmtComnCdVo();
    this.initLangList(this.comnCdForm, this.comnCdVo);

    this.searchDetlVo = new PotPtmtComnCdDetlVo();
    this.detlCdList = new wjcCore.CollectionView<any>([]);
    this.detlPaging.init();

    this.detlCdVo = new PotPtmtComnCdDetlVo();
    this.initLangList(this.detlCdForm, this.detlCdVo);

    this.comnRegist = false;
    this.detlRegist = false;
    this.comnEdit = false;
    this.detlEdit = false;
  }

  /**
   * initLangList
   */
  public initLangList(frmObj: FormGroup, voObj: any){
    // 현재값 초기화
    const control = <FormArray>frmObj.controls['langList'];
    if(control.length>0){
      const len = control.length;
      for(let i = 0; i < len ; i++){
        control.removeAt(0);
      }
    }

    // 언어목록을 공통코드 기준으로 초기화
    const com0057 = this.cmmCodeService.codeList.get('COM_0057');
    for ( let i = 0; i < com0057.length; i++ ) {
      const langTempVo = new CmmLangVo();
      langTempVo.langCd = com0057[i].item;
      langTempVo.langCn = '';
      control.push(this.initCmmLangVo(voObj, langTempVo));
    }
  }

  /**
   * 언어코드 추가
   */
  public initCmmLangVo(voObj: any, vo: CmmLangVo){
    voObj.langList.push(vo);
    return this.formUtil.getFormGroup(vo, vo.inputValid);
  }

  /**
   * 공통코드 그리드
   */
  public event_initGrid(flexGrid: WjFlexGrid){
    const gridLayout = [
      {header: 'L_NO',              binding: 'rnum',         width: 60,   align: 'center'}, // 번호
      {header: 'L_COMN_CD',         binding: 'comnCd',       width: '*',  align: 'center'}, // 공통코드
      {header: 'L_COMN_CD_NM',      binding: 'comnCdNm',     width: '2*', align: 'left'}, // 공통코드명
      {header: 'L_UPR_COMN_CD',     binding: 'uprComnCdNm',  width: '2*', align: 'left'}, // 상위공통코드
      {header: 'L_COMN_CD_DESC',    binding: 'cdDesc',       width: '2*', align: 'left'}, // 공통코드설명
      {header: 'L_USE_YN',          binding: 'useYn',      width: '*',  align: 'center', dataMap: WijmoUtil.buildDataMap('COM_0016')} // 사용여부
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
    WijmoUtil.setTooltip(flexGrid, [2, 3, 4]);
  }

  /**
   * 공통코드상세 그리드
   */
  public event_detl_initGrid(detlGrid: WjFlexGrid){
    const gridLayout = [
      {header: 'L_NO',             binding: 'rnum',             width: 60,   align: 'center'}, // 번호
      {header: 'L_CD_VDVAL',       binding: 'detlCdVdval',      width: '*',  align: 'center'}, // 코드유효값
      {header: 'L_COMN_CD_DTL_NM', binding: 'cdVdvalNm',        width: '2*', align: 'left'}, // 코드유효값명
      {header: 'L_UPR_CD_VDVAL',   binding: 'detlUprCdVdvalNm', width: '*',  align: 'left'}, // 상위코드유효값명
      {header: 'L_SORT_ORDR',      binding: 'detlSortOrdr',     width: '*',  align: 'center'}, // 정렬순서
      {header: 'L_USE_YN',         binding: 'detlUseYn',      width: '*',  align: 'center', dataMap: WijmoUtil.buildDataMap('COM_0016')} // 사용여부
    ];
    const grid = new ColumnProvider(detlGrid, gridLayout);
    WijmoUtil.setTooltip(detlGrid, [2]);
  }

  /**
   * 공통코드 조회
   */
  public click_Search(){
    const validResult = this.formUtil.formValidMessage(this.searchForm, this.searchVo);
    if(validResult === 'true'){
      this.PotPtmtComnCdService_selectComnCdList(0);
    }else{
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * 공통코드 목록 조회
   */
  public PotPtmtComnCdService_selectComnCdList(pageIndex: number){
    this.searchVo.pageIndex = pageIndex;
    this.potiPmCdService.selectComnCdList(this.searchVo).subscribe(res => {
      if(ArrayUtil.isNotEmpty(res.resultList)) {
        this.comnCdList = new wjcCore.CollectionView(res.resultList);
        this.paging.pagingInfo = res.paginationInfo;
      }else{
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.comnCdList = new wjcCore.CollectionView<any>([]);
        this.paging.init();
      }
      this.comnCdList.currentPosition = -1;
      this.detl_Reset();
    });
  }

  /**
   * 공통코드 페이지 이동
   */
  public event_changedPagingInfo(pagingInfo: PaginationInfoVo){
    this.formUtil.pagingToVo(this.searchVo, pagingInfo); // 페이지정보 SearchVo에 세팅
    if(pagingInfo.totalRecordCount > 0){ 
      this.PotPtmtComnCdService_selectComnCdList(this.searchVo.pageIndex); // 목록 재조회
    }
  }

  /**
   * 공통코드 그리드 선택
   */
  public event_selectGrid(value:any){
    if(value.row >= 0){
      this.event_changeBsopClsfCd(this.comnCdList.currentItem.bsopClsfCd); // 상위코드 조회
      this.comnCdVo = ObjectUtil.copy(this.comnCdList.currentItem);
      this.comnRegist = false;
      this.comnEdit = true;
      this.PotPtmtComnCdService_selectComnCdDetlList(0);
    }
  }

  /**
   * 공통코드상세 목록 조회
   */
  public PotPtmtComnCdService_selectComnCdDetlList(pageIndex: number){
    this.searchDetlVo.pageIndex = pageIndex;
    this.searchDetlVo.comnCd = this.comnCdVo.comnCd;
    this.potiPmCdService.selectComnCdDetlList(this.searchDetlVo).subscribe(res => {
      if(ArrayUtil.isNotEmpty(res.resultList)) {
        this.detlCdList = new wjcCore.CollectionView(res.resultList);
        this.detlPaging.pagingInfo = res.paginationInfo;
      }else{
        this.detlCdList = new wjcCore.CollectionView<any>([]);
        this.detlPaging.init();
      }
      this.detlCdList.currentPosition = -1;
      this.detlCdVo = new PotPtmtComnCdDetlVo();
      this.initLangList(this.detlCdForm, this.detlCdVo);
      this.detlRegist = false;
      this.detlEdit = false;
    });
  }

  /**
   * 공통코드상세 페이지 이동
   */
  public event_detl_changedPagingInfo(pagingInfo: PaginationInfoVo){
    this.formUtil.pagingToVo(this.searchDetlVo, pagingInfo); 
    if(pagingInfo.totalRecordCount > 0){ 
      this.PotPtmtComnCdService_selectComnCdDetlList(this.searchDetlVo.pageIndex);
    }
  }

  /**
   * 공통코드상세 그리드 선택
   */
  public event_detl_selectGrid(value:any){
    if(value.row >= 0){
      this.detlCdVo = ObjectUtil.copy(this.detlCdList.currentItem);
      this.detlRegist = false;
      this.detlEdit = true;
      this.event_changeUprComnCd(this.detlCdVo.detlUprComnCd);
    }
  }

  /**
   * 공통코드 신규 버튼 클릭
   */
  public click_New(){
    this.comnCdVo = new PotPtmtComnCdVo();
    this.initLangList(this.comnCdForm, this.comnCdVo);
    this.comnCdVo.xtrnOfrYn = 'N';
    this.comnCdVo.useYn = 'Y';

    this.detlCdList = new wjcCore.CollectionView<any>([]);
    this.detlPaging.init();
    this.detlCdVo = new PotPtmtComnCdDetlVo();
    this.initLangList(this.detlCdForm, this.detlCdVo);

    this.comnRegist = true;
    this.comnEdit = true;
    this.detlRegist = false;
    this.detlEdit = false;
  }

  /**
   * 공통코드 등록
   */
  public click_Regist(){
    // 자국어 필수 체크
    for(let i = 0 ; i < this.comnCdVo.langList.length; i++){
      if( this.comnCdVo.langList[i].langCd === this.pDmscLangCd &&
          this.comnCdVo.langList[i].langCn === '' ){
        // 자국어는 필수 입력 항목입니다.
        this.formUtil.toastrMessage('warning', 'msg.03576', 'T_WARN');
        return;
      }
    }

    const validResult = this.formUtil.formValidMessage(this.comnCdForm, this.comnCdVo);
    if(validResult === 'true'){
      this.potiPmCdService.insertComnCd(this.comnCdVo).subscribe(res => {
        if(res.resultVo.resultNm === 'success'){
          this.formUtil.toastrMessage('info', 'msg.00084', 'T_INFO');
          this.PotPtmtComnCdService_selectComnCdList(0); // 첫번째 페이지 조회
        } else if(res.resultVo.resultNm === 'noneUprComnCd'){
          this.formUtil.modalMessage('warning', 'msg.00294', 'T_WARN');
        } else if(res.resultVo.resultNm === 'duplication'){
          const str = this.localeService.translate('L_COMN_CD');
          const msg = this.localeService.messageformat('msg.00092', [str]);
          this.formUtil.modalMessage('warning', msg, 'T_WARN');
        }
      });
    }else{
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * 공통코드 수정
   */
   public click_Update(){
    if(StringUtil.isBlank(this.comnCdVo.comnCd)){
      this.formUtil.modalMessage('warning', 'msg.00098', 'T_CFRM_RSLT');
      return;
    }

    // 자국어 필수 체크
    for(let i = 0 ; i < this.comnCdVo.langList.length; i++){
      if( this.comnCdVo.langList[i].langCd === this.pDmscLangCd &&
          this.comnCdVo.langList[i].langCn === '' ){
        // 자국어는 필수 입력 항목입니다.
        this.formUtil.toastrMessage('warning', 'msg.03576', 'T_WARN');
        return;
      }
    }

    const validResult = this.formUtil.formValidMessage(this.comnCdForm, this.comnCdVo);
    if(validResult === 'true'){ 
      this.potiPmCdService.updateComnCd(this.comnCdVo).subscribe(res => {
        if(res.resultVo.resultNm === 'success'){
          this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
          this.PotPtmtComnCdService_selectComnCdList(this.searchVo.pageIndex);
        } else if(res.resultVo.resultNm === 'noneUprComnCd'){
          this.formUtil.modalMessage('warning', 'msg.00294', 'T_WARN');
        }
      });
    }else{ // 이상이 있는 경우
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * 공통코드 삭제
   */
  public click_Delete(){
    if(StringUtil.isBlank(this.comnCdVo.comnCd)){
      this.formUtil.modalMessage('warning', 'msg.00087', 'T_CFRM_RSLT');
      return;
    }
    this.formUtil.confirmMessage((confirmResult)=>{
      if(confirmResult){
        let validResult = false;
        if(StringUtil.isNotBlank(this.comnCdVo.comnCd)){
          validResult = true;
        }
        if(validResult){
          this.potiPmCdService.deleteComnCd(this.comnCdVo).subscribe(res => {
            if(res.resultVo.resultNm === 'success'){
              this.formUtil.modalMessage('info', 'msg.00086', 'T_INFO');
              this.PotPtmtComnCdService_selectComnCdList(0); // 첫번째 페이지 조회
            }
          });
        }else{ // 이상이 있는 경우
          this.formUtil.modalMessage('warning', 'msg.00087', 'T_WARN');
        }
      }
    }, 'msg.00004', 'L_CFRM');
  }

  /**
   * 공통코드상세 신규 버튼 클릭
   */
  public click_NewDetl(){
    this.detlCdVo = new PotPtmtComnCdDetlVo();
    this.initLangList(this.detlCdForm, this.detlCdVo);
    this.detlCdVo.detlComnCd = this.comnCdVo.comnCd;
    this.detlCdVo.detlCdVdval = this.comnCdVo.cdVdval;
    this.detlCdVo.detlUseYn = 'Y';
    this.detlRegist = true;
    this.detlEdit = true;
  }

  /**
   * 공통코드상세 등록
   */
  public click_RegistDetl(){
    if(StringUtil.isEmpty(this.detlCdVo.detlComnCd)){
      const str = this.localeService.translate('L_COMN_CD');
      const msg = this.localeService.messageformat('msg.00146', [str]);
      this.formUtil.modalMessage('warning', msg, 'T_WARN');
      return;
    }

    // 자국어 필수 체크
    for(let i = 0 ; i < this.detlCdVo.langList.length; i++){
      if( this.detlCdVo.langList[i].langCd === this.pDmscLangCd &&
          this.detlCdVo.langList[i].langCn === '' ){
        // 자국어는 필수 입력 항목입니다.
        this.formUtil.toastrMessage('warning', 'msg.03576', 'T_WARN');
        return;
      }
    }

    const validResult = this.formUtil.formValidMessage(this.detlCdForm, this.detlCdVo);
    if(validResult === 'true'){
      this.potiPmCdService.insertComnCdDetl(this.detlCdVo).subscribe(res => {
        if(res.resultVo.resultNm === 'success'){
          this.formUtil.toastrMessage('info', 'msg.00084', 'T_INFO');
          this.PotPtmtComnCdService_selectComnCdDetlList(0);
        } else if(res.resultVo.resultNm === 'noneUprComnCd'){
          this.formUtil.modalMessage('warning', 'msg.00295', 'T_WARN');
        } else if(res.resultVo.resultNm === 'duplication'){
          const str = this.localeService.translate('L_COMN_CD_DTL');
          const msg = this.localeService.messageformat('msg.00092', [str]);
          this.formUtil.modalMessage('warning', msg, 'T_WARN');
        } else if(res.resultVo.resultNm === 'sortDuplication'){
          const str = this.localeService.translate('L_SORT_ORDR');
          const msg = this.localeService.messageformat('msg.01376', [str]);
          this.formUtil.modalMessage('warning', msg, 'T_WARN');
        }
      });
    }else{ // 이상이 있는 경우
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * 공통코드상세 수정
   */
  public click_UpdateDetl(){
    if(StringUtil.isBlank(this.detlCdVo.detlComnCd) && StringUtil.isBlank(this.detlCdVo.detlCdVdval)){
      this.formUtil.modalMessage('warning', 'msg.00098', 'T_CFRM_RSLT');
      return;
    }

    // 자국어 필수 체크
    for(let i = 0 ; i < this.detlCdVo.langList.length; i++){
      if( this.detlCdVo.langList[i].langCd === this.pDmscLangCd &&
          this.detlCdVo.langList[i].langCn === '' ){
        // 자국어는 필수 입력 항목입니다.
        this.formUtil.toastrMessage('warning', 'msg.03576', 'T_WARN');
        return;
      }
    }

    const validResult = this.formUtil.formValidMessage(this.detlCdForm, this.detlCdVo);
    if(validResult === 'true'){
      this.potiPmCdService.updateComnCdDetl(this.detlCdVo).subscribe(res => {
        if(res.resultVo.resultNm === 'success'){
          this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
          this.PotPtmtComnCdService_selectComnCdDetlList(this.searchDetlVo.pageIndex);
        } else if(res.resultVo.resultNm === 'noneUprComnCd'){
          this.formUtil.modalMessage('warning', 'msg.00295', 'T_WARN');
        } else  if(res.resultVo.resultNm === 'duplication'){
          const str = this.localeService.translate('L_COMN_CD_DTL');
          const msg = this.localeService.messageformat('msg.00092', [str]);
          this.formUtil.modalMessage('warning', msg, 'T_WARN');
        } else if(res.resultVo.resultNm === 'sortDuplication'){
          const str = this.localeService.translate('L_SORT_ORDR');
          const msg = this.localeService.messageformat('msg.01376', [str]);
          this.formUtil.modalMessage('warning', msg, 'T_WARN');
        }
      });
    }else{ // 이상이 있는 경우
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * 공통코드상세 삭제
   */
  public click_DeleteDetl(){
    if(StringUtil.isBlank(this.detlCdVo.detlComnCd) && StringUtil.isBlank(this.detlCdVo.detlCdVdval)){
      this.formUtil.modalMessage('warning', 'msg.00087', 'T_CFRM_RSLT');
      return;
    }
    this.formUtil.confirmMessage((confirmResult)=>{
      if(confirmResult){
        let validResult = false;
        if(StringUtil.isNotBlank(this.detlCdVo.detlComnCd) && StringUtil.isNotBlank(this.detlCdVo.detlCdVdval)){
          validResult = true;
        }
        if(validResult){ 
          this.potiPmCdService.deleteComnCdDetl(this.detlCdVo).subscribe(res => {
            if(res.resultVo.resultNm === 'success'){
              this.formUtil.modalMessage('info', 'msg.00086', 'T_INFO');
              this.PotPtmtComnCdService_selectComnCdDetlList(0); // 첫번째 페이지 조회
            }
          });
        }else{ // 이상이 있는 경우
          this.formUtil.modalMessage('warning', 'msg.00087', 'T_WARN');
        }
      }
    }, 'msg.00004', 'L_CFRM');
  }

  /**
   * 업무분류코드 셀렉트박스 선택 이벤트
   */
  public event_changeBsopClsfCd(value: string){
    const comncdVo: PotPtmtComnCdVo = new PotPtmtComnCdVo();
    comncdVo.bsopClsfCd = value;
    this.potiPmCdService.selectComnCdNms(comncdVo).subscribe(res => {
      if(ArrayUtil.isNotEmpty(res.resultList)) {
        this.uprComnCdList = new Array<ItemInf>();
        for(let i = 0; i < res.resultList.length; i++) {
          this.uprComnCdList.push({item: res.resultList[i].comnCd, itemNm: res.resultList[i].comnCdNm});
        }
      }else{
        this.uprComnCdList = new Array<ItemInf>();
      }
    });
  }

  /**
   * 공통코드상세 상위공통코드 셀렉트박스 선택 이벤트
   */
  public event_changeUprComnCd(value){
    const comncdVo: PotPtmtComnCdVo = new PotPtmtComnCdVo();
    comncdVo.uprComnCd = value;
    this.potiPmCdService.selectComnCdVdvalNms(comncdVo).subscribe(res => {
      if(ArrayUtil.isNotEmpty(res.resultList)) {
        this.uprCdValList = new Array<ItemInf>();
        for(let i = 0; i < res.resultList.length; i++) {
          this.uprCdValList.push({item: res.resultList[i].cdVdval, itemNm: res.resultList[i].cdVdvalNm});
        }
      } else {
        this.uprCdValList = new Array<ItemInf>();
        // 상위공통코드 없을 경우 상위유효코드값도 초기화 해 준다.
        this.detlCdVo.detlUprCdVdval = '';
      }
    });
  }

  /**
   * 공통코드 history 조회
   */
   public click_History(){
    this.formUtil.showHistory(this.comnCdVo);
  }

  /**
   * 공통코드상세 history 조회
   */
  public click_HistoryDetl(){
    this.formUtil.showHistory(this.detlCdVo);
  }

}
