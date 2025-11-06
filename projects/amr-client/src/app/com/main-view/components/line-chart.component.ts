import { Component, ElementRef, HostBinding } from '@angular/core';
import { BaseComponent } from './base.component';
import { ComMainDashboardVo } from '../../model/com-main-dashboard-vo';
import { FormGroup } from '@angular/forms';
import * as wjcCore from '@grapecity/wijmo';
import * as wjcChart from '@grapecity/wijmo.chart';
import * as wijmo from '@grapecity/wijmo';
import * as chart from '@grapecity/wijmo.chart';
import { ArrayUtil, CmmBase, CmmCodeService, CmmLocaleService, FormUtil, PipeUtil } from 'cmm-lib';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';
import { palette } from '../app.palette';
import { Palettes, HitTestInfo } from '@grapecity/wijmo.chart';
import { ComMainReceCountVo } from '../../model/com-main-rece-count-vo';
import { MainViewService } from '../service/main-view.service';
import { CmmLoginService } from '../../../cmm/services/cmm-login.service';
import { lastValueFrom } from 'rxjs';
import { LoginVo } from '../../../cmm/model/LoginVo';

@Component({
  selector: 'app-line-chart',
  templateUrl: './line-chart.component.html',
})
export class LineChartComponent extends CmmBase {
  public dataList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public searchVo: ComMainReceCountVo = new ComMainReceCountVo();
  // public palette = wjcChart.Palettes['light'];
  public searchForm: FormGroup;
  private formUtil: FormUtil;
  public allListCount: any;
  private _sum: number;
  private data: any[];


  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmCodeService: CmmCodeService,
    public mainViewService: MainViewService,
    public elRef: ElementRef,
    private cmmLoginService: CmmLoginService,
  ) {
    super(elRef);
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }
  @HostBinding('class') class = 'tile';
  // @HostBinding('attr.draggable') draggable = true;

  ngOnInit(): void {
    // this.dataList = this.getData();
    this.searchForm = this.formUtil.getFormGroup(this.searchVo, this.searchVo.searchValid);
    // this._sum = this.data.map(c => c.sales).reduce((sum, cur) => sum + cur);
    // setTimeout(async () => {
    //   const loginVo: LoginVo = this.cmmLoginService.loginVo;
    //   const loginResult: any = await lastValueFrom(this.cmmLoginService.changeLogin(loginVo));
    //   this.cmmLoginService.loginVo = loginResult.loginVo;
    //   this.searchVo.rentlOffCd = this.cmmLoginService.loginVo.rentlOffCd;
    //   this.getData();
    //   this.allListCount = setInterval(() => {
    //     this.getData();
    //   }, 60000)
    // }, 10);
    this.getData();
    this.allListCount = setInterval(() => {
      this.getData();
    }, 60000)
  } get palette() {
    return palette;
  }
  override ngOnDestroy(): void {
    clearInterval(this.allListCount);
  }


  tooltipContent(hti: HitTestInfo) {
    try {
      let item = hti.item;
      return `<b>${item.date}</b></br>임대건수: ${PipeUtil.number(item.countVal)}</br>임대일수: ${PipeUtil.number(item.countDate)}</br>임대금액: ${PipeUtil.number(item.sumVal)}`;
    } catch (error) {
      console.log(error);
      return '';
    }
  } 
    // public getData(){
    // const data: Array<any> = [],
    //   today = new Date();
    // for (let i = 0; i < 12; i++) {
    //   const sales = 100 + Math.random() * 800 + i * 50;
    //   const expenses = 50 + Math.random() * 300 + i * 5;
    //   data.push({
    //     id: i,
    //     date: wjcCore.DateTime.addMonths(today, 12 - i),
    //     sales: sales,
    //     expenses: expenses
    //   });
    // }
    // return new wjcCore.CollectionView(data);
  // }
  public changed_getData(event: any) {
    this.getData();
  }
  
  public getData() {
    switch (this.searchVo.dateType) {
      case "DBRS0001":
        this.mainViewService.selectReceCountYear(this.searchVo).subscribe(res => {
          if (ArrayUtil.isNotEmpty(res.resultList)) {
            const data: Array<any> = [];
            for (let index = 0; index < res.resultList.length; index++) {
              const element = res.resultList[index];
              data.push({
                id: index,
                date: element.key,
                countVal: element.countVal,
                countDate: element.countDate,
                sumVal: element.sumVal
              });
            }
            console.log(data);
            this.dataList = new wjcCore.CollectionView(data);
          } else {

          }
        });
        break;
      case "DBRS0002":
        this.mainViewService.selectReceCountMonth(this.searchVo).subscribe(res => {
          if (ArrayUtil.isNotEmpty(res.resultList)) {
            const data: Array<any> = [];
            for (let index = 0; index < res.resultList.length; index++) {
              const element = res.resultList[index];
              data.push({
                id: index,
                date: element.key,
                countVal: element.countVal,
                countDate: element.countDate,
                sumVal: element.sumVal
              });
            }
            console.log(data);
            this.dataList = new wjcCore.CollectionView(data);
          } else {

          }
        });
        break;
      case "DBRS0003":
        this.mainViewService.selectReceCountWeek(this.searchVo).subscribe(res => {
          if (ArrayUtil.isNotEmpty(res.resultList)) {
            const data: Array<any> = [];
            for (let index = 0; index < res.resultList.length; index++) {
              const element = res.resultList[index];
              data.push({
                id: index,
                date: element.key,
                countVal: element.countVal,
                countDate: element.countDate,
                sumVal: element.sumVal
              });
            }
            console.log(data);
            this.dataList = new wjcCore.CollectionView(data);
          } else {

          }
        });
        break;
      default:
        break;
    }
  }
}
