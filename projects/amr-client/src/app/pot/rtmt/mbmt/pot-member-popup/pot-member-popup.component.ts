import { BsModalRef } from 'ngx-bootstrap/modal';
import { BsModalService } from 'ngx-bootstrap/modal';
import { Component, OnInit, ViewChild, ElementRef, OnDestroy, AfterViewInit, Injectable } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';

import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import { KeyAction } from '@grapecity/wijmo.grid';

import { CmmPagingComponent, PipeUtil, WijmoUtil } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
// import { ComCoVo } from '../../model/com-co-vo';
import { FormUtil } from 'cmm-lib';
import { ItemInf } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { PageHeaderVo } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { ComPopupService } from 'com-lib';
import { PotMbmtMemberVo } from '../model/pot-mbmt-member-vo';
import { PotMbmtMemberService } from '../service/pot-mbmt-member.service';
import { PotRtmtReceVo } from 'projects/arp-client/src/app/arp/model/pot-rtmt-rece-vo';

@Injectable()
export class PotMemberPopupResolveService {
  constructor(
    private cmmCodeService: CmmCodeService
  ) { }

  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return Promise.all([
      this.cmmCodeService.setComCodeList('COM_0027, POT_0065, COM_0082, COM_0016')
    ]);
  }
}
@Component({
  selector: 'pot-member-popup',
  templateUrl: './pot-member-popup.component.html',
  styleUrls: ['./pot-member-popup.component.css']
})
export class PotMemberPopupComponent implements OnInit, AfterViewInit, OnDestroy {
  public title = 'T_MBMT_INQT';
  public scrnId = '';
  private formUtil: FormUtil;

  /** inputParameter */
  public userId: any;
  public userNm: any;
  public tinTpCd: any;
  public coNm: any;
  public inputParam: any;
  /** outputParameter */
  public outputParam: any;

  public value: any;
  public valueNm: any;

  /** Grid List */
  public gridList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  /** VO, FROM */
  public searchForm!: FormGroup;
  public searchVo: PotMbmtMemberVo = new PotMbmtMemberVo();
  public detlVo: PotRtmtReceVo = new PotRtmtReceVo();
  // public searchVo: ComCoVo = new ComCoVo();

  /** select, checkbox */
  public tinTpCdList: Array<ItemInf> = new Array<ItemInf>();

  @ViewChild('paging') private paging!: CmmPagingComponent;


  public isUser = false;
  public isImg = false;
  public picshow = false;
  public imgSrc: any;

  constructor(
    public potMbmtMemberService: PotMbmtMemberService,
    public toastr: ToastrService,
    public localeService: CmmLocaleService,
    public modalService: BsModalService,
    public cmmCodeService: CmmCodeService,
    public comPopupService: ComPopupService,
    public bsModalRef: BsModalRef,
    public elRef: ElementRef
  ) {
    this.formUtil = new FormUtil(toastr, localeService, modalService);
    // this.cmmCodeService.setCode('COM_0027, POT_0065, COM_0082, COM_0016').subscribe(data => this.tinTpCdList = data);
  }

  ngOnInit() {
    this.scrnId = this.elRef.nativeElement.tagName.toUpperCase();
    this.searchForm = this.formUtil.getFormGroup(this.searchVo, this.searchVo.searchValid);

    this.searchVo.userId = this.userId;
    this.searchVo.userNm = this.userNm;
    this.searchVo.widrwYn = 'N';
    this.searchVo.userSttsCd = 'A';
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      this.gridList = new wjcCore.CollectionView(this.inputParam);
      setTimeout(function () {
        // let wjFlexgrid = document.getElementsByClassName("wj-cells")[0];
        // (wjFlexgrid as HTMLElement).focus();
      }, 0);
      for (let index = 0; index < this.inputParam.length; index++) {
        const element = this.inputParam[index];
        element.phone = this.phoneFormatter(element);
        element.mobile = this.mobileFormatter(element);
      }
      console.log(this.inputParam);
      // this.click_Reset(); // 검색조건 초기화
    });
  }

  ngOnDestroy() {
    if (this.bsModalRef.content) {
      this.bsModalRef.content.closePopup = this.scrnId;
    }
  }

  /**
   * grid Initialize : 그리드 초기화
   */
  public event_initGrid(flexGrid: WjFlexGrid) {
    const gridLayout = [
      { header: 'L_MEMBER_ID', binding: 'ycgNo', width: 80, align: 'center', fomat: 'd' },
      { header: 'L_USER_NM', binding: 'userNm', width: '*', align: 'center' },
      { header: 'L_USER_ID', binding: 'userId', width: '*', align: 'center' },
      { header: 'L_TLPH_NO', binding: 'phone', width: '*', align: 'center', },
      { header: 'L_MOBL_NO', binding: 'mobile', width: '*', align: 'center', },
      { header: 'L_GNDR', binding: 'gndrCd', width: 80, align: 'center', dataMap: WijmoUtil.buildDataMap('COM_0027') },
      { header: 'L_YR_BRTH', binding: 'brthYmd', width: 100, align: 'center' },
      // { header: 'L_MBSP_GD', binding: 'mbrLvlCd', width: '*', align: 'center', dataMap: WijmoUtil.buildDataMap('POT_0065') }, // TODO: 회원등급 수정 필요
      // { header: 'L_REG_DATE', binding: 'frstRgsrDttm', width: '*', align: 'center' },
      { header: 'L_ADDR', binding: 'lotNoAddr', width: '2*', align: 'left' },
      { header: 'L_MEMO', binding: 'userDesc', width: '2*', align: 'left' },
      { header: '사진', binding: 'pic', width: '0.5*', align: 'center' }

    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
    // flexGrid.itemFormatter = this.flexGrid_itemFormatter;
    // this.comPopupService_selectComUserList(0);
    const loadedPics = new Map(); // 행별 로딩 여부 캐싱

    flexGrid.itemFormatter = (panel, r, c, cell) => {
      if (panel.cellType === wjcGrid.CellType.Cell) {
        const col = panel.columns[c];
        if (col.binding === 'pic') {
          const item = panel.rows[r].dataItem;
          const ycgNo = item.ycgNo;

          // 초기화
          cell.innerHTML = '';

          // 버튼 생성 함수
          const createPictureButton = (imgPath: string | null) => {
            if (!imgPath) return; // 사진 없으면 버튼 생성 안함

            cell.innerHTML = `<button class="btn btn-info" style="width: 100%; padding: 0 0;">사진</button>`;
            const btn = cell.querySelector('button');

            btn?.addEventListener('mouseenter', () => {
              this.imgSrc = imgPath;
              this.show_picture();
            });

            btn?.addEventListener('mouseleave', () => {
              this.nshow_picture();
            });
          };

          // 캐시에 있다면 즉시 처리
          if (loadedPics.has(ycgNo)) {
            const cachedPic = loadedPics.get(ycgNo);
            createPictureButton(cachedPic);
          } else {
            // 없으면 비동기로 조회 후 캐시 & 버튼 생성
            const searchVo = new PotMbmtMemberVo();
            searchVo.ycgNo = ycgNo;

            this.potMbmtMemberService.selectMemberNospin(searchVo).subscribe(res => {
              const picPath = res.resultVo?.picFilepath ?? null;
              loadedPics.set(ycgNo, picPath);
              createPictureButton(picPath);
            });
          }
        }
      }
    };



    flexGrid.keyActionEnter = KeyAction.None;
    flexGrid.focus();

  }

  private flexGrid_itemFormatter(p: wjcGrid.GridPanel, r: number, c: number, cell: HTMLElement) {
    if (p.cellType === wjcGrid.CellType.Cell) { // regular cells
      const cellValue = p.getCellData(r, c, false);
      const binding = p.columns[c].binding;
      var formatValue = p.getCellData(r, c, true);
      const rowData = p.rows[r].dataItem;
      let html = '';

      switch (binding) {
        case 'phoneNumber':
          formatValue = rowData.phNoFst + '-' + rowData.phNoMdl + '-' + rowData.phNoLst;
          if (formatValue === '--') formatValue = '';
          break;
        case 'mobileNumber':
          formatValue = rowData.celPhFst + '-' + rowData.celPhMdl + '-' + rowData.celPhLst;
          if (formatValue === '--') formatValue = '';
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

  /**
   * Search Form Initialize : 조회영역 초기화
   */
  public click_Reset() {
    this.searchVo.userNm = '';
    this.gridList = new wjcCore.CollectionView<any>([]);
    this.searchVo.widrwYn = 'N';
    this.searchVo.userSttsCd = 'A';
    this.paging.init();
    // this.comPopupService_selectComUserList(0);
  }

  /**
   * Search Form Send : 목록 조회
   */
  public click_Search() {
    // this.comPopupService_selectComUserList(0);
  }

  private mobileFormatter(outputParam: any): string {
    var formatValue = '';

    formatValue = outputParam.celPhFst + '-' + outputParam.celPhMdl + '-' + outputParam.celPhLst;
    if (formatValue === '--') formatValue = '';
    return formatValue;
  }

  private phoneFormatter(outputParam: any): string {
    var formatValue = '';

    formatValue = outputParam.phNoFst + '-' + outputParam.phNoMdl + '-' + outputParam.phNoLst;
    if (formatValue === '--') formatValue = '';
    return formatValue;
  }

  show_picture() {
    this.picshow = true;
  }


  /**
   * Search Form Send : 목록 조회
   */
  // public comPopupService_selectComUserList(pageIndex: number) {
  //   const validResult = this.formUtil.formValidMessage(this.searchForm, this.searchVo);
  //   if (validResult === 'true') {
  //     this.comPopupService.selectComUserList(this.searchVo).subscribe(res => {
  //       if (res.resultList.length > 0) {


  //         for (let index = 0; index < res.resultList.length; index++) {
  //           const element = res.resultList[index];
  //           element.phoneNumber = element.phNoFst + '-' + element.phNoMdl + '-' + element.phNoLst;
  //           if (element.phoneNumber === '--') element.phoneNumber = '';
  //           element.mobileNumber = element.celPhFst + '-' + element.celPhMdl + '-' + element.celPhLst;
  //           if (element.mobileNumber === '--') element.mobileNumber = '';
  //           element.frstRgsrDttm = PipeUtil.timestampYYYYMMDD(element.frstRgsrDttm);
  //         }


  //         this.gridList = new wjcCore.CollectionView(res.resultList); // 조회결과 Grid세팅
  //         this.paging.pagingInfo.totalRecordCount = res.resultList.length;
  //         this.bsModalRef.content.outputParam = res.resultList[0];
  //       } else {
  //         this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
  //         this.gridList = new wjcCore.CollectionView();
  //         this.paging.init();
  //       }
  //     });
  //   } else {
  //     this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
  //   }
  // }

  /**
   * PagingInfo Change Event
   */

  /**
   * Grid Select Event
   */
  public event_selectGrid(value: any) {
    this.outputParam = this.gridList.currentItem; // 그리드 선택시 입력폼 세팅
  }

  /**
   * Grid Select Event
   */
  public click_selectGrid(event) {
    this.outputParam = this.gridList.currentItem as PotMbmtMemberVo;
    this.click_Confirm(event);
  }

  /**
   * 모달창을 닫는다.
   */
  public click_Close(event: any) {
    this.bsModalRef.hide();
  }
  nshow_picture() {
    this.picshow = false;
  }

  /**
   * Parent Component로 보낼 값을 세팅한 후 모달창을 닫는다.
   */
  public click_Confirm(event: any) {
    this.bsModalRef.content.confirm = true;
    this.bsModalRef.content.outputParam = this.outputParam;
    this.bsModalRef.hide();
  }
}
