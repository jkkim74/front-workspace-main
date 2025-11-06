import { Component, OnInit, ViewChild, Injectable, ElementRef, AfterViewInit } from '@angular/core';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { FormArray, FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalService, BsModalRef } from 'ngx-bootstrap/modal';
import { Subscription } from 'rxjs';

import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import * as wjcGrid from '@grapecity/wijmo.grid';
import * as wjcCore from '@grapecity/wijmo';

import { ObjectUtil, PipeUtil } from 'cmm-lib';
import { ArrayUtil } from 'cmm-lib';
import { DateUtil } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { StringUtil } from 'cmm-lib';
import { WijmoUtil } from 'cmm-lib';
import { PageHeaderVo } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { FileVo } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
import { CmmFileService } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { CmmPagingComponent } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { CmmFileMultiUploadComponent } from 'cmm-lib';
import { CmmModalSelectComponent } from 'cmm-lib';
import { ComIttOrgnPopupComponent } from 'com-lib';
import { ComIttOrgnVo } from 'com-lib';
import { ComPopupService } from 'com-lib';

import { LoginUserInfoVo } from '../../../../cmm/model/login-user-info-vo';
import { CmmLoginService } from '../../../../cmm/services/cmm-login.service';
import { PotPtmtImpvOpinOrgnHVo } from '../model/pot-ptmt-impvopin-orgnh-vo';
import { PotPtmtImpvopinVo } from '../model/pot-ptmt-impvopin-vo';
import { PotPtmtImpvOpinAnswVo } from '../model/pot-ptmt-impvopinansw-vo';
import { PotPtmtImpvopinService } from '../service/pot-ptmt-impvopin.service';

@Injectable()
export class PotPtmt0209004ResolveService {
  constructor(
    private comCodeService: CmmCodeService
  ){}
  public codeSet = 'COM_0033, POT_0004, POT_0005';
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot){
    return this.comCodeService.setCodeList(this.codeSet);
  }
}

/**
 * 개선의견관리
 *
 * jsj
 */
@Component({
  selector: 'pot-ptmt0209004',
  templateUrl: './pot-ptmt0209004.component.html',
  styleUrls: ['./pot-ptmt0209004.component.css']
})
export class PotPtmt0209004Component extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;

  public searchVo: PotPtmtImpvopinVo = new PotPtmtImpvopinVo();
  public searchForm: FormGroup;
  public searchRange: Array<string>;
  
  public detlVo: PotPtmtImpvopinVo = new PotPtmtImpvopinVo();
  public detlForm: FormGroup;

  public orgnVo: PotPtmtImpvOpinOrgnHVo = new PotPtmtImpvOpinOrgnHVo();
  public orgnForm: FormGroup;
  
  public answVo: PotPtmtImpvOpinAnswVo = new PotPtmtImpvOpinAnswVo();
  public answForm: FormGroup;
  
  public gridList: wjcCore.CollectionView;

  /** 팝업 레퍼런스(팝업창) */
  public popupRef: BsModalRef;
  public loginUserInfoVo: LoginUserInfoVo;
  public cmmnManagerYn = false; // 커뮤니티관리자 여부
  public answYn = false; // 답변가능 여부
  public orgnDistYn = false; // 조직배부 여부

  @ViewChild('paging') private paging: CmmPagingComponent;
  @ViewChild('fileUploader') uploader: CmmFileMultiUploadComponent;
  @ViewChild('orgnPopup') public orgnPopup: CmmModalSelectComponent;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmLoginService: CmmLoginService,
    private cmmCodeService: CmmCodeService,
    private cmmFileService: CmmFileService,
    private comPopupService: ComPopupService,
    private potPtmtImpvopinService: PotPtmtImpvopinService,
    public  elRef: ElementRef
  ) {
    super(elRef);
    this.loginUserInfoVo = this.cmmLoginService.loginUserInfoVo;
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.pageHeader.title = 'T_IMPV_OPIN_MGMT';
    this.pageHeader.scrnId = this.scrnId;

    this.searchForm = this.formUtil.getFormGroup(this.searchVo, this.searchVo.searchValid);
    const formVo = new PotPtmtImpvOpinAnswVo();
    this.detlForm = this.formUtil.getMultiFormGroup(this.detlVo
      , [{ field: 'answList', validator: formVo.updateValid, formVo: formVo }]
      , this.detlVo.inputValid);
    this.orgnForm = this.formUtil.getFormGroup(this.orgnVo, this.orgnVo.inputValid);
    this.answForm = this.formUtil.getFormGroup(this.answVo, this.answVo.inputValid);

    const roleId = this.cmmCodeService.getParam('P_ROLE_ID_CMMN_OPTR');
    if(ArrayUtil.findBy(this.loginUserInfoVo.roleList, 'roleId', roleId)){ // 커뮤니티 운영자
      this.cmmnManagerYn = true;
    }
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_Reset(); // 검색조건 초기화
    });
  }

  /**
   * 다중 폼 유효성 검사를 위한 폼 데이터 배열
   */
  get formData(): FormArray {
    const formArr: FormArray = <FormArray>this.detlForm.get('answList');
    return formArr;
  }

  /**
   * 다중폼 컨트롤 초기화
   */
  private resetFormArray() {
    const control = <FormArray>this.detlForm.controls['answList'];
    if (control.length > 0) {
      const len = control.length;
      for (let i = 0; i < len; i++) {
        control.removeAt(0);
      }
    }
  }

  /**
   * 그리드 초기화
   */
  public event_initGrid(flexGrid: WjFlexGrid){
    const gridLayout = [
      {header: 'L_NO',          binding: 'drnum',         width: 60,    align: 'center' },
      {header: 'L_APP_CLSF_CD', binding: 'appClsfCd',     width: '*',   align: 'center', dataMap: WijmoUtil.buildDataMap('COM_0033')},
      {header: 'L_IMPV_TP',     binding: 'impvOpinTpCd',  width: '*',   align: 'center', dataMap: WijmoUtil.buildDataMap('POT_0004')},
      {header: 'L_TTLE',        binding: 'impvOpinTtle',  width: '2*',  align: 'left'  },
      {header: 'L_MDPN',        binding: 'mdpnNm',        width: '*',   align: 'left'  },
      {header: 'L_MAKE_DTTM',   binding: 'makeDttm',        width: '*',   align: 'center'},
      {header: 'L_PRCS_STTS',   binding: 'prcsSttsCd',    width: '*',   align: 'center', dataMap: WijmoUtil.buildDataMap('POT_0005')}
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
    flexGrid.itemFormatter = this.flexGrid_itemFormatter;
  }

  private flexGrid_itemFormatter(p: wjcGrid.GridPanel, r: number, c: number, cell: HTMLElement) {
    if(p.cellType === wjcGrid.CellType.Cell){ // regular cells
      const cellValue = p.getCellData(r, c, false);
      const binding = p.columns[c].binding;
      switch (binding){
        case 'makeDttm' :
          cell.textContent = PipeUtil.timestamp(cellValue);
          break;
        default :
          break;
      }
    }
  }

  /**
   * 조회영역 초기화
   */
  public click_Reset(){
    this.searchVo = new PotPtmtImpvopinVo();
    this.searchVo.searchKeywordFrom = DateUtil.getToday(-7);
    this.searchVo.searchKeywordTo = DateUtil.getToday();
    this.searchRange = [this.searchVo.searchKeywordFrom, this.searchVo.searchKeywordTo];

    this.gridList = new wjcCore.CollectionView<any>([]);
    this.paging.init();
    this.detlVo = new PotPtmtImpvopinVo();
    this.uploader.setDownloader([]);
    this.answVo = new PotPtmtImpvOpinAnswVo();

    this.orgnPopup.value = this.detlVo.orgnCd;
    this.orgnPopup.valueNm = this.detlVo.orgnNm;
  }

  /**
   * 목록 조회
   */
  public click_Search(){
    const validResult = this.formUtil.formValidMessage(this.searchForm, this.searchVo);
    if(validResult === 'true') {
      this.potPtmtImpvopinService_selectImpvOpinList(0);
    }else{
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * 개선의견 관리 목록 조회
   */
  public potPtmtImpvopinService_selectImpvOpinList(pageIndex: number){
    this.searchVo.pageIndex = pageIndex;
    this.searchVo.inqTp = 'A'; // A(전체조회), I(내글+완료건)
    this.searchVo.mdpnId = this.loginUserInfoVo.userId;
    this.potPtmtImpvopinService.selectImpvOpinList(this.searchVo).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        this.gridList = new wjcCore.CollectionView(res.resultList);
        this.paging.pagingInfo = res.paginationInfo;
      } else {
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.gridList = new wjcCore.CollectionView<any>([]);
        this.paging.init();
      }
      this.gridList.currentPosition = -1; // 목록 select 해제
      this.detlVo = new PotPtmtImpvopinVo(); // Detail 초기화
      this.uploader.setDownloader([]);
    });
  }

  /**
   * PagingInfo Change Event
   */
  public event_changedPagingInfo(pagingInfo: PaginationInfoVo){
    this.formUtil.pagingToVo(this.searchVo, pagingInfo);
    if(pagingInfo.totalRecordCount > 0){ 
      this.potPtmtImpvopinService_selectImpvOpinList(this.searchVo.pageIndex);
    }
  }

  /**
   * Grid Select Event
   */
  public event_selectGrid(value: any){
    if(value.row >= 0){
      this.detlVo = ObjectUtil.copy(this.gridList.currentItem);
      this.selectDetail();
    }
  }

  /**
   * 상세 내용 조회
   */
  private selectDetail(){
    this.orgnPopup.value = '';
    this.orgnPopup.valueNm = '';
    this.resetFormArray();
    const control = <FormArray>this.detlForm.controls['answList'];
    this.potPtmtImpvopinService.selectImpvOpin(this.detlVo).subscribe(res => {
      this.detlVo = res.resultVo;
      this.orgnPopup.value = this.detlVo.orgnCd;
      this.orgnPopup.valueNm = this.detlVo.orgnNm;
      this.selectFileInfo();
      
      for (let i = 0; i < this.detlVo.answList.length; i++) {
        this.detlVo.answList[i].impvOpinSrno = this.detlVo.impvOpinSrno;
        this.detlVo.answList[i].upYn = false;
        const formVo: PotPtmtImpvOpinAnswVo = new PotPtmtImpvOpinAnswVo();
        const formGroup = this.formUtil.getFormGroup(this.detlVo.answList[i], formVo.updateValid);
        control.push(formGroup);
      }
      
      if(this.detlVo.prcsSttsCd === '003'){ // POT_0005: 처리상태 완료인 경우
        this.answYn = false;
        this.orgnDistYn = false;
      }else{ // 완료가 아닌 경우
        this.detlVo.prcsSttsCd = '002'; // 처리상태를 진행으로 변경
        // 배부직원인 경우 답변 및 재배부 가능
        if(this.detlVo.orgnMgmtCd === this.loginUserInfoVo.orgnMgmtCd){
          this.answYn = true; // 답변 가능
          this.orgnDistYn = true; // 재배부 가능
        }else{
          this.answYn = false;
          if(this.cmmnManagerYn){ // 커뮤니티 관리자인 경우
            this.orgnDistYn = true; // 배부 가능
          }else{
            this.orgnDistYn = false; // 배부 불가
          }
        }
      }

      this.answVo = new PotPtmtImpvOpinAnswVo();
      this.answVo.prcsSttsCd = this.detlVo.prcsSttsCd;
    });
  }

  /**
   * 등록
   */
  public click_RegistAnsw(){
    this.answVo.impvOpinSrno = this.detlVo.impvOpinSrno;
    const validResult = this.formUtil.formValidMessage(this.answForm, this.answVo);
    if(validResult === 'true'){
      this.potPtmtImpvopinService.insertImpvOpinAnsw(this.answVo).subscribe(res => {
        this.formUtil.toastrMessage('info', 'msg.00084', 'T_INFO');
        this.selectDetail();
      });
    }else{ // 이상이 있는 경우
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * 댓글 수정 동적폼 생성
   * @param idx 댓글 차수
   */
  public click_SetUpdateAnsw(idx: number){
    this.detlVo.answList[idx].upYn = !this.detlVo.answList[idx].upYn;
  }

  /**
   * 수정
   */
  public click_UpdateAnsw(idx: number){
    if (StringUtil.isBlank(this.detlVo.answList[idx].answCn)) {
      this.formUtil.modalMessage('info', 'msg.01870', 'T_INFO'); // 답변내역을 입력 하십시오.
    } else {
      this.potPtmtImpvopinService.updateImpvOpinAnsw(this.detlVo.answList[idx]).subscribe(res => {
        this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
        this.selectDetail();
      });
    }
  }

  /**
   * 삭제
   */
  public click_DeleteAnsw(idx: number){
    this.formUtil.confirmMessage((confirmResult) => {
      if (confirmResult) {
        this.potPtmtImpvopinService.deleteImpvOpinAnsw(this.detlVo.answList[idx]).subscribe(res => {
          this.formUtil.modalMessage('info', 'msg.00086', 'T_INFO');
          this.selectDetail();
        });
      }
    }, 'msg.00004', 'L_CFRM');
  }

  /**
   * 개선의견을 특정 부서에 배부
   */
  public click_HandOut(){
    this.orgnVo.impvOpinSrno = this.detlVo.impvOpinSrno;
    this.orgnVo.orgnMgmtCd = this.detlVo.orgnMgmtCd;
    const validResult = this.formUtil.formValidMessage(this.orgnForm, this.orgnVo);
    if(validResult === 'true'){
      this.potPtmtImpvopinService.handOutImpvOpin(this.orgnVo).subscribe(res => {
        this.formUtil.modalMessage('info', 'msg.00742', 'T_INFO');
        this.selectDetail();
      });
    }else{
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * cmm-modal-select : 조직 정보 조회 popup 이벤트 처리
   */
  public click_popupComOrgn(cmp: CmmModalSelectComponent){
    this.popupRef = this.modalService.show(ComIttOrgnPopupComponent , {class: 'modal-lg'});
    const subscriptions: Subscription[] = [];
    subscriptions.push(
      this.modalService.onHidden.subscribe((reason: string) => {
        if(this.popupRef.content.confirm){
          const outputParam: any = this.popupRef.content.outputParam;
          cmp.value = outputParam.orgnCd;
          cmp.valueNm = outputParam.orgnNm; // 조직명 세팅
          this.detlVo.orgnMgmtCd = outputParam.orgnMgmtCd; // 조직관리코드 세팅
        }
        this.formUtil.unsubscribe(subscriptions);
      })
    );
  }

  /**
   * cmm-modal-select : 조직 정보 조회 valueChange 이벤트 처리
   */
  public event_changeComOrgn(cmp: CmmModalSelectComponent, minLen: number){
    if(StringUtil.isBlank(cmp.value)) {
      cmp.valueNm = '';
      this.detlVo.orgnMgmtCd = '';
      return;
    }

    if (cmp.value.length >= minLen) {
      const comIttOrgnVo:ComIttOrgnVo = new ComIttOrgnVo();
      comIttOrgnVo.orgnCd = cmp.value;
      this.comPopupService.selectComIttOrgnNm(comIttOrgnVo).subscribe(res => {
        if (ObjectUtil.isNotEmpty(res.resultVo)) {
          cmp.valueNm = res.orgnNm;
          this.detlVo.orgnMgmtCd = res.orgnMgmtCd;
        } else {
          cmp.valueNm = this.localeService.translate('L_NOT_FIND');
          this.detlVo.orgnMgmtCd = '';
        }
      });
    } else {
      cmp.valueNm = '';
    }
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

  /**
   * 이력정보 표시
   */
  public click_History(){
    this.formUtil.showHistory(this.detlVo);
  }

}
