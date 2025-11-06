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
  selector: 'sample-chart-005',
  templateUrl: './chart-005.component.html',
  styleUrls: ['./chart-005.component.css']
})
export class Chart005Component implements OnInit {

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
    this.pageHeader.title = 'Pie Chart';
    this.pageHeader.scrnId = 'chart-005';
    this.pageHeader.nav1 = 'Sample';
    this.pageHeader.nav2 = 'Chart';

    this.dataList = this.getData();
  }

  /**
   * grid Initialize : 그리드 초기화
   */
  public event_initGrid(flexGrid: WjFlexGrid){
    const gridHeader = [
      {header: 'NAME',   binding: 'name',   width: '*', minWidth: 100, align: 'center'},
      {header: 'VALUE',  binding: 'value',  width: '2*', minWidth: 100, align: 'right'}
    ];
    const grid = new ColumnProvider(flexGrid, gridHeader);
  }

  public getData(){
    const data: Array<any> = [];
    const names = ['Oranges', 'Apples', 'Pears', 'Bananas', 'Pineapples'];
    for (let i = 0; i < names.length; i++) {
      data.push({
          name: names[i],
          value: Math.round(Math.random() * 100)
      });
    }

    return new wjcCore.CollectionView(data);
  }

}
