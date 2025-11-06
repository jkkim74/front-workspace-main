import { Component, Injectable, OnInit, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { FormArray, FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';

import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import * as wjcCore from '@grapecity/wijmo';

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
import { CmmLocaleService } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { CmmPagingComponent } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { PotSymtEmlSmsMsgVo } from '../model/pot-symt-emlsms-msg-vo';
import { PotSymtEmlSmsService } from '../service/pot-symt-emlsms.service';

@Injectable()
export class PotSymt0304003ResolveService {
  constructor(
    private comCodeService: CmmCodeService
  ) { }

  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return this.comCodeService.setCodeList('COM_0014, COM_0022, COM_0016, COM_0033, COM_0066, COM_0057');
  }
}

/**
 * 메일/SMS 메시지관리
 *
 * jsj
 */
@Component({
  selector: 'pot-symt0304003',
  templateUrl: './pot-symt0304003.component.html',
  styleUrls: ['./pot-symt0304003.component.css']
})
export class PotSymt0304003Component extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;

  public searchVo: PotSymtEmlSmsMsgVo = new PotSymtEmlSmsMsgVo();
  public searchForm: FormGroup;

  public detlVo: PotSymtEmlSmsMsgVo = new PotSymtEmlSmsMsgVo();
  public detlForm: FormGroup;
  public comLangVo: CmmLangVo = new CmmLangVo();
  public pDmscLangCd: string;

  public gridList: wjcCore.CollectionView;

  public isRegist = false;
  public detlEdit = false;

  @ViewChild('paging') private paging: CmmPagingComponent;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmCodeService: CmmCodeService,
    private potSymtEmlSmsService: PotSymtEmlSmsService,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.pageHeader.title = 'T_EML_SMS_MSG_MGMT';
    this.pageHeader.scrnId = this.scrnId;

    this.searchForm = this.formUtil.getFormGroup(this.searchVo, this.searchVo.searchValid);
    this.detlForm = this.formUtil.getMultiFormGroup(this.detlVo
      , [ {field:'langList', validator:this.comLangVo.inputValid, formVo: this.comLangVo} ]
      , this.detlVo.registerValid);

    this.pDmscLangCd = this.cmmCodeService.getParam('P_DMSC_LANG_CD');
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_Reset(); // 검색조건 초기화
    });
  }

  /**
   * 조회영역 초기화
   */
  public click_Reset(){
    this.searchVo = new PotSymtEmlSmsMsgVo();

    this.gridList = new wjcCore.CollectionView<any>([]);
    this.paging.init();

    this.detlVo = new PotSymtEmlSmsMsgVo();
    this.initLangList();

    this.isRegist = false;
    this.detlEdit = false;
  }

  /**
   * initLangList
   */
  public initLangList(){
    const control = <FormArray>this.detlForm.controls['langList'];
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
      control.push(this.initCmmLangVo(langTempVo));
    }
  }

  /**
   * 언어코드 추가
   */
  public initCmmLangVo(vo: CmmLangVo){
    this.detlVo.langList.push(vo);
    return this.formUtil.getFormGroup(vo, vo.inputValid);
  }

  /**
   * 그리드 초기화
   */
  public event_initGrid(flexGrid: WjFlexGrid){
    const gridLayout = [
      {header: 'L_NTCE_MSG_ID',  binding: 'ntceMsgId',  width: '*', align: 'center'}, // 알림메시지ID
      {header: 'L_APP_CLSF_CD',  binding: 'appClsfCd',  width: '*', align: 'left', dataMap: WijmoUtil.buildDataMap('COM_0033')}, // 응용분류코드
      {header: 'L_BSOP_CLSF_CD', binding: 'bsopClsfCd', width: '*', align: 'left', dataMap: WijmoUtil.buildDataMap('COM_0022')}, // 업무분류코드
      {header: 'L_NTCE_TP_CD',   binding: 'ntceTpCd',   width: '*', align: 'left', dataMap: WijmoUtil.buildDataMap('COM_0014')}, // 알림구분코드
      {header: 'L_NTCE_MSG_NM',  binding: 'ntceMsgNm',  width: '2*',align: 'left'}, // 알림메시지명
      {header: 'L_USE_YN',       binding: 'useYn',      width: '*', align: 'center', dataMap: WijmoUtil.buildDataMap('COM_0016')} // 사용여부
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
    WijmoUtil.setTooltip(flexGrid, [1, 4]);
  }

  /**
   * 목록 조회
   */
  public click_Search(){
    const validResult = this.formUtil.formValidMessage(this.searchForm, this.searchVo);
    if(validResult === 'true'){ 
      this.potSymtEmlSmsService_selectEmlSmsMsgList(0);
    }else{ // 이상이 있는 경우
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * 메일/SMS메시지 목록조회
   */
  public potSymtEmlSmsService_selectEmlSmsMsgList(pageIndex: number){
    this.searchVo.pageIndex = pageIndex;
    this.potSymtEmlSmsService.selectEmlSmsMsgList(this.searchVo).subscribe(res => {
      if(ArrayUtil.isNotEmpty(res.resultList)) {
        this.gridList = new wjcCore.CollectionView(res.resultList);
        this.paging.pagingInfo = res.paginationInfo;
      }else{
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.gridList = new wjcCore.CollectionView<any>([]);
        this.paging.init();
      }
      this.gridList.currentPosition = -1;
      this.detlVo = new PotSymtEmlSmsMsgVo();
      this.initLangList();
      this.isRegist = false;
      this.detlEdit = false;
    });
  }

  /**
   * 페이징 변경
   */
  public event_changedPagingInfo(pagingInfo: PaginationInfoVo){
    this.formUtil.pagingToVo(this.searchVo, pagingInfo);
    if(pagingInfo.totalRecordCount > 0){ 
      this.potSymtEmlSmsService_selectEmlSmsMsgList(this.searchVo.pageIndex);
    }
  }

  /**
   * 그리드 선택
   */
  public event_selectGrid(value:any){
    this.isRegist = false;
    if(value.row >= 0){
      this.detlVo = ObjectUtil.copy(this.gridList.currentItem);
      this.detlEdit = true;
    }
  }

  /**
   * 신규버튼 클릭
   */
  public click_New(){
    this.detlVo = new PotSymtEmlSmsMsgVo();
    this.initLangList();
    this.detlVo.useYn = 'Y';
    this.detlVo.esntRcpnYn = 'Y';

    this.isRegist = true;
    this.detlEdit = true;
  }

  /**
   * 등록 버튼 click
   */
  public click_Regist(){
    // 자국어 필수 체크
    for(let i = 0 ; i < this.detlVo.langList.length; i++){
      if( this.detlVo.langList[i].langCd === this.pDmscLangCd &&
          this.detlVo.langList[i].langCn === '' ){
        // 자국어는 필수 입력 항목입니다.
        this.formUtil.toastrMessage('warning', 'msg.03576', 'T_WARN');
        return;
      }
    }
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if(validResult === 'true'){
      this.potSymtEmlSmsService.insertEmlSmsMsg(this.detlVo).subscribe(res => {
        if(res.resultVo.resultNm === 'success'){
          this.formUtil.toastrMessage('info', 'msg.00084', 'T_INFO');
          this.potSymtEmlSmsService_selectEmlSmsMsgList(0);
        } else if(res.resultVo.resultNm === 'duplication'){
          const str = this.localeService.translate('L_NTCE_MSG_ID');
          const msg = this.localeService.messageformat('msg.00092', [str]);
          this.formUtil.modalMessage('warning', msg, 'T_WARN');
        }
      });
    }else{ // 이상이 있는 경우
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * 수정 버튼 click
   */
  public click_Update(){
    if(StringUtil.isBlank(this.detlVo.ntceMsgId)){
      this.formUtil.modalMessage('warning', 'msg.00098', 'T_WARN');
      return;
    }
    // 자국어 필수 체크
    for(let i = 0 ; i < this.detlVo.langList.length; i++){
      if( this.detlVo.langList[i].langCd === this.pDmscLangCd &&
          this.detlVo.langList[i].langCn === '' ){
        // 자국어는 필수 입력 항목입니다.
        this.formUtil.toastrMessage('warning', 'msg.03576', 'T_WARN');
        return;
      }
    }
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if(validResult === 'true'){
      this.potSymtEmlSmsService.updateEmlSmsMsg(this.detlVo).subscribe(res => {
        if(res.resultVo.resultNm === 'success'){
          this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
          this.potSymtEmlSmsService_selectEmlSmsMsgList(this.searchVo.pageIndex);
        } else if(res.resultVo.resultNm === 'duplication'){
          const str = this.localeService.translate('L_NTCE_MSG_ID');
          const msg = this.localeService.messageformat('msg.00092', [str]);
          this.formUtil.modalMessage('warning', msg, 'T_WARN');
        }
      });
    }else{ // 이상이 있는 경우
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * 삭제 버튼 click
   */
  public click_Delete(){
    if(StringUtil.isBlank(this.detlVo.ntceMsgId)){
      this.formUtil.modalMessage('warning', 'msg.00087', 'T_WARN');
      return;
    }
    this.formUtil.confirmMessage((confirmResult)=>{
      if(confirmResult){
        this.potSymtEmlSmsService.deleteEmlSmsMsg(this.detlVo).subscribe(res => {
          if(res.resultVo.resultNm === 'success'){
            this.formUtil.modalMessage('info', 'msg.00086', 'T_INFO');
            this.potSymtEmlSmsService_selectEmlSmsMsgList(0);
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

}
