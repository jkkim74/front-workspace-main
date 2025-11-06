import { Component, OnInit, ViewChild, Injectable, ElementRef, AfterViewInit } from '@angular/core';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { BsModalService } from 'ngx-bootstrap/modal';

import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';

import { ObjectUtil, PipeUtil } from 'cmm-lib';
import { ArrayUtil } from 'cmm-lib';
import { DateUtil } from 'cmm-lib';
import { StringUtil } from 'cmm-lib';
import { WijmoUtil } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';
import { PageHeaderVo } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { ItemInf } from 'cmm-lib';
import { FileVo } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
import { CmmFileService } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { CmmFileMultiUploadComponent } from 'cmm-lib';
import { ComIttOrgnMltPopupComponent } from 'com-lib';
import { CmmModalMultiComponent } from 'cmm-lib';
import { CmmPagingComponent } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';

import { LoginUserInfoVo } from '../../../../cmm/model/login-user-info-vo';
import { CmmLoginService } from '../../../../cmm/services/cmm-login.service';
import { PotPtmtNtcMtrService } from '../service/pot-ptmt-ntcmtr.service';
import { PotPtmtNtcMtrVo } from '../model/pot-ptmt-ntcmtr-vo';
import { OgaAprvPrcsVo } from '../../../../com/model/oga-aprv-prcs-vo';
import { OgaAprvRqstPopupComponent } from '../../../../com/popup/oga-aprv-rqst-popup/oga-aprv-rqst-popup.component'; 

@Injectable()
export class PotPtmt0209001ResolveService {
  constructor(
    private comCodeService: CmmCodeService
  ){}

  public codeSet = 'POT_0004, POT_0052, COM_0016, COM_0033, COM_9309';
  // COM_9309: 공지사항 처리상태코드
  // D01(접수), I01(결재요청), J02(반려/재검토), J03(기각), N03(완료)
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot){
    return this.comCodeService.setCodeList(this.codeSet);
  }
}

/**
 * 공지사항 관리
 *
 * jsj
 */
@Component({
  selector: 'pot-ptmt0209001',
  templateUrl: './pot-ptmt0209001.component.html',
  styleUrls: ['./pot-ptmt0209001.component.css']
})
export class PotPtmt0209001Component extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;
  
  public searchVo: PotPtmtNtcMtrVo = new PotPtmtNtcMtrVo();
  public searchForm: FormGroup;
  public searchRange: Array<string>;

  public detlVo: PotPtmtNtcMtrVo = new PotPtmtNtcMtrVo();
  public detlForm: FormGroup;

  public gridList: wjcCore.CollectionView;
  public indivList: wjcCore.CollectionView;

  public loginUserInfoVo: LoginUserInfoVo;
  public isRegist = false; // 등록준비상태
  public detlEdit = false; // 상세영역 수정상태
  public ntcManagerYn = false; // 전체공지관리자 여부
  public cnclYn = false; // 취소가능여부

  /** 팝업 레퍼런스(팝업창) */
  public popupRef: BsModalRef;
  public tabState = 0;

  @ViewChild('paging') private paging: CmmPagingComponent;
  @ViewChild('indivPaging') private indivPaging: CmmPagingComponent;
  @ViewChild('fileUploader') uploader: CmmFileMultiUploadComponent;
  @ViewChild('flexGrid') private flexGrid: WjFlexGrid;
  @ViewChild('indivGrid') private indivGrid: WjFlexGrid;
  @ViewChild('orgnTpMltPopup') public orgnPopup: CmmModalMultiComponent;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmLoginService: CmmLoginService,
    private cmmCodeService: CmmCodeService,
    private cmmFileService: CmmFileService,
    private potPtmtNtcMtrService: PotPtmtNtcMtrService,
    public  elRef: ElementRef
  ) {
    super(elRef);
    this.loginUserInfoVo = this.cmmLoginService.loginUserInfoVo;
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.pageHeader.title = 'T_NTC_MGMT';
    this.pageHeader.scrnId = this.scrnId;

    this.searchForm = this.formUtil.getFormGroup(this.searchVo, this.searchVo.searchValid);
    this.detlForm = this.formUtil.getFormGroup(this.detlVo, this.detlVo.inputValid);
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_Reset();
    });
  }

  /**
   * 권한 확인
   */
  private checkAuthority(){
    const roleId = this.cmmCodeService.getParam('P_ROLE_ID_CMMN_OPTR');
    if(ArrayUtil.findBy(this.loginUserInfoVo.roleList, 'roleId', roleId)){ // 커뮤니티 운영자
      this.ntcManagerYn = true;
    }else{
      this.ntcManagerYn = false;
    }
    this.event_changeNtcPtCd();
  }

  /**
   * 응용분류코드 설정
   */
  public event_changeNtcPtCd(){
    this.detlVo.inputTrgtAppClsfCdVal = [];
    this.detlVo.orgnMgmtCd = '';
    this.orgnPopup.init();
  }

  /**
   * Tab 선택시 이벤트
   */
  public event_selectTab(tabIndex: number, event: any){
    if(!event.hasOwnProperty('tabset')){
      return;
    }
    this.tabState = tabIndex;
    if(tabIndex === 0){
      this.flexGrid.invalidate();
      this.potPtmtNtcMtrService_selectNtcmtrList(0);
    }else if(tabIndex === 1){
      this.indivGrid.invalidate();
      this.potPtmtNtcMtrService_selectIndivNtcmtrList(0);
    }
  }

  /**
   * grid Initialize : 그리드 초기화
   */
  public event_initGrid(flexGrid: WjFlexGrid){
    const gridLayout = [
      {header: 'L_NO',           binding: 'drnum',         width: 60,    align: 'center'},
      {header: 'L_NTCN_TP',      binding: 'ntcTpCd',       width: '*',   align: 'center', dataMap: WijmoUtil.buildDataMap('POT_0004')},
      {header: 'L_TTLE',         binding: 'ntcTtle',       width: '2*',  align: 'left'  },
      {header: 'L_MDPN',         binding: 'mdpnNm',        width: '*',   align: 'left'  },
      {header: 'L_MAKE_DTTM',    binding: 'makeDttm',      width: 120,   align: 'center'},
      {header: 'L_PRTL_BLTN_YN', binding: 'prtlBltnYn',    width: 80,    align: 'center', dataMap: WijmoUtil.buildDataMap('COM_0016')},
      {header: 'L_INQT_CNT',     binding: 'inqtCnt',       width: 80,    align: 'right'}
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
    flexGrid.itemFormatter = this.flexGrid_itemFormatter;
  }

  private flexGrid_itemFormatter(p: wjcGrid.GridPanel, r: number, c: number, cell: HTMLElement) {
    if(p.cellType === wjcGrid.CellType.Cell){ // regular cells
      const cellValue = p.getCellData(r, c, false);
      const binding = p.columns[c].binding;
      var formatValue = p.getCellData(r, c, true);
      switch (binding){
        case 'makeDttm' :
          formatValue = PipeUtil.timestamp(cellValue);
          break;
        default :
          break;
      }

      let html = '';

      if( p.rows[r].dataItem.emrgNtcYn === 'Y' ){
        if(p.rows[r].dataItem.ntcCnclYn === 'Y'){
          html = '<div><s><font color="red">' + formatValue + '</font></s></div>';
        }else{
          html = '<div><font color="red">' + formatValue + '</font></div>';
        }
      }else{
        if(p.rows[r].dataItem.ntcCnclYn === 'Y'){
          html = '<div><s>' + formatValue + '</s></div>';
        }else{
          html = '<div>' + formatValue + '</div>';
        }
      }

      if (cell.innerHTML !== html) {
        cell.innerHTML = html;
      }
    }
  }

  /**
   * 조회영역 초기화
   */
  public click_Reset(){
    this.searchVo = new PotPtmtNtcMtrVo();
    this.searchVo.makeDttmFrom = DateUtil.getToday(-7);
    this.searchVo.makeDttmTo = DateUtil.getToday();
    this.searchRange = [this.searchVo.makeDttmFrom, this.searchVo.makeDttmTo];

    this.gridList = new wjcCore.CollectionView<any>([]);
    this.indivList = new wjcCore.CollectionView<any>([]);
    this.paging.init();
    this.indivPaging.init();
    this.detlVo = new PotPtmtNtcMtrVo();
    this.uploader.setDownloader([]);
    this.orgnPopup.init();

    this.isRegist = false;
    this.detlEdit = false;
    this.cnclYn = false;
    this.checkAuthority();
  }

  /**
   * 목록 조회
   */
  public click_Search(){
    const validResult = this.formUtil.formValidMessage(this.searchForm, this.searchVo);
    if(validResult === 'true'){ // Form Validation
      if(this.tabState === 1){
        this.potPtmtNtcMtrService_selectIndivNtcmtrList(0);
      }else{
        this.potPtmtNtcMtrService_selectNtcmtrList(0);
      }
    }else{
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * PagingInfo Change Event
   */
  public event_changedPagingInfo(pagingInfo: PaginationInfoVo){
    this.formUtil.pagingToVo(this.searchVo, pagingInfo); // 페이지정보 SearchVo에 세팅
    if(pagingInfo.totalRecordCount > 0){ 
      this.potPtmtNtcMtrService_selectNtcmtrList(this.searchVo.pageIndex); // 목록 재조회
    }
  }

  /**
   * PagingInfo Change Event
   */
  public event_indiv_changedPagingInfo(pagingInfo: PaginationInfoVo){
    this.formUtil.pagingToVo(this.searchVo, pagingInfo);
    if(pagingInfo.totalRecordCount > 0){ 
      this.potPtmtNtcMtrService_selectIndivNtcmtrList(this.searchVo.pageIndex);
    }
  }

  /**
   * 그리드 선택
   */
  public event_selectGrid(value: any){
    this.isRegist = false;
    if(value.row >= 0){
      this.detlVo = ObjectUtil.copy(this.gridList.currentItem);
      this.selectDetail();
    }
  }

  /**
   * 개별공지 그리드 선택
   */
  public event_selectIndivGrid(value: any){
    this.isRegist = false;
    if(value.row >= 0){
      this.detlVo = ObjectUtil.copy(this.indivList.currentItem);
      this.selectDetail();
    }
  }

  /**
   * 상세정보 출력
   */
  private selectDetail(){
    // 공자시항 상세정보 조회 및 조회횟수 증가
    this.potPtmtNtcMtrService.selectNtcmtr(this.detlVo).subscribe(res => {
      if(StringUtil.isNotEmpty(res.resultVo)){
        this.detlVo = res.resultVo;
        this.orgnPopup.value = this.detlVo.orgnCd;
        this.orgnPopup.valueNm = this.detlVo.orgnNm;
        this.orgnPopup.displayValueList(); // 조직팝업 표시
        this.selectFileInfo();

        // D01(접수), I01(결재요청), J02(반려/재검토), J03(기각), N03(완료)
        if(StringUtil.splitEqual('I01, N03, J03', this.detlVo.prcsSttsCd)){
          this.detlEdit = false;
        }else{
          this.detlEdit = true;
        }
        // 취소가능여부: 완료아닌 게시건, 포탈게시아닌 게시건, 이미 취소된 게시건은 취소 불가
        if(this.detlVo.prcsSttsCd !== 'N03' || this.detlVo.prtlBltnYn !== 'Y' || this.detlVo.ntcCnclYn === 'Y'){
          this.cnclYn = false;
        }else{
          this.cnclYn = true;
        }
      }else{
        this.formUtil.modalMessage('warning', 'msg.01867', 'T_CFRM_RSLT');
      }
    });
  }

  /**
   * 전체 공지 조회 목록
   */
  public potPtmtNtcMtrService_selectNtcmtrList(pageIndex: number){
    this.searchVo.pageIndex = pageIndex;
    this.searchVo.indivYn = 'N';
    this.potPtmtNtcMtrService.selectNtcmtrList(this.searchVo).subscribe(res => {
      if(ArrayUtil.isNotEmpty(res.resultList)){
        this.gridList = new wjcCore.CollectionView(res.resultList);
        this.paging.pagingInfo = res.paginationInfo;
      }else{
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.gridList = new wjcCore.CollectionView<any>([]);
        this.paging.init();
      }
      this.gridList.currentPosition = -1;
      this.detlVo   = new PotPtmtNtcMtrVo();
      this.uploader.setDownloader([]);
      this.orgnPopup.init();
      this.isRegist = false;
      this.detlEdit = false;
    });
  }

  /**
   * 개별 공지 조회 목록
   */
  public potPtmtNtcMtrService_selectIndivNtcmtrList(pageIndex: number){
    this.searchVo.pageIndex = pageIndex;
    this.searchVo.indivYn = 'Y';
    this.potPtmtNtcMtrService.selectNtcmtrList(this.searchVo).subscribe(res => {
      if(ArrayUtil.isNotEmpty(res.resultList)){
        this.indivList = new wjcCore.CollectionView(res.resultList);
        this.indivPaging.pagingInfo = res.paginationInfo;
      }else{
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.indivList = new wjcCore.CollectionView<any>([]);
        this.indivPaging.init();
      }
      this.indivList.currentPosition = -1;
      this.detlVo = new PotPtmtNtcMtrVo();
      this.uploader.setDownloader([]);
      this.orgnPopup.init();
      this.isRegist = false;
      this.detlEdit = false;
    });
  }

  /**
   * 신규 버튼
   */
  public click_New(){
    this.detlVo = new PotPtmtNtcMtrVo(); // 입력폼 초기화
    this.detlVo.mdpnId = this.loginUserInfoVo.userId;
    this.detlVo.mdpnNm = this.loginUserInfoVo.userNm;
    this.uploader.setDownloader([]);

    this.checkAuthority();
    this.isRegist = true; // 버튼활성화여부 처리
    this.detlEdit = true;
  }

  /**
   * 등록
   */
  public click_Regist(){
    if(this.detlVo.ntcPtCd === '01'){
      this.detlForm.controls['orgnCd'].setValidators([]);
    }else{
      this.detlForm.controls['orgnCd'].setValidators([ValidUtil.required]);
    }
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if(validResult === 'true'){ // Form Validation 결과 이상이 없는 경우
      this.detlVo.fileList = this.uploader.uploadedFilesObj;
      this.potPtmtNtcMtrService.insertNtcmtr(this.detlVo).subscribe(res => {
        this.formUtil.toastrMessage('info', 'msg.00084', 'T_INFO');
        if(this.tabState === 0){
          this.potPtmtNtcMtrService_selectNtcmtrList(0); // 목록 재조회
        }else if(this.tabState === 1){
          this.potPtmtNtcMtrService_selectIndivNtcmtrList(0);
        }
      });
    }else{ // 이상이 있는 경우
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * 수정
   */
  public click_Update(){
    if(this.detlVo.ntcPtCd === '01'){
      this.detlForm.controls['orgnCd'].setValidators([]);
    }else{
      this.detlForm.controls['orgnCd'].setValidators([ValidUtil.required]);
    }
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if(validResult === 'true'){ // Form Validation 결과 이상이 없는 경우
      this.detlVo.fileList = this.uploader.uploadedFilesObj;
      this.potPtmtNtcMtrService.updateNtcmtr(this.detlVo).subscribe(res => {
        this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
        if(this.tabState === 0){
          this.potPtmtNtcMtrService_selectNtcmtrList(this.searchVo.pageIndex); // 목록 재조회
        }else if(this.tabState === 1){
          this.potPtmtNtcMtrService_selectIndivNtcmtrList(this.searchVo.pageIndex);
        }
      });
    }else{ // 이상이 있는 경우
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * 긴급공지
   */
  public click_emrgRegist(){
    this.formUtil.confirmMessage((confirmResult)=>{
      if (confirmResult) {
        if(this.detlVo.ntcPtCd === '01'){
          this.detlForm.controls['orgnCd'].setValidators([]);
        }else{
          this.detlForm.controls['orgnCd'].setValidators([ValidUtil.required]);
        }
        const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
        if(validResult === 'true'){ // Form Validation 결과 이상이 없는 경우
          this.detlVo.fileList = this.uploader.uploadedFilesObj;
          this.potPtmtNtcMtrService.updateNtcMtrEmrg(this.detlVo).subscribe(res => {
            this.formUtil.modalMessage('info', 'msg.01896', 'T_INFO');
            if(this.tabState === 0){
              this.potPtmtNtcMtrService_selectNtcmtrList(0); // 목록 재조회
            }else if(this.tabState === 1){
              this.potPtmtNtcMtrService_selectIndivNtcmtrList(0);
            }
          });
        }else{ // 이상이 있는 경우
          this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
        }
      }
    }, 'msg.01900', 'L_CFRM'); // 긴급공지를 등록 하시겠습니까?
  }

  /**
   * 게시취소
   */
  public click_cancle(){
    this.formUtil.confirmMessage((confirmResult)=>{
      if(confirmResult){
        this.potPtmtNtcMtrService.updateNtcMtrCncl(this.detlVo).subscribe(res => {
          this.formUtil.modalMessage('info', 'msg.01897', 'T_INFO');
          if(this.tabState === 0){
            this.potPtmtNtcMtrService_selectNtcmtrList(0); // 목록 재조회
          }else if(this.tabState === 1){
            this.potPtmtNtcMtrService_selectIndivNtcmtrList(0);
          }
        });
      }
    }, 'msg.01898', 'L_CFRM'); // 공지사항 게시를 취소하시겠습니까?
  }

  /**
   * 삭제
   */
  public click_Delete(){
    if(this.detlVo.ntcMtrSrno === 0){
      this.formUtil.modalMessage('warning', 'msg.00087', 'T_WARN'); // 삭제대상을 확인할 수 없습니다.
      return;
    }
    this.formUtil.confirmMessage((confirmResult)=>{
      if(confirmResult){
        this.potPtmtNtcMtrService.deleteNtcmtr(this.detlVo).subscribe(res => {
          this.formUtil.modalMessage('info', 'msg.00086', 'T_INFO');
          if(this.tabState === 0){
            this.potPtmtNtcMtrService_selectNtcmtrList(0); // 목록 재조회
          }else if(this.tabState === 1){
            this.potPtmtNtcMtrService_selectIndivNtcmtrList(0);
          }
        });
      }
    }, 'msg.00004', 'L_CFRM');
  }

  /**
   * 이력정보 표시
   */
  public click_History(){
    this.formUtil.showHistory(this.detlVo);
  }

  /**
   * 결재요청 팝업을 호출
   */
  public click_aprvPrcs(){
    // 결재요청 시 parameter로 보낼 VO로 아래의 내용을 담아서 결재요청 popup을 호출
    const paramVo: OgaAprvPrcsVo = new OgaAprvPrcsVo();
    paramVo.bsopClsfCd = 'POT';  // 업무분류코드
    paramVo.aprvBsopTpCd = 'D01';  // 결재업무구분코드
    paramVo.aprvReffNo = this.detlVo.ntcMtrSrno + '';  // 공지사항일련번호
    paramVo.aprvDtlScrnUrl = 'PotPtmtNtcMtrAprvAfPrcsService'; // 서버에서 업무별 후처리 서비스명

    const initParam = {
      inputParam : {'paramVo': paramVo}
    };

    this.popupRef = this.modalService.show(OgaAprvRqstPopupComponent, {initialState: initParam, class: 'modal-lg'});

    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if(this.formUtil.checkClosePopup(this.popupRef)){
        if(this.popupRef.content.confirm){
          const outputParam: any = this.popupRef.content.outputParam;
          // outputParam에 aprvId(결재ID), aprvPrcsSttsCd(결재처리상태코드-I01:결재요청) 값을 return
          if(ObjectUtil.isNotEmpty(outputParam.aprvId)){
            // return 받은 값이 있을 경우 UI에서 후처리할 함수 호출
            this.detlVo.aprvId = outputParam.aprvId;
            this.detlVo.orgnMgmtCd = outputParam.orgnCd;
            this.selectDetail();
          }
        }
        subscription.unsubscribe();
      }
    });
  }

  /**
   * cmm-modal-select : 조직 정보 조회 popup 이벤트 처리
   */
  public click_popupOrgnTpMltPopup(cmp: CmmModalMultiComponent) {
    const initParam = {
      lev : '2',
      orgnMgmtCds : this.detlVo.orgnCd, // 공지대상 조직코드 목록. 파라미터명은 조직관리코드지만 팝업에서 조직코드로 조회함.
      ittCd : ''
    };
    console.log('initParam', initParam);
    this.popupRef = this.modalService.show(ComIttOrgnMltPopupComponent, {class: 'modal-lg', initialState: initParam});
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if(this.formUtil.checkClosePopup(this.popupRef)){
        if(this.popupRef.content.confirm){
          const outputParam: any = this.popupRef.content.outputParam;
          cmp.value = outputParam.orgnCds; // 코드 세팅
          cmp.valueNm = outputParam.orgnNms; // 코드명 세팅
          this.detlVo.orgnMgmtCd = outputParam.orgnMgmtCds;
          cmp.displayValueList();
        }
        subscription.unsubscribe();
      }
    });
  }

  /**
   * 첨부파일 조회
   */
  private selectFileInfo() {
    const fileList = [];
    if (this.detlVo.atchFileId) {
      this.cmmFileService.selectFiles(this.detlVo.atchFileId).subscribe(res => {
        const resItems = res.result;
        for (const item of resItems) {
          const fileVo = <FileVo>item;
          fileList.push(fileVo);
        }
        this.uploader.setDownloader(fileList);
      });
    }else {
      this.uploader.setDownloader(fileList);
    }
  }

  /**
   * 등록일자 조회
   */
  public event_changedRange(value){
    this.searchVo.makeDttmFrom = value[0];
    this.searchVo.makeDttmTo = value[1];
  }
}
