import { ChangeDetectorRef, Component, Injectable, OnInit, ViewChild } from '@angular/core';
import { CmmLoginService } from '../../cmm/services/cmm-login.service';
import { ArrayUtil, CmmCodeService, CmmLocaleService, CmmPagingComponent, CmmWjFlexGridComponent, ColumnProvider, DateUtil, EncodeUtil, FormUtil, ObjectUtil, PageHeaderVo, PaginationInfoVo, PipeUtil, StringUtil, WijmoUtil } from 'cmm-lib';
import { LoginVo } from '../../cmm/model/LoginVo';
import { LoginUserInfoVo } from '../../cmm/model/login-user-info-vo';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';
import * as wjcCore from '@grapecity/wijmo';
import * as wijmo from '@grapecity/wijmo';
import * as input from '@grapecity/wijmo.input';
import { CellMaker } from '@grapecity/wijmo.grid.cellmaker';
import * as wjcGrid from '@grapecity/wijmo.grid';
import * as wjInput from '@grapecity/wijmo.input';
import { WjMultiRow } from '@grapecity/wijmo.angular2.grid.multirow';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import { PotRtmtMkrVo } from 'projects/amr-client/src/app/pot/rtmt/mkr/model/pot-rtmt-mkr-vo';
import { ActivatedRoute, ActivatedRouteSnapshot, Router, RouterStateSnapshot } from '@angular/router';
import { PotMbmtMemberService } from '../service/pot-mbmt-member.service';
import { PotMbmtMemberVo } from '../model/pot-mbmt-member-vo';
import { PotPtmtMchnService } from '../service/pot-ptmt-mchn.service';
import { PotPtmtMchnVo } from '../model/pot-ptmt-mchn-vo';
import { PotRtmtReceVo } from '../model/pot-rtmt-rece-vo';
import { PotRtmtReceMaintDayVo } from '../model/pot-rtmt-rece-maint-date-vo';
import { PotRtmtReceService } from '../service/pot-rtmt-rece.service';

@Injectable()
export class ApplyListResolveService {
  constructor(
    private comCodeService?: CmmCodeService
  ) { }
  // COM_0027 성별코드 POT_0065 회원등급 COM_0016   , POT_0067 농기계 보험 코드
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return Promise.all([
      this.comCodeService.setComCodeList('COM_0027,COM_0016,POT_0065,POT_0067,POT_0068, POT_0078, POT_0070')
    ]);
  }
}


@Component({
  selector: 'apply-list',
  templateUrl: './apply-list.component.html',
  styleUrls: ['./apply-list.component.css']
})
export class ApplyListComponent implements OnInit {
  grid;
  public loginVo: LoginVo = new LoginVo();
  public searchVo: PotRtmtMkrVo = new PotRtmtMkrVo();
  public loginUserInfoVo: LoginUserInfoVo = new LoginUserInfoVo();
  public lenght = 0;
  public detlForm: FormGroup;
  private formUtil: FormUtil;
  public chkLogin = false;
  public hisList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public mchnList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public detlVo: PotRtmtReceVo = new PotRtmtReceVo();
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  public dateVo: PotRtmtReceMaintDayVo = new PotRtmtReceMaintDayVo();
  public calendar = document.querySelector('#calendar');
  @ViewChild('flexGrid') private flexGrid: CmmWjFlexGridComponent;
    @ViewChild('theCalendar', { static: true }) theCalendar: input.Calendar;
  @ViewChild('paging') private paging: CmmPagingComponent;
  public firstDay: Date;
  public lastDay: Date;
  public amdNm = "";
  public workNm = "";
  public rentlOffCd = "";
  private _holidays: { [key: string]: string };
  public mchnGrpNm = "";
  public trngList: any;
  private _events: any[];
  private _tooltip: wjcCore.Tooltip;
  // @ViewChild('paging') private paging: CmmPagingComponent;
  // @ViewChild('flexGrid4') private flexGrid4: CmmWjFlexGridComponent;
  tplImage = CellMaker.makeImage({

    // label: 'image for ${item.country}',
    // click: (e, ctx) => alert('Clicked image for ' + ctx.item.country)
  });
  public loginForm: FormGroup;
  public mngrLoginForm: FormGroup;
  public mngrLgnVo: LoginVo = new LoginVo();

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    public cmmLoginService: CmmLoginService,
    private toastr: ToastrService,
    private potPtmtMchnService: PotPtmtMchnService,
    private potRtmtReceService: PotRtmtReceService,
    private cmmCodeService: CmmCodeService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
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
      // this.detlVo.ycgNo = this.cmmLoginService.loginUserInfoVo.ycgNo;


      this.route.params.subscribe(params => {
        this.detlVo.amdNm = this.b64_to_utf8(params['amdNm']);
        this.detlVo.workNm = this.b64_to_utf8(params['workNm']);
        this.detlVo.rentlOffCd = this.b64_to_utf8(params['rentlOffCd']);
        this.detlVo.mchnGrpNm = this.b64_to_utf8(params['mchnGrpNm']);
        console.log(this.detlVo);
        this.detlVo.fromDay = DateUtil.getToday();
        // this.selectMchnMgrListPopup(0);

        if (this.chkLogin) { // 기 로그인 상태인 경우

        } else {

        }
        this.selectMchnMgrListPopup(0);
      });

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
3
      }
    });
  }

  private selectMchnMgrListPopup(pageIndex: number) {
    this.detlVo.mchnId = null;
    this.detlVo.mchnDtlNm = '';
    this.mchnList = new wjcCore.CollectionView();
  // this.spinner.start();
    // this.searchVo.pageSize = 2;
    this.detlVo.recordCountPerPage = 5;
    this.detlVo.pageSize = 5;
    this.detlVo.pageIndex = pageIndex;
    console.log(this.detlVo.pageIndex);
    this.potPtmtMchnService.selectMchnMgrListPopupArpEx(this.detlVo).subscribe((res) => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {

        // this.flexGrid.itemFormatter = this.flexGrid_itemFormatter;
        this.paging.pagingInfo = res.paginationInfo;
        // 목록 이미지 호출
        
        for (let index = 0; index < res.resultList.length; index++) {
          // const dataVo = this.dateVo;
          const len = res.resultList.length;
          const element = res.resultList[index];
          this.trngList = element;
          if (element.picFilepath != "") {
            element.picFilepath = 'data:image/png;base64,' + element.picFilepath;
          } else {
            element.picFilepath = '/arp/angular/assets/img/no-image.gif';
          }

          const pot0070 = this.cmmCodeService.codeList.get('POT_0070');
          for (let i = 0; i < pot0070.length; i++) {
            if (pot0070[i].item == element.rentlOffCd) {
              element.rentlOffCd = pot0070[i].itemNm;
            }
          }

          element.dtlMm =
            "\r\n동력기     : " + element.amdNm +
            "\r\n작업기     : " + element.workNm +
            "\r\n형식       : " + element.formNm +
            "\r\n규격       : " + element.amdType +
            "\r\n농기계그룹 : " + element.mchnGrpNm +
            "\r\n상세기종   : " + element.mchnDtlNm +
            "\r\n일 임대료  : " + PipeUtil.number(element.rentlAmt) +
            "\r\n임대사업소 : " + element.rentlOffCd
            ;

          this.detlVo.mchnId = (element.mchnId).toString();
          // console.log(this.detlVo.mchnId);
          // this.dateVo.fromDay = '2024-02-01';

          this.mchnList = new wjcCore.CollectionView(res.resultList);
          this.potRtmtReceService.calSelectMainDateArpEx(this.detlVo).subscribe(resMaint => {

            // this.spinner.start();
            // document.getElementById("month").style.visibility = 'hidden';
            let calendars = document.querySelectorAll('#calendar');
            let applications = document.querySelectorAll('#application');
            // console.log(document.querySelectorAll('#calendar'));
            // try {
            //   document.getElementById("month").style.visibility = 'hidden';
            //   calendars[index].removeChild(document.getElementById("month"));
            // } catch (error) {
            // }
            this.firstDay = new Date(this.detlVo.fromDay);
            this.lastDay = DateUtil.addDays(new Date(this.detlVo.fromDay), 14);

            // this._events = this.getEvents();
            // 임대가능일 display
            let arr: any[] = [], types = ['Maintenance', 'Incident', 'Notice', 'Outage'], messages = [
              'Connectivity Issues',
              'ISP Reported Problem',
              'Message Server Overflow',
              'Security Alert',
              'Email Failure',
              'Power Instability',
              'Power Outage',
            ];
            //
            for (let i = 0; i < resMaint.resultList.length; i++) {
              const elementMaint = resMaint.resultList[i];
              let dt = new Date(elementMaint.dt);
              arr.push({
                id: i,
                date: dt,
                type: elementMaint.type,
                msg: elementMaint.comments,
              });
            }
            this._events = arr;
            console.log(arr);
            this._tooltip = new wjcCore.Tooltip();
            // $.extend(tformatItem, this._formatDayCell.bind(this));
            // console.log(JSON.parse(JSON.stringify(tformatItem)));

            // array로 바꿔서 focus 처리 필요
            let month = wijmo.createElement('<div #theCalendar class="month" id="month_ ' + index + '"></div>');
            let cal = new input.Calendar(month, {
              // showHeader: true,
              selectionMode: 'None',
              min: DateUtil.addDays(new Date(this.detlVo.fromDay), 0),
              max: DateUtil.addDays(new Date(this.detlVo.fromDay), 15),
              value: new Date(this.detlVo.fromDay),
              // formatItem: tformatItem,
            });


            cal.refresh();
            cal.invalidate();

            cal.refresh();
            // JSON.parse(JSON.stringify(this.insrList));
            try {
              calendars[index].replaceChildren(month);
            } catch (error) {
              // calendars[index].appendChild(month);
            }
            cal.formatItem.addHandler((sender: wjInput.Calendar, e: wjInput.FormatItemEventArgs) => {
              // apply styles to weekends and holidays
              let weekday = e.data.getDay();
              //
              // console.log(e.data, arr[arr.length - 1].date > e.data);
              if (arr.length > 0) {
                wijmo.toggleClass(e.item, 'date-weekend', weekday == 0 || weekday == 6 || e.data < cal.min || e.data > cal.max || arr[arr.length - 1].date > e.data);
              } else {
                wijmo.toggleClass(e.item, 'date-weekend', weekday == 0 || weekday == 6 || e.data < cal.min || e.data > cal.max);
              } 

              wijmo.toggleClass(e.item, 'date-sunday', weekday == 0);
              wijmo.toggleClass(e.item, 'date-saturday', weekday == 6);

            });

            cal.valueChanged.addHandler((s, e) => {
              console.log(s.value);
              this.detlVo.rentBgnYmd = PipeUtil.timestampYYYYMMDD(s.value);
              if (this.detlVo.rentBgnYmd == '') {
                this.detlVo.rentEndYmd = '';
              } else {
                this.detlVo.rentEndYmd = PipeUtil.timestampYYYYMMDD(DateUtil.addDays(s.value, Number(this.detlVo.rentlPerd) - 1));
              }
            });
            cal.value = null;

            cal.lostFocus.addHandler((s, e) => {
              console.log("lost");
              // cal.value = null;
            });

            cal.gotFocus.addHandler((s, e) => {
              console.log("get");
              // cal.value = null;
              // console.log("get");
            });

            cal.refresh();
            cal.invalidate();
            try {
              if (this.chkLogin) { // 기 로그인 상태인 경우
                if (this.cmmLoginService.loginUserInfoVo.userSttsCd == "A") {
                  let app = wijmo.createElement('<button style="cursor:pointer" class="btn btn-xs btn-primary">임대신청</button>');
                  let routerLink = "/arp/apply/d/" + element.mchnId;
                  let router = this.router;
                  app.onclick = function () {
                    // console.log(routerLink);
                    router.navigate([routerLink]);
                    // this.router.navigate([path]);
                  }
                  applications[index].replaceChildren(app);
                } else {
                  let app = wijmo.createElement('<div >회원가입 <br/>승인 대기중입니다.</div>');
                  applications[index].replaceChildren(app);
                }
              } else {
                let app = wijmo.createElement('<div >로그인이 필요합니다.</div>');
                applications[index].replaceChildren(app);
              }
            } catch (error) {
              
            }

          });


        };
      } else {
        this.paging.init();
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.mchnList = new wjcCore.CollectionView<any>([]);
      }
      this.mchnList = new wjcCore.CollectionView(res.resultList);
    });

    
    // this.spinner.start();
    
    // setTimeout(async () => {
    //   this.spinner.stop();
    // }, 3000);
  }

  private _getHoliday(date: Date) {
    let day = date.getDate(),
      month = date.getMonth() + 1;
    //
    let weekDay = date.getDay(),
      weekNum = Math.floor((day - 1) / 7) + 1;
    let holiday = this._holidays[month + '/' + weekNum + '/' + weekDay];
    //
    return holiday;
  }


  public event_initGrid(flexGrid: WjFlexGrid) {
    // flexGrid.rows.defaultSize = 350;
    // flexGrid.rowHeaders
    flexGrid.columns[0].visible = false;
    flexGrid.columns[1].visible = false;
    flexGrid.columns[2].visible = false;
    flexGrid.columns[3].visible = false;
    flexGrid.columns[4].visible = false;


    flexGrid.selectionChanged.addHandler((s, e) => {
      setTimeout(() => {
        try {
          this.detlVo.mchnId = this.flexGrid.selectedRows[0].dataItem.mchnId;
          this.detlVo.mchnGrpNm = this.flexGrid.selectedRows[0].dataItem.mchnGrpNm;
          this.detlVo.mchnDtlNm = this.flexGrid.selectedRows[0].dataItem.mchnDtlNm;
        } catch (error) {
        }
      });
    });
    let colCnt = flexGrid.rowHeaders.columns.length;
    // flexGrid.itemFormatter = this.flexGrid_itemFormatter;

    this.grid = flexGrid;
    // ********************************************************************************
    flexGrid.isReadOnly = true;
    let isCellFocused = false;
    let lastScrollTop = 0;

    let scrollArea = document.querySelector('[wj-part="root"]');
    window.addEventListener(
      'scroll',
      (e) => {
        console.log('scroll', isCellFocused);
        if (isCellFocused) {
          isCellFocused = false;
          document.documentElement.scrollTop = lastScrollTop;
        }
      },
      true
    );

    scrollArea.addEventListener(
      'mousedown',
      (e) => {
        console.log('mousedown');
        isCellFocused = true;
        lastScrollTop = document.documentElement.scrollTop;
      },
      true
    );
  }


  public flexGrid_itemFormatter(p: wjcGrid.GridPanel, r: number, c: number, cell: HTMLElement) {
    if (p.cellType === wjcGrid.CellType.Cell) { // regular cells
      const cellValue = p.getCellData(r, c, false);
      const binding = p.columns[c].binding;
      var formatValue = p.getCellData(r, c, true);
      let html = '';

      // switch (binding) {
      //   case 'trnDeadline':
      //     formatValue = PipeUtil.date(formatValue, 'YYYY-MM-DD');
      //     break;
      //   case 'trnStrYmd':
      //     formatValue = PipeUtil.date(formatValue, 'YYYY-MM-DD');
      //     break;
      //   case 'trnEndYmd':
      //     formatValue = PipeUtil.date(formatValue, 'YYYY-MM-DD');
      //     break;
      //   default:
      //     break;
      // }
      switch (c) { // Position de la colonne !==컬럼위치==!
        case 8:
          console.log(this.chkLogin);
          if (this.chkLogin) { // 기 로그인 상태인 경우
            cell.innerHTML = '<button onclick="click_tost" class="btn btn-xs btn-primary">임대신청</button>';
            const button = cell.firstChild as HTMLElement;
            // button.onclick = () => this.click_tost();
          } else {
            // cell.innerHTML = '<div >로그인이 필요합니다.</div>';

            cell.innerHTML = '<button onclick="click_tost" class="btn btn-xs btn-primary">임대신청</button>';
            const button = cell.firstChild as HTMLElement;
            // button.onclick = () => this.click_tost();
          }
          // button.onclick = () => this.click_popupWrhsPopup(this);
          break;
        default:
          html = '<div>' + formatValue + '</div>';
          break;
      }
      // if (cell.innerHTML !== html) {
      //   cell.innerHTML = html;
      // }
    }
  }

  public click_tost(id: number) {
    console.log(id);
    // if (this.chkLogin) {
    //   this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
    // } else {
    //   this.formUtil.modalMessage('warning', 'msg.00186', 'T_CFRM_RSLT'); // 현재 비밀번호가 일치하지 않습니다.
    // }
  }

  public event_cellEditEnded(editGrid: WjFlexGrid, event: wjcGrid.CellRangeEventArgs) {
  }

  public event_changedPagingInfo(pagingInfo: PaginationInfoVo) {
    this.formUtil.pagingToVo(this.detlVo, pagingInfo);
    if (pagingInfo.totalRecordCount > 0) {
      this.selectMchnMgrListPopup(this.detlVo.pageIndex);
    }
  }

  public utf8_to_b64(str) {
    return window.btoa(unescape(encodeURIComponent(str)));
  }

  public b64_to_utf8(str) {
    return decodeURIComponent(escape(window.atob(str)));
  }
}
