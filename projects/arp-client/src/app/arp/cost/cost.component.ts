import { ChangeDetectorRef, Component, Injectable, OnInit, ViewChild, HostListener } from '@angular/core';
import { CmmLoginService } from '../../cmm/services/cmm-login.service';
import { ArrayUtil, CmmCodeService, CmmLocaleService, CmmPagingComponent, CmmWjFlexGridComponent, ColumnProvider, FormUtil, ObjectUtil, PageHeaderVo, PipeUtil, StringUtil, WijmoUtil } from 'cmm-lib';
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
import { ActivatedRouteSnapshot, Router, RouterStateSnapshot } from '@angular/router';
import { PotMbmtMemberService } from '../service/pot-mbmt-member.service';
import { PotMbmtMemberVo } from '../model/pot-mbmt-member-vo';
import { PotPtmtMchnService } from '../service/pot-ptmt-mchn.service';
import { PotPtmtMchnVo } from '../model/pot-ptmt-mchn-vo';

@Injectable()
export class CostResolveService {
  constructor(
    private comCodeService?: CmmCodeService
  ) { }
  // COM_0027 성별코드 POT_0065 회원등급 COM_0016   , POT_0067 농기계 보험 코드
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return Promise.all([
      this.comCodeService.setComCodeList('COM_0027,COM_0016,POT_0065,POT_0067,POT_0068, POT_0078')
    ]);
  }
}


@Component({
  selector: 'cost',
  templateUrl: './cost.component.html',
  styleUrls: ['./cost.component.css']
})
export class CostComponent implements OnInit {
  public loginVo: LoginVo = new LoginVo();
  public searchVo: PotRtmtMkrVo = new PotRtmtMkrVo();
  public loginUserInfoVo: LoginUserInfoVo = new LoginUserInfoVo();
  public lenght = 0;
  public detlForm: FormGroup;
  private formUtil: FormUtil;
  public chkLogin = false;
  public hisList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public detlVo: PotPtmtMchnVo = new PotPtmtMchnVo();
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  isScreenSmall: boolean = false;
  @ViewChild('paging') private paging: CmmPagingComponent;
  @ViewChild('flexGrid4') private flexGrid4: CmmWjFlexGridComponent;
  // @ViewChild('flexGrid4') private flexGrid4: CmmWjFlexGridComponent;

  public loginForm: FormGroup;
  public mngrLoginForm: FormGroup;
  public mngrLgnVo: LoginVo = new LoginVo();

  constructor(
    public cmmLoginService: CmmLoginService,
    private toastr: ToastrService,
    private potPtmtMchnService: PotPtmtMchnService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {
    // this.cmmLoginService.checkLogin().subscribe(res => {
    //   console.log("checkLogin");
    //   console.log(res);
    //   if (ObjectUtil.hasNoValue(res) || ObjectUtil.hasNoValue(res.loginVo)) {
    //     this.loginVo = new LoginVo();
    //   } else {
    //     this.loginVo = res.loginVo;
    //     this.loginUserInfoVo = res.loginUserInfoVo;
    //   }

    //   if (StringUtil.isNotBlank(this.loginVo.id)) {
    //     this.chkLogin = true;
    //   } else {
    //     this.chkLogin = false;
    //   }
    //   this.cmmLoginService.isLogin = this.chkLogin;
    //   this.cmmLoginService.loginVo = this.loginVo;
    //   this.cmmLoginService.loginUserInfoVo = this.loginUserInfoVo;
    //   // this.detlVo.ycgNo = this.cmmLoginService.loginUserInfoVo.ycgNo;
    //   this.selectCostEx();
    // });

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
      // this.detlVo.ycgNo = this.cmmLoginService.loginUserInfoVo.ycgNo;
      this.selectCostEx();
    });
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    // this.detlForm = this.formUtil.getFormGroup(this.detlVo);

    // this.loginForm = this.formUtil.getFormGroup(this.loginVo, this.loginVo.loginValid);
    this.detlForm = this.formUtil.getFormGroup(this.detlVo, this.detlVo.inputValid);
    // this.detlForm = new FormGroup({
    // });
  }
  ngAfterViewInit() {
    // 그리드 초기화 후 중앙 정렬 적용
    this.alignCenterVertically(this.flexGrid4);
  }

  alignCenterVertically(grid: wjcGrid.FlexGrid) {
    const initialWidth = window.innerWidth;
    grid.formatItem.addHandler((s, e: wjcGrid.CellRangeEventArgs) => {
      // 셀의 데이터 영역에 대해서만 중앙 정렬 적용
      if (e.panel.cellType === wjcGrid.CellType.Cell) {
        const cell = e.panel.getCellElement(e.row, e.col) as HTMLElement;
        if (cell) {
          // cell.style.display = 'flex'; // Flex 레이아웃으로 설정
          cell.style.alignItems = 'center'; // 수직 중앙 정렬
          if(initialWidth <= 900){
            cell.style.fontSize = '10px'
          }
        }
      }
    });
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
    let gridLayout;
    if (!(initialWidth <= 900)) {
      gridLayout = [
        { header: '번호', binding: 'rum', width: '*', align: 'center' },
        { header: '장비분류', binding: 'amdNm', width: '4.5*', align: 'center' },
        { header: '장비형식', binding: 'formNm', width: '2.2*', align: 'center' },
        { header: '보유대수', binding: 'countMchn', width: '2.2*', align: 'center' },
        { header: '사용료', binding: 'maxRentlAmt', width: '2.2*', align: 'center' },
      ];
      const grid = new ColumnProvider(flexGrid, gridLayout);
      flexGrid.rows.defaultSize = 48;
    } else if(initialWidth <= 900 && initialWidth >= 411) {
      gridLayout = [
        { header: '번<br>호', binding: 'rum', width: '*', wordWrap: true, align: 'center' },
        { header: '장비분류', binding: 'amdNm', width: '4*', wordWrap: true, align: 'left' },
        { header: '장비<br>형식', binding: 'formNm', width: '*', wordWrap: true, align: 'left' },
        { header: '보유<br>대수', binding: 'countMchn', width: '1.5*', wordWrap: true, align: 'center' },
        { header: '사용료', binding: 'maxRentlAmt', width: '2*', wordWrap: true, align: 'right' },
      ];
      const grid = new ColumnProvider(flexGrid, gridLayout);
      this.flexGrid4.rows.defaultSize = 80;
      this.flexGrid4.displayRowDefaultSize = 80;
    } else{
      gridLayout = [
        { header: '번<br>호', binding: 'rum', width: '*', wordWrap: true, align: 'center' },
        { header: '장비<br>분류', binding: 'amdNm', width: '3*', wordWrap: true, align: 'left' },
        { header: '장비<br>형식', binding: 'formNm', width: '2*', wordWrap: true, align: 'left' },
        { header: '보유<br>대수', binding: 'countMchn', width: '*', wordWrap: true, align: 'center' },
        { header: '사<br>용<br>료', binding: 'maxRentlAmt', width: '2*', wordWrap: true, align: 'right' },
      ];
      const grid = new ColumnProvider(flexGrid, gridLayout);
      this.flexGrid4.rows.defaultSize = 120;
      this.flexGrid4.displayRowDefaultSize = 120;
    }
  }

  private selectCostEx() {
    // this.paging.init();
    this.potPtmtMchnService.selectCostEx(this.detlVo).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        for (let index = 0; index < res.resultList.length; index++) {
          let element = res.resultList[index];
          element.rum = index + 1;
          if (element.amdNm == element.workNm) {
            element.amdNm = element.amdNm + " - " + element.mchnGrpNm
          } else {
            element.amdNm = element.workNm + " (" + element.amdNm + ")" + " - " + element.mchnGrpNm
          }
          element.countMchn = element.countMchn + " 대";

          if (element.maxRentlAmt == element.minRentlAmt) {
            element.maxRentlAmt = PipeUtil.number(element.maxRentlAmt) + " / 1일";
          } else {
            element.maxRentlAmt = PipeUtil.number(element.minRentlAmt) + " ~ " + PipeUtil.number(element.maxRentlAmt) + " / 1일";
          }

          res.resultList[index].rcptDt = PipeUtil.timestampYYYYMMDD(res.resultList[index].rcptDt);
          res.resultList[index].dlvryDt = PipeUtil.timestampYYYYMMDD(res.resultList[index].dlvryDt);
          res.resultList[index].storDt = PipeUtil.timestampYYYYMMDD(res.resultList[index].storDt);
        }
        // this.paging.pagingInfo.totalRecordCount = res.resultList.length;
        this.lenght = res.resultList.length
        this.hisList = new wjcCore.CollectionView(ArrayUtil.fill(res.resultList, 'chkSel', false)); // 조회결과 Grid세팅
        // this.paging.pagingInfo = res.paginationInfo;
      } else {
        this.hisList = new wjcCore.CollectionView<any>([]);
      }
    });
  }

  public click_search() {
    this.selectCostEx();
  }


}
