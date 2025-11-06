import { Component, ElementRef, HostBinding, Injectable, OnInit, ViewChild } from '@angular/core';
import { BaseComponent } from './base.component';
import { CmmBase, CmmCodeService, CmmDetailCodeVo, CmmLocaleService, ColumnProvider, FormUtil, ObjectUtil, StringUtil, ValidUtil } from 'cmm-lib';
import * as wjcCore from '@grapecity/wijmo';
import * as wjcChart from '@grapecity/wijmo.chart';
import * as wijmo from '@grapecity/wijmo';
import * as chart from '@grapecity/wijmo.chart';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { ComMainDashboardVo } from '../../model/com-main-dashboard-vo';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';
import { MainViewService } from '../service/main-view.service';
import { CmmSelectboxComponent } from 'projects/cmm-lib/src/public-api';
import { lastValueFrom } from 'rxjs';
import { LoginVo } from '../../../cmm/model/LoginVo';
import { CmmLoginService } from '../../../cmm/services/cmm-login.service';
import { LoginUserInfoVo } from '../../../cmm/model/login-user-info-vo';


@Injectable()
export class RadialGaugeResolveService {

  constructor(
    private comCodeService?: CmmCodeService
  ) { }
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    console.log(123123);
    return Promise.all([
      this.comCodeService.setComCodeList('POT_0078, POT_0070, COM_0107, POT_0065')
    ]);
  }
}

@Component({
  selector: 'app-radial-gauge',
  templateUrl: './radial-gauge.component.html',
})
export class RadialGaugeComponent extends CmmBase implements OnInit {
  @ViewChild('flexPie', { static: true }) flexPie: chart.FlexPie;
  public dataList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public searchVo: ComMainDashboardVo = new ComMainDashboardVo();
  public detlVo: ComMainDashboardVo = new ComMainDashboardVo();
  public loginVo: LoginVo = new LoginVo();
  public loginUserInfoVo: LoginUserInfoVo;
  public palette = wjcChart.Palettes['light'];
  public searchForm: FormGroup;
  private formUtil: FormUtil;
  private _sum: number;
  private data: any[];
  public allListCount: any;
  public totalCount = 0;
  public totalCountMain = 0;
  public totalCountSub1 = 0;
  public totalCountSub2 = 0;
  public totalCountSub3 = 0;
  public totalCountSub4 = 0;
  public totalCountSub5 = 0;



  @ViewChild('mchnRentlOffCd') private mchnRentlOffCd: CmmSelectboxComponent;

  getLabelContent = (ht: chart.HitTestInfo) => {
    return wijmo.format('{val}', { val: ht.value });
    // return wijmo.format('{val}', { name: ht.name, val: ht.value / this._sum });
  }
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
      this.cmmLoginService.checkLogin().subscribe(res => {
        console.log("checkLogin");
        console.log(res);
        if (ObjectUtil.hasNoValue(res) || ObjectUtil.hasNoValue(res.loginVo)) {
          this.loginVo = new LoginVo();
        } else {
          this.loginVo = res.loginVo;
          this.loginUserInfoVo = res.loginUserInfoVo;
        }
        this.cmmLoginService.loginVo = this.loginVo;
        this.cmmLoginService.loginUserInfoVo = this.loginUserInfoVo;
        this.getData();

      });
    }, 60000)
  }

  override ngOnDestroy(): void {
    clearInterval(this.allListCount);
  }


  @HostBinding('class') class = 'tile';
  // @HostBinding('attr.draggable') draggable = true;

  public event_initGrid(flexGrid: WjFlexGrid) {
    const gridHeader = [
      { header: 'NAME', binding: 'name', width: '*', minWidth: 100, align: 'center' },
      { header: 'VALUE', binding: 'value', width: '2*', minWidth: 100, align: 'right' }
    ];
    const grid = new ColumnProvider(flexGrid, gridHeader);
  }

  public getData() {
    const data: Array<any> = [];
    


    const com0107 = this.cmmCodeService.codeList.get('COM_0096');
    console.log(com0107);
    const codeVo = new CmmDetailCodeVo();
    codeVo.comnCd = 'COM_0096';

    const names = [];
    const value = [];
    this.cmmCodeService.selectCodeList(codeVo).subscribe(res => {
      this.mainViewService.selectMainMchnStatus(this.searchVo).subscribe(res2 => {
        this.totalCount = 0;
        for (let index = 0; index < res.resultList.length; index++) {
          const element = res.resultList[index];
          if (element.cdVdval != 'MS0011' && element.cdVdval != 'MS0009' && element.cdVdval != 'MS0010') {
            names.push(element.cdVdvalNm);
            value.push(0);
            
          }
          for (let index2 = 0; index2 < res2.resultList.length; index2++) {
            const element2 = res2.resultList[index2];
            if (element2.mchnStsCd != 'MS0011' && element2.mchnStsCd != 'MS0009' && element2.mchnStsCd != 'MS0010') {
              if (element.cdVdval == element2.mchnStsCd) {
                // names.push(element2.cdVdvalNm);
                value[index] = element2.mchnStsCdCount;
              }
            }
          }
        }

        console.log(value);
        for (let i = 0; i < names.length; i++) {
          console.log(value[i]);
          if (StringUtil.isNotBlank(value[i])) {
            this.totalCount += value[i];
          }
          data.push({
            name: names[i],
            value: value[i]
            // value: Math.round(Math.random() * 100)
          });
        }

        this.dataList = new wjcCore.CollectionView(data);


        // hit-test 정보를 표시하기 위해 tooltip 사용
        this.flexPie.hostElement.addEventListener('mousemove', (e) => {
          var tag = (<Element>e.target);
          let tagName = tag.tagName;
          // let target = e.target as HTMLButtonElement;
          if (tag && tagName === 'text') {
            //툴팁표시
            let itemsSource = this.flexPie.itemsSource.items;
            console.log(this.flexPie.itemsSource);
            let targetItem = itemsSource.find((item) => {
              console.log(item, tag);
              return item.name === tag.textContent;
            });
            if (targetItem) {
              // 타켓 범례 값에 따른 문자열 format
              let formattedString = wijmo.format(
                this.flexPie.tooltip.content,
                targetItem,
                (data, name, fmt, val) => {
                  if (name === 'value' && val === undefined) {
                    return wijmo.Globalize.format(data['names'] / this._sum, 'p2');
                  }
                  return val;
                }
              );

              this.flexPie.tooltip.show(
                tag,
                formattedString,
                new wijmo.Rect(e.clientX, e.clientY, 5, 5)
              );
            }
          }
        });
      });



      const searchVo3 = new ComMainDashboardVo()
      searchVo3.rentlOffCd = 'OFF001';
      this.mainViewService.selectMainMchnStatus(searchVo3).subscribe(res3 => {
        this.totalCountMain = 0;
        for (let index = 0; index < res.resultList.length; index++) {
          const element = res.resultList[index];
          for (let index2 = 0; index2 < res3.resultList.length; index2++) {
            const element2 = res3.resultList[index2];
            if (element2.mchnStsCd != 'MS0011' && element2.mchnStsCd != 'MS0009' && element2.mchnStsCd != 'MS0010') {
              if (element.cdVdval == element2.mchnStsCd) {
                // names.push(element2.cdVdvalNm);
                this.totalCountMain += element2.mchnStsCdCount;
              }
            }
          }
        }
      });


      const searchVo4 = new ComMainDashboardVo()
      searchVo4.rentlOffCd = 'OFF002';
      this.mainViewService.selectMainMchnStatus(searchVo4).subscribe(res4 => {
        this.totalCountSub1 = 0;
        for (let index = 0; index < res.resultList.length; index++) {
          const element = res.resultList[index];
          for (let index2 = 0; index2 < res4.resultList.length; index2++) {
            const element2 = res4.resultList[index2];
            if (element2.mchnStsCd != 'MS0011' && element2.mchnStsCd != 'MS0009' && element2.mchnStsCd != 'MS0010') {
              if (element.cdVdval == element2.mchnStsCd) {
                // names.push(element2.cdVdvalNm);
                this.totalCountSub1 += element2.mchnStsCdCount;
              }
            }
          }
        }
      });

      const searchVo5 = new ComMainDashboardVo()
      searchVo5.rentlOffCd = 'OFF003';
      this.mainViewService.selectMainMchnStatus(searchVo5).subscribe(res4 => {
        this.totalCountSub2 = 0;
        for (let index = 0; index < res.resultList.length; index++) {
          const element = res.resultList[index];
          for (let index2 = 0; index2 < res4.resultList.length; index2++) {
            const element2 = res4.resultList[index2];
            if (element2.mchnStsCd != 'MS0011' && element2.mchnStsCd != 'MS0009' && element2.mchnStsCd != 'MS0010') {
              if (element.cdVdval == element2.mchnStsCd) {
                // names.push(element2.cdVdvalNm);
                this.totalCountSub2 += element2.mchnStsCdCount;
              }
            }
          }
        }
      });

      const searchVo6 = new ComMainDashboardVo()
      searchVo6.rentlOffCd = 'OFF004';
      this.mainViewService.selectMainMchnStatus(searchVo6).subscribe(res4 => {
        this.totalCountSub3 = 0;
        for (let index = 0; index < res.resultList.length; index++) {
          const element = res.resultList[index];
          for (let index2 = 0; index2 < res4.resultList.length; index2++) {
            const element2 = res4.resultList[index2];
            if (element2.mchnStsCd != 'MS0011' && element2.mchnStsCd != 'MS0009' && element2.mchnStsCd != 'MS0010') {
              if (element.cdVdval == element2.mchnStsCd) {
                // names.push(element2.cdVdvalNm);
                this.totalCountSub3 += element2.mchnStsCdCount;
              }
            }
          }
        }
      });

      const searchVo7 = new ComMainDashboardVo()
      searchVo7.rentlOffCd = 'OFF005';
      this.mainViewService.selectMainMchnStatus(searchVo7).subscribe(res4 => {
        this.totalCountSub4 = 0;
        for (let index = 0; index < res.resultList.length; index++) {
          const element = res.resultList[index];
          for (let index2 = 0; index2 < res4.resultList.length; index2++) {
            const element2 = res4.resultList[index2];
            if (element2.mchnStsCd != 'MS0011' && element2.mchnStsCd != 'MS0009' && element2.mchnStsCd != 'MS0010') {
              if (element.cdVdval == element2.mchnStsCd) {
                // names.push(element2.cdVdvalNm);
                this.totalCountSub4 += element2.mchnStsCdCount;
              }
            }
          }
        }
      });




    });
  }
  


  public changed_mchnRentlOffCd(event: any) {
    this.getData();
  }
}
