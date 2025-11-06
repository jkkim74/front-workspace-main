import { Component, OnInit } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';

import * as wjcCore from '@grapecity/wijmo';
import * as wjcChart from '@grapecity/wijmo.chart';
import * as wjcChartRadar from '@grapecity/wijmo.chart.radar';
import * as wjcInput from '@grapecity/wijmo.input';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';

import { PageHeaderVo } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';

@Component({
  selector: 'sample-chart-006',
  templateUrl: './chart-006.component.html',
  styleUrls: ['./chart-006.component.css']
})
export class Chart006Component implements OnInit {

  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;
  public dataList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  constructor(
    private toastr: ToastrService, // Simple Message
    private localeService: CmmLocaleService, // 다국어 처리
    private modalService: BsModalService // 모달 메세지
  ) {
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    // 페이지 헤더 설정
    this.pageHeader.title = 'Radar Chart';
    this.pageHeader.scrnId = 'chart-006';
    this.pageHeader.nav1 = 'Sample';
    this.pageHeader.nav2 = 'Chart';

    this.dataList = this.getData();
  }

  /**
   * grid Initialize : 그리드 초기화
   */
  public event_initGrid(flexGrid: WjFlexGrid){
    const gridHeader = [
      {header: 'COUNTRY',   binding: 'country',   width: '*', minWidth: 100, align: 'center'},
      {header: 'DOWNLOADS', binding: 'downloads', width: '2*', minWidth: 100, align: 'right'},
      {header: 'SALES',     binding: 'sales',     width: '2*', minWidth: 100, align: 'right'}
    ];
    const grid = new ColumnProvider(flexGrid, gridHeader);
  }

  public getData(){
    const data: Array<any> = [];
    const countries = 'US,Germany,UK,Japan,Italy,Greece'.split(',');
    for (let i = 0; i < countries.length; i++) {
      data.push({
        country: countries[i],
        downloads: Math.ceil(Math.random() * 80) + 20,
        sales: Math.ceil(Math.random() * 80) + 20
      });
    }

    return new wjcCore.CollectionView(data);
  }

}
