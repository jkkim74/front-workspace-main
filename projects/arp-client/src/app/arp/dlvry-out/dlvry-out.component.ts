import { ChangeDetectorRef, Component, Injectable, OnInit, ViewChild } from '@angular/core';
import { CmmLoginService } from '../../cmm/services/cmm-login.service';
import { ArrayUtil, CmmCodeService, CmmLocaleService, CmmPagingComponent, CmmWjFlexGridComponent, ColumnGroupProvider, ColumnProvider, FormUtil, MultiRowProvider, ObjectUtil, PageHeaderVo, PaginationInfoVo, PipeUtil, StringUtil, WijmoUtil } from 'cmm-lib';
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
import { PotRtmtNtcMgrVo } from '../model/pot-rtmt-ntcmgr-vo';
import { PotRtmtNtcMgrService } from '../service/pot-rtmt-ntcmgr.service';
import { PotRtmtReceService } from '../service/pot-rtmt-rece.service';
import { PotRtmtReceVo } from '../model/pot-rtmt-rece-vo';
import { PlatformLocation } from '@angular/common';
import { PotRtmtReceDeliveryVo } from 'projects/amr-client/src/app/pot/rtmt/rece/model/pot-rtmt-rece-delivery-vo';
@Injectable()
export class DlvryOutResolveService {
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
  selector: 'dlvry-out',
  templateUrl: './dlvry-out.component.html',
  styleUrls: ['./dlvry-out.component.css']
})
export class DlvryOutComponent implements OnInit {
  public loginVo: LoginVo = new LoginVo();
  // public searchVo: PotRtmtMkrVo = new PotRtmtMkrVo();
  public loginUserInfoVo: LoginUserInfoVo = new LoginUserInfoVo();
  public searchVo: PotRtmtReceVo = new PotRtmtReceVo();
  public detlForm: FormGroup;
  private formUtil: FormUtil;
  public chkLogin = false;
  public gridList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public detlVo: PotMbmtMemberVo = new PotMbmtMemberVo();
  public TrngVo: PotRtmtTrngVo = new PotRtmtTrngVo();
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  public searchVoBefore1: PotRtmtReceDeliveryVo = new PotRtmtReceDeliveryVo();
  @ViewChild('paging') private paging: CmmPagingComponent;
  @ViewChild('flexGrid') private flexGrid: CmmWjFlexGridComponent;
  // @ViewChild('flexGrid4') private flexGrid4: CmmWjFlexGridComponent;

  public loginForm: FormGroup;
  public mngrLoginForm: FormGroup;
  public mngrLgnVo: LoginVo = new LoginVo();

  constructor(
    public cmmLoginService: CmmLoginService,
    private toastr: ToastrService,
    private potSymtMemberService: PotMbmtMemberService,
    private potRtmtTrngService: PotRtmtTrngService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private potRtmtReceService: PotRtmtReceService,
    private router: Router,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef,
    private PlatformLocation: PlatformLocation,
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
      this.searchVo.dlvryAgent = this.cmmLoginService.loginVo.dlvryAgent.toString();

      if (this.chkLogin) { // 기 로그인 상태인 경우
        this.selectHistoryList(0);
      } else {
        this.selectHistoryList(0);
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

  public event_initGrid(flexGrid: WjMultiRow) {
    // var s = 'trnStrYmd'.concat('trnEndYmd');
    const gridLayout = [
      {
        header: 'Order', colspan: 2, cells: [
          { binding: 'mbrNm', header: 'ID', colspan: 2, cssClass: 'id' },
          { binding: 'mbrNm', header: 'Amount', format: 'c', colspan: 2, cssClass: 'amount' },
          { binding: 'mbrNm', header: 'Ordered' },
        ]
      },
      {
        header: 'Customer', colspan: 3, cells: [
          { binding: 'mbrNm', header: 'Name' },
          { binding: 'mbrNm', header: 'EMail', colspan: 2, cssClass: 'email' },
          { binding: 'mbrNm', header: 'Address', colspan: 2 },
          { binding: 'mbrNm', header: 'Phone' },
          { binding: 'mbrNm', header: 'City'},
          { binding: 'mbrNm', header: 'State', width: 45 },
          { binding: 'mbrNm', header: 'Zip' },
        ]
      }
    

      // { header: '신청자', binding: 'mbrNm', width: '*', align: 'center' },
      // { header: '농기계', binding: 'mchnDtlNm', width: '2*', align: 'left' },
      // { header: '임대시작일', binding: 'rentBgnYmd', width: '*', align: 'center' },
    ];
    const grid = new MultiRowProvider(flexGrid, gridLayout);
    flexGrid.itemFormatter = this.flexGrid_itemFormatter;
    flexGrid
    flexGrid.rows.defaultSize = 48;
  }

  public event_initCellGroupGrid(multiGrid: WjMultiRow) {
    const gridLayout = [
      {
        cells: [
          { header: '신청자', binding: 'mbrNm', width: 80, align: 'center' },
          { header: '운송시간', binding: 'dlvryDate', width: 80, align: 'center' },
        ]
      },
      {
        cells: [
          { header: '전화번호', binding: 'mobileNumber', width: 150, align: 'center' },
          { header: '임대시작일', binding: 'rentBgnYmd', width: 150, align: 'center' },
        ]
      },
      {
        colspan: 2, cells: [
          { header: '농기계', colspan: 2, binding: 'mchnDtlNm', width: 150, align: 'left' },
          { header: '운송주소', colspan: 2, binding: 'roadNoAddr', width: 150, align: 'left' },
        ]
      },
    
    
      // {
      //   cells: [
      //     { header: '신청자', binding: 'mbrNm', width: '*', align: 'center' },
      //     { header: '전화번호', binding: 'celPhFst', width: '*', align: 'center' },
      //   ]
      // },
      // {
      //   colspan: 2,
      //   cells: [
      //     { header: '농기계', binding: 'mbrNm', width: '*', align: 'center', colspan: 2 },
      //     { header: '배달시간', binding: 'mbrNm', width: '*', align: 'center' }
      //   ]
      // },
      // {
      //   cells: [
      //     { header: '배달주소', binding: 'mbrNm', width: '*', align: 'center' },
      //   ]
      // }
    ];
    multiGrid.rowHeaders.columns.clear();
    const grid = new MultiRowProvider(multiGrid, gridLayout);
    multiGrid.rows.defaultSize = 48;
  }

  private flexGrid_itemFormatter(p: wjcGrid.GridPanel, r: number, c: number, cell: HTMLElement) {
    if (p.cellType === wjcGrid.CellType.Cell) { // regular cells
      const cellValue = p.getCellData(r, c, false);
      const binding = p.columns[c].binding;
      var formatValue = p.getCellData(r, c, true);
      let html = '';

      switch (binding) {
        case 'makeDttm':
          formatValue = PipeUtil.timestamp(cellValue);
          break;
        default:
          break;
      }

      html = '<div>' + formatValue + '</div>';

      if (cell.innerHTML !== html) {
        cell.innerHTML = html;
      }
    }
  }

  private selectHistoryList(pageIndex: number) {
    this.searchVo.pageIndex = pageIndex;
    // this.paging.init();
    this.potRtmtReceService.selectRcecDlvryOutListArp(this.searchVo).subscribe(res => {
      console.log("ressultList = " + res.resultList);
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        for (let index = 0; index < res.resultList.length; index++) {
          const element = res.resultList[index];
          console.log("dlvryDate = " + element.dlvryDate);
          element.mobileNumber = element.celPhFst + '-' + element.celPhMdl + '-' + element.celPhLst;
          if (element.mobileNumber === '--') element.mobileNumber = '';
        }
        this.gridList = new wjcCore.CollectionView(res.resultList);
        
        // this.paging.pagingInfo = res.paginationInfo;
      } else {
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');


        this.gridList = new wjcCore.CollectionView<any>([]);
        // this.paging.init();
      }
    
      this.gridList.currentPosition = -1;
     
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
    this.formUtil.pagingToVo(this.searchVo, pagingInfo); // 페이지정보 SearchVo에 세팅
    if (pagingInfo.totalRecordCount > 0) {
      this.selectHistoryList(this.searchVo.pageIndex); // 목록 재조회
    }
  }

  /**
 * 그리드 선택
 */
  public event_selectGrid(e: MouseEvent) {
    const ht: wjcGrid.HitTestInfo = this.flexGrid.hitTest(e);
    //console.log('ht='+ht);
    console.log('wjcGrid.CellType[ht.cellType]=' + wjcGrid.CellType[ht.cellType]);
    if (wjcGrid.CellType.Cell === ht.cellType) {
      this.searchVo = ObjectUtil.copy(this.gridList.currentItem);
      this.router.navigate(['/arp/dlvry-out/d', this.searchVo.rcptSeq], { relativeTo: this.route });
    }
  }


}
