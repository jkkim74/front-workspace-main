import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, Injectable, OnInit, QueryList, ViewChildren } from '@angular/core';
import { ActivatedRoute, ActivatedRouteSnapshot, Router, RouterStateSnapshot } from '@angular/router';
import { ArrayUtil, CmmBase, CmmCodeService, CmmFileService, CmmLocaleService, DateUtil, FormUtil, ObjectUtil, PageHeaderVo, PipeUtil } from 'cmm-lib';
import { PotRtmtReceVo } from '../model/pot-rtmt-rece-vo';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { CmmLoginService } from 'projects/amr-client/src/app/cmm/services/cmm-login.service';
import { PrintService } from '../service/print.service';
import { PotRtmtReceService } from '../service/pot-rtmt-rece.service';
import { PlatformLocation } from '@angular/common';
import { ComCompImportService } from 'projects/amr-client/src/app/com/services/com-comp-import.service';
import { StatPrintHistoryService } from '../../../stat/print-history/service/print-history.service';
import { LoginVo } from 'projects/amr-client/src/app/cmm/model/LoginVo';
import { LoginUserInfoVo } from 'projects/amr-client/src/app/cmm/model/login-user-info-vo';
import { RtmtReceMmPopupComponent } from '../rtmt-rece-mm-popup/rtmt-rece-mm-popup.component';

@Injectable()
export class RtmtReceMonthlyStatusResolveService {

  constructor(
    private comCodeService?: CmmCodeService
  ) { }
  // RTM_0001 교육상태
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return Promise.all([
      this.comCodeService.setComCodeList('POT_0078, POT_0070, COM_0107, POT_0065, POT_0071,COM_0065,RTM_0005')
    ]);
  }
}

@Component({
  selector: 'rtmt-rece-monthly-status',
  templateUrl: './rtmt-rece-monthly-status.component.html',
  styleUrls: ['./rtmt-rece-monthly-status.component.css']
})
export class RtmtReceMonthlyStatusComponent extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;

  public loginVo: LoginVo = new LoginVo();
  public loginUserInfoVo: LoginUserInfoVo;

  public searchVo: PotRtmtReceVo = new PotRtmtReceVo();
  public detlVo: PotRtmtReceVo = new PotRtmtReceVo();
  public popupRef: BsModalRef;

  public searchForm: FormGroup;

  public searchRange: Array<string>;

  public calendarDays: {
    day: number;
    date: string;
    items: any[];
  }[] = [];
  public weeks;

  selectedDate: string | null = null;
  selectedItem: any = null;

  @ViewChildren('cellContent') cellContents: QueryList<ElementRef>;

  constructor(

    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmLoginService: CmmLoginService,
    private cmmCodeService: CmmCodeService,
    private cmmFileService: CmmFileService,
    private printService: PrintService,
    private potRtmtReceService: PotRtmtReceService,
    private PlatformLocation: PlatformLocation,
    private router: Router,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef,
    public elRef: ElementRef,
    private comCompImportService: ComCompImportService,
    private statPrintHistoryService: StatPrintHistoryService,

  ) {
    super(elRef);

    this.cmmLoginService.checkLogin().subscribe((res) => {
      if (ObjectUtil.hasNoValue(res) || ObjectUtil.hasNoValue(res.loginVo)) {
        this.loginVo = new LoginVo();
      } else {
        this.loginVo = res.loginVo;
        this.loginUserInfoVo = res.loginUserInfoVo;
      }

      this.cmmLoginService.loginVo = this.loginVo;
      this.cmmLoginService.loginUserInfoVo = this.loginUserInfoVo;
    });

    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit(): void {
    this.pageHeader.title = "월별임대현황";
    this.pageHeader.topMenuNm = "임대관리";
    this.pageHeader.nav2 = "월별임대현황";
    this.pageHeader.scrnId = this.scrnId;
    this.searchForm = this.formUtil.getFormGroup(
      this.searchVo,
      this.searchVo.searchValid
    );
  }

  ngAfterViewInit() {

    this.bindDragEvent();
    this.attachScrollEvents();

    this.cellContents.changes.subscribe(() => {
      this.bindDragEvent();
      this.attachScrollEvents();

    });

    setTimeout(() => {
      this.click_Reset();
    });
  }

  bindDragEvent() {
    this.cellContents.forEach(cell => {
      const el = cell.nativeElement;
      let isDown = false;
      let startX = 0;
      let scrollLeft = 0;

      el.addEventListener('mousedown', (e: MouseEvent) => {
        if (!el.classList.contains('active')) return;

        isDown = true;
        startX = e.pageX - el.offsetLeft;
        scrollLeft = el.scrollLeft;
        el.style.cursor = 'grabbing';
        el.style.userSelect = 'none';
      });

      el.addEventListener('mouseleave', () => {
        isDown = false;
        el.style.cursor = 'grab';
        el.style.removeProperty('user-select');
      });

      el.addEventListener('mouseup', () => {
        isDown = false;
        el.style.cursor = 'grab';
        el.style.removeProperty('user-select');
      });

      el.addEventListener('mousemove', (e: MouseEvent) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - el.offsetLeft;
        const walk = (x - startX) * 1;
        el.scrollLeft = scrollLeft - walk;
      });
    });
  }

  attachScrollEvents() {
    this.cellContents.forEach((elRef, i) => {
      const el = elRef.nativeElement as HTMLElement;
      
  
      el.addEventListener('wheel', (e: WheelEvent) => {
        e.preventDefault();
        el.scrollTop += e.deltaY * 0.6; // 감도 조절
      }, { passive: false });
    });
  }

  /**
 * 등록일자 조회
 */
  public event_changedRange(value: Array<string>) {
    this.searchVo.searchKeywordFrom = value[0];
    this.searchVo.searchKeywordTo = value[1];
  }

  public click_Reset() {
    const now = new Date();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const year = now.getFullYear();
    this.searchVo.month = `${month}/${year}`;
    this.searchVo.rentlOffCd = this.cmmLoginService.loginVo.rentlOffCd;
    this.click_Search();
  }

  public click_Search() {
    const validResult = this.formUtil.formValidMessage(
      this.searchForm,
      this.searchVo
    );
    if (validResult === "true") {
      this.selectRcecComList();
    } else {
      this.formUtil.modalMessage("warning", validResult, "T_CFRM_RSLT");
    }
  }

  public selectRcecComList() {
    this.calendarDays = [];

    const monthStr = this.searchVo.month; // 예: "04/2025"
    const [monthPart, yearPart] = monthStr.split('/').map(Number);
    const monthIndex = monthPart - 1;

    const daysInMonth = new Date(yearPart, monthIndex + 1, 0).getDate();

    // 날짜 배열은 항상 먼저 생성
    for (let day = 1; day <= daysInMonth; day++) {
      const dateStr = `${yearPart}-${String(monthPart).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      this.calendarDays.push({
        day,
        date: dateStr,
        items: []
      });
    }

    // 데이터가 있으면 items 채우기
    this.potRtmtReceService.selectMonthRcecList(this.searchVo).subscribe((res) => {
      const resultList = res.resultList || [];

      if (ArrayUtil.isNotEmpty(resultList)) {
        const odrStsPriority = {
          'ODR001': 1,  // 예약중
          'ODR003': 2,  // 출고중
          'ODR006': 3,  // 운송출고
          'ODR004': 4,  // 임대완료
          'ODR002': 5   // 예약취소
        };

        resultList.forEach(item => {
          const rentStart = new Date(item.rentBgnYmd);
          const rentEnd = new Date(item.rentEndYmd);
          item.odrStsCdDis = this.cmmCodeService.getCode('POT_0078', item.odrStsCd);
          item.rentInfo = `${item.mbrNm} ${item.odrStsCdDis} (${item.rentlPerd}일) ${item.mchnDtlNm}`;

          this.calendarDays.forEach(dayEntry => {
            const currentDate = new Date(dayEntry.date);
            if (currentDate >= rentStart && currentDate <= rentEnd) {
              // 새로운 객체로 복사하면서 targetDate 추가
              const newItem = { ...item, targetDate: DateUtil.formatDate(currentDate, 'YYYY-MM-DD') };
              dayEntry.items.push(newItem);
            }
          });
        });

        this.calendarDays.forEach(dayEntry => {
          dayEntry.items.sort((a, b) => {
            const aPriority = odrStsPriority[a.odrStsCd] || 99;
            const bPriority = odrStsPriority[b.odrStsCd] || 99;

            if (aPriority === bPriority) {
              return a.mbrNm.localeCompare(b.mbrNm);
            }

            return aPriority - bPriority;
          });
        });

      } else {
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
      }

      // 주 단위로 끊기
      this.weeks = [];
      const firstDayOfMonth = new Date(yearPart, monthIndex, 1).getDay();
      let week: (any | null)[] = new Array(firstDayOfMonth).fill(null);

      this.calendarDays.forEach(day => {
        week.push(day);
        if (week.length === 7) {
          this.weeks.push(week);
          week = [];
        }
      });

      if (week.length > 0) {
        while (week.length < 7) {
          week.push(null);
        }
        this.weeks.push(week);
      }
    });
  }


  getWeekday(dateStr: string): number {
    return new Date(dateStr).getDay(); // 0 = 일요일, 6 = 토요일
  }

  onCellClick(day: any) {
    if (ObjectUtil.isNotEmpty(day)) {
      this.selectedDate = day.date;
    }
  }

  onHoverLeave(item: any) {
    // 해제
    this.selectedDate = null;
  }

  onItemClick(item: any) {
    if (ObjectUtil.isNotEmpty(item)) {
      this.selectedItem = item;
    }
  }

  onItemDoubleClick(item: any) {
    if (ObjectUtil.isNotEmpty(item)) {
      this.click_mmPopup();
    }
  }

  public click_mmPopup() {
    const initParam = {
      dataItem: JSON.parse(
        JSON.stringify(this.selectedItem)
      ),
    };
    let popupRef: BsModalRef = this.modalService.show(
      RtmtReceMmPopupComponent,
      { class: "modal-xlg", ignoreBackdropClick: true, initialState: initParam }
    );
    const subscription = this.modalService.onHidden.subscribe(
      (_reason: string) => {
        if (this.formUtil.checkClosePopup(this.popupRef)) {
          if (popupRef.content.confirm) {
            this.click_Search();
            subscription.unsubscribe();
          }
        }
      }
    );
  }

  getCountTargetItem(items: any[]): number {
    return items.filter(item =>
      ['ODR001', 'ODR003', 'ODR006'].includes(item.odrStsCd)
    ).length;
  }

}
