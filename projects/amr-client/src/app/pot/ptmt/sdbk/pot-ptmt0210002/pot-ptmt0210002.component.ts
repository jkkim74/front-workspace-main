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
import { FileVo } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
import { CmmFileService } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { CmmFileSingleUploadComponent } from 'cmm-lib';
import { CmmPagingComponent } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';

import { PotPtmtManlVo } from '../model/pot-ptmt-manl-vo';
import { PotPtmtManlService } from '../service/pot-ptmt-manl.service';

@Injectable()
export class PotPtmt0210002ResolveService {
  constructor(
    private cmmCodeService: CmmCodeService
  ) { }
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return this.cmmCodeService.setCodeList('COM_0016,COM_0032,COM_0033,COM_0022,COM_0057');
  }
}

/**
 * 번역의뢰
 * !==매뉴얼관리 게시판입니다.==!
 *
 * Lee HyoEun
 */
@Component({
  selector: 'pot-ptmt0210002',
  templateUrl: './pot-ptmt0210002.component.html',
  styleUrls: ['./pot-ptmt0210002.component.css']
})
export class PotPtmt0210002Component extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;

  public searchVo: PotPtmtManlVo = new PotPtmtManlVo();
  public searchForm: FormGroup;

  public detlVo: PotPtmtManlVo = new PotPtmtManlVo();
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
    private potPtmtManlService: PotPtmtManlService,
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
      {header: 'L_SCRN_ID',     binding: 'scrnId',    width: '*', align: 'center'}, // 화면ID
      {header: 'L_APP_CLSF_CD', binding: 'appClsfCd', width: '*', align: 'center', dataMap: WijmoUtil.buildDataMap('COM_0033')}, // 응용분류코드
      {header: 'L_BSOP_CLSF_CD',binding: 'bsopClsfCd',width: '*', align: 'center', dataMap: WijmoUtil.buildDataMap('COM_0022')}, // 업무분류코드
      {header: 'L_SCRN_NM',     binding: 'scrnNm',    width: '3*',align: 'left'}, // 화면명
      {header: 'L_USE_YN',      binding: 'useYn',     width: '*', align: 'center', dataMap: WijmoUtil.buildDataMap('COM_0016')} // 사용여부
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
  }

  /**
   * Search Form Initialize : 조회영역 초기화
   */
  public click_Reset() {
    this.searchVo = new PotPtmtManlVo();
    
    this.gridList = new wjcCore.CollectionView<any>([]);
    this.paging.init();
    this.detlVo = new PotPtmtManlVo();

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
   * !==매뉴얼관리 조회 목록==!
   */
  public potPtmtCmmnManlService_selectManlList(pageIndex: number) {
    this.searchVo.pageIndex = pageIndex;
    this.potPtmtManlService.selectManlList(this.searchVo).subscribe(res => {
      if(ArrayUtil.isNotEmpty(res.resultList)) {
        this.gridList = new wjcCore.CollectionView(res.resultList);
        this.paging.pagingInfo = res.paginationInfo;
      } else {
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.gridList = new wjcCore.CollectionView<any>([]);
        this.paging.init();
      }
      this.gridList.currentPosition = -1;
      this.detlVo = new PotPtmtManlVo();
      this.detlEdit = false;
      this.initLangList();
    });
  }

  /**
   * PagingInfo Change Event
   */
  public event_changedPagingInfo(pagingInfo: PaginationInfoVo) {
    this.formUtil.pagingToVo(this.searchVo, pagingInfo);
    if(pagingInfo.totalRecordCount > 0) { 
      this.potPtmtCmmnManlService_selectManlList(this.searchVo.pageIndex);
    }
  }

  /**
   * Grid Select Event
   */
  public event_selectGrid(value:any) {
    if(value.row >= 0) {
      this.detlVo = ObjectUtil.copy(this.gridList.currentItem);
      this.selectDetail();
    }
  }

  /**
   * !==상세 내용 조회==!
   */
  private selectDetail() {
    this.potPtmtManlService.selectManl(this.detlVo).subscribe(res => {
      this.detlEdit = true;
      this.detlVo = res.resultVo;
      setTimeout(() => {
        this.detlVo.fileList.map(m => {
          this.selectFileInfo(m.manlFileId, this.uploader.filter(f => f.title === m.langCd)[0]);
          return m;
        });
      });
    });
  }

  /**
   * Modifier !==수정==!
   */
  public click_Update() {
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if(validResult === 'true') {
      // 언어별 파일 세팅 start
      this.detlVo.fileList = new Array();
      for(let i=0; i<this.uploader.length; i++) {
        const target = this.uploader.get(i);
        for(let j=0; j<target.uploadedFilesObj.length; j++) {
          const fileInfo = {
            atchFileId : target.uploadedFilesObj[j]?.atchFileId, // 공통첨부 파일
            tempAtchFileId : target.uploadedFilesObj[j]?.tempAtchFileId, // 공통첨부 파일
            atchFileSrno : target.uploadedFilesObj[j]?.atchFileSrno, // 공통첨부 파일
            flag: target.uploadedFilesObj[j]?.flag, // 공통첨부 파일
            langCd: target.title, // 업무컬럼
            scrnId: this.detlVo.scrnId // 업무컬럼
          };
          this.detlVo.fileList.push(fileInfo);
        }
      }
      // 언어별 파일 세팅 end
      this.potPtmtManlService.updateManl(this.detlVo).subscribe(res => {
        this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
        this.potPtmtCmmnManlService_selectManlList(this.searchVo.pageIndex);
      });
    } else { // 이상이 있는 경우
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  public click_Delete() {
    this.formUtil.confirmMessage((confirmResult: any) => { 
      if(confirmResult) { 
        let validResult = false;
        if(this.detlVo.scrnId) {
          validResult = true;
        }
        if(validResult) {
          this.potPtmtManlService.deleteManl(this.detlVo).subscribe(res => {
            this.formUtil.modalMessage('info', 'msg.00086', 'T_INFO');
            this.potPtmtCmmnManlService_selectManlList(0); // 첫번째 페이지 조회
          });
        }else{ // 이상이 있는 경우
          this.formUtil.modalMessage('warning', 'msg.00087', 'T_WARN');
        }
      }
    }, 'msg.00004', 'L_CFRM');
  }

  /**
   * History icon 클릭시 이력정보 표시
   */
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
