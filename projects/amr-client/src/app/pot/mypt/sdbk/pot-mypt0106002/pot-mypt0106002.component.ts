import { Component, Injectable, OnInit, ViewChild, ElementRef, AfterViewInit, ViewChildren, QueryList } from '@angular/core';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';

import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import * as wjcCore from '@grapecity/wijmo';

import { ObjectUtil } from 'cmm-lib';
import { ArrayUtil } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { WijmoUtil } from 'cmm-lib';
import { PageHeaderVo } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
import { CmmFileService } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { CmmFileSingleUploadComponent } from 'cmm-lib';
import { CmmPagingComponent } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { PotMyptManlVo } from '../model/pot-mypt-manl-vo';
import { PotMyptManlService } from '../service/pot-mypt-manl.service';


@Injectable()
export class PotMypt0106002ResolveService {
  constructor(
    private cmmCodeService: CmmCodeService
  ) { }
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return this.cmmCodeService.setCodeList('COM_0033,COM_0022,COM_0057');
  }
}

@Component({
  selector: 'pot-mypt0106002',
  templateUrl: './pot-mypt0106002.component.html',
  styleUrls: ['./pot-mypt0106002.component.css']
})
export class PotMypt0106002Component extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;

  public searchVo: PotMyptManlVo = new PotMyptManlVo();
  public searchForm: FormGroup;

  public detlVo: PotMyptManlVo = new PotMyptManlVo();
  public detlForm: FormGroup;

  public gridList: wjcCore.CollectionView;

  public detlEdit = false; // 상세영역 수정상태

  @ViewChild('paging')
  private paging: CmmPagingComponent;

  @ViewChildren('fileUploader')
  uploader: QueryList<CmmFileSingleUploadComponent>;

  public fileTypes: Array<string> = ['pdf'];

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmCodeService: CmmCodeService,
    private cmmFileService: CmmFileService,
    private potMyptManlService: PotMyptManlService,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.pageHeader.title = 'T_MANL_MGMT';
    this.pageHeader.scrnId = this.scrnId;

    // 폼 초기화
    this.searchForm = this.formUtil.getFormGroup(this.searchVo, this.searchVo.searchValid);
    this.detlForm = this.formUtil.getFormGroup(this.detlVo, this.detlVo.inputValid);
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_Reset(); // 검색조건 초기화
    });
  }

  /**
   * grid Initialize : 그리드 초기화
   */
  public event_initGrid(flexGrid: WjFlexGrid) {
    const gridLayout = [
      {header: 'L_SCRN_ID',     binding: 'scrnId',     width: '*',  align: 'center'}, // 화면ID
      {header: 'L_APP_CLSF_CD', binding: 'appClsfCd',  width: '*',  align: 'center', dataMap: WijmoUtil.buildDataMap('COM_0033')}, // 응용분류코드
      {header: 'L_BSOP_CLSF_CD',binding: 'bsopClsfCd', width: '*',  align: 'center', dataMap: WijmoUtil.buildDataMap('COM_0022')}, // 업무분류코드
      {header: 'L_SCRN_NM',     binding: 'scrnNm',     width: '3*', align: 'left'} // 화면명
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
  }

  /**
   * Search Form Initialize : 조회영역 초기화
   */
  public click_Reset() {
    this.searchVo = new PotMyptManlVo();
    
    this.gridList = new wjcCore.CollectionView<any>([]);
    this.paging.init();
    this.detlVo = new PotMyptManlVo();

    this.detlEdit = false;
    this.initLangList();
  }

  public initLangList() {
    this.cmmCodeService.codeList.get('COM_0057').map(
      (m: any) => {
        m.langCd = m.item;
        this.detlVo.langList.push(m)
        return m;
      }); // 언어목록
    this.uploader.map(m => m.setDownloader([]));
  }

  /**
   * Search Form Send : 목록 조회
   */
  public click_Search() {
    const validResult = this.formUtil.formValidMessage(this.searchForm, this.searchVo);
    if(validResult === 'true') { 
      this.potPtmtCmmnManlService_selectManlList(0);
    } else {
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * !==매뉴얼 목록 조회==!
   */
  public potPtmtCmmnManlService_selectManlList(pageIndex: number) {
    this.searchVo.pageIndex = pageIndex;
    this.potMyptManlService.selectManlList(this.searchVo).subscribe(res => {
      if(ArrayUtil.isNotEmpty(res.resultList)) {
        this.gridList = new wjcCore.CollectionView(res.resultList);
        this.paging.pagingInfo = res.paginationInfo;
      } else {
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.gridList = new wjcCore.CollectionView<any>([]);
        this.paging.init();
      }
      this.gridList.currentPosition = -1;
      this.detlVo = new PotMyptManlVo();
      this.detlEdit = false;
      this.initLangList();
    });
  }

  public event_changedPagingInfo(pagingInfo: PaginationInfoVo) {
    this.formUtil.pagingToVo(this.searchVo, pagingInfo);
    if(pagingInfo.totalRecordCount > 0) { 
      this.potPtmtCmmnManlService_selectManlList(this.searchVo.pageIndex);
    }
  }

  public event_selectGrid(value: any) {
    if(value.row >= 0) {
      this.detlVo = ObjectUtil.copy(this.gridList.currentItem);
      setTimeout(() => {
        this.detlVo.fileList.map(m => {
          this.selectFileInfo(m.manlFileId, this.uploader.filter(f => f.title === m.langCd)[0]);
          return m;
        });
      });
    }
  }

  public click_History() {
    this.formUtil.showHistory(this.detlVo);
  }

  /**
   * 첨부파일 조회
   */
  private selectFileInfo(atchFileId: string, uploader: CmmFileSingleUploadComponent) {
    if(atchFileId) {
      this.cmmFileService.selectFilesEx(atchFileId).subscribe(res => {
        uploader.setDownloader(res.result);
      });
    } else {
      uploader.setDownloader([]);
    }
  }

}
