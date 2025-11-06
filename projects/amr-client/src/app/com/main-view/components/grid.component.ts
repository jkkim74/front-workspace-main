import { AfterViewInit, Component, ElementRef, HostBinding } from '@angular/core';
import { BaseComponent } from './base.component';
import { ComMainDashboardVo } from '../../model/com-main-dashboard-vo';
import { FormGroup } from '@angular/forms';
import * as wjcCore from '@grapecity/wijmo';
import * as wjcChart from '@grapecity/wijmo.chart';
import * as wijmo from '@grapecity/wijmo';
import * as chart from '@grapecity/wijmo.chart';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import * as wjcGrid from '@grapecity/wijmo.grid';
import { ArrayUtil, CmmBase, CmmCodeService, CmmLocaleService, ColumnProvider, FormUtil } from 'cmm-lib';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';
import { PotPtmtRepaService } from '../../../pot/ptmt/repa/ptmt-repa-mgr/service/pot-ptmt-repa.service';
import { PotPtmtRepaVo } from '../../../pot/ptmt/repa/ptmt-repa-mgr/model/pot-ptmt-repa-vo';
import { LoginVo } from '../../../cmm/model/LoginVo';
import { lastValueFrom } from 'rxjs';
import { CmmLoginService } from '../../../cmm/services/cmm-login.service';

@Component({
  selector: 'app-grid',
  templateUrl: './grid.component.html',
})
export class GridComponent extends CmmBase implements AfterViewInit {
  public dataList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public searchVo: PotPtmtRepaVo = new PotPtmtRepaVo();
  public detlVo: PotPtmtRepaVo = new PotPtmtRepaVo();
  public palette = wjcChart.Palettes['light'];
  public searchForm: FormGroup;
  private formUtil: FormUtil;
  private _sum: number;
  public gridList: wjcCore.CollectionView;
  public allListCount: any;


  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmCodeService: CmmCodeService,
    private potPtmtRepaService: PotPtmtRepaService,
    private cmmLoginService: CmmLoginService,
    public elRef: ElementRef,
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


  }

  override ngOnDestroy(): void {
    clearInterval(this.allListCount);
  }

  ngAfterViewInit() {
    // const loginVo: LoginVo = this.cmmLoginService.loginVo;
    // const loginResult: any = lastValueFrom(this.cmmLoginService.changeLogin(loginVo));
    // this.cmmLoginService.loginVo = loginResult.loginVo;
    // this.searchVo.rentlOffCd = this.cmmLoginService.loginVo.rentlOffCd;
    // setTimeout(async () => {
    //   const loginVo: LoginVo = this.cmmLoginService.loginVo;
    //   const loginResult: any = await lastValueFrom(this.cmmLoginService.changeLogin(loginVo));
    //   this.cmmLoginService.loginVo = loginResult.loginVo;
    //   this.searchVo.rentlOffCd = this.cmmLoginService.loginVo.rentlOffCd;
    //   this.click_Search();
    //   this.allListCount = setInterval(() => {
    //     this.potPrtmtRepaService_selectBupaList(0);
    //   }, 60000)
    // }, 10);
    
    setTimeout(async () => {
      this.click_Search();
      this.allListCount = setInterval(() => {
        this.potPrtmtRepaService_selectBupaList(0);
      }, 60000)
    });
  }

  /**
 *그리드 초기화
 */
  public event_initGrid(flexGrid: WjFlexGrid) {
    // var s = 'trnStrYmd'.concat('trnEndYmd');
    const gridLayout = [
      // { header: 'L_MTN_NO', binding: 'reprRcptId', width: 100, align: 'center' },
      { header: 'L_MTN_YMD', binding: 'reprYmd', width: 100, align: 'center' },
      // { header: 'L_MCHN_NM', binding: 'amdNm', width: '*', align: 'center' },
      // { header: 'L_MCHN_JOB', binding: 'workNm', width: '*', align: 'center' },
      // { header: 'L_MCHN_GRP', binding: 'mchnGrpNm', width: '*', align: 'center' },
      { header: 'L_MCHN_DTL', binding: 'mchnDtlNm', width: '*', align: 'center' },
      // { header: 'L_ DFCT_NM', binding: 'defectNm', width: '*', align: 'center' },
      { header: 'L_MCHN_CHK_DTL', binding: 'reprCntnts', width: '*', align: 'center' },
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
    // this.potPrtmtRepaService_selectBupaList(0);

  }

  public click_Search() {
    const validResult = this.formUtil.formValidMessage(this.searchForm, this.searchVo);
    if (validResult === 'true') {
      this.potPrtmtRepaService_selectBupaList(0);
    } else {
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  public potPrtmtRepaService_selectBupaList(pageIndex: number) {
    this.searchVo.limit = '10';
    this.potPtmtRepaService.selectTrngList2(this.searchVo).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        this.gridList = new wjcCore.CollectionView(res.resultList);
        // this.paging.pagingInfo = res.paginationInfo;
      } else {
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.gridList = new wjcCore.CollectionView<any>([]);
      }
      this.gridList.currentPosition = -1; // 목록 select 해제
      this.detlVo = new PotPtmtRepaVo(); // Detail 초기화
    });
  }

  public changed_repalOffCd(event: any) {
    this.potPrtmtRepaService_selectBupaList(0);
  }
}
