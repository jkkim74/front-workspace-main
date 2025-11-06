import { OnInit, AfterViewInit, Component, Input, SimpleChanges, OnChanges, Output, EventEmitter, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';

import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';

import { ArrayUtil, FormUtil, ObjectUtil, StringUtil } from 'cmm-lib';
import { CmmLocaleService, CmmModalSelectComponent, CmmWjFlexGridComponent } from 'cmm-lib';
import { WijmoUtil } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { ComDynamicService } from '../../services/com-dynamic.service';

/**
 * 가변컬럼에 대한 그리드 정정입력 컴포넌트
 */
@Component({
  selector: 'com-dynamic-grid-mdfy-input',
  templateUrl: './com-dynamic-grid-mdfy-input.component.html',
  styleUrls: ['./com-dynamic-grid-mdfy-input.component.css']
})
export class ComDynamicGridMdfyInputComponent implements OnInit, AfterViewInit, OnChanges {
  private formUtil: FormUtil;

  @Input() public layout: Array<any> = [];
  @Input() public readOnly = false;

  public dynamicForm!: FormGroup;
  public applyLayout: Array<any> = [];
  private _bfItemSource: Array<any> = [];
  private _itemSource: Array<any> = [];

  public bfGridList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public afGridList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public editRow = ''; // 편집대상 
  public selGrid = 'AF'; // 선택그리드
  public detlVo = {};

  private popupRef?: BsModalRef;
  @Output() itemSourceChange: EventEmitter<any> = new EventEmitter();

  @ViewChild('bfFlexGrid') private bfFlexGrid!: CmmWjFlexGridComponent;
  @ViewChild('afFlexGrid') private afFlexGrid!: CmmWjFlexGridComponent;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private comDynamicService: ComDynamicService
  ) {
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit(): void {
    
  }

  ngAfterViewInit(): void {
    
  }

  ngOnChanges(changes: SimpleChanges): void {
    if(changes.hasOwnProperty('layout')){
      let itemCnt = 0;
      this.applyLayout = [];
      const applyLayout: Array<any> = [];
      const dynamicVo: any = {};
      this.layout.forEach((item: any, idx: number)=>{
        item.value = this.comDynamicService.initValue(item);
        applyLayout.push(item);
        if(item.width !== 'HALF'){
          applyLayout.push({propNm: 'blank_'+idx, input: '', width: 'HALF'}); // 레이아웃 짝수개 맞춤
          itemCnt += 2;
        }else{
          itemCnt++;
        }
        if(item.input !== 'detailtitle'){
          dynamicVo[item.propNm] = this.comDynamicService.setValid(item);
        }
      });
      if(itemCnt % 2 !== 0) {
        applyLayout.push({propNm: 'blank_last', input: '', width: 'HALF'}); // 레이아웃 짝수개 맞춤
      }
      this.dynamicForm = new FormGroup({});

      setTimeout(()=>{
        this.applyLayout = applyLayout;
        this.dynamicForm = new FormBuilder().group(dynamicVo); // Form Validation 재구성
        if(ArrayUtil.isNotEmpty(this.layout)){
          this.event_initGrid(this.bfFlexGrid);
          this.event_initGrid(this.afFlexGrid);
        }
      });
    }
  }

  trackByItem = (item:any): number => item.colId;

  @Input() 
  get bfItemSource(){
    return this._bfItemSource;
  }
  set bfItemSource(source: Array<any>){
    if(ArrayUtil.isEmpty(source)){
      source = [];
    }
    this._bfItemSource = source;

    const itemList: Array<any> = [];
    if(ArrayUtil.isNotEmpty(source)){
      const sortedList = ArrayUtil.orderBy(source, ['rnum'], ['asc']);
      let rnum = 1;
      let rowItem = {};
      sortedList.forEach(item => {
        if(rnum !== item.rnum){
          rowItem['rnum'] = rnum;
          itemList.push(rowItem);
          rowItem = {};
          rnum = item.rnum;
        }
        rowItem[item.propNm] = item.value;
        rowItem['mdfyTp'] = 'LOAD';
      });
      rowItem['rnum'] = rnum;
      itemList.push(rowItem);
    }
    
    this.bfGridList = new wjcCore.CollectionView(itemList); 
    this.bfGridList.currentPosition = -1;
  }

  @Input() 
  get itemSource(){
    return this._itemSource;
  }
  set itemSource(source: Array<any>){
    if(ArrayUtil.isEmpty(source)){
      source = [];
    }
    this._itemSource = source;

    const itemList: Array<any> = [];
    if(ArrayUtil.isNotEmpty(source)){
      const sortedList = ArrayUtil.orderBy(source, ['rnum'], ['asc']);
      let rnum = 1;
      let rowItem = {};
      sortedList.forEach(item => {
        if(rnum !== item.rnum){
          rowItem['rnum'] = rnum;
          itemList.push(rowItem);
          rowItem = {};
          rnum = item.rnum;
        }
        rowItem[item.propNm] = item.value;
        rowItem['mdfyTp'] = item.mdfyTp? item.mdfyTp : 'LOAD';
      });
      rowItem['rnum'] = rnum;
      itemList.push(rowItem);
    }
    
    this.afGridList = new wjcCore.CollectionView(itemList); 
    this.afGridList.currentPosition = -1;
  }

  get itemList(){
    return this.afGridList.items;
  }

  /**
   * grid Initialize : 그리드 초기화
   */
  public event_initGrid(flexGrid: WjFlexGrid){
    const gridLayout = [{header: 'L_NO', binding: 'rnum', width: 40, align: 'center'}];
    let colAlign: string = 'left';
    let colWidth: any = '*';
    this.applyLayout.forEach(item => {
      if(item.propNm.includes('blank_')) return;
      if(!item.gridWidth){
        return;
      }else if(StringUtil.isNumber(item.gridWidth)){
        colWidth = Number(item.gridWidth);
      }else{
        colWidth = item.gridWidth;
      }

      if(item.input === 'numberinput'){
        colAlign = 'right';
      }else if(StringUtil.splitEqual('dateinput, datetime, timeinput, yearinput, quarteryear', item.input)){
        colAlign = 'center';
      }else if(StringUtil.splitEqual('selectbox, checkbox, radiobox', item.input)){
        colAlign = 'center';
      }else{
        colAlign = 'left';
      }
      const colLayout = {header: item.label, binding: item.propNm, width: colWidth, align: colAlign};
      if(item.input === 'numberinput'){
        colLayout['format'] = 'n*';
      }else if(item.codeId){
        colLayout['dataMap'] = WijmoUtil.buildDataMap(item.codeId);
      }
      gridLayout.push(colLayout);
    });
    const grid = new ColumnProvider(flexGrid, gridLayout);
  }
  
  public event_loadedRows(flexGrid: wjcGrid.FlexGrid){
    if(flexGrid.rows?.length <= 0){
      return;
    }
    this.afGridList.items.forEach((afItem, idx) => {
      const bfItem = this.bfGridList.items.find(bfItem => bfItem.rnum === afItem.rnum);
      if(!bfItem){
        flexGrid.rows[idx].cssClass = 'text-light-blue'; // 신규
      }else if(afItem.mdfyTp === 'DEL'){
        flexGrid.rows[idx].cssClass = 'text-red-del'; // 삭제
      }else if(!ObjectUtil.isEqual(afItem, bfItem)){
        afItem.mdfyTp = 'MDFY';
        flexGrid.rows[idx].cssClass = 'text-green'; // 변경
      }
    });
    
  }

  /**
   * Grid Select Event
   */
  public event_selectBfGrid(event: wjcGrid.CellRangeEventArgs){
    if(event.row >= 0){
      this.detlVo = ObjectUtil.copy(this.bfGridList.currentItem);
      this.editRow = '';
      this.selGrid = 'BF';
      this.afGridList.currentPosition = -1;
    }
  }
  public event_selectAfGrid(event: wjcGrid.CellRangeEventArgs){
    if(event.row >= 0){
      this.detlVo = ObjectUtil.copy(this.afGridList.currentItem);
      this.editRow = this.detlVo['rnum'];
      this.selGrid = 'AF';
      this.bfGridList.currentPosition = -1;
    }
  }

  /**
   * 신규입력 준비
   */
  public click_newRow(){
    this.editRow = 'NEW';
    this.detlVo = this.getNewItem();
  }

  /**
   * 상세영역 그리드 저장
   */
  public click_saveRow(){
    const validResult = this.formUtil.formValidMessage(this.dynamicForm!, this.detlVo);
    if(validResult !== 'true'){
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
      return;
    }
    
    this.afGridList.beginUpdate();
    if(this.editRow === 'NEW'){
      this.afGridList.addNew(this.detlVo, true);
    }else{
      this.afGridList.items.some((item: any, idx: number)=>{
        if(item.rnum === this.editRow){
          if(this.detlVo['mdfyTp'] === 'DEL'){
            this.detlVo['mdfyTp'] = 'LOAD';
          }
          this.afGridList.items[idx] = this.detlVo;
          return true; // break
        }
        return false; // continue
      });
    }
    this.afGridList.endUpdate(); // 변경된 itemList를 그리드에 반영

    this.detlVo = this.getNewItem();
    this.editRow = '';
    this.afGridList.currentPosition = -1;
    this.setItemSource();
    this.itemSourceChange.emit(this._itemSource);
  }
  private setItemSource(){
    const rtnList: Array<any> = [];
    this.afGridList.items.forEach(item => {
      for(const prop in item){
        if(! StringUtil.splitEqual('rnum, mdfyTp', prop)){
          rtnList.push({propNm: prop, value: item[prop], rnum: item.rnum, mdfyTp: item.mdfyTp});
        }
      }
    });
    this._itemSource = rtnList;
  }

  /**
   * 체크선택 삭제
   */
  public click_delRow(){
    if(this.afGridList.currentPosition < 0){
      this.formUtil.modalMessage('warning', 'msg.00087', 'T_WARN'); // 삭제대상을 확인할 수 없습니다.
      return;
    }
    this.formUtil.confirmMessage((confirmResult)=>{ 
      if(confirmResult){ // 확인버튼 클릭의 경우
        if(this.afGridList.currentItem.mdfyTp === 'NEW'){
          this.afGridList.removeAt(this.afGridList.currentPosition);
        }else{
          this.afGridList.currentItem.mdfyTp = 'DEL';
        }
    
        // 상세영역 초기화
        this.detlVo = this.getNewItem();
        this.editRow = '';
        this.afGridList.currentPosition = -1;
        this.setItemSource();
        this.itemSourceChange.emit(this._itemSource);
      }
    }, 'msg.00004', 'L_CFRM'); // 삭제하시겠습니까?
  }
  
  /**
   * Popup Open
   */
  public click_popupComponent(cmp: CmmModalSelectComponent, type: string){
    if(!type) { // 빈값일 경우 리턴
      return;
    }
    let initParam: any = {};
    if(type.includes('COMN_CD')){
      const typeArr = type.split('|');
      initParam.inputParam = typeArr.length > 1? typeArr[1]:'';
      type = 'COMN_CD';
    }else if(type.includes('BANK') && !type.includes('BRNH')){
      const typeArr = type.split('|');
      initParam.bnkTpCd = typeArr.length > 1? typeArr[1]:'';
      type = 'BANK';
    }else if(type.includes('BANK_BRNH')){
      const typeArr = type.split('|');
      if(typeArr.length > 1){
        const bnkProp = this.detlVo[typeArr[1]];
        initParam.bnkCd = bnkProp? bnkProp:'';
      }
      type = 'BANK_BRNH';
    }else if(type.includes('CO_DCLR')){
      const typeArr = type.split('|');
      initParam.coDclrTpCd = typeArr.length > 1? typeArr[1]:'';
      type = 'CO_DCLR';
    }else if(type.includes('WRHS')){
      const typeArr = type.split('|');
      initParam.wrhsTpCd = typeArr.length > 1? typeArr[1]:'';
      type = 'WRHS';
    }else if(type.includes('VHCL_MDL')){
      const typeArr = type.split('|');
      if(typeArr.length > 1){
        const mnurProp = this.detlVo[typeArr[1]];
        initParam.vhclMnurCd = mnurProp? mnurProp:'';
      }
      type = 'VHCL_MDL';
    }
    const popupType = this.comDynamicService.getPopupType(type);
    this.popupRef = this.modalService.show(popupType.popup, {class: popupType.size, initialState: initParam});
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if(this.formUtil.checkClosePopup(this.popupRef)){
        if(this.popupRef?.content.confirm){
          const outputParam: any = this.popupRef.content.outputParam;
          cmp.value = outputParam[popupType.code]; // 코드 세팅
          cmp.valueNm = outputParam[popupType.codeNm]; // 코드명 세팅
        }
        subscription.unsubscribe();
      }
    });
  }
  public event_changePopupValue(cmp: CmmModalSelectComponent, type: string){
    this.comDynamicService.event_changePopupValue(cmp, type);
  }

  private getNewItem(){
    const maxRnum = ArrayUtil.isEmpty(this.afGridList.items)? 1 : this.afGridList.itemCount + 1;
    const rtnItem = {rnum: maxRnum, mdfyTp: 'NEW'};
    this.applyLayout.forEach(item => {
      if(item.propNm.includes('blank_')) return;
      rtnItem[item.propNm] = this.comDynamicService.initValue(item);
    });
    return rtnItem;
  }

  
}
