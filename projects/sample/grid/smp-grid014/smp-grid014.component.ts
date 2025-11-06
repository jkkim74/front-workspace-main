import { Component, OnInit, AfterViewInit, Injectable, ElementRef } from '@angular/core';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';

import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';

import { PageHeaderVo } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { WijmoUtil } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
import { CmmFooterMergeManager } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';

@Injectable()
export class SmpGrid014ResolveService {
  constructor(
    private cmmCodeService: CmmCodeService
  ) { }

  public codeSet = 'CAG_0059, COM_0010';
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return this.cmmCodeService.setCodeList(this.codeSet);
  }
}

@Component({
  selector: 'smp-grid014',
  templateUrl: './smp-grid014.component.html',
  styleUrls: ['./smp-grid014.component.css']
})
export class SmpGrid014Component extends CmmBase implements OnInit, AfterViewInit {

  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;

  public gridList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  private itemSource = [
    {id: '1', sum: 1, avg: 1, max: 1, min: 1, cnt: 1, first: 1, last: 1, rng: 1 },
    {id: '2', sum: 2, avg: 2, max: 2, min: 2, cnt: 2, first: 2, last: 2, rng: 2 },
    {id: '3', sum: 3, avg: 3, max: 3, min: 3, cnt: 3, first: 3, last: 3, rng: 3 },
    {id: '4', sum: 4, avg: 4, max: 4, min: 4, cnt: 4, first: 4, last: 4, rng: 4 },
    {id: '5', sum: 5, avg: 5, max: 5, min: 5, cnt: 5, first: 5, last: 5, rng: 5 },
    {id: '6', sum: 6, avg: 6, max: 6, min: 6, cnt: 6, first: 6, last: 6, rng: 6 },
    {id: '7', sum: 7, avg: 7, max: 7, min: 7, cnt: 7, first: 7, last: 7, rng: 7 },
    {id: '8', sum: 8, avg: 8, max: 8, min: 8, cnt: 8, first: 8, last: 8, rng: 8 },
    {id: '9', sum: 9, avg: 9, max: 9, min: 9, cnt: 9, first: 9, last: 9, rng: 9 },
    {id: '10', sum: 10, avg: 10, max: 10, min: 10, cnt: 10, first: 10, last: 10, rng: 10 }
  ];

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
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
    this.pageHeader.title = 'Grid Footer';
    this.pageHeader.scrnId = this.scrnId;
    this.pageHeader.pageGuide = [
      
    ];
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_Reset(); // 검색조건 초기화
    }, 1000);    
  }

  /**
   * Search Form Initialize : 조회영역 초기화
   */
  public click_Reset(){
    this.gridList = new wjcCore.CollectionView(this.itemSource);
  }

  /**
   * grid Initialize : 그리드 초기화(Default)
   */
  public event_initGrid(flexGrid: WjFlexGrid){
    const gridLayout = [
      {header: 'L_ID', binding: 'id',    width: 40, align: 'center'},
      {header: 'SUM',  binding: 'sum',   width: '*', aggregate: 'Sum'},
      {header: 'AVG',  binding: 'avg',   width: 100, aggregate: 'Avg'},
      {header: 'MAX',  binding: 'max',   width: 100, align: 'right', aggregate: 'Max'},
      {header: 'MIN',  binding: 'min',   width: 100, align: 'right', aggregate: 'Min'},
      {header: 'CNT',  binding: 'cnt',   width: 100, align: 'right', aggregate: 'Cnt'},
      {header: 'RANGE',binding: 'rng',   width: 100, align: 'right', aggregate: 'Rng'}
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
    flexGrid.columnFooters.rows.push(new wjcGrid.GroupRow());
    flexGrid.columnFooters.setCellData(0, 0, 'Total');
  }

  /**
   * grid Initialize : 그리드 초기화(Default)
   */
   public event_initMergeGrid(flexGrid: WjFlexGrid){
    const gridLayout = [
      {header: 'L_ID', binding: 'id',    width: 40, align: 'center'},
      {header: 'DATA', binding: 'sum',   width: '*', align: 'right'},
      {header: 'SUM',  binding: 'sum',   width: 100, aggregate: 'Sum'},
      {header: 'AVG',  binding: 'avg',   width: 100, aggregate: 'Avg'},
      {header: 'MAX',  binding: 'max',   width: 100, align: 'right', aggregate: 'Max'},
      {header: 'MIN',  binding: 'min',   width: 100, align: 'right', aggregate: 'Min'},
      {header: 'CNT',  binding: 'cnt',   width: 100, align: 'right', aggregate: 'Cnt'},
      {header: 'RANGE',binding: 'rng',   width: 100, align: 'right', aggregate: 'Rng'}
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
    flexGrid.columnFooters.rows.push(new wjcGrid.GroupRow());
    flexGrid.columnFooters.setCellData(0, 0, 'Total');
    flexGrid.columnFooters.setCellData(0, 1, 'Total');
    flexGrid.mergeManager = new CmmFooterMergeManager();
  }

}
