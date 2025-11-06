import { Component, OnInit, ViewChild, Injectable, ElementRef, AfterViewInit } from '@angular/core';
import { ActivatedRoute, ActivatedRouteSnapshot, Router, RouterStateSnapshot } from '@angular/router';
import { FormGroup, FormArray } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalService, BsModalRef } from 'ngx-bootstrap/modal';

import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import * as wjcGrid from '@grapecity/wijmo.grid';
import * as wjcCore from '@grapecity/wijmo';

import { ObjectUtil, PipeUtil } from 'cmm-lib';
import { ArrayUtil } from 'cmm-lib';
import { DateUtil } from 'cmm-lib';
import { StringUtil } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { WijmoUtil } from 'cmm-lib';
import { PageHeaderVo } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { CmmLocaleService, CmmCodeService, CmmFileService} from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { CmmFileMultiUploadComponent } from 'cmm-lib';
import { CmmModalSelectComponent } from 'cmm-lib';
import { CmmPagingComponent } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { ComIttOrgnPopupComponent } from 'com-lib';
import { ComPopupService } from 'com-lib';
import { ComIttOrgnVo } from 'com-lib';

import { LoginUserInfoVo } from '../../../../cmm/model/login-user-info-vo';
import { CmmLoginService } from '../../../../cmm/services/cmm-login.service';
import { PotPtmtQestVo } from '../model/pot-ptmt-qest-vo';
import { PotPtmtQestAnswVo } from '../model/pot-ptmt-qest-answ-vo';
import { PotPtmtQestService } from '../service/pot-ptmt-qest.service';

@Injectable()
export class PotPtmt0209002ResolveService {
  constructor(
    private comCodeService: CmmCodeService
  ){}

  public codeSet = 'COM_0016, COM_0033, POT_0006';
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot){
    return this.comCodeService.setCodeList(this.codeSet);
  }
}

/**
 * Q&A 관리 게시판
 *
 * jsj
 */
@Component({
  selector: 'pot-ptmt0209002',
  templateUrl: './pot-ptmt0209002.component.html',
  styleUrls: ['./pot-ptmt0209002.component.css']
})
export class PotPtmt0209002Component extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;

  public searchVo: PotPtmtQestVo = new PotPtmtQestVo();
  public searchForm: FormGroup;
  public searchRange: Array<string>;

  public detlVo: PotPtmtQestVo = new PotPtmtQestVo();
  public detlForm: FormGroup;
  public detlForm2: FormGroup;

  public answVo: PotPtmtQestAnswVo = new PotPtmtQestAnswVo();
  public answForm: FormGroup;

  public gridList: wjcCore.CollectionView;

  public loginUserInfoVo: LoginUserInfoVo;
  public popupRef: BsModalRef;
  public answRegist = false;

  @ViewChild('paging') private paging: CmmPagingComponent;
  @ViewChild('fileUploader') uploader: CmmFileMultiUploadComponent;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmLoginService: CmmLoginService,
    private cmmFileService: CmmFileService,
    private router: Router,
    private route: ActivatedRoute,
    private comPopupService: ComPopupService,
    private potPtmtQestService: PotPtmtQestService,
    public  elRef: ElementRef
  ) {
    super(elRef);
    this.loginUserInfoVo = this.cmmLoginService.loginUserInfoVo;
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.pageHeader.title = 'T_QUES_RSPN_MGMT';
    this.pageHeader.scrnId = this.scrnId;

    this.searchForm = this.formUtil.getFormGroup(this.searchVo, this.searchVo.searchValid);
    const formVo = new PotPtmtQestAnswVo();
    this.detlForm = this.formUtil.getMultiFormGroup(this.detlVo
      , [{ field: 'answList', validator: formVo.updateValid, formVo: formVo }]
      , this.detlVo.inputValid);
    this.answForm = this.formUtil.getFormGroup(this.answVo, this.answVo.inputValid);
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
  resetFormArray(){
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
      {header: 'L_NO',          binding: 'drnum',     width: 50,  align: 'center'},
      {header: 'L_APP_CLSF_CD', binding: 'appClsfCd', width: '*', align: 'center', dataMap: WijmoUtil.buildDataMap('COM_0033')},
      {header: 'L_TTLE',        binding: 'qestTtle',  width: '*', align: 'left'  },
      {header: 'L_ORGN_NM',     binding: 'orgnNm',    width: '*', align: 'left'  },
      {header: 'L_MDPN',        binding: 'mdpnNm',    width: '*', align: 'left'  },
      {header: 'L_MAKE_DTTM',   binding: 'makeDttm',  width: '*', align: 'center'},
      {header: 'L_OPPB_YN',     binding: 'oppbYn',    width: 80,  align: 'center', dataMap: WijmoUtil.buildDataMap('POT_0006')},
      {header: 'L_INQT_CNT',    binding: 'inqtCnt',   width: '*', align: 'right'}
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
    this.searchVo = new PotPtmtQestVo();
    this.searchVo.searchKeywordFrom = DateUtil.getToday(-7);
    this.searchVo.searchKeywordTo = DateUtil.getToday();
    this.searchRange = [this.searchVo.searchKeywordFrom, this.searchVo.searchKeywordTo];

    this.gridList = new wjcCore.CollectionView<any>([]);
    this.paging.init();
    this.detlVo = new PotPtmtQestVo();
    this.answVo = new PotPtmtQestAnswVo();
//    this.uploader.setDownloader([]);

    this.answRegist = false;
  }

  /**
   * 목록 조회
   */
  public click_Search(){
    if(StringUtil.isBlank(this.searchVo.searchKeywordFrom) || StringUtil.isBlank(this.searchVo.searchKeywordTo) ){
      this.formUtil.modalMessage('warning', 'msg.00733', 'T_WARN');
    }else{
      const validResult = this.formUtil.formValidMessage(this.searchForm, this.searchVo);
      if(validResult === 'true'){ // Form Validation
        this.potPtmtQestService_selectQestList(0); // 목록 조회
      }else{ // 이상이 있는 경우
        this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
      }
    }
  }

  /**
   * Q&A 목록조회
   */
  public potPtmtQestService_selectQestList(pageIndex: number) {
    this.searchVo.pageIndex = pageIndex;
    this.potPtmtQestService.selectQestList(this.searchVo).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        this.gridList = new wjcCore.CollectionView(res.resultList);
        this.paging.pagingInfo = res.paginationInfo;
      } else {
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.gridList = new wjcCore.CollectionView<any>([]);
        this.paging.init();
      }
      this.gridList.currentPosition = -1; // 목록 select 해제
      this.detlVo = new PotPtmtQestVo(); // Detail 초기화
//      this.uploader.setDownloader([]);
      this.answRegist = false;
    });
  }

  /**
   * PagingInfo Change Event
   */
  public event_changedPagingInfo(pagingInfo: PaginationInfoVo){
    this.formUtil.pagingToVo(this.searchVo, pagingInfo);
    if(pagingInfo.totalRecordCount > 0){ 
      this.potPtmtQestService_selectQestList(this.searchVo.pageIndex);
    }
  }

  /**
   * Grid Select Event
   */
   public event_selectGrid(value: any) {
    if(value.row >= 0){
      this.detlVo = ObjectUtil.copy(this.gridList.currentItem);
      this.router.navigate(['./d', this.detlVo.qestSrno], { relativeTo: this.route });
    }
  }

  /**
   * 조직 정보 조회 popup
   */
  public click_popupComOrgn(cmp: CmmModalSelectComponent, tp: string) {
    this.popupRef = this.modalService.show(ComIttOrgnPopupComponent, { class: 'modal-lg' });
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if (this.formUtil.checkClosePopup(this.popupRef)) {
        if (this.popupRef.content.confirm) {
          const outputParam: any = this.popupRef.content.outputParam;
          cmp.value = outputParam.orgnCd; // 조직코드 세팅
          cmp.valueNm = outputParam.orgnNm; // 조직명 세팅
          this.searchVo.orgnMgmtCd = outputParam.orgnMgmtCd;
        }
        subscription.unsubscribe();
      }
    });
  }

  /**
   * 조직정보 변경 시 조직 정보 자동 조회 이벤트
   */
  public event_changeComOrgn(cmp: CmmModalSelectComponent, minLen: number, tp: string) {
    if (StringUtil.isBlank(cmp.value)) {
      cmp.valueNm = '';
      this.searchVo.orgnMgmtCd = '';
      return;
    }

    if (cmp.value.length >= minLen) {
      const comIttOrgnVo:ComIttOrgnVo = new ComIttOrgnVo();
      comIttOrgnVo.orgnCd = cmp.value;
      this.comPopupService.selectComIttOrgnNm(comIttOrgnVo).subscribe(res => {
        if (ObjectUtil.isNotEmpty(res.resultVo)) {
          cmp.valueNm = res.orgnNm;
          this.searchVo.orgnMgmtCd = res.orgnMgmtCd;
        } else {
          cmp.valueNm = this.localeService.translate('L_NOT_FIND');
          this.searchVo.orgnMgmtCd = '';
        }
      });
    } else {
      cmp.valueNm = '';
    }
  }

  /**
   * 등록일자 조회
   */
  public event_changedRange(value: Array<string>) {
    this.searchVo.searchKeywordFrom = value[0];
    this.searchVo.searchKeywordTo = value[1];
  }

}
