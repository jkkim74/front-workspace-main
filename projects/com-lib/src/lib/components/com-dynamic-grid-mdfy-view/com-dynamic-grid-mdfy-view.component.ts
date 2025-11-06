import { OnInit, AfterViewInit, Component, Input, SimpleChanges, OnChanges, ViewChild } from '@angular/core';
import { BsModalService } from 'ngx-bootstrap/modal';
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
 * 가변컬럼에 대한 그리드 정정조회 컴포넌트
 */
@Component({
  selector: 'com-dynamic-grid-mdfy-view',
  templateUrl: './com-dynamic-grid-mdfy-view.component.html',
  styleUrls: ['./com-dynamic-grid-mdfy-view.component.css']
})
export class ComDynamicGridMdfyViewComponent implements OnInit, AfterViewInit, OnChanges {
  private formUtil: FormUtil;

  @Input() public layout: Array<any> = [];
  @Input() public readOnly = false;

  public applyLayout: Array<any> = [];
  private _bfItemSource: Array<any> = [];
  private _itemSource: Array<any> = [];

  public bfGridList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public afGridList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public selGrid = 'AF'; // 선택그리드
  public detlVo = {};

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

      setTimeout(()=>{
        this.applyLayout = applyLayout;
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
    /*this.afGridList.items.forEach((afItem, idx) => {
      const bfItem = this.bfGridList.items.find(bfItem => bfItem.rnum === afItem.rnum);
      if(!bfItem){
        flexGrid.rows[idx].cssClass = 'text-light-blue'; // 신규
      }else if(afItem.mdfyTp === 'DEL'){
        flexGrid.rows[idx].cssClass = 'text-red-del'; // 삭제
      }else if(!ObjectUtil.isEqual(afItem, bfItem)){
        afItem.mdfyTp = 'MDFY';
        flexGrid.rows[idx].cssClass = 'text-green'; // 변경
      }
    });*/
  }

  /**
   * Grid Select Event
   */
  public event_selectBfGrid(event: wjcGrid.CellRangeEventArgs){
    if(event.row >= 0){
      this.detlVo = ObjectUtil.copy(this.bfGridList.currentItem);
      this.selGrid = 'BF';
      this.afGridList.currentPosition = -1;
    }
  }
  public event_selectAfGrid(event: wjcGrid.CellRangeEventArgs){
    if(event.row >= 0){
      this.detlVo = ObjectUtil.copy(this.afGridList.currentItem);
      this.selGrid = 'AF';
      this.bfGridList.currentPosition = -1;
    }
  }

  public event_changePopupValue(cmp: CmmModalSelectComponent, type: string){
    this.comDynamicService.event_changePopupValue(cmp, type);
  }

  
}
