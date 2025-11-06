import { Component, OnInit, ViewChild, Injectable } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Resolve, ActivatedRoute, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { Subscription } from 'rxjs';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';
import { BsModalRef } from 'ngx-bootstrap/modal';

import * as wjcCore from '@grapecity/wijmo';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import { PageHeaderVo } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { DateUtil } from 'cmm-lib';
import { ObjectUtil } from 'cmm-lib';
import { StringUtil } from 'cmm-lib';
import { ArrayUtil } from 'cmm-lib';
import { WijmoUtil } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { SadVo } from '../model/sad-vo';
import { ItemVo } from '../model/item-vo';
import { ModelVo } from '../model/model-vo';
import { CmmModalSelectComponent } from 'cmm-lib';
import { SadCodeService } from '../services/sad-code.service';
import { CmmCodeService } from 'cmm-lib';
import { CstmPopupComponent } from '../com/popup/cstm-popup/cstm-popup.component';
import { CountryPopupComponent } from '../com/popup/country-popup/country-popup.component';
import { CompanyPopupComponent } from '../com/popup/company-popup/company-popup.component';
import { WarehousePopupComponent } from '../com/popup/warehouse-popup/warehouse-popup.component';
import { CommodityPopupComponent } from '../com/popup/commodity-popup/commodity-popup.component';
import { ApcPopupComponent } from '../com/popup/apc-popup/apc-popup.component';
import { MarketPopupComponent } from '../com/popup/market-popup/market-popup.component';

@Injectable({
  providedIn: 'root'
})
export class MainViewResolveService {
  constructor(
    private cmmCodeService: CmmCodeService,
    private sadCodeService: SadCodeService
  ) { }

  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    this.cmmCodeService.codeList = this.sadCodeService.setCodeList();
    // 화면 컴포넌트에서 사용될 코드목록을 정의한다.
    // return this.cmmCodeService.setCodeList('COM073, COM072, COM074');
  }
}

@Component({
  selector: 'sample-main-view',
  templateUrl: './main-view.component.html',
  styleUrls: ['./main-view.component.css']
})
export class MainViewComponent implements OnInit {

  public pageHeader: PageHeaderVo = new PageHeaderVo();
  /** Form Util */
  private formUtil: FormUtil;
  /** 품목 목록 */
  public itemList: wjcCore.CollectionView = new wjcCore.CollectionView();
  /** 품목 목록 수정 결과 */
  public editResultList: wjcCore.CollectionView = new wjcCore.CollectionView();
  /** 모델규격 목록 */
  public modelList: wjcCore.CollectionView = new wjcCore.CollectionView();
  /** 원재료 목록 */
  public rawList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  /** 쿼터 목록 */
  public quartList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  /** 재수입 목록 */
  public reimpList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  /** 조회 내역 */
  public searchVo: SadVo = new SadVo();
  /** SAD 신고서 내역 */
  public sadVo: SadVo = new SadVo();
  /** 품목 내역 */
  public itemVo: ItemVo = new ItemVo();
  /** 모델규격 내역 */
  public modelVo: ModelVo = new ModelVo();
  /** search FormGroup */
  public searchForm: FormGroup;
  /** SAD신고서 FormGroup */
  public sadForm: FormGroup;
  /** 품목 FormGroup */
  public itemForm: FormGroup;
  /** 모델규격 FormGroup */
  public modelForm: FormGroup;

  public editState = '';
  private editTp = [
    {item: '00', itemNm: 'Origin'},
    {item: '01', itemNm: 'Insert'},
    {item: '02', itemNm: 'Delete'},
    {item: '03', itemNm: 'Update'}
  ];

  /** 품목 그리드 */
  @ViewChild('itemGrid') private itemGrid!: WjFlexGrid;
  @ViewChild('editResultGrid') private editResultGrid!: WjFlexGrid;
  /** 모델규격 그리드 */
  @ViewChild('modelGrid') private modelGrid!: WjFlexGrid;

  /** 팝업 레퍼런스(팝업창) */
  public popupRef!: BsModalRef;

  /** 필터링 적용 코드 */
  public payBankBranchList: Array<any> = []; // 지불은행지점
  public trnas2CdList: Array<any> = []; // 거래종류2

  public securityAcountArr = ['1000000001234', '1000000003456'];

  constructor(
    private toastr: ToastrService, // Simple Message
    private localeService: CmmLocaleService, // 다국어 처리
    private modalService: BsModalService, // 모달 메세지
    private cmmCodeService: CmmCodeService,
    private sadCodeService: SadCodeService
  ) {
    this.formUtil = new FormUtil(toastr, localeService, modalService);

    // FormGroup 생성
    this.searchForm = this.formUtil.getFormGroup(this.searchVo);
    this.sadForm = this.formUtil.getFormGroup(this.sadVo, this.sadVo.inputValid);
    this.itemForm = this.formUtil.getFormGroup(this.itemVo, this.itemVo.inputValid);
    this.modelForm = this.formUtil.getFormGroup(this.modelVo, this.modelVo.inputValid);
  }

  ngOnInit() {
    this.pageHeader.title = 'Declaration Creation';
    this.pageHeader.scrnId = 'main-view';
    this.pageHeader.nav1 = 'Clearance Declaration';
    this.pageHeader.nav2 = 'SAD';

    this.click_Reset(); // 검색조건 초기화
  }

  /**
   * Tab 선택시 이벤트
   * Tab 이동시 wijmo grid를 초기화시켜야 함
   */
  public event_selectTab(tabIndex: number){
    if(tabIndex === 0){
      // this.event_initGrid(this.grid);
      // this.event_initDetailGrid(this.gridDetail);
    }else if(tabIndex === 1){
      this.event_initItemGrid(this.itemGrid);
      this.event_initEditGrid(this.editResultGrid);
      this.event_initModelGrid(this.modelGrid);
    }else{ // tanIndex === 2
      // this.event_initGrid(this.tab2Grid);
    }
  }

  /**
   * itemGrid Initialize : 그리드 초기화
   */
  public event_initItemGrid(itemGrid: WjFlexGrid){
    const gridHeader = [
      {header: '', binding: 'chkSel', width: 40},
      {header: 'Item No.',          binding: 'itemNo',    width: '*', minWidth:100, align: 'center'},
      {header: 'Commodity Code',    binding: 'commodityCd', width: '2*', minWidth:100, align: 'center'},
      {header: 'Country of Origin', binding: 'originCd',  width: '2*', minWidth:100, align: 'center'},
      {header: 'CPC',               binding: 'cpc',       width: '*', minWidth:100, align: 'right'},
      {header: 'Customs Value(XAF)', binding: 'txPrcAmt',  width: '2*', minWidth:100, align: 'right'}
    ];
    const grid = new ColumnProvider(itemGrid, gridHeader);
  }

  public event_initEditGrid(itemGrid: WjFlexGrid){
    const gridHeader = [
      {header: 'EDIT',    binding: 'editTp',  width: '*', align: 'center', dataMap: WijmoUtil.buildDataMap(this.editTp)},
      {header: 'Item No.',          binding: 'itemNo',    width: '*', minWidth:100, align: 'center'},
      {header: 'Commodity Code',    binding: 'commodityCd', width: '2*', minWidth:100, align: 'center'},
      {header: 'Country of Origin', binding: 'originCd',  width: '2*', minWidth:100, align: 'center'},
      {header: 'CPC',               binding: 'cpc',       width: '*', minWidth:100, align: 'right'},
      {header: 'Customs Value(XAF)', binding: 'txPrcAmt',  width: '2*', minWidth:100, align: 'right'}
    ];
    const grid = new ColumnProvider(itemGrid, gridHeader);
  }

  /**
   * modelGrid Initialize : 그리드 초기화
   */
  public event_initModelGrid(modelGrid: WjFlexGrid){
    const gridHeader = [
      {header: '', binding: 'chkSel', width: 40},
      {header: 'Item No.',            binding: 'itemNo',      width: '*', minWidth:100, align: 'center'},
      {header: 'Model No.',           binding: 'modelNo',     width: '*', minWidth:100, align: 'center'},
      {header: 'Model/Specification', binding: 'modelNm',     width: '2*', minWidth:100, align: 'center'},
      {header: 'Component',           binding: 'cmpNm',       width: '2*', minWidth:100, align: 'center'},
      {header: 'Quantity',            binding: 'qnt',         width: '*', minWidth:100, align: 'right'},
      {header: 'Unit Price',          binding: 'unitPrcAmt',  width: '*', minWidth:100, align: 'right'},
      {header: 'Item.Inv.Price',      binding: 'itemInvAmt',  width: '2*', minWidth:100, align: 'right'}
    ];
    const grid = new ColumnProvider(modelGrid, gridHeader);
  }

  /**
   * cmm-modal-select : 세관코드 popup 이벤트 처리
   */
  public click_popupDclrOfcCd(cmp: CmmModalSelectComponent){
    this.popupRef = this.modalService.show(CstmPopupComponent);
    this.popupRef.content.inputParam = '';

    const subscriptions: Subscription[] = [];
    subscriptions.push(
      this.modalService.onHidden.subscribe((reason: string) => {
        if(this.popupRef.content.confirm){
          const outputParam: any = this.popupRef.content.outputParam;
          cmp.value = outputParam.cstmCd; // 세관코드 세팅
          cmp.valueNm = outputParam.cstmNm; // 세관명 세팅
        }
        this.formUtil.unsubscribe(subscriptions);
      })
    );
  }

  /**
   * cmm-modal-select : 세관코드 valueChange 이벤트 처리
   */
  public event_changeDclrOfcCd(cmp: CmmModalSelectComponent){
    // DB조회가 아닌 처리를 하기 때문에 따라하면 안됨
    if(StringUtil.isBlank(cmp.value)){
      cmp.valueNm = '';
      return;
    }
    const cstmList = this.sadCodeService.selectDclrOfcCd();
    const findObj: any = ArrayUtil.findBy(cstmList, 'cstmCd', cmp.value);
    if(ObjectUtil.hasValue(findObj) && StringUtil.isNotBlank(findObj.cstmNm)){
      cmp.valueNm = findObj.cstmNm;
    }else{
      cmp.valueNm = 'CANNOT FIND';
    }
  }

  /**
   * cmm-modal-select : 국가코드 popup 이벤트 처리
   */
  public click_popupCountryCd(cmp: CmmModalSelectComponent){
    this.popupRef = this.modalService.show(CountryPopupComponent);
    this.popupRef.content.inputParam = '';

    const subscriptions: Subscription[] = [];
    subscriptions.push(
      this.modalService.onHidden.subscribe((reason: string) => {
        if(this.popupRef.content.confirm){
          const outputParam: any = this.popupRef.content.outputParam;
          cmp.value = outputParam.countryCd; // 국가코드 세팅
          cmp.valueNm = outputParam.countryNm; // 국가명 세팅
        }
        this.formUtil.unsubscribe(subscriptions);
      })
    );
  }

  /**
   * cmm-modal-select : 국가코드 valueChange 이벤트 처리
   */
  public event_changeCountryCd(cmp: CmmModalSelectComponent){
    // DB조회가 아닌 처리를 하기 때문에 따라하면 안됨
    if(StringUtil.isBlank(cmp.value)){
      cmp.valueNm = '';
      return;
    }
    const countryList = this.sadCodeService.selectCountryCd();
    const findObj: any = ArrayUtil.findBy(countryList, 'countryCd', cmp.value);
    if(ObjectUtil.hasValue(findObj) && StringUtil.isNotBlank(findObj.countryNm)){
      cmp.valueNm = findObj.countryNm;
    }else{
      cmp.valueNm = 'CANNOT FIND';
    }
  }

  /**
   * cmm-modal-select : 업체번호 popup 이벤트 처리
   */
  public click_popupCompanyNo(cmp: CmmModalSelectComponent){
    this.popupRef = this.modalService.show(CompanyPopupComponent);
    this.popupRef.content.inputParam = '';

    const subscriptions: Subscription[] = [];
    subscriptions.push(
      this.modalService.onHidden.subscribe((reason: string) => {
        if(this.popupRef.content.confirm){
          const outputParam: any = this.popupRef.content.outputParam;
          cmp.value = outputParam.bizNo; // 업체번호 세팅
          if(cmp.name === 'expBizNo'){ // 수출자인 경우
            this.sadVo.expBizNm = outputParam.bizNm; // 업체명 세팅
            this.sadVo.expBizAddr = outputParam.bizAddr; // 업체주소 세팅
          }else if(cmp.name === 'impBizNo'){ // 수입자인 경우
            this.sadVo.impBizNm = outputParam.bizNm;
            this.sadVo.impBizAddr = outputParam.bizAddr;
          }else if(cmp.name === 'payerBizNo'){ // 납세자인 경우
            this.sadVo.payerBizNm = outputParam.bizNm;
            this.sadVo.payerBizAddr = outputParam.bizAddr;
          }
        }else{
          console.log('=close=');
        }
        this.formUtil.unsubscribe(subscriptions);
      })
    );
  }

  /**
   * cmm-modal-select : 창고코드 popup 이벤트 처리
   */
  public click_popupWarehouseCd(cmp: CmmModalSelectComponent){
    this.popupRef = this.modalService.show(WarehousePopupComponent);
    this.popupRef.content.inputParam = '';

    const subscriptions: Subscription[] = [];
    subscriptions.push(
      this.modalService.onHidden.subscribe((reason: string) => {
        if(this.popupRef.content.confirm){
          const outputParam: any = this.popupRef.content.outputParam;
          cmp.value = outputParam.warehouseCd; // 창고코드 세팅
          cmp.valueNm = outputParam.warehouseNm; // 창고명 세팅
        }
        this.formUtil.unsubscribe(subscriptions);
      })
    );
  }

  /**
   * cmm-modal-select : 창고코드 valueChange 이벤트 처리
   */
  public event_changeWarehouseCd(cmp: CmmModalSelectComponent){
    // DB조회가 아닌 처리를 하기 때문에 따라하면 안됨
    if(StringUtil.isBlank(cmp.value)){
      cmp.valueNm = '';
      return;
    }
    const warehouseList = this.sadCodeService.selectWarehouseCd();
    const findObj: any = ArrayUtil.findBy(warehouseList, 'warehouseCd', cmp.value);
    if(ObjectUtil.hasValue(findObj) && StringUtil.isNotBlank(findObj.warehouseNm)){
      cmp.valueNm = findObj.warehouseNm;
    }else{
      cmp.valueNm = 'CANNOT FIND';
    }
  }

  /**
   * cmm-modal-select : 품목코드 popup 이벤트 처리
   */
  public click_popupCommodityCd(cmp: CmmModalSelectComponent){
    this.popupRef = this.modalService.show(CommodityPopupComponent);
    this.popupRef.content.inputParam = '';

    const subscriptions: Subscription[] = [];
    subscriptions.push(
      this.modalService.onHidden.subscribe((reason: string) => {
        if(this.popupRef.content.confirm){
          const outputParam: any = this.popupRef.content.outputParam;
          cmp.value = outputParam.commodityCd; // 품목코드 세팅
          cmp.valueNm = outputParam.commodityNm; // 품목명 세팅
        }
        this.formUtil.unsubscribe(subscriptions);
      })
    );
  }

  /**
   * cmm-modal-select : 품목코드 valueChange 이벤트 처리
   */
  public event_changeCommodityCd(cmp: CmmModalSelectComponent){
    // DB조회가 아닌 처리를 하기 때문에 따라하면 안됨
    if(StringUtil.isBlank(cmp.value)){
      cmp.valueNm = '';
      return;
    }
    const commodityList = this.sadCodeService.selectCommodityCd();
    const findObj: any = ArrayUtil.findBy(commodityList, 'commodityCd', cmp.value);
    if(ObjectUtil.hasValue(findObj) && StringUtil.isNotBlank(findObj.commodityNm)){
      cmp.valueNm = findObj.commodityNm;
    }else{
      cmp.valueNm = 'CANNOT FIND';
    }
  }

  /**
   * cmm-modal-select : 통관절차코드(APC) popup 이벤트 처리
   */
  public click_popupApcCd(cmp: CmmModalSelectComponent){
    this.popupRef = this.modalService.show(ApcPopupComponent);
    this.popupRef.content.inputParam = '';

    const subscriptions: Subscription[] = [];
    subscriptions.push(
      this.modalService.onHidden.subscribe((reason: string) => {
        if(this.popupRef.content.confirm){
          const outputParam: any = this.popupRef.content.outputParam;
          cmp.value = outputParam.apcCd; // APC코드 세팅
          cmp.valueNm = outputParam.apcNm; // APC명 세팅
        }
        this.formUtil.unsubscribe(subscriptions);
      })
    );
  }

  /**
   * cmm-modal-select : 통관절차코드(APC) valueChange 이벤트 처리
   */
  public event_changeApcCd(cmp: CmmModalSelectComponent){
    // DB조회가 아닌 처리를 하기 때문에 따라하면 안됨
    if(StringUtil.isBlank(cmp.value)){
      cmp.valueNm = '';
      return;
    }
    const apcList = this.sadCodeService.selectApcCd();
    const findObj: any = ArrayUtil.findBy(apcList, 'apcCd', cmp.value);
    if(ObjectUtil.hasValue(findObj) && StringUtil.isNotBlank(findObj.apcNm)){
      cmp.valueNm = findObj.apcNm;
    }else{
      cmp.valueNm = 'CANNOT FIND';
    }
  }

  /**
   * cmm-modal-select : 시장가격 popup 이벤트 처리
   */
  public click_popupMarketInfo(){
    this.popupRef = this.modalService.show(MarketPopupComponent, {class: 'modal-xlg'});
    this.popupRef.content.inputParam = '';

    const subscriptions: Subscription[] = [];
    subscriptions.push(
      this.modalService.onHidden.subscribe((reason: string) => {
        this.formUtil.unsubscribe(subscriptions);
      })
    );
  }

  /**
   * Search Form Initialize : 신고서 초기화
   */
  public click_Reset(){
    this.searchVo.refNo = ''; // 조회조건 참조번호

    this.sadVo = new SadVo();
    this.sadVo.dclrTpCd = 'IM4'; // 신고유형
    this.sadVo.dclrDt = DateUtil.getToday(); // 신고일자
    this.sadVo.planCd = 'PAD'; // 통관계획
    this.sadVo.sadTpCd = 'G'; // 신고유형
    this.sadVo.containerYn = 'Y'; // 컨테이너 여부
    this.sadVo.deliveryCondCd = 'FCA'; // 인도조건
    this.sadVo.invoiceTamtUnit = 'USD'; // 인보이스총액 통화단위
    this.sadVo.exchangeRate = 604.987; // 환율
    this.sadVo.freightAmtUnit = 'USD'; // 운임통화단위
    this.sadVo.insureAmtUnit = 'USD'; // 보험료통화단위
    this.sadVo.otherAmtUnit = 'USD'; // 기타요금통화단위
    this.sadVo.deductAmtUnit = 'USD'; // 공제요금통화단위
    this.sadVo.selfAssess = 'N'; // 자가관세평가
    this.sadVo.blPartialYn = 'N'; // 분할통관여부

    // 품목사항
    this.itemList = new wjcCore.CollectionView<any>([]); // 목록 초기화
    /*this.itemList.items.push(new ItemVo());
    this.itemList.currentPosition = 0;
    this.itemVo = this.itemList.currentItem;
    this.itemVo = new ItemVo();
    this.itemVo.itemNo = '1';
    this.itemVo.markNumberNu = 'N';
    this.itemVo.vehicleYn = 'N';*/
    this.initItemVo();
    this.sadVo.itemList = this.itemList.items; // 품목목록 바인딩

    // 모델규격사항
    this.modelList = new wjcCore.CollectionView(); // 모델그리드 초기화
    this.modelVo = new ModelVo(); // 모델 상세영역 초기화
    this.itemVo.modelList = this.modelList.items; // 모델목록 바인딩

    this.editResultList = new wjcCore.CollectionView(); // 목록 초기화
  }

  private initItemVo(){
    this.itemVo = new ItemVo();
    this.itemVo.chkSel = false;
    this.itemVo.itemNo = '1';
    this.itemVo.markNumberNu = 'N';
    this.itemVo.vehicleYn = 'N';
  }

  /**
   * Search Form Send : 이전신고서 조회
   */
  public click_Search(){
    this.searchVo.refNo = '1234562017P12345678'; // 조회조건 참조번호

    this.sadVo = this.sadCodeService.selectSadVo(this.searchVo.refNo); // 신고서 조회
    this.itemList = new wjcCore.CollectionView(this.sadVo.itemList); // 품목목록 바인딩
    this.itemVo = this.itemList.currentItem; // 품목 상세영역 바인딩
    this.modelList = new wjcCore.CollectionView(this.itemVo.modelList); // 모델목록 바인딩
    this.modelVo = this.modelList.currentItem; // 모델 상세영역 바인딩

    this.editResultList = new wjcCore.CollectionView(); // 목록 초기화
  }

  /**
   * itemGrid Select Event
   */
  public event_selectItemGrid(value:any){
    if(value.row >= 0 && this.itemList.currentPosition >= 0){
      this.editState = 'editItem';
      this.itemVo = ObjectUtil.copy(this.itemList.currentItem); // 기존 목록데이터와 바인딩을 분리하기 위해 복제함

      /*this.modelList = new wjcCore.CollectionView(this.itemVo.modelList);
      if(ArrayUtil.isNotEmpty(this.modelList.items)){ // 모델목록이 있는 경우 첫번째 모델 바인딩
        this.modelVo = this.modelList.items[0];
      }else{
        this.modelVo = new ModelVo(); // 모델 상세영역 초기화
      }*/
    }
  }

  /**
   * item Add
   */
  public click_insertItemGrid(itemGrid: WjFlexGrid){
    /*this.itemVo = this.itemList.addNew(); // 신규항목 생성
    this.itemVo.chkSel = false; // 신규항목 초기값 지정
    this.itemVo.itemNo = String(this.itemList.items.length);

    this.modelList = new wjcCore.CollectionView(); // 모델그리드 초기화
    this.modelVo = new ModelVo(); // 모델 상세영역 초기화
    this.itemVo.modelList = this.modelList.items; // 모델목록 바인딩*/
    this.initItemVo(); // itemVo 초기화
    if(this.itemList.items.length === 0){ // 기존 item이 없는 경우
      this.itemVo.itemNo = '1';
    }else{
      const lastItem: ItemVo = this.itemList.items[this.itemList.items.length-1];
      this.itemVo.itemNo = String(parseInt(lastItem.itemNo, 10) + 1);
    }

    this.editState = 'newItem';
  }

  public click_updateItemGrid(itemGrid: WjFlexGrid){
    if(this.editState === 'newItem'){
      const removedItem: ItemVo|undefined = ArrayUtil.findArray(this.itemList.itemsRemoved, 'itemNo', this.itemVo.itemNo); // 삭제항목
      if(ObjectUtil.hasValue(removedItem)){ // 기존 삭제항목과 itemNo가 같은 경우
        this.itemList.itemsRemoved.remove(removedItem); // 삭제목록 삭제
        this.itemList.itemsEdited.push(this.itemVo); // 변경목록 추가
      }else{ // 기존 삭제건이 아닌 추가항목의 경우
        this.itemList.itemsAdded.push(this.itemVo); // 추가목록 추가
      }
      this.itemList.items.push(this.itemVo); // itemList 추가
    }else if(this.editState === 'editItem'){
      const bfItem: ItemVo = this.itemList.items[this.itemList.currentPosition]; // 기존 항목
      if(! ObjectUtil.isEqual(bfItem, this.itemVo)){ // 항목이 변경된 경우
        const addedItem: ItemVo|undefined = ArrayUtil.findArray(this.itemList.itemsAdded, 'itemNo', this.itemVo.itemNo); // 추가항목
        const editedItem: ItemVo|undefined = ArrayUtil.findArray(this.itemList.itemsEdited, 'itemNo', this.itemVo.itemNo); // 변경항목
        if(ObjectUtil.hasValue(addedItem)){ // 기존 추가항목의 경우
          const addedIdx = this.itemList.itemsAdded.indexOf(addedItem);
          this.itemList.itemsAdded[addedIdx] = this.itemVo;
        }else if(ObjectUtil.hasValue(editedItem)){ // 기존 변경항목의 경우
          const editedIdx = this.itemList.itemsEdited.indexOf(editedItem);
          this.itemList.itemsEdited[editedIdx] = this.itemVo;
        }else{ // 새로운 변경항목의 경우
          this.itemList.itemsEdited.push(this.itemVo);
        }
        this.itemList.items[this.itemList.currentPosition] = this.itemVo; // itemList 변경
      }else{ // 변경이 없는 경우
        console.log('unchanged');
      }
    }
    this.itemList.endUpdate(); // 변경된 itemList를 그리드에 반영
    this.itemList.currentPosition = -1; // 그리드 선택 해제
    this.editState = '';
    this.click_eidtGridState(this.editResultGrid); // 추가변경항목 정리
  }

  /**
   * item Delete
   */
  public click_deleteItemGrid(itemGrid: WjFlexGrid){
    const items = this.itemList.items;
    for(let i = items.length-1; i>=0; i--){
      if(items[i].chkSel === true){
        const delVo: ItemVo = items[i];
        const addedItem: ItemVo|undefined = ArrayUtil.findArray(this.itemList.itemsAdded, 'itemNo', delVo.itemNo); // 추가항목
        const editedItem: ItemVo|undefined = ArrayUtil.findArray(this.itemList.itemsEdited, 'itemNo', delVo.itemNo); // 변경항목
        if(ObjectUtil.hasValue(addedItem)){ // 기존 추가항목의 경우
          this.itemList.itemsAdded.remove(delVo); // 추가목록 삭제
          // 삭제목록 추가 없음
        }else if(ObjectUtil.hasValue(editedItem)){ // 기존 변경항목의 경우
          this.itemList.itemsEdited.remove(delVo); // 변경항목 삭제
          this.itemList.itemsRemoved.push(delVo); // 삭제목록 추가
        }else{ // 추가 또는 변경항목이 아닌 경우
          this.itemList.itemsRemoved.push(delVo); // 삭제목록 추가
        } // 삭제 -> 생성 -> 삭제의 경우
        this.itemList.remove(delVo); // itemList 삭제
      }
    }
    this.itemList.endUpdate(); // 변경된 itemList를 그리드에 반영
    this.itemList.currentPosition = -1; // 그리드 선택 해제
    this.editState = '';
    this.click_eidtGridState(this.editResultGrid); // 추가변경항목 정리
  }

  /**
   * 항목 추가, 삭제, 수정 이력 처리
   */
  public click_eidtGridState(editResultGrid: WjFlexGrid){
    this.editResultList = new wjcCore.CollectionView(); // 목록 초기화
    this.itemList.itemsAdded.forEach( (item, idx) => {
      item.editTp = '01'; // insert
      this.editResultList.items.push(item);
    });
    this.itemList.itemsEdited.forEach( (item, idx) => {
      item.editTp = '03'; // update
      this.editResultList.items.push(item);
    });
    this.itemList.itemsRemoved.forEach( (item, idx) => {
      item.editTp = '02'; // delete
      this.editResultList.items.push(item);
    });
  }

  /**
   * modelGrid Select Event
   */
  public event_selectModelGrid(value:any){
    if(value.row >= 0){
      this.modelVo = this.modelList.currentItem;
    }
  }

  /**
   * model Add
   */
  public click_insertModelGrid(modelGrid: WjFlexGrid){
    /*this.modelList.items.push(new ModelVo());
    this.modelList.currentPosition = this.modelList.items.length - 1;
    this.modelVo = this.modelList.currentItem;
    this.modelVo.itemNo = this.itemVo.itemNo;
    this.modelVo.modelNo = String(this.modelList.items.length);
    */
    this.modelVo = this.modelList.addNew(); // 신규항목 생성
    this.modelVo.chkSel = false; // 신규항목 초기값 지정
    this.modelVo.itemNo = this.itemVo.itemNo;
    this.modelVo.modelNo = String(this.modelList.items.length);
    this.modelVo.qnt = 0;
    this.modelVo.unitPrcAmt = 0;
    this.modelVo.itemInvAmt = 0;
  }

  /**
   * model Delete
   */
  public click_deleteModelGrid(modelGrid: WjFlexGrid){
    const items = this.modelList.items;
    for(let i = items.length-1; i>=0; i--){
      if(items[i].chkSel === true){
        this.modelList.remove(items[i]);
      }
    }
  }

  /**
   * 신고서 전송
   */
  public click_transfer(){
    const validResult = this.formUtil.formValidMessage(this.sadForm, this.sadVo);
    if(validResult === 'true'){ // Form Validation 결과 이상이 없는 경우
      this.formUtil.modalMessage('info', '전송이 완료되었습니다.', 'INFO');
    }else{ // 이상이 있는 경우
      this.formUtil.modalMessage('danger', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * 서버 임시저장
   */
  public click_tempSave(){
    this.sadCodeService.insertSadVo(this.sadVo).subscribe(res => {
      console.log(res.resultVo);
    });
  }

  /**
   * History icon 클릭시 이력정보 표시
   */
  public click_History(){
    this.formUtil.showHistory(this.itemVo);
  }

  /**
   * validation tooltip
   */
  public validTooltip(formGroup: FormGroup, controlName: string){
    const control = formGroup.get(controlName);
    const validMsg = this.formUtil.validTooltip(control!);
    return validMsg;
  }

  /**
   * 환율적용
   */
  public applyExchangeRate(value: number, unit: string){
    let rtnValue = value;
    if(unit === 'USD'){
      rtnValue = value * this.sadVo.exchangeRate;
    }
    return rtnValue;
  }

  /**
   * 지불은행 변경 이벤트
   */
  public event_changePayBankCd(){
    this.sadVo.payBankBranchCd = ''; // 지점은행코드 초기화
    this.payBankBranchList = this.sadCodeService.selectBankBranchCd(this.sadVo.payBankCd);
  }

  /**
   * 거래종류 변경 이벤트
   */
  public event_changeTrans1Cd(){
    this.sadVo.trans2Cd = ''; // 거래종류2 초기화
    this.trnas2CdList = this.sadCodeService.selectTrans2Cd(this.sadVo.trans1Cd);
  }



}
