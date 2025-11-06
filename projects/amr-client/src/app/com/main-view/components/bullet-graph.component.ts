import { Component, ElementRef, HostBinding } from '@angular/core';
import { BaseComponent } from './base.component';
import { ComMainDashboardVo } from '../../model/com-main-dashboard-vo';
import { FormGroup } from '@angular/forms';
import * as wjcCore from '@grapecity/wijmo';
import * as wjcChart from '@grapecity/wijmo.chart';
import * as wijmo from '@grapecity/wijmo';
import * as chart from '@grapecity/wijmo.chart';
import { CmmBase, CmmCodeService, CmmLocaleService, FormUtil } from 'cmm-lib';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';
import { PotRtmtReceAllVo } from '../../../pot/rtmt/rece/model/pot-rtmt-rece-all-vo';
import { PotRtmtReceService } from '../../../pot/rtmt/rece/service/pot-rtmt-rece.service';
import { PotRtmtReceVo } from '../../../pot/rtmt/rece/model/pot-rtmt-rece-vo';
import { CmmLoginService } from '../../../cmm/services/cmm-login.service';
import { LoginVo } from '../../../cmm/model/LoginVo';
import { lastValueFrom } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-bullet-graph',
  templateUrl: './bullet-graph.component.html',
})
export class BulletGraphComponent extends CmmBase {
  public dataList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public searchVo: PotRtmtReceVo = new PotRtmtReceVo();
  public detlVo: PotRtmtReceVo = new PotRtmtReceVo();
  public PotRtmtReceAllVo: PotRtmtReceAllVo = new PotRtmtReceAllVo();
  public palette = wjcChart.Palettes['light'];
  public searchForm: FormGroup;
  private formUtil: FormUtil;
  public allListCount: any;
  private _sum: number;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmCodeService: CmmCodeService,
    private potRtmtReceService: PotRtmtReceService,
    public elRef: ElementRef,
    private router: Router,
    private route: ActivatedRoute,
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

    // setTimeout(async () => {
    //   const loginVo: LoginVo = this.cmmLoginService.loginVo;
    //   const loginResult: any = await lastValueFrom(this.cmmLoginService.changeLogin(loginVo));
    //   this.cmmLoginService.loginVo = loginResult.loginVo;
    //   this.searchVo.rentlOffCd = this.cmmLoginService.loginVo.rentlOffCd;
    //   this.selectAllListCount();
    //   this.allListCount = setInterval(() => {
    //     this.selectAllListCount();
    //   }, 60000)
    // }, 10);
    this.selectAllListCount();
    this.allListCount = setInterval(() => {
      this.selectAllListCount();
    }, 60000)
    // this._sum = this.data.map(c => c.sales).reduce((sum, cur) => sum + cur);
  }

  override ngOnDestroy(): void {
    clearInterval(this.allListCount);
  }

  public selectAllListCount() {
    this.potRtmtReceService.selectAllListCount(this.searchVo).subscribe(res => {
      this.PotRtmtReceAllVo.selectRcecList = res.resultList.selectRcecListReserv;
      this.PotRtmtReceAllVo.selectRcecListTodayOut = res.resultList.selectRcecListTodayOut;
      this.PotRtmtReceAllVo.selectRcecListTomorrowOut = res.resultList.selectRcecListTomorrowOut;
      this.PotRtmtReceAllVo.selectRcecListAfterTomorrowOut = res.resultList.selectRcecListAfterTomorrowOut;
      this.PotRtmtReceAllVo.selectRcecListShipping = res.resultList.selectRcecListShipping;
      this.PotRtmtReceAllVo.selectRcecListTodayIn = res.resultList.selectRcecListTodayIn;
      this.PotRtmtReceAllVo.selectRcecListYesterdayNonOut = res.resultList.selectRcecListYesterdayNonOut;
      this.PotRtmtReceAllVo.selectRcecListYesterdayNonIn = res.resultList.selectRcecListYesterdayNonIn;
    });
  }

  public click_selectRcecComList() {
    this.router.navigate(['/pot/rtmt/rece/rtmt-rece-mgr/d/1'], { relativeTo: this.route });
  }

  public click_selectRcecListTodayOut() {
    this.router.navigate(['/pot/rtmt/rece/rtmt-rece-mgr/d/2'], { relativeTo: this.route });
  }

  public click_selectRcecListTomorrowOut() {
    this.router.navigate(['/pot/rtmt/rece/rtmt-rece-mgr/d/3'], { relativeTo: this.route });
  }

  public click_selectRcecListAfterTomorrowOut() {
    this.router.navigate(['/pot/rtmt/rece/rtmt-rece-mgr/d/4'], { relativeTo: this.route });
  }

  public click_selectRcecListShipping() {
    this.router.navigate(['/pot/rtmt/rece/rtmt-rece-mgr/d/5'], { relativeTo: this.route });
  }

  public click_selectRcecListTodayIn() {
    this.router.navigate(['/pot/rtmt/rece/rtmt-rece-mgr/d/6'], { relativeTo: this.route });
  }

  public click_selectRcecListYesterdayNonOut() {
    this.router.navigate(['/pot/rtmt/rece/rtmt-rece-mgr/d/7'], { relativeTo: this.route });
  }

  public click_selectRcecListYesterdayNonIn() {
    this.router.navigate(['/pot/rtmt/rece/rtmt-rece-mgr/d/8'], { relativeTo: this.route });
  }




  public changed_rece(event: any) {
    this.selectAllListCount();
  }
}
