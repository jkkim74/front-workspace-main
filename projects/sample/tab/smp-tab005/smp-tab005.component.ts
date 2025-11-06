import { Component, OnInit, ViewChild, Injectable, ElementRef, AfterViewInit } from '@angular/core';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { TabDirective, TabsetComponent } from 'ngx-bootstrap/tabs';

// FlexGrid
import * as wjcCore from '@grapecity/wijmo';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';

import { PageHeaderVo } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { BsModalService } from 'ngx-bootstrap/modal';

import { ColumnProvider } from 'cmm-lib';
import { WijmoSampleService } from '../../services/wijmo-sample.service';
import { CmmCodeService } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';

@Injectable()
export class SmpTab005ResolveService {
  constructor(
    private cmmCodeService: CmmCodeService
  ) { }

  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    // 화면 컴포넌트에서 사용될 코드목록을 정의한다.
    return this.cmmCodeService.setCodeList('COM_0016');
  }
}

@Component({
  selector: 'smp-tab005',
  templateUrl: './smp-tab005.component.html',
  styleUrls: ['./smp-tab005.component.css']
})
export class SmpTab005Component extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;
  
  public gridList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  /** Tab visible(add/remove) */
  public tabVisible = true;
  /** Template에서 명명된 Tab ID */
  @ViewChild('tabSet') public tabSet!: TabsetComponent;
  // @ViewChild('tab4') public tab4: TabDirective;
  // @ViewChild('flexGrid') private flexGrid: WjFlexGrid;
  // @ViewChild('flexGrid2') private flexGrid2: WjFlexGrid;

  /**
   * 서비스는 생성자에서 선언한다.(singletone)
   */
  constructor(
    private toastr: ToastrService, // Simple Message
    private localeService: CmmLocaleService, // 다국어 처리
    private modalService: BsModalService, // 모달 메세지
    private wijmoSampleService: WijmoSampleService,
    private cmmCodeService: CmmCodeService,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  /**
   * Screen Initialize : 초기값 설정
   */
  ngOnInit() {
    // 페이지 헤더 설정
    this.pageHeader.title = 'Button Control';
    this.pageHeader.scrnId = this.scrnId;
    this.pageHeader.pageGuide = [
      'Tab은 disabled속성으로 활성화 비활성화 표시',
      'add & remove는 Tab의 맨 뒤로 추가됨'
    ];
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_Search();
    });  
  }

  public click_Search() {
    const itemSource = this.wijmoSampleService.getData(10);
    this.gridList = new wjcCore.CollectionView(itemSource);
  }

  public event_selectTab(tabIndex:number, event: any){
    if(!event.hasOwnProperty('tabset')){ // grid click시에 tab select이벤트 타는 부분 제거
      return;
    }

    if(tabIndex === 0){
      // this.flexGrid.invalidate();
    }else if(tabIndex === 2){
      // this.flexGrid2.invalidate();
    }
  }

  /**
   * grid Initialize : 그리드 초기화
   */
   public event_initGrid(flexGrid: WjFlexGrid) {
    const gridLayout = [
      {header: 'ID',      binding: 'id',      width: 80, align: 'center'},
      {header: 'COUNTRY', binding: 'country', width: '*', align: 'left'},
      {header: 'DATE',    binding: 'date',    width: '*', align: 'right'},
      {header: 'AMOUNT',  binding: 'amount',  width: '*', align: 'right'},
      {header: 'ACTIVE',  binding: 'active',  width: '*', align: 'center'}
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
  }

  public event_initGrid2(flexGrid: WjFlexGrid) {
    const gridLayout = [
      {header: 'ID',      binding: 'id',      width: 80, align: 'center'},
      {header: 'COUNTRY', binding: 'country', width: 100, align: 'left'},
      {header: 'DATE',    binding: 'date',    width: 100, align: 'right'},
      {header: 'AMOUNT',  binding: 'amount',  width: '*', align: 'right'},
      {header: 'ACTIVE',  binding: 'active',  width: 100, align: 'center'}
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
  }

  public click_selectTab(tab_id: number) {
    this.tabSet.tabs[tab_id].active = true;
  }

  public event_tabRemove(event){
    this.toastr.info('Remove Tab handler');
  }

  public click_disableTab(tab_id: number) {
    if(this.tabSet.tabs[tab_id].active){
      this.tabSet.tabs[0].active = true;
    }
    this.toastr.info('Alert Tab Diaable/Enable!!', 'ALERT');
    this.tabSet.tabs[tab_id].disabled = !this.tabSet.tabs[tab_id].disabled;
  }

  public click_removeAddTab(): void {
    this.tabVisible = !this.tabVisible;
  }
}
