import { Component, OnInit, AfterViewInit, OnDestroy, ViewChild, ElementRef, ChangeDetectorRef } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';

import * as wjcCore from '@grapecity/wijmo';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';

import { FormUtil } from 'cmm-lib';
import { WijmoUtil } from 'cmm-lib';
import { CmmPagingComponent } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { ComCntyittVo } from '../../model/com-cntyitt-vo';
import { ComQuickMenuService } from '../../services/com-quick-menu.service';

/**
 * Country Institution Code
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'com-cnty-itt-qpopup',
  templateUrl: './com-cnty-itt-qpopup.component.html',
  styleUrls: ['./com-cnty-itt-qpopup.component.css']
})
export class ComCntyIttQpopupComponent implements OnInit, AfterViewInit, OnDestroy {

  public title = 'L_CNTY_ITT_CD';
  public scrnId = '';
  public bodyState = 'down';

  private formUtil: FormUtil;
  public gridList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public searchForm!: FormGroup;
  public searchVo: ComCntyittVo = new ComCntyittVo();

  @ViewChild('flexGrid') private flexGrid!: WjFlexGrid;
  @ViewChild('paging') private paging!: CmmPagingComponent;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private comQuickMenuService: ComQuickMenuService,
    private bsModalRef: BsModalRef,
    private cdr: ChangeDetectorRef,
    private elRef: ElementRef
  ) {
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  /**
   * Screen Initialize
   */
  ngOnInit() {
    this.searchForm = this.formUtil.getFormGroup(this.searchVo);
    this.scrnId = this.elRef.nativeElement.tagName.toUpperCase();
  }

  ngAfterViewInit() {
    this.click_Reset();
    setTimeout(()=>{
      this.event_initGrid(this.flexGrid);
      // this.click_Search();
    }, 100);
  }

  ngOnDestroy(){
    if(this.bsModalRef.content){
      this.bsModalRef.content.closePopup = this.scrnId;
    }
  }

  /**
   * grid Initialize
   */
  public event_initGrid(flexGrid: WjFlexGrid){
    const gridHeader = [
      {header: 'L_CNTY_ITT_CD',      binding: 'cntyIttCd',     width: '*',  align: 'center'}, // Code d'administration !==국가기관코드==!
      {header: 'L_CNTY_ITT_NM',      binding: 'cntyIttNm',     width: '2*', align: 'left'}, // Nom de l'administration !==국가기관명==!
      {header: 'L_CNTY_ITT_ABRT_NM', binding: 'cntyIttAbrtNm', width: '*',  align: 'left'}, // 번역필요 !== 국가기관약어명 ==!
      {header: 'L_ABLT_YN',          binding: 'abltYn',        width: '*',  align: 'center'} // 번역필요 !== 폐지여부 ==!
    ];
    if(window.innerWidth < 760){
      gridHeader.splice(2, 2);
    }
    const grid = new ColumnProvider(flexGrid, gridHeader);
    WijmoUtil.setTooltip(flexGrid, [1, 2]);
  }

  /**
   * Search Form Initialize
   */
  public click_Reset(){
    this.searchVo = new ComCntyittVo();
    this.gridList = new wjcCore.CollectionView();
    this.paging.init();
  }

  /**
   * Search Button Click event
   */
  public click_Search(){
    this.comQuickMenuService_selectCntyittList(0);
  }

  /**
   * Search Form Send
   */
  public comQuickMenuService_selectCntyittList(pageIndex: number){
    this.searchVo.pageIndex = pageIndex;

    this.comQuickMenuService.selectCntyittList(this.searchVo).subscribe(res => {
      if(res.resultList.length > 0){
        this.gridList = new wjcCore.CollectionView(res.resultList);
        this.paging.pagingInfo = res.paginationInfo;
        this.gridList.currentPosition = -1;
      }else{
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.gridList = new wjcCore.CollectionView<any>([]);
        this.paging.init();
      }
    });
  }

  /**
   * PagingInfo Change Event
   */
  public event_changedPagingInfo(pagingInfo: PaginationInfoVo){
    this.formUtil.pagingToVo(this.searchVo, pagingInfo);
    if(pagingInfo.totalRecordCount > 0){
      this.comQuickMenuService_selectCntyittList(this.searchVo.pageIndex);
    }
  }

  /**
   * Body Area open / close
   */
  public click_changeBody(upDown: string){
    if(upDown === 'up'){
      this.bodyState = 'up';
    }else{ // down
      this.bodyState = 'down';
      this.cdr.detectChanges();
      this.event_initGrid(this.flexGrid);
    }
  }

  /**
   * Close popup
   */
  public click_Close(event: any){
    this.bsModalRef.hide();
  }

}
