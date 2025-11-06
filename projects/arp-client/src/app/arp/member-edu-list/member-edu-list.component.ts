import { ChangeDetectorRef, Component, Injectable, OnInit, ViewChild } from '@angular/core';
import { CmmLoginService } from '../../cmm/services/cmm-login.service';
import { ArrayUtil, CmmCodeService, CmmLocaleService, CmmPagingComponent, CmmWjFlexGridComponent, ColumnProvider, FormUtil, ObjectUtil, PageHeaderVo, PaginationInfoVo, PipeUtil, StringUtil, WijmoUtil } from 'cmm-lib';
import { LoginVo } from '../../cmm/model/LoginVo';
import { LoginUserInfoVo } from '../../cmm/model/login-user-info-vo';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';
import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';
import { WjMultiRow } from '@grapecity/wijmo.angular2.grid.multirow';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import { PotRtmtMkrVo } from 'projects/amr-client/src/app/pot/rtmt/mkr/model/pot-rtmt-mkr-vo';
import { ActivatedRoute, ActivatedRouteSnapshot, Router, RouterStateSnapshot } from '@angular/router';
import { PotMbmtMemberService } from '../service/pot-mbmt-member.service';
import { PotMbmtMemberVo } from '../model/pot-mbmt-member-vo';
import { PotRtmtTrngService } from '../service/pot-rtmt-trng.service';
import { PotRtmtTrngVo } from '../model/pot-rtmt-trng-vo';

@Injectable()
export class MemberEduListResolveService {
  constructor(
    private comCodeService?: CmmCodeService
  ) { }
  // COM_0027 성별코드 POT_0065 회원등급 COM_0016   , POT_0067 농기계 보험 코드
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return Promise.all([
      this.comCodeService.setComCodeList('COM_0027,COM_0016,POT_0065,POT_0067,POT_0072, COM_0105')
    ]);
  }
}


@Component({
  selector: 'member-edu-list',
  templateUrl: './member-edu-list.component.html',
  styleUrls: ['./member-edu-list.component.css']
})
export class MemberEduListComponent implements OnInit {
  public loginVo: LoginVo = new LoginVo();
  public searchVo: PotRtmtMkrVo = new PotRtmtMkrVo();
  public loginUserInfoVo: LoginUserInfoVo = new LoginUserInfoVo();
  public detlForm: FormGroup;
  private formUtil: FormUtil;
  public chkLogin = false;
  isScreenSmall: boolean = false;
  public gridList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public detlVo: PotMbmtMemberVo = new PotMbmtMemberVo();
  public TrngVo: PotRtmtTrngVo = new PotRtmtTrngVo();
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  @ViewChild('paging') private paging: CmmPagingComponent;
  @ViewChild('flexGrid') private flexGrid: CmmWjFlexGridComponent;
  // @ViewChild('flexGrid4') private flexGrid4: CmmWjFlexGridComponent;

  public loginForm: FormGroup;
  public mngrLoginForm: FormGroup;
  public mngrLgnVo: LoginVo = new LoginVo();
  public tableData: any;
  public display = 'block';
  public display2 = 'none';

  constructor(
    public cmmLoginService: CmmLoginService,
    private toastr: ToastrService,
    private potSymtMemberService: PotMbmtMemberService,
    private potRtmtTrngService: PotRtmtTrngService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmCodeService: CmmCodeService,
    private router: Router,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef
  ) {
    this.cmmLoginService.checkLogin().subscribe(res => {
      console.log("checkLogin");
      console.log(res);
      if (ObjectUtil.hasNoValue(res) || ObjectUtil.hasNoValue(res.loginVo)) {
        this.loginVo = new LoginVo();
      } else {
        this.loginVo = res.loginVo;
        this.loginUserInfoVo = res.loginUserInfoVo;
      }

      if (StringUtil.isNotBlank(this.loginVo.id)) {
        this.chkLogin = true;
      } else {
        this.chkLogin = false;
      }
      this.cmmLoginService.isLogin = this.chkLogin;
      this.cmmLoginService.loginVo = this.loginVo;
      this.cmmLoginService.loginUserInfoVo = this.loginUserInfoVo;
      this.detlVo.ycgNo = this.cmmLoginService.loginUserInfoVo.ycgNo;

      if (this.chkLogin) { // 기 로그인 상태인 경우
        this.selectHistoryList(0);
      } else {
        this.router.navigate(['/']);
      }
    });
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    // this.detlForm = this.formUtil.getFormGroup(this.detlVo);

    // this.loginForm = this.formUtil.getFormGroup(this.loginVo, this.loginVo.loginValid);
    this.detlForm = this.formUtil.getFormGroup(this.loginUserInfoVo, this.loginUserInfoVo.pwdCfrmValid);
    // this.detlForm = new FormGroup({
    // });
  }

  public click_editMember() {

    this.cmmLoginService.confirmPwdChk(this.loginUserInfoVo).subscribe(res => {
      if (ObjectUtil.hasNoValue(res) || ObjectUtil.hasNoValue(res.loginVo)) {
        if (res.rsltData === 'msg.00186') {
          this.formUtil.modalMessage('warning', 'msg.00186', 'T_CFRM_RSLT'); // 현재 비밀번호가 일치하지 않습니다.
          return;
        } else {
          this.router.navigate(['/arp/req-member-mod']);
        }
      } else {

      }
    });
  }


  public event_initGrid4(flexGrid: WjFlexGrid) {
    // var s = 'trnStrYmd'.concat('trnEndYmd');
    const initialWidth = window.innerWidth;
    this.isScreenSmall = initialWidth <= 640;
    let gridLayout;
    if (!this.isScreenSmall) {
      this.display = "block";
      this.display2 = "none";
      gridLayout = [
        { header: 'L_TRNG_ID', binding: 'trnCrsId', width: '*', align: 'center' },
        // { header: 'L_TRNG_COUR', binding: 'trnCrsCd', width: '*', align: 'center', dataMap: WijmoUtil.buildDataMap('COM_0105', 'LABEL') },
        // { header: 'L_TRNG_YEAR', binding: 'trnTrsYr', width: '*', align: 'center' },
        // { header: 'L_TRNG_COUNT', binding: 'trnCrsTm', width: '*', align: 'center' },
        { header: 'L_TRNG_TITLE', binding: 'trnTitleNm', width: '4.3*', align: 'left' },
        { header: 'L_TRNG_COM', binding: 'trnComStat', width: '2.1*', align: 'center', dataMap: WijmoUtil.buildDataMap('POT_0072', 'LABEL') },
        { header: 'L_TRNG_STR_YMD', binding: 'trnStrYmd', width: '2.1*', align: 'center' },
        { header: 'L_TRNG_END_YMD', binding: 'trnEndYmd', width: '2.1*', align: 'center' },
        { header: 'L_TRNG_EFF_STR_DATE', binding: 'effStrYmd', width: '2.1*', align: 'center' },
        { header: 'L_TRNG_EFF_END_DATE', binding: 'effEndYmd', width: '2.1*', align: 'center' },
      ];
      const grid = new ColumnProvider(flexGrid, gridLayout);
      flexGrid.rows.defaultSize = 48;
    } else {
      this.display = "none";
      this.display2 = "block";
    }
  }

  private selectHistoryList(pageIndex: number) {
    this.detlVo.pageIndex = pageIndex;
    this.paging.init();
    this.potRtmtTrngService.selectMemberTrngList(this.detlVo).subscribe(res => {
      this.gridList = new wjcCore.CollectionView(ArrayUtil.fill(res.resultList, 'chkSel', false)); // 조회결과 Grid세팅
      console.debug('res=' + res);
      const code = this.cmmCodeService.codeList.get("POT_0072");
      res.resultList.forEach(element => {
        code.forEach(item => {
          if (item.item === element.trnComStat) {
            element.trnComStat = item.itemNm;
          }
        });
      });
      this.tableData = res.resultList;
    });

    // this.potSymtMemberService.selectHistoryList(this.detlVo).subscribe(res => {
    //   if (ArrayUtil.isNotEmpty(res.resultList)) {
    //     for (let index = 0; index < res.resultList.length; index++) {
    //       res.resultList[index].rcptDt = PipeUtil.timestampYYYYMMDD(res.resultList[index].rcptDt);
    //       res.resultList[index].dlvryDt = PipeUtil.timestampYYYYMMDD(res.resultList[index].dlvryDt);
    //       res.resultList[index].storDt = PipeUtil.timestampYYYYMMDD(res.resultList[index].storDt);
    //     }
    //     this.gridList = new wjcCore.CollectionView(ArrayUtil.fill(res.resultList, 'chkSel', false)); // 조회결과 Grid세팅
    //     this.paging.pagingInfo = res.paginationInfo;
    //   }
    // });
  }

  public event_changedPagingInfo(pagingInfo: PaginationInfoVo) {
    this.formUtil.pagingToVo(this.detlVo, pagingInfo); // 페이지정보 SearchVo에 세팅
    if (pagingInfo.totalRecordCount > 0) {
      this.selectHistoryList(this.detlVo.pageIndex); // 목록 재조회
    }
  }

  navigateToUrl(url: string): void {
    window.location.href = url;
  }

  /**
 * 그리드 선택
 */
  public event_clickGrid(e: MouseEvent) {
    const ht: wjcGrid.HitTestInfo = this.flexGrid.hitTest(e);
    //console.log('ht='+ht);
    console.log('wjcGrid.CellType[ht.cellType]=' + wjcGrid.CellType[ht.cellType]);
    if (wjcGrid.CellType.Cell === ht.cellType) {
      try {
        this.TrngVo = ObjectUtil.copy(this.gridList.currentItem);
        this.router.navigate(['/arp/education/d', this.TrngVo.trnCrsId], { relativeTo: this.route });
      } catch (error) {

      }
    }
  }


}
