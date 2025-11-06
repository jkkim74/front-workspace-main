import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, Injectable, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, ActivatedRouteSnapshot, Router, RouterStateSnapshot } from '@angular/router';
import { ArrayUtil, CmmBase, CmmCodeService, CmmFileService, CmmLocaleService, DateUtil, FormUtil, PageHeaderVo, StringUtil, WijmoUtil } from 'cmm-lib';
import * as wjcCore from '@grapecity/wijmo';
import { PotMbmtMemberService } from '../../../rtmt/mbmt/service/pot-mbmt-member.service';
import { CmmLoginService } from '../../../../cmm/services/cmm-login.service';
import { PotRtmtTrngService } from '../../../rtmt/trng/service/pot-rtmt-trng.service';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';
import { PotRtmtReceService } from '../../../rtmt/rece/service/pot-rtmt-rece.service';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import { WijmoDateinputComponent, WijmoDateinputCustomComponent } from 'com-lib';
import { ComInsrVo } from '../../mbmt/model/com-insr-vo';
import { FormGroup } from '@angular/forms';
import { ComSymtHoildayVo } from '../model/com-symt-holiday-vo';
import { ComSymtHolidayService } from '../service/com-symt-holiday-service.service';
import * as wjcGrid from '@grapecity/wijmo.grid';

@Injectable({
  providedIn: 'root'
})
export class HoliDayResolveService {
  constructor(
    private comCodeService?: CmmCodeService
  ) { }
  // COM_0027 성별코드 POT_0065 회원등급 COM_0016   , POT_0067 농기계 보험 코드,사이트구분코드 COM_0083 ,사용자상태 코드 COM_0082
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return Promise.all([
      this.comCodeService.setComCodeList('POT_0008,COM_0037')
    ]);
  }
}

@Component({
  selector: 'holiday',
  templateUrl: './holiday.component.html',
  styleUrls: ['./holiday.component.css']
})
export class HolidayComponent extends CmmBase implements OnInit, AfterViewInit, OnDestroy {

  private formUtil: FormUtil;
  public holydayList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public oldholydayList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public wijmoDateinputComponent = WijmoDateinputComponent;
  public wijmoDateinputCustomComponent = WijmoDateinputCustomComponent;
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  public detlForm: FormGroup;
  public detlVo: ComSymtHoildayVo = new ComSymtHoildayVo;
  public searchVo: ComSymtHoildayVo = new ComSymtHoildayVo;
  public searchForm: FormGroup;
  public pot0008DataMap = WijmoUtil.buildDataMap('POT_0008', 'LABEL', 'select');
  public com0037DataMap = WijmoUtil.buildDataMap('COM_0037', 'LABEL', 'select');

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private comSymtHolidayService: ComSymtHolidayService,
    private cmmLoginService: CmmLoginService,
    private potRtmtTrngService: PotRtmtTrngService,
    private cmmFileService: CmmFileService,
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cdr: ChangeDetectorRef,
    private potRtmtReceService: PotRtmtReceService,
    public elRef: ElementRef,
  ) {
    super(elRef, router, route);
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit(): void {
    this.pageHeader.scrnId = this.scrnId;
    this.pageHeader.title = '공휴일관리';
    this.searchForm = this.formUtil.getFormGroup(this.searchVo, this.searchVo.searchValid);
  }

  ngAfterViewInit() {
    setTimeout(() => {
      this.click_Reset();
    });
  }

  public event_initGrid(flexGrid: WjFlexGrid) {
    let gridLayout = [];
    gridLayout = [
      { header: '', binding: 'chkSel', width: 40 },
      { header: '공휴일명', binding: 'holiNm', width: 40 },
      { header: '요일', binding: 'holiDay', width: '*', align: 'center', dataMap: WijmoUtil.buildDataMap('COM_0037', 'LABEL'), cssClass: 'wijmo-cell-edit' },
      { header: '공휴일종류', binding: 'holiTypeCd', width: 100, align: 'center', dataMap: WijmoUtil.buildDataMap('POT_0008', 'LABEL'), cssClass: 'wijmo-cell-edit' },
      { header: '메모', binding: 'holiCmmt', width: 100, align: 'center' },
      { header: '일자', binding: 'holiYmd', width: 100, align: 'center', format: 'n0' },
    ];

    WijmoUtil.setGridHeader(flexGrid);
  }

  public click_Reset() {
    if (this.searchVo.searchY !== "") {
    } else {
      this.searchVo = new ComSymtHoildayVo();
      this.searchVo.searchY = DateUtil.getYear();
    }
    this.click_Search();
  }

  public click_Search() {
    const validResult = this.formUtil.formValidMessage(this.searchForm, this.searchVo);
    if (validResult === 'true') {
      this.selectHolyDay(this.searchVo);
    } else {
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  public selectHolyDay(searchVo: ComSymtHoildayVo) {
    this.comSymtHolidayService.selectHolidayList(searchVo).subscribe(res => {
      this.holydayList = new wjcCore.CollectionView(ArrayUtil.fill(res.resultList, 'chkSel', false)); // 조회결과 Grid세팅
      this.oldholydayList = JSON.parse(JSON.stringify(this.holydayList));
      console.debug('res=' + res);
    });
  }

  public click_applyAll(editList: wjcCore.CollectionView) {
    console.log(editList.items);
    for (let index = 0; index < editList.items.length; index++) {
      const element = editList.items[index];
      element.searchY = this.searchVo.searchY;
      if (StringUtil.isBlank(element.holiNm) || StringUtil.isBlank(element.holiDay) || StringUtil.isBlank(element.holiTypeCd) || StringUtil.isBlank(element.holiTypeCd)) {
        const msg = this.localeService.messageformat('msg.00265', ["공휴일명, 요일, 공휴일종류, 일자"]);
        this.formUtil.modalMessage('warning', msg, 'T_WARN');
        return;
      }
    }
    if (editList.items.length == 0) {
      this.comSymtHolidayService.applyDeleteAll(this.detlVo).subscribe(res => {
        if (res.result === 'success') {
          this.formUtil.toastrMessage('info', 'msg.00116', 'T_INFO');
        }else if(res.result === 'duplicate'){
          this.formUtil.toastrMessage('warning', '중복된 일자가 존재합니다.', 'T_WARN');
        }
      });
    } else {
      ArrayUtil.fill(editList.items, 'ycgNo', this.detlVo);
      this.comSymtHolidayService.applyAll(editList.items).subscribe(res => {
        if (res.result === 'success') {
          this.formUtil.toastrMessage('info', 'msg.00116', 'T_INFO');
        }else if(res.result === 'duplicate'){
          this.formUtil.toastrMessage('warning', '중복된 일자가 존재합니다.', 'T_WARN');
        }
      });
    }
  }

  public click_insertEditRow(editList: wjcCore.CollectionView) {
    let addItem;
    addItem = new ComInsrVo();
    editList.beginUpdate();
    editList.addNew(addItem, true);
    editList.endUpdate(); // 변경된 itemList를 그리드에 반영
  }

  public click_deleteEditRow(editList: wjcCore.CollectionView) {
    editList.beginUpdate();
    for (let i = editList.items.length - 1; i >= 0; i--) {
      const item: ComInsrVo = editList.items[i];
      if (item.chkSel) editList.remove(item);
    }
    editList.endUpdate(); // 변경된 itemList를 그리드에 반영
  }

  public click_History() {
    this.formUtil.showHistory(this.detlVo);
  }

  public onCellEditEnded(flexGrid: WjFlexGrid, args: wjcGrid.CellEditEndingEventArgs) {
    const colIndex = args.col; // 현재 편집 중인 열의 인덱스
    const row = args.row;
    const grid = flexGrid;
    if (colIndex === 1) {
      const newValue = grid.getCellData(row, colIndex, true);
      const day = this.getDayNameFromCustomFormat(newValue, 'YYYY-MM-DD')
      console.log(day);
      grid.setCellData(row, 4, day);
    }
  }

  public getDayNameFromCustomFormat(dateString: string, format: string): string {
    const days = ['00', '01', '02', '03', '04', '05', '06'];

    // 날짜 문자열 파싱
    const [year, month, day] = dateString.split('-').map(Number);

    // Date 객체 생성 (month는 0부터 시작)
    const date = new Date(year, month - 1, day);

    return days[date.getDay()];
  }

}
