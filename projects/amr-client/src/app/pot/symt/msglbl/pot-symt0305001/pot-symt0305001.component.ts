import { AfterViewInit, Component, ElementRef, Injectable, OnInit, ViewChild } from '@angular/core';
import { FormGroup, FormArray } from '@angular/forms';
import { CmmBase, PageHeaderVo, FormUtil, CmmLangVo, CmmPagingComponent, CmmLocaleService, CmmCodeService, WijmoUtil, ColumnProvider, ArrayUtil, PaginationInfoVo, ObjectUtil, StringUtil } from 'cmm-lib';
import { BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';
import { PotMsglblMsgVo } from '../model/pot-msglbl-msg-vo';
import { PotSymtMsglblService } from '../service/pot-symt-msglbl.service';

import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import * as wjcCore from '@grapecity/wijmo';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';

@Injectable()
export class PotSymt0305001ResolveService {
  constructor(
    private comCodeService: CmmCodeService
  ) { }

  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return this.comCodeService.setCodeList('COM_0057');
  }
}

@Component({
  selector: 'pot-symt0305001',
  templateUrl: './pot-symt0305001.component.html',
  styleUrls: ['./pot-symt0305001.component.css']
})
export class PotSymt0305001Component extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;

  public searchVo: PotMsglblMsgVo = new PotMsglblMsgVo();
  public searchForm: FormGroup;

  public detlVo: PotMsglblMsgVo = new PotMsglblMsgVo();
  public detlForm: FormGroup;
  public comLangVo: CmmLangVo = new CmmLangVo();
  public dmscLangCd: string;

  public gridList: wjcCore.CollectionView;

  public isRegist = false;
  public detlEdit = false;

  @ViewChild('paging') private paging: CmmPagingComponent;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmCodeService: CmmCodeService,
    private potSymtMsglblService: PotSymtMsglblService,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.pageHeader.title = 'T_MSG_MGMT';
    this.pageHeader.scrnId = this.scrnId;

    this.searchForm = this.formUtil.getFormGroup(this.searchVo, this.searchVo.searchValid);
    this.detlForm = this.formUtil.getMultiFormGroup(this.detlVo
      , [ {field:'langList', validator:this.comLangVo.inputValid, formVo: this.comLangVo} ]
      , this.detlVo.registerValid);

    this.dmscLangCd = this.cmmCodeService.getParam('P_DMSC_LANG_CD');
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_Reset(); // !== 검색조건 초기화 ==!
    });
  }

  /**
   * !== Search Form Initialize : 조회영역 초기화 ==!
   */
  public click_Reset(){
    this.searchVo = new PotMsglblMsgVo();

    this.gridList = new wjcCore.CollectionView<any>([]);
    this.paging.init();

    this.detlVo = new PotMsglblMsgVo();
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
   * !== grid Initialize : 그리드 초기화 ==!
   */
  public event_initGrid(flexGrid: WjFlexGrid){
    const gridLayout = [
      {header: 'L_MSG_ID', binding: 'msgId', width: '*', align: 'center'}, // !== 메시지ID ==!
      {header: 'L_MSG_NM', binding: 'msgNm', width: '2*',align: 'left'}, // !== 메시지명 ==!
      {header: 'L_USE_YN', binding: 'useYn', width: '*', align: 'center', dataMap: WijmoUtil.buildDataMap('COM_0016')} // !== 사용여부 ==!
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
    WijmoUtil.setTooltip(flexGrid, [1]);
  }

  /**
   * !== Search Form Send : 목록 조회 ==!
   */
  public click_Search(){
    const validResult = this.formUtil.formValidMessage(this.searchForm, this.searchVo);
    if(validResult === 'true'){
      this.PotSymtMsglblService_selectMsgList(0);
    }else{ // !== 이상이 있는 경우 ==!
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * !== 메시지 목록 조회 ==!
   */
  public PotSymtMsglblService_selectMsgList(pageIndex: number){
    this.searchVo.pageIndex = pageIndex;
    this.potSymtMsglblService.selectMsgList(this.searchVo).subscribe(res => {
      if(ArrayUtil.isNotEmpty(res.resultList)) {
        this.gridList = new wjcCore.CollectionView(res.resultList);
        this.paging.pagingInfo = res.paginationInfo;
      }else{
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.gridList = new wjcCore.CollectionView<any>([]);
        this.paging.init();
      }
      this.gridList.currentPosition = -1;
      this.detlVo = new PotMsglblMsgVo();
      this.initLangList();
      this.isRegist = false;
      this.detlEdit = false;
    });
  }

  /**
   * !==PagingInfo Change Event : 페이징 변경 ==!
   */
  public event_changedPagingInfo(pagingInfo: PaginationInfoVo){
    this.formUtil.pagingToVo(this.searchVo, pagingInfo);
    if(pagingInfo.totalRecordCount > 0){ 
      this.PotSymtMsglblService_selectMsgList(this.searchVo.pageIndex);
    }
  }

  /**
   * !==Grid Select Event : 그리드 선택==!
   */
  public event_selectGrid(value:any){
    this.isRegist = false;
    if(value.row >= 0){
      this.detlVo = ObjectUtil.copy(this.gridList.currentItem);
      this.detlEdit = true;
    }
  }

  /**
   * !== [New]Button 처리 : 등록작업 준비 ==!
   */
  public click_New(){
    this.detlVo = new PotMsglblMsgVo();
    this.detlVo.useYn = 'Y';
    this.initLangList();

    this.isRegist = true;
    this.detlEdit = true;
  }

  /**
   * !== 등록 버튼 click ==!
   */
  public click_Regist(){
    // 자국어 필수 체크
    for(let i = 0 ; i < this.detlVo.langList.length; i++){
      if( this.detlVo.langList[i].langCd === this.dmscLangCd &&
          this.detlVo.langList[i].langCn === '' ){
        // 자국어는 필수 입력 항목입니다.
        this.formUtil.toastrMessage('warning', 'msg.03576', 'T_WARN');
        return;
      }
    }

    this.detlVo.msgId = this.detlVo.msgId.trim();
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if(validResult === 'true'){
      this.potSymtMsglblService.insertMsg(this.detlVo).subscribe(res => {
        if(res.resultVo.resultNm === 'success'){
          this.formUtil.toastrMessage('info', 'msg.00084', 'T_INFO');
          this.PotSymtMsglblService_selectMsgList(0);
        } else if(res.resultVo.resultNm === 'idDuplication'){
          const str = this.localeService.translate('L_MSG_ID');
          const msg = this.localeService.messageformat('msg.00092', [str]);
          this.formUtil.modalMessage('warning', msg, 'T_WARN');
        } else if(res.resultVo.resultNm === 'nmDuplication'){
          this.formUtil.modalMessage('warning', '등록된 한글 메시지명 입니다. 확인 하십시오.', 'T_WARN');
        }
      });
    }else{ // !== 이상이 있는 경우 ==!
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * !== 수정 버튼 click ==!
   */
  public click_Update(){
    // 자국어 필수 체크
    for(let i = 0 ; i < this.detlVo.langList.length; i++){
      if( this.detlVo.langList[i].langCd === this.dmscLangCd &&
          this.detlVo.langList[i].langCn === '' ){
        // 자국어는 필수 입력 항목입니다.
        this.formUtil.toastrMessage('warning', 'msg.03576', 'T_WARN');
        return;
      }
    }

    if(StringUtil.isBlank(this.detlVo.msgId)){
      this.formUtil.modalMessage('warning', 'msg.00098', 'T_WARN');
      return;
    }

    this.detlVo.msgId = this.detlVo.msgId.trim();
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if(validResult === 'true'){
      this.potSymtMsglblService.updateMsg(this.detlVo).subscribe(res => {
        if(res.resultVo.resultNm === 'success'){
          this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
          this.PotSymtMsglblService_selectMsgList(this.searchVo.pageIndex);
        } else if(res.resultVo.resultNm === 'nmDuplication'){
          this.formUtil.modalMessage('warning', '등록된 한글 메시지명 입니다. 확인 하십시오.', 'T_WARN');
        }
      });
    }else{ // !== 이상이 있는 경우 ==!
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * !== 삭제 버튼 click ==!
   */
  public click_Delete(){
    if(StringUtil.isBlank(this.detlVo.msgId)){
      this.formUtil.modalMessage('warning', 'msg.00087', 'T_WARN');
      return;
    }
    this.formUtil.confirmMessage((confirmResult)=>{
      if(confirmResult){
        this.potSymtMsglblService.deleteMsg(this.detlVo).subscribe(res => {
          if(res.resultVo.resultNm === 'success'){
            this.formUtil.modalMessage('info', 'msg.00086', 'T_INFO');
            this.PotSymtMsglblService_selectMsgList(0);
          }
        });
      }
    }, 'msg.00004', 'L_CFRM');
  }

  /**
   * !== History icon 클릭시 이력정보 표시 ==!
   */
  public click_History(){
    this.formUtil.showHistory(this.detlVo);
  }

}
