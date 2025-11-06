import { Component, OnInit, AfterViewInit, OnDestroy, ViewChild, ElementRef, ChangeDetectorRef } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';

import * as wjcCore from '@grapecity/wijmo';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';

import { ItemInf } from 'cmm-lib';
import { FileVo } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { StringUtil } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';
import { WijmoUtil } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { LocaleConstants } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
import { CmmFileService } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { CmmPagingComponent } from 'cmm-lib';
import { CmmFileMultiUploadComponent } from 'cmm-lib';
import { ComImpvOpinVo } from '../../model/com-impv-opin-vo';
import { ComImpvOpinAnswVo } from '../../model/com-impv-opin-answ-vo.';
import { ComImpvOpinService } from '../../services/com-impv-opin.service';

@Component({
  selector: 'com-impv-opin-qpopup',
  templateUrl: './com-impv-opin-qpopup.component.html',
  styleUrls: ['./com-impv-opin-qpopup.component.css']
})
export class ComImpvOpinQpopupComponent extends CmmBase implements OnInit, AfterViewInit, OnDestroy {

  public title = 'T_IMPV_OPIN';
  public bodyState = 'down';
  private formUtil: FormUtil;

  public gridList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public searchForm!: FormGroup;
  public searchVo: ComImpvOpinVo = new ComImpvOpinVo();
  public impvOpinForm!: FormGroup;
  public impvOpinVo: ComImpvOpinVo = new ComImpvOpinVo();

  public impvOpinAnswVo: ComImpvOpinAnswVo = new ComImpvOpinAnswVo();
  public answList: ComImpvOpinAnswVo[] = [];
  public answCn = '';
  public appClsfCd = '';

  // public codePot0004: Array<ItemInf> = new Array<ItemInf>();
  // public codePot0005: Array<ItemInf> = new Array<ItemInf>();
  // public codeCom0033: Array<ItemInf> = new Array<ItemInf>();

  /** Regist State */
  public isRegist = false;
  public answState = 'regist';
  public curAnsw = 0;

  @ViewChild('flexGrid') private flexGrid!: WjFlexGrid;
  @ViewChild('paging') private paging!: CmmPagingComponent;
  @ViewChild('fileUploader') uploader!: CmmFileMultiUploadComponent;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmCodeService: CmmCodeService,
    private cmmFileService: CmmFileService,
    private comImpvOpinService: ComImpvOpinService,
    private bsModalRef: BsModalRef,
    private cdr: ChangeDetectorRef,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  /**
   * Screen Initialize
   */
  ngOnInit() {
    this.scrnId = this.dataParameter.scrnId;
    this.searchForm = this.formUtil.getFormGroup(this.searchVo);
    this.impvOpinForm = this.formUtil.getFormGroup(this.impvOpinVo);

    // this.cmmCodeService.setCode('POT_0004').subscribe(data => this.codePot0004 = data);
    // this.cmmCodeService.setCode('POT_0005').subscribe(data => this.codePot0005 = data);
    // this.cmmCodeService.setCode('COM_0033').subscribe(data => this.codeCom0033 = data);

    const baseDir: string = LocaleConstants.contextRoot;
    this.appClsfCd = baseDir.substring(1).toUpperCase(); // IPT, EPT, ECG
  }

  async ngAfterViewInit() {
    await this.cmmCodeService.setCodeList('POT_0004, POT_0005, COM_0033');
    this.event_initGrid(this.flexGrid);
    setTimeout(()=>{
      this.click_Reset();  
      this.click_Search();
    });
  }

  override ngOnDestroy(){
    if(this.bsModalRef.content){
      this.bsModalRef.content.closePopup = this.scrnId;
    }
  }

  /**
   * grid Initialize
   */
  public event_initGrid(flexGrid: WjFlexGrid){
    const gridLayout = [
      {header: 'L_NO',        binding: 'impvOpinSrno',  width: 60,    minWidth: 30,   align: 'center'},
      {header: 'L_TTLE',      binding: 'impvOpinTtle',  width: '3*',  minWidth: 100,  align: 'left'  },
      {header: 'L_MDPN',      binding: 'mdpnId',        width: '*',   minWidth: 100,  align: 'left'  },
      {header: 'L_MAKE_DTTM', binding: 'makeDttm',      width: '*',   minWidth: 100,  align: 'center'},
      {header: 'L_PRCS_STTS', binding: 'prcsSttsCd',    width: '*',   minWidth: 80,   align: 'center', dataMap: WijmoUtil.buildDataMap('POT_0005')}
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
  }

  /**
   * Search Form Initialize
   */
  public click_Reset(){
    this.searchVo.appClsfCd = this.appClsfCd;
    this.searchVo.impvOpinTpCd = '05';
    this.searchVo.searchKeyword = this.scrnId;

    this.gridList = new wjcCore.CollectionView<any>([]);
    this.paging.pageSize = 5;
    this.paging.init();
    this.formUtil.pagingToVo(this.searchVo, this.paging.pagingInfo);

    this.impvOpinVo = new ComImpvOpinVo(); // 상세영역 지우기
  }

  /**
   * Search Button Click event
   */
  public click_Search(){
    this.formUtil.pagingToVo(this.searchVo, this.paging.pagingInfo); // 페이지정보 SearchVo에 세팅
    this.comImpvOpinService_selectListImpvOpin(0);
  }

  /**
   * Search Form Send
   */
   public comImpvOpinService_selectListImpvOpin(pageIndex: number){
    this.searchVo.pageIndex = pageIndex;

    this.comImpvOpinService.selectListImpvOpin(this.searchVo).subscribe(res => {
      if(res.resultList.length > 0){
        this.gridList = new wjcCore.CollectionView(res.resultList); // 조회결과 Grid세팅
        this.paging.pagingInfo = res.paginationInfo; // 페이징정보 세팅
        this.impvOpinVo = this.gridList.currentItem;
        this.selectFileInfo();
        this.comImpvOpinService_selectListImpvOpinAnsw(this.impvOpinVo); // 답글목록 재조회
      }else{
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.gridList = new wjcCore.CollectionView<any>([]);
        this.paging.pageSize = 5;
        this.paging.init();
        setTimeout(()=>{
          this.click_New();
        });
      }
    });
  }

  /**
   * PagingInfo Change Event
   */
  public event_changedPagingInfo(pagingInfo: PaginationInfoVo){
    this.formUtil.pagingToVo(this.searchVo, pagingInfo);
    if(pagingInfo.totalRecordCount > 0){
      this.comImpvOpinService_selectListImpvOpin(this.searchVo.pageIndex);
    }
  }

  /**
   * Grid Select Event
   */
  public event_selectGrid(value:any){
    this.isRegist = false; // 등록모드 해제
    if(value.row >= 0){
      this.impvOpinVo = this.gridList.currentItem; // 그리드 선택시 입력폼 세팅
      this.selectFileInfo();
      this.comImpvOpinService_selectListImpvOpinAnsw(this.impvOpinVo); // 답글목록 재조회
    }
  }

  /**
   * 첨부파일 조회
   */
  private selectFileInfo(){
    const fileList: Array<FileVo> = [];
    if ( StringUtil.isNotBlank(this.impvOpinVo.atchFileId)){
      this.cmmFileService.selectFiles(this.impvOpinVo.atchFileId).subscribe(res => {
        const resItems = res.result;
        for (const item of resItems) {
          const fileVo = <FileVo>item;
          fileList.push(fileVo);
        }
        this.uploader.setDownloader(fileList);
      });
    }else {
      this.uploader.setDownloader(fileList);
    }
  }

  /**
   * New registration : 새글 등록
   */
  public click_New(){
    this.impvOpinVo = new ComImpvOpinVo(); // 입력폼 초기화
    this.isRegist = true; // 버튼활성화여부 처리
    this.impvOpinVo.appClsfCd = this.appClsfCd;
    this.impvOpinVo.impvOpinTpCd = '05'; // SYSTEM
    this.impvOpinVo.impvOpinTtle = this.scrnId + ':';
    this.impvOpinVo.prcsSttsCd = '001'; // 접수
    this.uploader.setDownloader([]);
  }

  /**
   * Opinion Regist
   */
  public click_Regist(){
    if(ValidUtil.getByteLength(this.impvOpinVo.impvOpinCn) > 4000){
      const errMsg = this.localeService.messageformat('msg.00022', '4000 byte'); // 해당 항목은 최대길이가 [{0}] 입니다.
      this.formUtil.toastrMessage('warning', errMsg, 'T_CFRM_RSLT');
      return;
    }
    if(this.impvOpinVo.impvOpinTtle.indexOf(this.scrnId) !== 0){
      const errMsg = 'The title must start with the screen ID.';
      this.formUtil.toastrMessage('warning', errMsg, 'T_CFRM_RSLT');
      return;
    }
    const validResult = this.formUtil.formValidMessage(this.impvOpinForm!, this.impvOpinVo);
    if(validResult === 'true'){ // Form Validation 결과 이상이 없는 경우
      this.impvOpinVo.fileList = this.uploader.uploadedFilesObj;
      this.comImpvOpinService.insertImpvOpin(this.impvOpinVo).subscribe(res => {
        this.formUtil.modalMessage('info', 'msg.00084', 'INFO');
        this.comImpvOpinService_selectListImpvOpin(0); // 첫번째 페이지 조회
      });
    }else{ // 이상이 있는 경우
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * Opinion Update
   */
  public click_Update(){
    const validResult = this.formUtil.formValidMessage(this.impvOpinForm!, this.impvOpinVo);
    if(validResult === 'true'){ // Form Validation 결과 이상이 없는 경우
      this.impvOpinVo.fileList = this.uploader.uploadedFilesObj;
      this.comImpvOpinService.updateImpvOpin(this.impvOpinVo).subscribe(res => {
        this.formUtil.modalMessage('info', 'msg.00085', 'INFO');
        this.comImpvOpinService_selectListImpvOpin(this.searchVo.pageIndex); // 첫번째 페이지 조회
      });
    }else{ // 이상이 있는 경우
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * Opinion Delete
   */
  public click_Delete(){
    this.formUtil.confirmMessage((confirmResult)=>{
      if(confirmResult){
        let validResult = false;
        if(StringUtil.isNotBlank(this.impvOpinVo.impvOpinSrno + '')){
          validResult = true;
        }
        if(validResult){ // Validation 결과 이상이 없는 경우
          this.comImpvOpinService.deleteImpvOpin(this.impvOpinVo).subscribe(res => {
            this.formUtil.modalMessage('info', 'msg.00086', 'T_INFO');
            this.comImpvOpinService_selectListImpvOpin(0); // 첫번째 페이지 조회
          });
        }else{ // 이상이 있는 경우
          this.formUtil.modalMessage('warning', 'msg.00087', 'T_WARN');
        }
      }
    }, 'msg.00004', 'L_CFRM');
  }

  /**
   * Search Form Send : 답글목록 조회
   */
  public comImpvOpinService_selectListImpvOpinAnsw(impvOpinVo: ComImpvOpinVo){
    this.comImpvOpinService.selectListImpvOpinAnsw(this.impvOpinVo).subscribe(res => {
      if(res.resultList.length > 0){
        this.answList = res.resultList; // 조회결과 Grid세팅
      }else{
        this.answList = [];
      }
      this.impvOpinAnswVo.answCn = '';
      this.answCn = '';
      this.answState = 'regist';
    });
  }

  /**
   * Answer Regist : 답글등록
   */
  public click_answRegist(){
    const impvOpinAnswVo: ComImpvOpinAnswVo = new ComImpvOpinAnswVo();
    impvOpinAnswVo.impvOpinSrno = this.impvOpinVo.impvOpinSrno;
    impvOpinAnswVo.answCn = this.answCn;
    if(ValidUtil.getByteLength(impvOpinAnswVo.answCn) > 4000){
      const errMsg = this.localeService.messageformat('msg.00022', '4000 byte'); // 해당 항목은 최대길이가 [{0}] 입니다.
      this.formUtil.toastrMessage('warning', errMsg, 'T_CFRM_RSLT');
      return;
    }
    this.comImpvOpinService.insertImpvOpinAnsw(impvOpinAnswVo).subscribe(res => {
      this.formUtil.toastrMessage('info', 'msg.00084', 'T_INFO');
      this.comImpvOpinService_selectListImpvOpinAnsw(this.impvOpinVo); // 답글목록 재조회
    });
  }

  /**
   * Answer Update : 답글수정
   */
  public click_answUpdate(answ: ComImpvOpinAnswVo){
    const impvOpinAnswVo: ComImpvOpinAnswVo = new ComImpvOpinAnswVo();
    impvOpinAnswVo.impvOpinSrno = answ.impvOpinSrno;
    impvOpinAnswVo.answSrno = answ.answSrno;
    impvOpinAnswVo.answCn = this.impvOpinAnswVo.answCn;
    if(ValidUtil.getByteLength(impvOpinAnswVo.answCn) > 4000){
      const errMsg = this.localeService.messageformat('msg.00022', '4000 byte'); // 해당 항목은 최대길이가 [{0}] 입니다.
      this.formUtil.toastrMessage('warning', errMsg, 'T_CFRM_RSLT');
      return;
    }
    this.comImpvOpinService.updateImpvOpinAnsw(impvOpinAnswVo).subscribe(res => {
      this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
      this.comImpvOpinService_selectListImpvOpinAnsw(this.impvOpinVo); // 답글목록 재조회
    });
  }

  /**
   * Answer Delete : 답글삭제
   */
  public click_answDelete(answ: ComImpvOpinAnswVo){
    const impvOpinAnswVo: ComImpvOpinAnswVo = new ComImpvOpinAnswVo();
    impvOpinAnswVo.impvOpinSrno = answ.impvOpinSrno;
    impvOpinAnswVo.answSrno = answ.answSrno;
    this.formUtil.confirmMessage((confirmResult)=>{
      if(confirmResult){
        this.comImpvOpinService.deleteImpvOpinAnsw(impvOpinAnswVo).subscribe(res => {
          this.formUtil.toastrMessage('info', 'msg.00086', 'T_INFO');
          this.comImpvOpinService_selectListImpvOpinAnsw(this.impvOpinVo); // 답글목록 재조회
        });
      }
    }, 'msg.00004', 'L_CFRM');
  }

  /**
   * change Answer state : 답글 상태 변경
   */
  public click_changeAnswState(answ: ComImpvOpinAnswVo, answIdx:number){
    if(this.answState === 'update'+answIdx){
      this.answState = 'regist';
    }else{
      this.answState = 'update'+answIdx;
      this.impvOpinAnswVo.answCn = answ.answCn;
    }
  }

  /**
   * Body Area open / close
   */
  public click_changeBody(upDown: string){
    if(upDown === 'up'){
      this.bodyState = 'up';
    }else{ // down
      this.bodyState = 'down';
      this.cdr.detectChanges();
      this.event_initGrid(this.flexGrid);
    }
  }

  /**
   * Close popup
   */
  public click_Close(event: any){
    this.bsModalRef.hide();
  }

}
