import { Component, Injectable, OnInit, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';

import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';

import { ObjectUtil, PipeUtil } from 'cmm-lib';
import { DateUtil } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { WijmoUtil } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { PageHeaderVo } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
import { CmmShareService } from 'cmm-lib';
import { CmmPagingComponent } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';

import { LoginUserInfoVo } from '../../../../cmm/model/login-user-info-vo';
import { CmmLoginService } from '../../../../cmm/services/cmm-login.service';
import { ComMainCntVo } from '../../../../com/model/com-main-cnt-vo';
import { ComNtcMtrService } from '../../../../com/services/com-ntc-mtr.service';
import { PotEmlSmsNtceVo } from '../model/pot-eml-sms-ntce-vo';
import { PotMyntceService } from '../service/pot-myntce.service';

@Injectable()
export class PotMypt0101005ResolveService {
  constructor(
    private cmmCodeService: CmmCodeService
  ) { }
  // COM_0014: 알림수단
  // COM_0016: 여부코드
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return this.cmmCodeService.setCodeList('COM_0014, COM_0016');
  }
}

/**
 * E-mail/SMS 수신내역 조회 화면
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'pot-mypt0101005',
  templateUrl: './pot-mypt0101005.component.html',
  styleUrls: ['./pot-mypt0101005.component.css']
})
export class PotMypt0101005Component extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;

  public searchVo: PotEmlSmsNtceVo = new PotEmlSmsNtceVo();
  public searchForm: FormGroup;
  public searchRange: Array<string>;

  public detlVo: PotEmlSmsNtceVo = new PotEmlSmsNtceVo();

  public gridList: wjcCore.CollectionView;

  public loginUserInfoVo: LoginUserInfoVo;
  public mainCnt: ComMainCntVo = new ComMainCntVo();

  @ViewChild('paging') private paging: CmmPagingComponent;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmShareService: CmmShareService,
    private cmmLoginService: CmmLoginService,
    private comNtcMtrService: ComNtcMtrService,
    private potMyntceService: PotMyntceService,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.loginUserInfoVo = this.cmmLoginService.loginUserInfoVo;
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.pageHeader.title = 'T_EML_SMS_RCPN_LST';
    this.pageHeader.scrnId = this.scrnId;

    this.searchForm = this.formUtil.getFormGroup(this.searchVo, this.searchVo.searchValid);
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_Reset();

      // Navbar에서 팝업호출한 경우
      if(this.dataParameter?.callTp === 'pop'){
        this.potMyntceService_selectEmlSmsInfo(this.dataParameter.key as number);
      }
    });
  }

  /**
   * 초기화
   */
  public click_Reset(){
    this.searchVo = new PotEmlSmsNtceVo();
    this.searchVo.searchKeyword = '';
    this.searchVo.searchKeywordFrom = DateUtil.getToday(-7);
    this.searchVo.searchKeywordTo = DateUtil.getToday();
    this.searchRange = [this.searchVo.searchKeywordFrom, this.searchVo.searchKeywordTo];

    this.data_Reset();
  }

  /**
   * 데이터 초기화
   */
  public data_Reset(){
    this.gridList = new wjcCore.CollectionView<any>([]);
    this.detlVo = new PotEmlSmsNtceVo();
    this.paging.init();
  }

  /**
   * 그리드 초기화
   */
  public event_initGrid(flexGrid: WjFlexGrid){
    const gridLayout = [
      {header: 'L_NO',          binding: 'rnum',        width: 50,    align: 'center'}, // 번호
      {header: 'L_NTCE_METH',   binding: 'ntceMethCd',  width: '*',   align: 'center', dataMap: WijmoUtil.buildDataMap('COM_0014')}, // 알림수단
      {header: 'L_TTLE',        binding: 'ntceTtle',    width: '2*',  align: 'left'}, // 제목
      {header: 'L_RCPN_DT',     binding: 'ntceDttm',    width: '*',   align: 'center'}, // 수신일자
      {header: 'L_READ',        binding: 'ntceCfrmYn',  width: '*',   align: 'center', dataMap: WijmoUtil.buildDataMap('COM_0016')}, // 읽음
      {header: 'L_SNDR_NM',     binding: 'sndrNm',      width: '*',   align: 'center'}  // 발송자
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
    WijmoUtil.setTooltip(flexGrid, [2, 4]);
    flexGrid.itemFormatter = this.flexGrid_itemFormatter;
  }
  private flexGrid_itemFormatter(p: wjcGrid.GridPanel, r: number, c: number, cell: HTMLElement) {
    if(p.cellType === wjcGrid.CellType.Cell){ // regular cells
      const cellValue = p.getCellData(r, c, false);
      const binding = p.columns[c].binding;
      switch (binding){
        case 'ntceDttm' :
          cell.textContent = PipeUtil.timestamp(cellValue).substring(0, 10);
          break;
        default :
          break;
      }
    }
  }

  /**
   * 조회 버튼 click event
   */
  public click_Search(){
    const validResult = this.formUtil.formValidMessage(this.searchForm, this.searchVo);
    if(validResult === 'true'){
      this.potMyntceService_selectMyntceList(0);
    }else{
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * E-mail/SMS 수신목록 조회
   */
  public potMyntceService_selectMyntceList(pageIndex: number){
    this.searchVo.pageIndex = pageIndex;
    this.searchVo.userId = this.loginUserInfoVo.userId;
    this.potMyntceService.selectMyntceList(this.searchVo).subscribe(res => {
      if(res.resultList.length > 0){
        this.gridList = new wjcCore.CollectionView(res.resultList);
        this.paging.pagingInfo = res.paginationInfo;
      }else{
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.gridList = new wjcCore.CollectionView<any>([]);
        this.paging.init();
      }
      this.gridList.currentPosition = -1;
      this.detlVo = new PotEmlSmsNtceVo();
    });
  }

  /**
   * PagingInfo Change Event
   */
  public event_changedPagingInfo(pagingInfo: PaginationInfoVo){
    this.formUtil.pagingToVo(this.searchVo, pagingInfo);
    if(pagingInfo.totalRecordCount > 0){
      this.potMyntceService_selectMyntceList(this.searchVo.pageIndex);
    }
  }

  /**
   * Grid Select Event
   */
  public event_selectGrid(value: any){
    if(value.row >= 0){
      this.detlVo = ObjectUtil.copy(this.gridList.currentItem);

      // 알림확인 update
      if(this.detlVo.ntceSrno && this.detlVo.ntceCfrmYn === 'N'){
        this.potMyntceService_updateEmlSmsRcpnCfrmYn(this.detlVo);
      }
    }
  }

  /**
   * 알림 상세 조회 시 해당 알림 확인여부 update
   */
  public potMyntceService_updateEmlSmsRcpnCfrmYn(vo: PotEmlSmsNtceVo){
    this.potMyntceService.updateEmlSmsRcpnCfrmYn(vo).subscribe(res => {
      this.mainCntCall();

      this.potMyntceService_selectMyntceList(this.searchVo.pageIndex); // !==목록 재조회==!
    });
  }

  /**
   * History icon 클릭 시 이력정보 표시
   */
  public click_History(){
    this.formUtil.showHistory(this.detlVo);
  }

  /**
   * main count interval
   */
  public mainCntCall(){
    const mainCntVo: ComMainCntVo = new ComMainCntVo();
    mainCntVo.searchKeywordFrom = DateUtil.getToday();
    this.comNtcMtrService.selectMainCnt(mainCntVo).subscribe((res2)=>{
      const resultVo = res2.resultVo as ComMainCntVo;
      this.mainCnt = resultVo;
      this.cmmShareService.mainCntSubj.next(resultVo);
    });
  }

  /**
   * SearchRange Change Event : 범위달력 처리 이벤트
   */
  public event_changedRange(value: Array<string>){
    this.searchVo.searchKeywordFrom = value[0];
    this.searchVo.searchKeywordTo = value[1];
  }

  /**
   * 팝업호출시 단건 조회
   */
   private potMyntceService_selectEmlSmsInfo(ntceSrno: number){
    this.searchVo.userId = this.loginUserInfoVo.userId;
    this.searchVo.ntceSrno = ntceSrno;
    this.potMyntceService.selectEmlSmsInfo(this.searchVo).subscribe(res => {
      if(ObjectUtil.isNotEmpty(res.resultVo?.ntceSrno)){
        this.detlVo = res.resultVo;
      }
      // !==알림확인 update==!
      if(this.detlVo.ntceSrno && this.detlVo.ntceCfrmYn === 'N'){
        this.potMyntceService.updateEmlSmsRcpnCfrmYn(this.detlVo).subscribe(res2 => {
          setTimeout(() => {
            this.mainCntCall();
          }, 100);
        });
      }
    });
  }  
}
