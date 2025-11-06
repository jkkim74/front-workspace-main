import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, Injectable, OnInit, ViewChild } from '@angular/core';
import { FormGroup, FormArray } from '@angular/forms';
import { ActivatedRoute, ActivatedRouteSnapshot, Router, RouterStateSnapshot } from '@angular/router';
import { CmmCodeService, CmmBase, PageHeaderVo, FormUtil, CmmPagingComponent, CmmFileMultiUploadComponent, CmmLocaleService, CmmFileService, ColumnProvider, PipeUtil, DateUtil, ArrayUtil, PaginationInfoVo, ObjectUtil, StringUtil, FileVo, WijmoUtil, CmmModalSelectComponent, CmmWjFlexGridComponent } from 'cmm-lib';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';
import { LoginUserInfoVo } from '../../../../cmm/model/login-user-info-vo';
import { CmmLoginService } from '../../../../cmm/services/cmm-login.service';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';
import { PotMyptMkrVo } from '../model/pot-mypt-mkr-vo';
import { PotMyptNtarScmiVo } from '../../../mypt/cmmn/model/pot-mypt-ntar-scmi-vo';
import { PotMyptMkrService } from '../service/pot-mypt-mkr.service';

@Injectable()
export class MyptMkrMgrResolveService {
  constructor(
    private comCodeService?: CmmCodeService
  ) { }
  // RTM_0001 교육상태
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return Promise.all([
      this.comCodeService.setComCodeList('RTM_0001')
    ]);
  }
}

@Component({
  selector: 'mypt-mkr-mgr',
  templateUrl: './mypt-mkr-mgr.component.html',
  styleUrls: ['./mypt-mkr-mgr.component.css']
})
export class MyptMkrMgrComponent extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;

  public searchVo: PotMyptMkrVo = new PotMyptMkrVo();
  public searchForm: FormGroup;
  public searchRange: Array<string>;

  public gridList: wjcCore.CollectionView;

  public detlVo: PotMyptMkrVo = new PotMyptMkrVo();

  public loginUserInfoVo: LoginUserInfoVo;
  public isRegist = false; // 등록준비상태
  public detlEdit = false; // 상세영역 수정상태
  private setBackCn = '';
  public popupRef: BsModalRef;

  @ViewChild('flexGrid') private flexGrid: CmmWjFlexGridComponent;
  @ViewChild('paging') private paging: CmmPagingComponent;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmLoginService: CmmLoginService,
    private cmmFileService: CmmFileService,
    private router: Router,
    private route: ActivatedRoute,

    private potMyptMkrService: PotMyptMkrService,
    // private potRtmtTrngService: PotRtmtTrngService,
    private cdr: ChangeDetectorRef,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.loginUserInfoVo = this.cmmLoginService.loginUserInfoVo;
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.pageHeader.title = 'T_MKR_LIST';
    this.pageHeader.scrnId = this.scrnId;

    this.searchForm = this.formUtil.getFormGroup(this.searchVo, this.searchVo.searchValid);
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      this.click_Reset();
    });
  }


  /**
   *그리드 초기화
   */
  public event_initGrid(flexGrid: WjFlexGrid) {
    // var s = 'trnStrYmd'.concat('trnEndYmd');
    const gridLayout = [
      { header: 'L_MKR_CD', binding: 'mkrId', width: 100, align: 'center' },
      { header: 'L_MKR_NM', binding: 'mkrNm', width: '*', align: 'center' },
      { header: 'L_BUP_CEO', binding: 'reptNm', width: '*', align: 'center' },
      { header: 'L_BUP_NUM', binding: 'bizRegNo', width: '*', align: 'center' },
      { header: 'L_BUP_ESTB', binding: 'roadNoAddr', width: '1.5*', align: 'center' },
      { header: 'L_BUP_PNUM', binding: 'reptPhNo', width: '*', align: 'center' },
      { header: 'L_BUP_FNUM', binding: 'faxNo', width: '*', align: 'center' },
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
    this.potMyptMkrService_selectMgrList(0);
  }

  

  /**
 * 버튼 클릭시 수행
 */
  public click_linkButton(value: string) {
    this.toastr.success(`value : ${value}`, '[click_linkButton]');
  }


  /**
   * 조회영역 초기화
   */
  public click_Reset() {
    this.searchVo = new PotMyptMkrVo();
    this.searchVo.searchKeywordFrom = DateUtil.getToday(-30);
    this.searchVo.searchKeywordTo = DateUtil.getToday();
    this.searchRange = [this.searchVo.searchKeywordFrom, this.searchVo.searchKeywordTo];

    this.gridList = new wjcCore.CollectionView<any>([]);
    this.paging.init();

    this.isRegist = false;
    this.detlEdit = false;
  }

  /**
   * 목록 조회
   */
  public click_Search() {
    const validResult = this.formUtil.formValidMessage(this.searchForm, this.searchVo);
    if (validResult === 'true') {
      this.potMyptMkrService_selectMgrList(0);
    } else {
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * 조회 리스트
   */
  public potMyptMkrService_selectMgrList(pageIndex: number) {
    this.searchVo.pageIndex = pageIndex;
    this.potMyptMkrService.selectMkrList(this.searchVo).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        res.resultVo.reptPhNo = atob(res.resultVo.reptPhNo);
        res.resultVo.chrgrPhNo = atob(res.resultVo.chrgrPhNo);
        res.resultVo.faxNo = atob(res.resultVo.faxNo);
        this.gridList = new wjcCore.CollectionView(res.resultList);
        this.paging.pagingInfo = res.paginationInfo;
      } else {
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.gridList = new wjcCore.CollectionView<any>([]);
        this.paging.init();
      }
      this.gridList.currentPosition = -1; // 목록 select 해제
      this.detlVo = new PotMyptMkrVo(); // Detail 초기화
      //      this.uploader.setDownloader([]);

      // this.scmiVo = new PotMyptNtarScmiVo();

      this.isRegist = false;
      this.detlEdit = false;
    });
  }

  /**
   * PagingInfo Change Event
   */
  public event_changedPagingInfo(pagingInfo: PaginationInfoVo) {
    this.formUtil.pagingToVo(this.searchVo, pagingInfo);
    if (pagingInfo.totalRecordCount > 0) {
      this.potMyptMkrService_selectMgrList(this.searchVo.pageIndex);
    }
  }

   /**
   * 그리드 선택
   */
   public event_clickGrid(e: MouseEvent) {
    const ht: wjcGrid.HitTestInfo = this.flexGrid.hitTest(e);
    console.log('ht=' + ht);
    console.log('wjcGrid.CellType[ht.cellType]=' + wjcGrid.CellType[ht.cellType]);
    if (wjcGrid.CellType.ColumnHeader !== ht.cellType) {
      this.detlVo = ObjectUtil.copy(this.gridList.currentItem);
      this.router.navigate(['./d', this.detlVo.mkrId], { relativeTo: this.route });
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
  public event_changedRange(value: Array<string>) {
    this.searchVo.searchKeywordFrom = value[0];
    this.searchVo.searchKeywordTo = value[1];
  }


}
