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
  selector: 'sample-apc-popup',
  templateUrl: './apc-popup.component.html',
  styleUrls: ['./apc-popup.component.css']
})
export class ApcPopupComponent implements OnInit {

  /** Popup Title */
  public title = 'Customs Procedure Code (APC)';
  /** Popup Title - screen ID */
  public scrnId = '[apc-popup]';

  /** Search Condition */
  public apcNm = '';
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
    const apcList = this.sadCodeService.selectApcCd();
    this.gridList = new wjcCore.CollectionView(apcList);

    this.click_Reset(); // 검색조건 초기화
  }

  /**
   * grid Initialize : 그리드 초기화
   */
  public event_initGrid(gridComCode: WjFlexGrid){
    const gridHeader = [
      {header: 'APC CD',   binding: 'apcCd', width: 100, align: 'center'},
      {header: 'APC NAME', binding: 'apcNm', width: '*'}
    ];
    const grid = new ColumnProvider(gridComCode, gridHeader);
  }

  /**
   * Search Form Initialize : 조회영역 초기화
   */
  public click_Reset(){
    this.apcNm = '';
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
