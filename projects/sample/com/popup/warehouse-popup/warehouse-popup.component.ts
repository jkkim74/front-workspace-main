import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';

import * as wjcCore from '@grapecity/wijmo';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';

import { CmmPagingComponent } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { BsModalService } from 'ngx-bootstrap/modal';
import { FormUtil } from 'cmm-lib';
import { DateUtil } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { SadCodeService } from '../../../services/sad-code.service';

@Component({
  selector: 'sample-warehouse-popup',
  templateUrl: './warehouse-popup.component.html',
  styleUrls: ['./warehouse-popup.component.css']
})
export class WarehousePopupComponent implements OnInit {

  /** Popup Title */
  public title = 'WAREHOUSE CODE';
  /** Popup Title - screen ID */
  public scrnId = '[warehouse-popup]';

  /** Search Condition */
  public warehouseNm = '';
  /** Form Util : Component 내부에서 호출되는 속성은 private 선언 */
  public formUtil: FormUtil;
  /** Grid List */
  public gridList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  /** inputParameter */
  public inputParam: any;
  /** outputParameter */
  public outputParam: any;

  constructor(
    public toastr: ToastrService,
    public localeService: CmmLocaleService,
    public modalService: BsModalService,
    public sadCodeService: SadCodeService,
    public bsModalRef: BsModalRef
  ) {
    this.formUtil = new FormUtil(this.toastr, this.localeService, this.modalService);
  }

  ngOnInit() {
    const warehouseList = this.sadCodeService.selectWarehouseCd();
    this.gridList = new wjcCore.CollectionView(warehouseList);

    this.click_Reset(); // 검색조건 초기화
  }

  /**
   * grid Initialize : 그리드 초기화
   */
  public event_initGrid(gridComCode: WjFlexGrid){
    const gridHeader = [
      {header: 'WAREHOUSE CD',   binding: 'warehouseCd', width: '*', align: 'center'},
      {header: 'WAREHOUSE NAME', binding: 'warehouseNm', width: '2*'}
    ];
    const grid = new ColumnProvider(gridComCode, gridHeader);
  }

  /**
   * Search Form Initialize : 조회영역 초기화
   */
  public click_Reset(){
    this.warehouseNm = '';
  }

  /**
   * Search Form Send : 목록 조회
   */
  public click_Search(){

  }

  /**
   * Grid Select Event
   */
  public event_selectGrid(value:any){
    this.outputParam = this.gridList.currentItem; // 그리드 선택시 입력폼 세팅
    this.click_Confirm(event);
  }

  /**
   * 모달창을 닫는다.
   */
  public click_Close($event){
    this.bsModalRef.hide();
  }

  /**
   * Parent Component로 보낼 값을 세팅한 후 모달창을 닫는다.
   */
  public click_Confirm($event){
    this.bsModalRef.content.confirm = true;
    this.bsModalRef.content.outputParam = this.outputParam;
    this.bsModalRef.hide();
  }

}
