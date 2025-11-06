import { Component, OnInit, ViewChild, Injectable, ElementRef, AfterViewInit } from '@angular/core';
import { ActivatedRoute, ActivatedRouteSnapshot, Router, RouterStateSnapshot } from '@angular/router';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { BsModalService } from 'ngx-bootstrap/modal';

import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';

import { ObjectUtil, PipeUtil } from 'cmm-lib';
import { ArrayUtil } from 'cmm-lib';
import { DateUtil } from 'cmm-lib';
import { StringUtil } from 'cmm-lib';
import { WijmoUtil } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';
import { PageHeaderVo } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { ItemInf } from 'cmm-lib';
import { FileVo } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
import { CmmFileService } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { CmmFileMultiUploadComponent } from 'cmm-lib';
import { ComIttOrgnMltPopupComponent } from 'com-lib';
import { CmmModalMultiComponent } from 'cmm-lib';
import { CmmPagingComponent } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { PlatformLocation } from '@angular/common';

import { LoginUserInfoVo } from '../../../../cmm/model/login-user-info-vo';
import { CmmLoginService } from '../../../../cmm/services/cmm-login.service';
import { PotRtmtNtcMgrService } from '../service/pot-rtmt-ntcmgr.service';
import { PotRtmtNtcMgrVo } from '../model/pot-rtmt-ntcmgr-vo';
import { OgaAprvPrcsVo } from '../../../../com/model/oga-aprv-prcs-vo';
import { OgaAprvRqstPopupComponent } from '../../../../com/popup/oga-aprv-rqst-popup/oga-aprv-rqst-popup.component'; 

@Injectable()
export class RtmtNtcMgrResolveService {
  constructor(
    private comCodeService: CmmCodeService
  ){}

  public codeSet = 'POT_0004, POT_0052, COM_0016, COM_0033, COM_9309';
  // COM_9309: 공지사항 처리상태코드
  // D01(접수), I01(결재요청), J02(반려/재검토), J03(기각), N03(완료)
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot){
    return this.comCodeService.setCodeList(this.codeSet);
  }
}

/**
 - 최적화 전 소스는 pot-ptmt0209001 쪽 소스임.
 */
@Component({
  selector: 'rtmt-ntc-mgr',
  templateUrl: './rtmt-ntc-mgr.component.html',
  styleUrls: ['./rtmt-ntc-mgr.component.css']
})
export class RtmtNtcMgrComponent extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;
  
  public searchVo: PotRtmtNtcMgrVo = new PotRtmtNtcMgrVo();
  public searchVoBefore: PotRtmtNtcMgrVo = new PotRtmtNtcMgrVo();
  public searchForm: FormGroup;
  public searchRange: Array<string>;

  public detlVo: PotRtmtNtcMgrVo = new PotRtmtNtcMgrVo();
  public detlForm: FormGroup;

  public gridList: wjcCore.CollectionView;

  public loginUserInfoVo: LoginUserInfoVo;

  /** 팝업 레퍼런스(팝업창) */
  public popupRef: BsModalRef;
  public tabState = 0;
  public isBack = true;
  public isScroll = true;
  public snum = 0;

  @ViewChild('paging') private paging: CmmPagingComponent;
  @ViewChild('indivPaging') private indivPaging: CmmPagingComponent;
  @ViewChild('fileUploader') uploader: CmmFileMultiUploadComponent;
  @ViewChild('flexGrid') private flexGrid: WjFlexGrid;
  @ViewChild('indivGrid') private indivGrid: WjFlexGrid;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmLoginService: CmmLoginService,
    private cmmCodeService: CmmCodeService,
    private cmmFileService: CmmFileService,
    private PlatformLocation: PlatformLocation,
    private potPtmtNtcMtrService: PotRtmtNtcMgrService,
    private router: Router,
    private route: ActivatedRoute,
    public  elRef: ElementRef
  ) {
    super(elRef);
    this.loginUserInfoVo = this.cmmLoginService.loginUserInfoVo;
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.pageHeader.title = 'T_NTC_MGMT';
    this.pageHeader.scrnId = this.scrnId;

    this.searchForm = this.formUtil.getFormGroup(this.searchVo, this.searchVo.searchValid);
    this.detlForm = this.formUtil.getFormGroup(this.detlVo, this.detlVo.inputValid);
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_Reset();
    });
  }

  /**
   * 응용분류코드 설정
   */
  public event_changeNtcPtCd(){
    this.detlVo.inputTrgtAppClsfCdVal = [];
    this.detlVo.orgnMgmtCd = '';
  }

  /**
   * grid Initialize : 그리드 초기화
   */
  public event_initGrid(flexGrid: WjFlexGrid){
    const gridLayout = [
      {header: 'L_NO',           binding: 'rnum',         width: 60,    align: 'center'},
      {header: 'L_TTLE',         binding: 'ntcTtle',       width: '2*',  align: 'left'  },
      {header: 'L_MDPN',         binding: 'mdpnId',        width: '*',   align: 'left'  },
      {header: 'L_MAKE_DTTM',    binding: 'makeDttmdpnIdm',      width: 120,   align: 'center'},
      {header: 'L_INQT_CNT',     binding: 'inqtCnt',       width: 80,    align: 'right'}
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
   flexGrid.itemFormatter = this.flexGrid_itemFormatter;
  }

  private flexGrid_itemFormatter(p: wjcGrid.GridPanel, r: number, c: number, cell: HTMLElement) {
    if(p.cellType === wjcGrid.CellType.Cell){ // regular cells
      const cellValue = p.getCellData(r, c, false);
      const binding = p.columns[c].binding;
      var formatValue = p.getCellData(r, c, true);
      let html = '';

      switch (binding){
        case 'makeDttm' :
          formatValue = PipeUtil.timestamp(cellValue);
          break;
        default :
          break;
      }

      html = '<div>' + formatValue + '</div>';

      if (cell.innerHTML !== html) {
        cell.innerHTML = html;
      }
    }
  }

  /**
   * 조회영역 초기화
   */
  public click_Reset() {
    if (this.isBack && StringUtil.isNotEmpty(this.PlatformLocation.getState()["searchVo"])) {
      const rawSearchVo = this.PlatformLocation.getState()["searchVo"];

      try {
        if (typeof rawSearchVo === 'string') {
          this.searchVo = JSON.parse(rawSearchVo);
        } else if (typeof rawSearchVo === 'object' && rawSearchVo !== null) {
          this.searchVo = rawSearchVo;
        } else {
          this.searchVo = new PotRtmtNtcMgrVo; // 혹시나 이상한 값이 들어올 경우 기본값 처리
        }
      } catch (err) {
        console.error('searchVo 파싱 오류:', err);
        this.searchVo = new PotRtmtNtcMgrVo; // 파싱 실패 시 기본값 처리
      }
      this.searchRange = [this.searchVo.searchKeywordFrom, this.searchVo.searchKeywordTo];
      this.isBack = false;
    } else {
      this.searchVo = new PotRtmtNtcMgrVo();
      this.searchRange = [this.searchVo.makeDttmFrom, this.searchVo.makeDttmTo];
    }
    this.gridList = new wjcCore.CollectionView<any>([]);
    this.paging.init();
    this.click_Search();
  }

  /**
   * 목록 조회
   */
  public click_Search(){
    const validResult = this.formUtil.formValidMessage(this.searchForm, this.searchVo);
    if(validResult === 'true'){ // Form Validation
      this.potPtmtNtcMtrService_selectNtcmtrList(0);
    }else{
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * PagingInfo Change Event
   */
  public event_changedPagingInfo(pagingInfo: PaginationInfoVo){
    this.formUtil.pagingToVo(this.searchVo, pagingInfo); // 페이지정보 SearchVo에 세팅
    if(pagingInfo.totalRecordCount > 0){ 
      this.potPtmtNtcMtrService_selectNtcmtrList(this.searchVo.pageIndex); // 목록 재조회
    }
  }



  /**
   * 전체 공지 조회 목록
   */
  public potPtmtNtcMtrService_selectNtcmtrList(pageIndex: number){
    this.searchVo.pageIndex = pageIndex;
    this.searchVo.indivYn = 'N';
    this.searchVoBefore = JSON.parse(JSON.stringify(this.searchVo));
    this.potPtmtNtcMtrService.selectNtcmtrList(this.searchVo).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        for (let index = 0; index < res.resultList.length; index++) {
          const element = res.resultList[index];
          element.rnum = index + 1;
        }

        this.gridList = new wjcCore.CollectionView(res.resultList);
        this.paging.pagingInfo.totalRecordCount = res.resultList.length;

        if (this.isScroll && StringUtil.isNotEmpty(this.PlatformLocation.getState()["rnum"])) {
          console.log(this.PlatformLocation.getState()["rnum"]);
          setTimeout(() => {
            try {
              for (let index = 0; index < res.resultList.length; index++) {
                const element = res.resultList[index];
                if (element.rnum == this.PlatformLocation.getState()["rnum"]) {
                  this.gridList.moveCurrentToPosition(index);
                }
              }
            } catch (error) {

            }
          }, 50);
          this.isScroll = false;
        }
      }else{
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.gridList = new wjcCore.CollectionView<any>([]);
        this.paging.init();
      }
      this.gridList.currentPosition = -1;
      this.detlVo   = new PotRtmtNtcMgrVo();
    });
  }


  /**
 * 그리드 선택
 */
  public event_clickGrid(e: MouseEvent) {
    const ht: wjcGrid.HitTestInfo = this.flexGrid.hitTest(e);
    if (wjcGrid.CellType.Cell === ht.cellType) {
      try {
        this.detlVo = ObjectUtil.copy(this.gridList.currentItem);
        let rnum = this.gridList.items[this.gridList._idx].rnum;
        const ntcMtrSrnoList = this.gridList.items.map(item => item.ntcMtrSrno);
        this.PlatformLocation.replaceState({ searchVo: JSON.stringify(this.searchVoBefore), rnum: rnum }, null, null);
        this.router.navigate(['../rtmt-ntc-mgr-d/d', this.detlVo.ntcMtrSrno], { relativeTo: this.route ,state: { ntcMtrSrnoList : ntcMtrSrnoList, searchVo: this.searchVoBefore} });
      } catch (error) {
        
      }
    }
  }

  // public event_selectGrid(value: any) {
  //   if (value.row >= 0) {
  //     this.detlVo = ObjectUtil.copy(this.gridList.currentItem);
  //     this.PlatformLocation.replaceState({ searchVo: JSON.stringify(this.searchVoBefore), rnum: ht.row }, null, null);
  //     this.router.navigate(['../rtmt-ntc-mgr-d/d', this.detlVo.ntcMtrSrno], { relativeTo: this.route });
  //   }
  // }
  /**
   * 신규 버튼
   */
  public click_New() {
    this.PlatformLocation.replaceState({ searchVo: JSON.stringify(this.searchVoBefore) }, null, null);
    this.router.navigate(['../rtmt-ntc-mgr-d/d/_new'], { relativeTo: this.route });
  }

  /**
   * 등록일자 조회
   */
  public event_changedRange(value){
    this.searchVo.makeDttmFrom = value[0];
    this.searchVo.makeDttmTo = value[1];
  }
}
