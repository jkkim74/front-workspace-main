import { Component, OnInit, ViewChild, ElementRef, OnDestroy, AfterViewInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { BsModalService } from 'ngx-bootstrap/modal';

import * as wjcNav from '@grapecity/wijmo.nav';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';

import { ArrayUtil } from 'cmm-lib';
import { StringUtil } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { WijmoUtil } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { PageHeaderVo } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { ComOrgnInfoVo } from '../../model/com-orgn-info-vo';
import { ComPopupService } from './../../services/com-popup.service';

/**
 *
 * !==조직 트리 팝업==!
 *
 * Inho Seo
 */
@Component({
  selector: 'com-orgn-tree-popup',
  templateUrl: './com-orgn-tree-popup.component.html',
  styleUrls: ['./com-orgn-tree-popup.component.css']
})
export class ComOrgnTreePopupComponent implements OnInit, AfterViewInit, OnDestroy {
  public title = 'T_ORGN_INFO_INQT';
  public scrnId = '';

  public pageHeader: PageHeaderVo = new PageHeaderVo();

  private formUtil: FormUtil;
  /** inputParameter */
  public inputParam: any;
  public selectItem: string = '';
  public orgnTpCd: string = '';
  public sctrCd: string = '';
  public orgnMgmtCd: string = '';
  /** outputParameter */
  public outputParam: any;

  /** VO, FROM */
  public searchForm!: FormGroup;
  public searchVo: ComOrgnInfoVo = new ComOrgnInfoVo();

  public orgnTreeSource: Array<any> = [];

  @ViewChild('orgnTreeView') private orgnTreeView!: wjcNav.TreeView;

  constructor(
    public toastr: ToastrService,
    public localeService: CmmLocaleService,
    public modalService: BsModalService,
    public comPopupService: ComPopupService,
    public bsModalRef: BsModalRef,
    public elRef: ElementRef
  ) {
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.searchForm = this.formUtil.getFormGroup(this.searchVo);
    this.scrnId = this.elRef.nativeElement.tagName.toUpperCase();
  }

  ngAfterViewInit(): void {
    this.click_Reset();
    setTimeout(()=>{
      this.click_Search();
    }, 50);
  }

  ngOnDestroy(){
    if(this.bsModalRef.content){
      this.bsModalRef.content.closePopup = this.scrnId;
    }
  }

  /**
   * grid Initialize : 그리드 초기화
   */
  public event_initGrid(gridList: WjFlexGrid){
    const gridHeader = [
      {header: 'L_ORGN_CD', binding: 'orgnCd', width: '*', align: 'center'},
      {header: 'L_ORGN_TP_CD', binding: 'orgnTpNm', width: '*', align: 'center'},
      {header: 'L_ORGN_NM', binding: 'orgnNm', width: '3*', align: 'left'}
    ];

    const grid = new ColumnProvider(gridList, gridHeader);
    WijmoUtil.setTooltip(gridList, [2]);
  }

  /**
   * Search Form Initialize : 조회영역 초기화
   */
  public click_Reset(){
    this.searchVo.orgnCd = '';
    this.searchVo.orgnNm = '';
    this.orgnTreeSource = [];
  }

  /**
   * Search Form Send : 목록 조회
   */
  public click_Search(){
    this.searchVo.orgnTpCd = this.orgnTpCd;
    this.comPopupService_selectComOrgnTreeList(0);
  }

  /**
   * Tree data의 로딩이 끝난 후 초기화작업
   */
  public event_initTreeView(treeView: wjcNav.TreeView){
    treeView.collapseToLevel(4);
  }

  /**
   * [navTo] Tree Click
   */
  public navTo(treeView: wjcNav.TreeView){
    this.outputParam = this.orgnTreeView.selectedItem; // 그리드 선택시 입력폼 세팅
  }

  /**
   * Search Form Send : 목록 조회
   */
  public comPopupService_selectComOrgnTreeList(pageIndex: number){
    this.searchVo.pageIndex = pageIndex;
    this.searchVo.orgnMgmtCd = this.orgnMgmtCd;
    if(StringUtil.isNotEmpty(this.sctrCd)){
      this.searchVo.sctrCd = this.sctrCd;
    }
    this.comPopupService.selectComOrgnTreeList(this.searchVo).subscribe(res => {
      if(res.resultList.length > 0){
        const items = res.resultList;
        for(let i = 0; i < items.length; i++){
          if(items[i].lev === '1'){
            items[i].displayName = '<span style="color:#000000">['+items[i].orgnCd+']</span><span>'+' '+items[i].orgnNm+'</span>';
          }else if(items[i].lev === '2'){
            items[i].displayName = '<span style="color:#FF0000">['+items[i].orgnCd+']</span><span>'+' '+items[i].orgnNm+'</span>';
          }else if(items[i].lev === '3'){
            items[i].displayName = '<span style="color:#3669CF">['+items[i].orgnCd+']</span><span>'+' '+items[i].orgnNm+'</span>';
          }else if(items[i].lev === '4'){
            items[i].displayName = '<span style="color:#FF6600">['+items[i].orgnCd+']</span><span>'+' '+items[i].orgnNm+'</span>';
          }else if(items[i].lev === '5'){
            items[i].displayName = '<span style="color:#0B7903">['+items[i].orgnCd+']</span><span>'+' '+items[i].orgnNm+'</span>';
          }else if(items[i].lev === '6'){
            items[i].displayName = '<span style="color:#00CCFF">['+items[i].orgnCd+']</span><span>'+' '+items[i].orgnNm+'</span>';
          }else{
            items[i].displayName = '<span style="color:#000000">['+items[i].orgnCd+']</span><span>'+' '+items[i].orgnNm+'</span>';
          }
        }
        this.orgnTreeSource = ArrayUtil.arrayToTree(items, {parentProperty: 'uprOrgnMgmtCd', customID: 'orgnMgmtCd'});
      }else{
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.orgnTreeSource = [];
      }
      setTimeout(() => {
        this.setNodeSelected(this.orgnTreeView);
      }, 200);
    });
  }
  public setNodeSelected(treeView: wjcNav.TreeView){
    if(StringUtil.isNotEmpty(this.selectItem)){ // 조직코드 조회
      const flattenItems = ArrayUtil.flattenItems(this.orgnTreeSource, 'children');
      const selectNode = ArrayUtil.findBy(flattenItems, 'orgnMgmtCd', this.selectItem);
      treeView.getNode(selectNode).select(); // 조직코드의 트리노드를 선택
    }
    this.selectItem = '';
  }

  /**
   * 모달창을 닫는다.
   */
  public click_Close(event: any){
    this.bsModalRef.hide();
  }

  /**
   * Parent Component로 보낼 값을 세팅한 후 모달창을 닫는다.
   */
  public click_Confirm(event: any){
    this.bsModalRef.content.confirm = true;
    this.bsModalRef.content.outputParam = this.outputParam;
    this.bsModalRef.content.outputParam.orgnTreeSource = this.orgnTreeSource;
    this.bsModalRef.hide();
  }

}
