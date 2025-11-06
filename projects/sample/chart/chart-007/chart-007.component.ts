import { Component, OnInit } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';

import * as wjcCore from '@grapecity/wijmo';
import * as wjcChart from '@grapecity/wijmo.chart';
import * as wjcInput from '@grapecity/wijmo.input';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';

import { PageHeaderVo } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';

@Component({
  selector: 'sample-chart-007',
  templateUrl: './chart-007.component.html',
  styleUrls: ['./chart-007.component.css']
})
export class Chart007Component implements OnInit {

  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;
  public dataList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public palette = wjcChart.Palettes['light']; // standard, cocoa, coral, dark, light...

  constructor(
    private toastr: ToastrService, // Simple Message
    private localeService: CmmLocaleService, // 다국어 처리
    private modalService: BsModalService // 모달 메세지
  ) {
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    // 페이지 헤더 설정
    this.pageHeader.title = 'Guage Chart';
    this.pageHeader.scrnId = 'chart-007';
    this.pageHeader.nav1 = 'Sample';
    this.pageHeader.nav2 = 'Chart';

    this.dataList = this.getData();
  }

  /**
   * grid Initialize : 그리드 초기화
   */
  public event_initGrid(flexGrid: WjFlexGrid){
    const gridHeader = [
      {header: 'ID',        binding: 'id',        width: '*', minWidth: 100, align: 'center'},
      {header: 'DATE',      binding: 'date',      width: '2*', minWidth: 100},
      {header: 'SALES',     binding: 'sales',     width: '2*', minWidth: 100},
      {header: 'EXPENSES',  binding: 'expenses',  width: '2*', minWidth: 100, align: 'right'},
      {header: 'PROFIT',    binding: 'profit',    width: '2*', minWidth: 100}
    ];
    const grid = new ColumnProvider(flexGrid, gridHeader);
  }

  public getData(){
    const data: Array<any> = [],
    today = new Date();
    for (let i = 0; i < 12; i++) {
      const sales = 100 + Math.random() * 800 + i * 50;
      const expenses = 50 + Math.random() * 300 + i * 5;
      data.push({
        id: i,
        date: wjcCore.DateTime.addMonths(today, 12 - i),
        sales: sales,
        expenses: expenses,
        profit: sales - expenses
      });
    }
    return new wjcCore.CollectionView(data);
  }

}
