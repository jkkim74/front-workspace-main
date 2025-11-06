import { Component, OnInit, ViewChild, Injectable, ElementRef, AfterViewInit } from '@angular/core';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

// FlexGrid
import * as wjcCore from '@grapecity/wijmo';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';

import { PageHeaderVo } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { BsModalService } from 'ngx-bootstrap/modal';

import { ColumnProvider } from 'cmm-lib';
import { WijmoSampleService } from '../../services/wijmo-sample.service';
import { CmmCodeService } from 'cmm-lib';
import { CmmWjFlexGridComponent } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';

@Injectable()
export class SmpTab002ResolveService {
  constructor(
    private cmmCodeService: CmmCodeService
  ) { }

  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return this.cmmCodeService.setCodeList('COM_0016');
  }
}

@Component({
  selector: 'smp-tab002',
  templateUrl: './smp-tab002.component.html',
  styleUrls: ['./smp-tab002.component.css']
})
export class SmpTab002Component extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;

  public gridList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  // @ViewChild('flexGrid') private flexGrid: CmmWjFlexGridComponent;
  // @ViewChild('flexGrid2') private flexGrid2: CmmWjFlexGridComponent;
  
  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmCodeService: CmmCodeService,
    private wijmoSampleService: WijmoSampleService,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  /**
   * Screen Initialize : 초기값 설정
   */
  ngOnInit() {
    this.pageHeader.title = 'Head Tooltip';
    this.pageHeader.scrnId = this.scrnId;
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_Search();
    });  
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

  public click_Search() {
    const itemSource = this.wijmoSampleService.getData(10);
    this.gridList = new wjcCore.CollectionView(itemSource);
  }

  
}
