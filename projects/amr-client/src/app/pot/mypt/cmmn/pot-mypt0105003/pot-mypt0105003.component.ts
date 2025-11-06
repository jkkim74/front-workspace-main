import { Component, OnInit, ViewChild, Injectable, ElementRef, AfterViewInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { FormArray } from '@angular/forms';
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
import { FormUtil } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';
import { PageHeaderVo } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { FileVo } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
import { CmmFileService } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { CmmFileMultiUploadComponent } from 'cmm-lib';
import { CmmPagingComponent } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';

import { LoginUserInfoVo } from '../../../../cmm/model/login-user-info-vo';
import { CmmLoginService } from '../../../../cmm/services/cmm-login.service';
import { PotMyptNtarScmiVo } from '../model/pot-mypt-ntar-scmi-vo';
import { PotMyptNtarRcogVo } from '../model/pot-mypt-ntar-rcog-vo';
import { PotMyptNtarService } from '../service/pot-mypt-ntar.service';
import { PotMyptNtarVo } from '../model/pot-mypt-ntar-vo';

@Injectable()
export class PotMypt0105003ResolveService{
  constructor(
    private comCodeService: CmmCodeService
  ){}

  public codeSet = 'COM_0033';
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot){
    return this.comCodeService.setCodeList(this.codeSet);
  }
}

/**
 * 게시판
 *
 * jsj
 */
@Component({
  selector: 'pot-mypt0105003',
  templateUrl: './pot-mypt0105003.component.html',
  styleUrls: ['./pot-mypt0105003.component.css']
})
export class PotMypt0105003Component extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;
  
  public searchVo: PotMyptNtarVo = new PotMyptNtarVo();
  public searchForm: FormGroup;
  public searchRange: Array<string>;

  public detlVo: PotMyptNtarVo = new PotMyptNtarVo();
  public detlForm: FormGroup;

  public scmiVo: PotMyptNtarScmiVo = new PotMyptNtarScmiVo();
  public scmiForm: FormGroup;
  
  public twoScmiVo: PotMyptNtarScmiVo = new PotMyptNtarScmiVo();
  public twoScmiForm: FormGroup;
  public twoScmiList: Array<PotMyptNtarScmiVo>;
  
  public gridList: wjcCore.CollectionView;

  public loginUserInfoVo: LoginUserInfoVo;
  public isRegist = false; // 등록준비상태
  public detlEdit = false; // 상세영역 수정상태
  public answRegist = false; // 답변준비상태
  private setBackCn = '';
  public popupRef: BsModalRef;

  @ViewChild('paging') private paging: CmmPagingComponent;
  @ViewChild('fileUploader') uploader: CmmFileMultiUploadComponent;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmLoginService: CmmLoginService,
    private cmmFileService: CmmFileService,
    private potMyptNtarService: PotMyptNtarService,
    private cdr: ChangeDetectorRef,
    public  elRef: ElementRef
  ) {
    super(elRef);
    this.loginUserInfoVo = this.cmmLoginService.loginUserInfoVo;
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.pageHeader.title = 'T_BBS';
    this.pageHeader.scrnId = this.scrnId;

    this.searchForm = this.formUtil.getFormGroup(this.searchVo, this.searchVo.searchValid);
    const formVo = new PotMyptNtarScmiVo();
    this.detlForm = this.formUtil.getMultiFormGroup(this.detlVo
      , [{field:'scmiList', validator:formVo.inputValid, formVo: formVo}]
      , this.detlVo.inputValid);
    this.scmiForm = this.formUtil.getFormGroup(this.scmiVo, this.scmiVo.inputValid);
    this.twoScmiForm = this.formUtil.getFormGroup(this.twoScmiVo, this.twoScmiVo.inputValid);
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_Reset();
    });
  }

  /**
   * 다중 폼 유효성 검사를 위한 폼 데이터 배열
   */
  get formData(): FormArray {
    const formArr: FormArray = <FormArray>this.detlForm.get('scmiList');
    return formArr;
  }

  /**
   * 다중폼 컨트롤 초기화
   */
  private resetFormArray(){
    const control = <FormArray>this.detlForm.controls['scmiList'];
    if(control.length>0){
      const len = control.length;
      for(let i = 0; i < len ; i++){
        control.removeAt(0);
      }
    }
  }

  /**
   *그리드 초기화
   */
  public event_initGrid(flexGrid: WjFlexGrid){
    const gridLayout = [
      {header: 'L_NO',          binding: 'drnum',     width: 50,  align: 'center'},
      {header: 'L_TTLE',        binding: 'ntarTtle',  width: '2*',align: 'left'},
      {header: 'L_MDPN',        binding: 'mdpnNm',    width: '*', align: 'left'  },
      {header: 'L_MAKE_DTTM',   binding: 'makeDttm',  width: 120, align: 'center'},
      {header: 'L_INQT_CNT',    binding: 'inqtCnt',   width: 80,  align: 'right' },
      {header: 'L_RCOG_CNT',    binding: 'rcogCnt',   width: 110, align: 'right' },
      {header: 'L_NTAR_DEL_YN', binding: 'ntarDelYn', width: 0,   align: 'right' }
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
    flexGrid.itemFormatter = this.flexGrid_itemFormatter;
  }

  private flexGrid_itemFormatter(p: wjcGrid.GridPanel, r: number, c: number, cell: HTMLElement) {
    if(p.cellType === wjcGrid.CellType.Cell){ // regular cells
      const cellValue = p.getCellData(r, c, false);
      const binding = p.columns[c].binding;
      var formatValue = p.getCellData(r, c, true);
      let html = '';

      switch (binding){
        case 'makeDttm' :
          formatValue = PipeUtil.timestamp(cellValue);
          break;
        default :
          break;
      }

      switch (c){ // Position de la colonne !==컬럼위치==!
        case 1 :
          if( p.rows[r].dataItem.ntarDelYn === 'Y' ){
            html = `<div><font color="red">` + formatValue + '</font></div>';
          }else{
            html = '<div>' + formatValue + '</div>';
          }
          break;
        default :
          html = '<div>' + formatValue + '</div>';
          break;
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
    this.searchVo = new PotMyptNtarVo();
    this.searchVo.searchKeywordFrom = DateUtil.getToday(-30);
    this.searchVo.searchKeywordTo = DateUtil.getToday();
    this.searchRange = [this.searchVo.searchKeywordFrom, this.searchVo.searchKeywordTo];

    this.gridList = new wjcCore.CollectionView<any>([]);
    this.paging.init();
    this.detlVo = new PotMyptNtarVo();
    this.scmiVo = new PotMyptNtarScmiVo();
    this.uploader.setDownloader([]);
    this.twoScmiList = [];

    this.isRegist = false;
    this.detlEdit = false;
    this.answRegist = false;
  }

  /**
   * 목록 조회
   */
  public click_Search() {
    const validResult = this.formUtil.formValidMessage(this.searchForm, this.searchVo);
    if(validResult === 'true') {
      this.potMyptNtarService_selectNtarList(0);
    }else{
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * 조회 리스트
   */
  public potMyptNtarService_selectNtarList(pageIndex: number){
    this.searchVo.pageIndex = pageIndex;
    this.potMyptNtarService.selectNtarList(this.searchVo).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        this.gridList = new wjcCore.CollectionView(res.resultList);
        this.paging.pagingInfo = res.paginationInfo;
      } else {
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.gridList = new wjcCore.CollectionView<any>([]);
        this.paging.init();
      }
      this.gridList.currentPosition = -1; // 목록 select 해제
      this.detlVo = new PotMyptNtarVo(); // Detail 초기화
      this.uploader.setDownloader([]);

      this.scmiVo = new PotMyptNtarScmiVo();
      this.twoScmiList = [];

      this.isRegist = false;
      this.detlEdit = false;
      this.answRegist = false;
    });
  }

  /**
   * PagingInfo Change Event
   */
  public event_changedPagingInfo(pagingInfo: PaginationInfoVo){
    this.formUtil.pagingToVo(this.searchVo, pagingInfo);
    if(pagingInfo.totalRecordCount > 0){ 
      this.potMyptNtarService_selectNtarList(this.searchVo.pageIndex);
    }
  }

  /**
   * 그리드 선택
   */
  public event_selectGrid(value: any) {
    this.isRegist = false; // 등록모드 해제
    if(value.row >= 0){
      if(this.gridList.currentItem.ntarDelYn === 'Y'){ // 관리자 삭제 게시물
        this.formUtil.toastrMessage('info', 'msg.01465', 'T_INFO');
        return;
      }
      
      this.detlVo = ObjectUtil.copy(this.gridList.currentItem);
      if (this.detlVo.mdpnId === this.loginUserInfoVo.userId) {
        this.detlEdit = true;
      } else {
        this.detlEdit = false;
      }
      this.selectDetail();
    }
  }

  /**
   * 상세 내용 조회
   */
  private selectDetail() {
    this.resetFormArray();
    const control = <FormArray>this.detlForm.controls['scmiList'];
    this.potMyptNtarService.selectNtar(this.detlVo).subscribe(res => {
      if (ObjectUtil.isNotEmpty(res.resultVo)) {
        this.detlVo = res.resultVo;
        for (let i = 0; i < this.detlVo.scmiList.length; i++) {
          this.detlVo.scmiList[i].ntarSrno = this.detlVo.ntarSrno;
          this.detlVo.scmiList[i].upYn = false;
          this.detlVo.scmiList[i].twoDepScmiList.forEach((item: PotMyptNtarScmiVo)=>{
            item.up2Yn = false;
          });
          const formVo: PotMyptNtarScmiVo = new PotMyptNtarScmiVo();
          const formGroup = this.formUtil.getFormGroup(this.detlVo.scmiList[i], formVo.inputValid);
          control.push(formGroup);
        }
        this.selectFileInfo();
        this.createDynamicScmiList(this.detlVo.scmiList.length); // 댓글목록 생성?
        this.scmiVo = new PotMyptNtarScmiVo();
        this.answRegist = true;
      } else {
        this.formUtil.modalMessage('warning', 'msg.01867', 'T_CFRM_RSLT');
        this.detlVo = new PotMyptNtarVo();
        this.detlVo.scmiList = [];
        this.twoScmiList = [];
      }
    });
  }

  /**
   * 신규 버튼
   */
  public click_New() {
    this.detlVo = new PotMyptNtarVo(); // 입력폼 초기화
    this.detlVo.mdpnId = this.loginUserInfoVo.userId;
    this.detlVo.mdpnNm = this.loginUserInfoVo.userNm;
    // this.detlVo.makeDttm = DateUtil.getToday();
    this.uploader.setDownloader([]);
    this.scmiVo = new PotMyptNtarScmiVo();
    this.twoScmiList = [];

    this.isRegist = true; // 버튼활성화여부 처리
    this.detlEdit = true;
    this.answRegist = false;
  }

  /**
   * 등록
   */
  public click_Regist() {
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if (validResult === 'true') {
      this.detlVo.fileList = this.uploader.uploadedFilesObj;
      this.potMyptNtarService.insertNtar(this.detlVo).subscribe(res => {
        this.formUtil.toastrMessage('info', 'msg.00084', 'T_INFO');
        this.potMyptNtarService_selectNtarList(0); // 첫번째 페이지 조회
      });
    } else {
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * 수정
   */
  public click_Update() {
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if (validResult === 'true') {
      this.detlVo.fileList = this.uploader.uploadedFilesObj;
      this.potMyptNtarService.updateNtar(this.detlVo).subscribe(res => {
        this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
        this.potMyptNtarService_selectNtarList(this.searchVo.pageIndex);
      });
    } else {
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * 삭제
   */
  public click_Delete() {
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if (validResult === 'true') {
      this.formUtil.confirmMessage((confirmResult) => {
        if (confirmResult) {
          this.potMyptNtarService.deleteNtar(this.detlVo).subscribe(res => {
            this.formUtil.modalMessage('info', 'msg.00086', 'T_INFO');
            this.potMyptNtarService_selectNtarList(this.searchVo.pageIndex);
          });
        }
      }, 'msg.00004', 'L_CFRM');
    } else {
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * 추천
   */
  public click_Rcog(){
    if(this.detlVo.ntarSrno > 0){
      const rcogVo: PotMyptNtarRcogVo = new PotMyptNtarRcogVo();
      const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
      if(validResult === 'true'){
        rcogVo.ntarSrno = this.detlVo.ntarSrno;
          this.potMyptNtarService.rcogNtar(rcogVo).subscribe(res => {
            this.formUtil.modalMessage('info', 'msg.00285', 'T_INFO');
            this.potMyptNtarService_selectNtarList(this.searchVo.pageIndex);
          });
      }else{
        this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
      }
    }else{
      this.formUtil.modalMessage('warning', 'msg.00933', 'T_INFO');
    }
  }

  /**
   * 댓글 등록
   */
  public click_RegistScmi() {
    this.scmiVo.ntarSrno = this.detlVo.ntarSrno;
    this.scmiVo.scmiMdpnId = this.loginUserInfoVo.userId;
    const validResult = this.formUtil.formValidMessage(this.scmiForm, this.scmiVo);
    if (validResult === 'true') {
      this.potMyptNtarService.insertNtarScmi(this.scmiVo).subscribe(res => {
        this.formUtil.toastrMessage('info', 'msg.00084', 'T_INFO');
        this.selectDetail();
      });
    } else {
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  public click_RegistTwoScmi(idx: number){
    this.twoScmiList[idx].ntarSrno = this.detlVo.ntarSrno;
    this.twoScmiList[idx].uprScmiSrno = this.detlVo.scmiList[idx].scmiSrno;
    this.twoScmiList[idx].scmiMdpnId = this.loginUserInfoVo.userId;
    const validResult = this.formUtil.formValidMessage(this.twoScmiForm, this.twoScmiList[idx]);
    if(validResult === 'true'){
      this.potMyptNtarService.insertNtarScmi(this.twoScmiList[idx]).subscribe(res => {
        this.formUtil.toastrMessage('info', 'msg.00084', 'T_INFO');
        this.selectDetail();
      });
    } else {
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * 댓글 수정
   */
  public click_UpdateScmi(idx: number) {
    if (StringUtil.isBlank(this.detlVo.scmiList[idx].scmiCn)) {
      this.formUtil.modalMessage('info', 'msg.00734', 'T_INFO'); // 댓글 내용은 필수항목입니다.
    } else {
      this.potMyptNtarService.updateNtarScmi(this.detlVo.scmiList[idx]).subscribe(res => {
        this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
        this.selectDetail();
      });
    }
  }

  public click_UpdateTwoScmi(idx: number, jdx: number) {
    if (StringUtil.isBlank(this.detlVo.scmiList[idx].twoDepScmiList[jdx].scmiCn)) {
      this.formUtil.modalMessage('info', 'msg.00734', 'T_INFO'); // 댓글 내용은 필수항목입니다.
    } else {
      this.detlVo.scmiList[idx].twoDepScmiList[jdx].ntarSrno = this.detlVo.scmiList[idx].ntarSrno;
      this.detlVo.scmiList[idx].twoDepScmiList[jdx].uprScmiSrno = this.detlVo.scmiList[idx].scmiSrno;
      this.detlVo.scmiList[idx].twoDepScmiList[jdx].scmiMdpnId = this.loginUserInfoVo.userId;
      this.potMyptNtarService.updateNtarScmi(this.detlVo.scmiList[idx].twoDepScmiList[jdx]).subscribe(res => {
        this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
        this.selectDetail();
      });
    }
  }

  /**
   * 댓글 삭제
   */
  public click_DeleteScmi(idx: number) {
    this.formUtil.confirmMessage((confirmResult) => {
      if (confirmResult) {
        this.potMyptNtarService.deleteNtarScmi(this.detlVo.scmiList[idx]).subscribe(res => {
          this.formUtil.modalMessage('info', 'msg.00086', 'T_INFO');
          this.selectDetail();
        });
      }
    }, 'msg.00004', 'L_CFRM');
  }

  public click_DeleteTwoScmi(idx: number, jdx: number) {
    this.formUtil.confirmMessage((confirmResult) => {
      if (confirmResult) {
        this.detlVo.scmiList[idx].twoDepScmiList[jdx].ntarSrno = this.detlVo.scmiList[idx].ntarSrno;
        this.detlVo.scmiList[idx].twoDepScmiList[jdx].uprScmiSrno = this.detlVo.scmiList[idx].scmiSrno;
        this.potMyptNtarService.deleteNtarScmi(this.detlVo.scmiList[idx].twoDepScmiList[jdx]).subscribe(res => {
          this.formUtil.modalMessage('info', 'msg.00086', 'T_INFO');
          this.selectDetail();
        });
      }
    }, 'msg.00004', 'L_CFRM');
  }

  /**
   * 댓글목록 생성
   */
  public createDynamicScmiList(cnt: number){
    this.twoScmiList = [];
    for(let i = 0; i<cnt; i++){
      const scmiVo = new PotMyptNtarScmiVo();
      scmiVo.up2Yn = false;
      this.twoScmiList.push(scmiVo);
    }
  }

  /**
   * 댓글 수정 동적폼 생성
   */
  public click_SetUpdateScmi(idx: number){
    if(this.detlVo.scmiList[idx].upYn){ // 열린창을 다시 누르면
      this.detlVo.scmiList[idx].upYn = false; // 닫기
    }else{ // 닫힌창을 누른 경우
      this.closeScmiInput(); // 다른 모든 댓글창 닫고
      this.detlVo.scmiList[idx].upYn = true; // 열기
    }
    this.cdr.detectChanges();
  }

  public click_SetUpdateTwoScmi(idx: number, jdx: number){
    if(this.detlVo.scmiList[idx].twoDepScmiList[jdx].up2Yn){ // 열린창을 다시 누르면
      this.detlVo.scmiList[idx].twoDepScmiList[jdx].up2Yn = false; // 닫기
    }else{ // 닫힌창을 누른 경우
      this.closeScmiInput(); // 다른 모든 댓글창 닫고
      this.detlVo.scmiList[idx].twoDepScmiList[jdx].up2Yn = true; // 열기
    }
    this.cdr.detectChanges();
  }

  public click_plusScmi(idx: number){
    if(this.twoScmiList[idx].up2Yn){ // 열린창을 다시 누르면
      this.twoScmiList[idx].up2Yn = false; // 닫기
    }else{ // 닫힌창을 누른 경우
      this.closeScmiInput(); // 다른 모든 댓글창 닫고
      this.twoScmiList[idx].up2Yn = true; // 열기
    }
    this.cdr.detectChanges();
  }

  private closeScmiInput(){
    this.detlVo.scmiList = this.detlVo.scmiList.map(item => {
      item.upYn = false;
      return item;
    });

    for(let idx=0; idx<this.detlVo.scmiList.length; idx++){
      this.detlVo.scmiList[idx].twoDepScmiList = this.detlVo.scmiList[idx].twoDepScmiList.map(item => {
        item.up2Yn = false;
        return item;  
      });
    }

    this.twoScmiList = this.twoScmiList.map(item => {
      item.up2Yn = false;
      return item;
    });
  }

  /**
   * 이력정보 표시
   */
  public click_History(){
    this.formUtil.showHistory(this.detlVo);
  }

  /**
   * 등록일자 조회
   */
  public event_changedRange(value: Array<string>){
    this.searchVo.searchKeywordFrom = value[0];
    this.searchVo.searchKeywordTo = value[1];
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

}
