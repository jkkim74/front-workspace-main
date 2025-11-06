import { ChangeDetectorRef, Component, Injectable, OnInit, ViewChild } from '@angular/core';
import { CmmLoginService } from '../../cmm/services/cmm-login.service';
import { ArrayUtil, CmmCodeService, CmmLocaleService, CmmPagingComponent, CmmWjFlexGridComponent, ColumnProvider, FormUtil, ObjectUtil, PageHeaderVo, PaginationInfoVo, PipeUtil, StringUtil, WijmoUtil } from 'cmm-lib';
import { LoginVo } from '../../cmm/model/LoginVo';
import { LoginUserInfoVo } from '../../cmm/model/login-user-info-vo';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';
import * as wjcCore from '@grapecity/wijmo';
import * as wijmo from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';
import { WjMultiRow } from '@grapecity/wijmo.angular2.grid.multirow';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import { PotRtmtMkrVo } from 'projects/amr-client/src/app/pot/rtmt/mkr/model/pot-rtmt-mkr-vo';
import { ActivatedRoute, ActivatedRouteSnapshot, Router, RouterStateSnapshot } from '@angular/router';
import { PotMbmtMemberService } from '../service/pot-mbmt-member.service';
import { PotMbmtMemberVo } from '../model/pot-mbmt-member-vo';
import { PotPtmtMchnService } from '../service/pot-ptmt-mchn.service';
import { PotPtmtMchnVo } from '../model/pot-ptmt-mchn-vo';

@Injectable()
export class ApplyResolveService {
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
  selector: 'apply',
  templateUrl: './apply.component.html',
  styleUrls: ['./apply.component.css']
})
export class ApplyComponent implements OnInit {
  public loginVo: LoginVo = new LoginVo();
  public searchVo: PotRtmtMkrVo = new PotRtmtMkrVo();
  public loginUserInfoVo: LoginUserInfoVo = new LoginUserInfoVo();
  public lenght = 0;
  public detlForm: FormGroup;
  private formUtil: FormUtil;
  public chkLogin = false;
  public ycgNo = 0;
  public rentoffcd = this.cmmCodeService.codeList.get("POT_0070");
  public hisList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public detlVo: PotPtmtMchnVo = new PotPtmtMchnVo();
  public conlVo: PotMbmtMemberVo = new PotMbmtMemberVo();
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  public calendar = document.querySelector('#calendar');
  // @ViewChild('paging') private paging: CmmPagingComponent;
  // @ViewChild('flexGrid4') private flexGrid4: CmmWjFlexGridComponent;

  @ViewChild('paging') private paging: CmmPagingComponent;


  public loginForm: FormGroup;
  public mngrLoginForm: FormGroup;
  public mngrLgnVo: LoginVo = new LoginVo();

  constructor(
    public cmmLoginService: CmmLoginService,
    private toastr: ToastrService,
    private potPtmtMchnService: PotPtmtMchnService,
    private potMbmtMemberService: PotMbmtMemberService,
    private cmmCodeService: CmmCodeService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private router: Router,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef
  ) {
    this.cmmLoginService.checkLogin().subscribe(res => {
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

      const pot0070 = this.cmmCodeService.codeList.get('POT_0070');
      // this.detlVo.ycgNo = this.cmmLoginService.loginUserInfoVo.ycgNo;

      if (this.chkLogin) { // 기 로그인 상태인 경우
      }
      this.route.params.subscribe(params => {
        if (params['id'] == '_new') {
          console.log("if : ", this.detlVo.rentlOffCd)
          this.click_search1();
        } else {
          const validCodes = pot0070.map(item => item.item);
          
          if (validCodes.includes(params['id'])) {
            this.detlVo.rentlOffCd = params['id'];
            this.selectCostEx(0);
          } else {
            this.formUtil.modalMessage('warning', '잘못된 경로입니다.', 'T_CFRM_RSLT');
            this.router.navigate(['/arp/apply/OFF001']);
          }
        }
      });
    });
    this.formUtil = new FormUtil(toastr, localeService, modalService);
    this.ycgNo = cmmLoginService.loginUserInfoVo.ycgNo;
  }

  ngOnInit() {
    document.addEventListener('keydown', function (event) {
      if ((event.keyCode || event.which) === 13) {
        event.preventDefault();
      }
    }, true);
    // this.detlForm = this.formUtil.getFormGroup(this.detlVo);
    // this.loginForm = this.formUtil.getFormGroup(this.loginVo, this.loginVo.loginValid);
    this.detlForm = this.formUtil.getFormGroup(this.detlVo, this.detlVo.inputValid);

    // this.selectMember(0);
    // this.detlForm = new FormGroup({
    //  });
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
    const gridLayout = [
      { header: '번호', binding: 'rum', width: 130, align: 'center' },
      { header: '장비분류', binding: 'amdNm', width: '2*', align: 'center' },
      { header: '장비형식', binding: 'formNm', width: '*', align: 'center' },
      { header: '보유대수', binding: 'countMchn', width: '*', align: 'center' },
      { header: '사용료', binding: 'maxRentlAmt', width: '*', align: 'center' },
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
    flexGrid.rows.defaultSize = 48;
  }

  private selectOff(pageIndex: number) {
    this.calendar = document.querySelector('#calendar');
    while (this.calendar.hasChildNodes()) {
      this.calendar.removeChild(this.calendar.firstChild);
    }
    const pot0070 = this.cmmCodeService.codeList.get('POT_0070');
    this.detlVo.recordCountPerPage = 99999;
    this.detlVo.pageSize = 99999;
    this.detlVo.pageIndex = pageIndex;

    this.potPtmtMchnService.selectMchnMajorListArpEx1(this.detlVo).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        // this.paging.pagingInfo = res.paginationInfo;
        for (let index = 0; index < res.resultList.length; index++) {
          let element = res.resultList[index];
          let img = "";
          let routerLink = "";
          let router = this.router;

          // routerLink = "/arp/apply-group/" + element.amdNm + "/" + element.workNm + "/" + element.rentlOffCd;
          // TODO: routerLink로 변환 필요
          routerLink = "/arp/apply/group/" + this.utf8_to_b64(element.amdNm) + "/" + this.utf8_to_b64(element.workNm) + "/" + this.utf8_to_b64(element.rentlOffCd);

          if (element.amdNm != element.workNm) {
            element.amdNm = element.workNm + "(" + element.amdNm + ")";
          }
          for (let i = 0; i < pot0070.length; i++) {
            if (pot0070[i].item == element.rentlOffCd) {
              element.rentlOffCd = pot0070[i].itemNm;
            }
          }

          if (element.picFilepath == "") {
            img = "/arp/angular/assets/img/no-image.gif";
          } else {
            img = element.picFilepath;
          }
          // element.rentlOffCd = element.rentlOffCd
          let area = wijmo.createElement(
            '<li>' +
            '<a style="cursor:pointer">' +
            // '<a href="' + routerLink + '" >' +
            '<div class="img-area" >' +
            '<img src="' + img + '" alt = "' + element.amdNm + '" onerror="this.onerror=null; this.src=\'/arp/angular/assets/img/no-image.gif\'"/>' +
            '</div>' +
            '<div class= "txt-area" >' +
            '<p class="bo-tit" > ' + element.amdNm + ' </p>' +
            '<p class= "bo-place" > ' + element.rentlOffCd + ' </p>' +
            '</div>' +
            '</a>' +
            '</li>'
          );
          this.calendar.appendChild(area);
          area.onclick = function () {
            // console.log(routerLink);
            router.navigate([routerLink]);
            // this.router.navigate([path]);
          }



        }
      } else {
        this.formUtil.modalMessage('warning', '조회된 농기계가 없습니다.', 'T_CFRM_RSLT'); // 현재 비밀번호가 일치하지 않습니다.
      }
    });

  }

  private selectMember() {
    this.conlVo = new PotMbmtMemberVo;
    this.conlVo.ycgNo = this.ycgNo;
    const pot0070 = this.cmmCodeService.codeList.get('POT_0070');
    this.potMbmtMemberService.selectMember(this.conlVo).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        let element = res.resultList;
        if (res.resultList.ycgNo == this.ycgNo) {
          this.rentoffcd = element.rentlOffCd;
        } else if (!res.resultList.ycgNo) {
          this.rentoffcd = "OFF001"
        }
      }

    })
  }

  private selectCostEx(pageIndex: number) {
    // this.calendar.removeChild()
    this.changeButtonStyle(this.detlVo.rentlOffCd);
    this.calendar = document.querySelector('#calendar');
    while (this.calendar.hasChildNodes()) {
      this.calendar.removeChild(this.calendar.firstChild);
    }
    const pot0070 = this.cmmCodeService.codeList.get('POT_0070');
    this.detlVo.recordCountPerPage = 99999;
    this.detlVo.pageSize = 99999;
    this.detlVo.pageIndex = pageIndex;
    this.potPtmtMchnService.selectMchnMajorListArpEx(this.detlVo).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        // this.paging.pagingInfo = res.paginationInfo;
        for (let index = 0; index < res.resultList.length; index++) {
          let element = res.resultList[index];
          let img = "";
          let routerLink = "";
          let router = this.router;

          // routerLink = "/arp/apply-group/" + element.amdNm + "/" + element.workNm + "/" + element.rentlOffCd;
          // TODO: routerLink로 변환 필요
          routerLink = "/arp/apply/group/" + this.utf8_to_b64(element.amdNm) + "/" + this.utf8_to_b64(element.workNm) + "/" + this.utf8_to_b64(element.rentlOffCd);

          if (element.amdNm != element.workNm) {
            element.amdNm = element.workNm + "(" + element.amdNm + ")";
          }
          // console.log(pot0070);
          for (let i = 0; i < pot0070.length; i++) {
            if (pot0070[i].item == element.rentlOffCd) {

              element.rentlOffCd = pot0070[i].itemNm;
            }
          }

          if (element.picFilepath == "") {
            img = "/arp/angular/assets/img/no-image.gif";
          } else {
            img = element.picFilepath;
          }
          // element.rentlOffCd = element.rentlOffCd
          let area = wijmo.createElement(
            '<li>' +
            '<a style="cursor:pointer" tabindex="0">' +
            // '<a href="' + routerLink + '" >' +
            '<div class="img-area" >' +
            '<img src="' + img + '" alt = "' + element.amdNm + '" onerror="this.onerror=null; this.src=\'/arp/angular/assets/img/no-image.gif\'"/>' +
            '</div>' +
            '<div class= "txt-area" >' +
            '<p class="bo-tit" > ' + element.amdNm + ' </p>' +
            '<p class= "bo-place" > ' + element.rentlOffCd + ' </p>' +
            '</div>' +
            '</a>' +
            '</li>'
          );
          this.calendar.appendChild(area);
          area.onclick = function () {
            // console.log(routerLink);
            router.navigate([routerLink]);
            // this.router.navigate([path]);
          }
          area.addEventListener("keydown", function (event) {
            if (event.key === "Enter") {
              router.navigate([routerLink]);
            }
          });



        }
      } else {
        this.formUtil.modalMessage('warning', '조회된 농기계가 없습니다.', 'T_CFRM_RSLT'); // 현재 비밀번호가 일치하지 않습니다.
      }
    });
  }

  onBlur() {
    console.log('버튼에서 포커스 아웃');
  }

  public move(path: any) {
    this.router.navigate([path]);
  }

  public click_search() {
    this.selectCostEx(0);
  }

  public click_search1() {
    this.conlVo = new PotMbmtMemberVo;
    this.conlVo.ycgNo = this.ycgNo;
    const pot0070 = this.cmmCodeService.codeList.get('POT_0070');
    this.potMbmtMemberService.selectMember(this.conlVo).subscribe(res => {
      if (ObjectUtil.isNotEmpty(res.resultVo)) {
        this.detlVo.rentlOffCd = res.resultVo.rentlOffCd;
      }
      else {
        this.detlVo.rentlOffCd = "OFF001";
      }
      this.selectCostEx(0);
    });
  }


  public event_changedPagingInfo(pagingInfo: PaginationInfoVo) {
    this.formUtil.pagingToVo(this.detlVo, pagingInfo);
    if (pagingInfo.totalRecordCount > 0) {
      this.selectCostEx(this.detlVo.pageIndex);
    }
  }

  public utf8_to_b64(str) {
    return window.btoa(unescape(encodeURIComponent(str)));
  }

  public b64_to_utf8(str) {
    return decodeURIComponent(escape(window.atob(str)));
  }

click_rentloffcd(a: string) {
  const pot0070 = this.cmmCodeService.codeList.get('POT_0070');
  const validCodes = pot0070.map(item => item.item); // ['OFF001', 'OFF002', ...]

  if (validCodes.includes(a)) {
    this.detlVo.rentlOffCd = a;
    this.selectCostEx(0);
  } else {
    console.warn("Invalid rentlOffCd:", a);
    this.formUtil.modalMessage('warning', '잘못된 경로입니다.', 'T_CFRM_RSLT');
  }
}


  changeButtonStyle(data: string): void {
    const buttons = document.querySelectorAll('[id^="Btn_OFF"]');
    buttons.forEach((button) => {
      const btn = button as HTMLElement;
      btn.style.backgroundColor = 'white';
      btn.style.color = 'black';
    });
    const buttonId = `Btn_${data}`;
    const button = document.getElementById(buttonId);

    if (button) {
      button.style.backgroundColor = '#6495ED';
      button.style.color = 'white';
    } else {
      console.warn(`Button with ID ${buttonId} not found`);
    }
  }

}
