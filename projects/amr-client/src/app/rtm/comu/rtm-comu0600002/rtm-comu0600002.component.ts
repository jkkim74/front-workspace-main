import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, Injectable, OnInit, ViewChild } from '@angular/core';
import { FormGroup, FormArray } from '@angular/forms';
import { ActivatedRoute, ActivatedRouteSnapshot, Router, RouterStateSnapshot } from '@angular/router';
import { CmmCodeService, CmmBase, PageHeaderVo, FormUtil, CmmPagingComponent, CmmFileMultiUploadComponent, CmmLocaleService, CmmFileService, ColumnProvider, PipeUtil, DateUtil, ArrayUtil, PaginationInfoVo, ObjectUtil, StringUtil, FileVo } from 'cmm-lib';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';
import { LoginUserInfoVo } from '../../../cmm/model/login-user-info-vo';
import { CmmLoginService } from '../../../cmm/services/cmm-login.service';
import { PotMyptNtarRcogVo } from '../../../pot/mypt/cmmn/model/pot-mypt-ntar-rcog-vo';
import { PotMyptNtarScmiVo } from '../../../pot/mypt/cmmn/model/pot-mypt-ntar-scmi-vo';
import { PotMyptNtarVo } from '../../../pot/mypt/cmmn/model/pot-mypt-ntar-vo';
import { PotMyptNtarService } from '../../../pot/mypt/cmmn/service/pot-mypt-ntar.service';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';


@Injectable()
export class RtmComu0600002ResolveService{
  constructor(
    private comCodeService: CmmCodeService
  ){}

  public codeSet = 'COM_0033';
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot){
    return this.comCodeService.setCodeList(this.codeSet);
  }
}

@Component({
  selector: 'rtm-comu0600002',
  templateUrl: './rtm-comu0600002.component.html',
  styleUrls: ['./rtm-comu0600002.component.css']
})
export class RtmComu0600002Component extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;
  
  public searchVo: PotMyptNtarVo = new PotMyptNtarVo();
  public searchForm: FormGroup;
  public searchRange: Array<string>;

  public detlVo: PotMyptNtarVo = new PotMyptNtarVo();
  public detlForm: FormGroup;

  public scmiVo: PotMyptNtarScmiVo = new PotMyptNtarScmiVo();
  public scmiForm: FormGroup;
  
  public twoScmiVo: PotMyptNtarScmiVo = new PotMyptNtarScmiVo();
  public twoScmiForm: FormGroup;
  public twoScmiList: Array<PotMyptNtarScmiVo>;
  
  public gridList: wjcCore.CollectionView;

  public loginUserInfoVo: LoginUserInfoVo;
  public isRegist = false; // 등록준비상태
  public detlEdit = false; // 상세영역 수정상태
  private setBackCn = '';
  public popupRef: BsModalRef;

  @ViewChild('paging') private paging: CmmPagingComponent;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmLoginService: CmmLoginService,
    private cmmFileService: CmmFileService,
    private router: Router,
    private route: ActivatedRoute,
    private potMyptNtarService: PotMyptNtarService,
    private cdr: ChangeDetectorRef,
    public  elRef: ElementRef
  ) {
    super(elRef);
    this.loginUserInfoVo = this.cmmLoginService.loginUserInfoVo;
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.pageHeader.title = 'T_BBS';
    this.pageHeader.scrnId = this.scrnId;

    this.searchForm = this.formUtil.getFormGroup(this.searchVo, this.searchVo.searchValid);
    const formVo = new PotMyptNtarScmiVo();
    this.detlForm = this.formUtil.getMultiFormGroup(this.detlVo
      , [{field:'scmiList', validator:formVo.inputValid, formVo: formVo}]
      , this.detlVo.inputValid);
    this.scmiForm = this.formUtil.getFormGroup(this.scmiVo, this.scmiVo.inputValid);
    this.twoScmiForm = this.formUtil.getFormGroup(this.twoScmiVo, this.twoScmiVo.inputValid);
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_Reset();
    });
  }

  /**
   * 다중 폼 유효성 검사를 위한 폼 데이터 배열
   */
  get formData(): FormArray {
    const formArr: FormArray = <FormArray>this.detlForm.get('scmiList');
    return formArr;
  }

  /**
   *그리드 초기화
   */
  public event_initGrid(flexGrid: WjFlexGrid){
    const gridLayout = [
      {header: 'L_NO',          binding: 'drnum',     width: 50,  align: 'center'},
      {header: 'L_TTLE',        binding: 'ntarTtle',  width: '2*',align: 'left'},
      {header: 'L_MDPN',        binding: 'mdpnNm',    width: '*', align: 'left'  },
      {header: 'L_MAKE_DTTM',   binding: 'makeDttm',  width: 120, align: 'center'},
      {header: 'L_INQT_CNT',    binding: 'inqtCnt',   width: 80,  align: 'right' },
      {header: 'L_RCOG_CNT',    binding: 'rcogCnt',   width: 110, align: 'right' },
      {header: 'L_NTAR_DEL_YN', binding: 'ntarDelYn', width: 0,   align: 'right' }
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

      switch (c){ // Position de la colonne !==컬럼위치==!
        case 1 :
          if( p.rows[r].dataItem.ntarDelYn === 'Y' ){
            html = `<div><font color="red">` + formatValue + '</font></div>';
          }else{
            html = '<div>' + formatValue + '</div>';
          }
          break;
        default :
          html = '<div>' + formatValue + '</div>';
          break;
      }
      if (cell.innerHTML !== html) {
        cell.innerHTML = html;
      }
    }
  }

  /**
   * 조회영역 초기화
   */
  public click_Reset(){
    this.searchVo = new PotMyptNtarVo();
    this.searchVo.searchKeywordFrom = DateUtil.getToday(-30);
    this.searchVo.searchKeywordTo = DateUtil.getToday();
    this.searchRange = [this.searchVo.searchKeywordFrom, this.searchVo.searchKeywordTo];

    this.gridList = new wjcCore.CollectionView<any>([]);
    this.paging.init();
    this.detlVo = new PotMyptNtarVo();
    this.scmiVo = new PotMyptNtarScmiVo();
//    this.uploader.setDownloader([]);
    this.twoScmiList = [];

    this.isRegist = false;
    this.detlEdit = false;
  }

  /**
   * 목록 조회
   */
  public click_Search() {
    const validResult = this.formUtil.formValidMessage(this.searchForm, this.searchVo);
    if(validResult === 'true') {
      this.potMyptNtarService_selectNtarList(0);
    }else{
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * 조회 리스트
   */
  public potMyptNtarService_selectNtarList(pageIndex: number){
    this.searchVo.pageIndex = pageIndex;
    this.potMyptNtarService.selectNtarList(this.searchVo).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        this.gridList = new wjcCore.CollectionView(res.resultList);
        this.paging.pagingInfo = res.paginationInfo;
      } else {
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.gridList = new wjcCore.CollectionView<any>([]);
        this.paging.init();
      }
      this.gridList.currentPosition = -1; // 목록 select 해제
      this.detlVo = new PotMyptNtarVo(); // Detail 초기화
//      this.uploader.setDownloader([]);

      this.scmiVo = new PotMyptNtarScmiVo();
      this.twoScmiList = [];

      this.isRegist = false;
      this.detlEdit = false;
    });
  }

  /**
   * PagingInfo Change Event
   */
  public event_changedPagingInfo(pagingInfo: PaginationInfoVo){
    this.formUtil.pagingToVo(this.searchVo, pagingInfo);
    if(pagingInfo.totalRecordCount > 0){ 
      this.potMyptNtarService_selectNtarList(this.searchVo.pageIndex);
    }
  }

  /**
   * 그리드 선택
   */
  public event_selectGrid(value: any) {
    this.isRegist = false; // 등록모드 해제
    if(value.row >= 0){
      if(this.gridList.currentItem.ntarDelYn === 'Y'){ // 관리자 삭제 게시물
        this.formUtil.toastrMessage('info', 'msg.01465', 'T_INFO');
        return;
      }
      
      this.detlVo = ObjectUtil.copy(this.gridList.currentItem);
      this.router.navigate(['./d', this.detlVo.ntarSrno], { relativeTo: this.route });
    }
  }

  /**
   * 신규 버튼
   */
  public click_New() {
    this.router.navigate(['./d/_new'], { relativeTo: this.route });
  }

  /**
   * 등록일자 조회
   */
  public event_changedRange(value: Array<string>){
    this.searchVo.searchKeywordFrom = value[0];
    this.searchVo.searchKeywordTo = value[1];
  }

}
