import { Component, OnInit, ViewChild, Injectable, ElementRef, AfterViewInit } from '@angular/core';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { FormGroup, FormArray } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalService, BsModalRef } from 'ngx-bootstrap/modal';

import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import * as wjcGrid from '@grapecity/wijmo.grid';
import * as wjcCore from '@grapecity/wijmo';

import { ObjectUtil, PipeUtil } from 'cmm-lib';
import { ArrayUtil } from 'cmm-lib';
import { DateUtil } from 'cmm-lib';
import { StringUtil } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';
import { WijmoUtil } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { PageHeaderVo } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { FileVo } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
import { CmmFileService } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { CmmFileMultiUploadComponent } from 'cmm-lib';
import { CmmModalSelectComponent } from 'cmm-lib';
import { CmmPagingComponent } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { ComIttOrgnPopupComponent } from 'com-lib';
import { ComIttOrgnVo } from 'com-lib';
import { ComPopupService } from 'com-lib';

import { LoginUserInfoVo } from '../../../../cmm/model/login-user-info-vo';
import { CmmLoginService } from '../../../../cmm/services/cmm-login.service';
import { PotMyptQestAnswVo } from '../model/pot-mypt-qest-answ-vo';
import { PotMyptQestService } from '../service/pot-mypt-qest.service';
import { PotMyptQestVo } from '../model/pot-mypt-qest-vo';

@Injectable()
export class PotMypt0105002ResolveService {
  constructor(
    private comCodeService: CmmCodeService
  ) { }

  public codeSet = 'COM_0016, COM_0033, POT_0006';
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return this.comCodeService.setCodeList(this.codeSet);
  }
}

/**
 * Q&A 게시판
 *
 * jsj
 */
@Component({
  selector: 'pot-mypt0105002',
  templateUrl: './pot-mypt0105002.component.html',
  styleUrls: ['./pot-mypt0105002.component.css']
})

export class PotMypt0105002Component extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;
  
  public searchVo: PotMyptQestVo = new PotMyptQestVo();
  public searchForm: FormGroup;
  public searchRange: Array<string>;

  public detlVo: PotMyptQestVo = new PotMyptQestVo();
  public detlForm: FormGroup; // 4000byte 이하 체크

  public answVo: PotMyptQestAnswVo = new PotMyptQestAnswVo();
  public answForm: FormGroup;

  public gridList: wjcCore.CollectionView;

  public popupRef: BsModalRef;
  public loginUserInfoVo: LoginUserInfoVo;
  public isRegist = false; // 등록준비상태
  public detlEdit = false; // 상세영역 수정상태
  public answRegist = false;

  private setBackCn = '';

  @ViewChild('paging') private paging: CmmPagingComponent;
  @ViewChild('fileUploader') uploader: CmmFileMultiUploadComponent;
  @ViewChild('detlOrgnCd') public orgnPopup: CmmModalSelectComponent;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmLoginService: CmmLoginService,
    private comPopupService: ComPopupService,
    private potMyptQestService: PotMyptQestService,
    private cmmFileService: CmmFileService,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.loginUserInfoVo = this.cmmLoginService.loginUserInfoVo;
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.pageHeader.title = 'T_QUES_RSPN';
    this.pageHeader.scrnId = this.scrnId;

    this.searchForm = this.formUtil.getFormGroup(this.searchVo, this.searchVo.searchValid);
    const formVo = new PotMyptQestAnswVo();
    this.detlForm = this.formUtil.getMultiFormGroup(this.detlVo
      , [{ field: 'answList', validator: formVo.updateValid, formVo: formVo }]
      , this.detlVo.inputValid);
    this.answForm = this.formUtil.getFormGroup(this.answVo, this.answVo.inputValid);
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
    const formArr: FormArray = <FormArray>this.detlForm.get('answList');
    return formArr;
  }

  /**
   * 다중폼 컨트롤 초기화
   */
  private resetFormArray() {
    const control = <FormArray>this.detlForm.controls['answList'];
    if (control.length > 0) {
      const len = control.length;
      for (let i = 0; i < len; i++) {
        control.removeAt(0);
      }
    }
  }

  /**
   * 그리드 초기화
   */
  public event_initGrid(flexGrid: WjFlexGrid) {
    const gridLayout = [
      { header: 'L_NO',       binding: 'drnum',   width: 50, align: 'center' },
      { header: 'L_TTLE',     binding: 'qestTtle',width: '*',align: 'left' },
      { header: 'L_ORGN_NM',  binding: 'orgnNm',  width: '*',align: 'left' },
      { header: 'L_MDPN',     binding: 'mdpnNm',  width: '*',align: 'left' },
      { header: 'L_MAKE_DTTM',binding: 'makeDttm',width: '*',align: 'center' },
      { header: 'L_OPPB_YN',  binding: 'oppbYn',  width: 80, align: 'center', dataMap: WijmoUtil.buildDataMap('POT_0006')},
      { header: 'L_INQT_CNT', binding: 'inqtCnt', width: 80, align: 'right' }
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
    flexGrid.itemFormatter = this.flexGrid_itemFormatter;
  }

  private flexGrid_itemFormatter(p: wjcGrid.GridPanel, r: number, c: number, cell: HTMLElement) {
    if(p.cellType === wjcGrid.CellType.Cell){ // regular cells
      const cellValue = p.getCellData(r, c, false);
      const binding = p.columns[c].binding;
      switch (binding){
        case 'makeDttm' :
          cell.textContent = PipeUtil.timestamp(cellValue);
          break;
        default :
          break;
      }
    }
  }

  /**
   * 조회영역 초기화
   */
  public click_Reset() {
    this.searchVo = new PotMyptQestVo();
    this.searchVo.searchKeywordFrom = DateUtil.getToday(-30);
    this.searchVo.searchKeywordTo = DateUtil.getToday();
    this.searchRange = [this.searchVo.searchKeywordFrom, this.searchVo.searchKeywordTo];
    
    this.gridList = new wjcCore.CollectionView<any>([]);
    this.paging.init();
    this.detlVo = new PotMyptQestVo();
    this.answVo = new PotMyptQestAnswVo();
    this.uploader.setDownloader([]);

    this.isRegist = false;
    this.detlEdit = false;
    this.answRegist = false;

    this.orgnPopup.value = this.detlVo.orgnCd;
    this.orgnPopup.valueNm = this.detlVo.orgnNm;    
  }

  /**
     * 목록 조회
     */
  public click_Search() {
    const validResult = this.formUtil.formValidMessage(this.searchForm, this.searchVo);
    if(validResult === 'true') {
      this.potMyptQestService_selectQestList(0);
    }else{
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * 조회 리스트
   */
  public potMyptQestService_selectQestList(pageIndex: number) {
    this.searchVo.pageIndex = pageIndex;
    this.potMyptQestService.selectQestList(this.searchVo).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        this.gridList = new wjcCore.CollectionView(res.resultList);
        this.paging.pagingInfo = res.paginationInfo;
      } else {
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.gridList = new wjcCore.CollectionView<any>([]);
        this.paging.init();
      }
      this.gridList.currentPosition = -1; // 목록 select 해제
      this.detlVo = new PotMyptQestVo(); // Detail 초기화
      this.uploader.setDownloader([]);
      this.isRegist = false;
      this.detlEdit = false;
      this.answRegist = false;
    });
  }

  /**
   * PagingInfo Change Event
   */
  public event_changedPagingInfo(pagingInfo: PaginationInfoVo) {
    this.formUtil.pagingToVo(this.searchVo, pagingInfo);
    if(pagingInfo.totalRecordCount > 0){ 
      this.potMyptQestService_selectQestList(this.searchVo.pageIndex);
    }
  }

  /**
   * 그리드 선택
   */
  public event_selectGrid(value: any) {
    this.isRegist = false; // 등록모드 해제
    if(value.row >= 0){
      this.detlVo = ObjectUtil.copy(this.gridList.currentItem);
      if (this.detlVo.mdpnId === this.loginUserInfoVo.userId) {
        this.detlEdit = true;
      } else {
        this.detlEdit = false;
      }
      this.selectDetail();
    }
  }

  /**
   * 상세 내용 조회
   */
  private selectDetail() {
    this.orgnPopup.value = '';
    this.orgnPopup.valueNm = '';    
    this.resetFormArray();
    const control = <FormArray>this.detlForm.controls['answList'];
    this.potMyptQestService.selectQest(this.detlVo).subscribe(res => {
      if (StringUtil.isNotEmpty(res.resultVo)) {
        this.detlVo = res.resultVo;
        this.orgnPopup.value = this.detlVo.orgnCd;
        this.orgnPopup.valueNm = this.detlVo.orgnNm;        
        for (let i = 0; i < this.detlVo.answList.length; i++) {
          this.detlVo.answList[i].qestSrno = this.detlVo.qestSrno;
          this.detlVo.answList[i].upYn = false;
          const formVo: PotMyptQestAnswVo = new PotMyptQestAnswVo();
          const formGroup = this.formUtil.getFormGroup(this.detlVo.answList[i], formVo.updateValid);
          control.push(formGroup);
        }
        
        if(this.detlVo.oppbYn === 'Y') {
          this.answRegist = true;
        }else{ // 비공개인 경우
          if (this.detlVo.orgnMgmtCd === this.loginUserInfoVo.orgnMgmtCd) { // 지정부서만 답변 가능
            this.answRegist = true;
          } else {
            this.answRegist = false;
          }
        }
        this.selectFileInfo();
        this.answVo = new PotMyptQestAnswVo();
      } else {
        this.formUtil.modalMessage('warning', 'msg.01867', 'T_CFRM_RSLT');
        this.detlVo = new PotMyptQestVo();
        this.detlVo.answList = null;
      }
    });
  }

  /**
   * 신규 버튼
   */
  public click_New() {
    this.detlVo = new PotMyptQestVo(); // 입력폼 초기화
    this.detlVo.mdpnId = this.loginUserInfoVo.userId;
    this.detlVo.makeDt = DateUtil.getToday();
    this.uploader.setDownloader([]);
    this.answVo = new PotMyptQestAnswVo();

    this.isRegist = true; // 버튼활성화여부 처리
    this.detlEdit = true;
    this.answRegist = false;
  }

  /**
   * 등록
   */
  public click_Regist() {
    if (this.detlVo.oppbYn === 'N' && !this.detlVo.orgnMgmtCd) {
      this.formUtil.modalMessage('warning', 'msg.00614', 'T_CFRM_RSLT'); // 비공개 질의시 조직관리코드는 필수값입니다.
      return;
    } 

    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if (validResult === 'true') {
      this.detlVo.fileList = this.uploader.uploadedFilesObj;
      this.potMyptQestService.insertQest(this.detlVo).subscribe(res => {
        this.formUtil.toastrMessage('info', 'msg.00084', 'T_INFO');
        this.potMyptQestService_selectQestList(0); // 첫번째 페이지 조회
      });
    } else {
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * 수정
   */
  public click_Update() {
    if (this.detlVo.oppbYn === 'N' && !this.detlVo.orgnMgmtCd) {
      this.formUtil.modalMessage('warning', 'msg.00614', 'T_CFRM_RSLT');
      return;
    }

    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if (validResult === 'true') {
      this.detlVo.fileList = this.uploader.uploadedFilesObj;
      this.potMyptQestService.updateQest(this.detlVo).subscribe(res => {
        this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
        this.potMyptQestService_selectQestList(0); // 첫번째 페이지 조회
      });
    } else {
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * 삭제
   */
  public click_Delete() {
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if (validResult === 'true') {
      this.formUtil.confirmMessage((confirmResult) => {
        if (confirmResult) {
          this.potMyptQestService.deleteQest(this.detlVo).subscribe(res => {
            this.formUtil.modalMessage('info', 'msg.00086', 'T_INFO');
            this.potMyptQestService_selectQestList(0); // 첫번째 페이지 조회
          });
        }
      }, 'msg.00004', 'L_CFRM');
    } else {
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * 답변 등록
   */
  public click_RegistAnsw() {
    this.answVo.qestSrno = this.detlVo.qestSrno;
    const validResult = this.formUtil.formValidMessage(this.answForm, this.answVo);
    if (validResult === 'true') {
      this.potMyptQestService.insertQestAnsw(this.answVo).subscribe(res => {
        this.formUtil.toastrMessage('info', 'msg.00084', 'T_INFO');
        this.selectDetail();
      });
    } else {
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * 답변 수정 폼
   */
  public click_SetUpdateAnsw(idx: number) {
    this.detlVo.answList[idx].upYn = !this.detlVo.answList[idx].upYn;
  }

  /**
   * 답변 수정
   */
  public click_UpdateAnsw(idx: number) {
    if (StringUtil.isBlank(this.detlVo.answList[idx].answCn)) {
      this.formUtil.modalMessage('info', 'msg.01870', 'T_INFO'); // 답변내역을 입력 하십시오.
    } else {
      this.potMyptQestService.updateQestAnsw(this.detlVo.answList[idx]).subscribe(res => {
        this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
        this.selectDetail();
      });
    }
  }

  /**
   * 답변 삭제
   */
  public click_DeleteAnsw(idx: number) {
    this.formUtil.confirmMessage((confirmResult) => {
      if (confirmResult) {
        this.potMyptQestService.deleteQestAnsw(this.detlVo.answList[idx]).subscribe(res => {
          this.formUtil.modalMessage('info', 'msg.00086', 'T_INFO');
          this.selectDetail();
        });
      }
    }, 'msg.00004', 'L_CFRM');
  }

  /**
   * 첨부파일 조회
   */
  private selectFileInfo() {
    const fileList = [];
    if (this.detlVo.atchFileId) {
      this.cmmFileService.selectFiles(this.detlVo.atchFileId).subscribe(res => {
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
   * 이력정보 표시
   */
  public click_History() {
    this.formUtil.showHistory(this.detlVo);
  }

  /**
   * 조직 정보 조회 popup 이벤트 처리
   */
  public click_popupComOrgn(cmp: CmmModalSelectComponent, tp: string) {
    this.popupRef = this.modalService.show(ComIttOrgnPopupComponent, { class: 'modal-lg' });
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if (this.formUtil.checkClosePopup(this.popupRef)) {
        if (this.popupRef.content.confirm) {
          const outputParam: any = this.popupRef.content.outputParam;
          cmp.value = outputParam.orgnCd; // 조직코드 세팅
          cmp.valueNm = outputParam.orgnNm; // 조직명 세팅

          if (tp === 'S') {
            this.searchVo.orgnMgmtCd = outputParam.orgnMgmtCd;
          } else {
            this.detlVo.orgnMgmtCd = outputParam.orgnMgmtCd;
          }

        }
        subscription.unsubscribe();
      }
    });
  }

  /**
   * 조직정보 변경 시 조직 정보 자동 조회 이벤트
   */
  public event_changeComOrgn(cmp: CmmModalSelectComponent, minLen: number, tp: string) {
    if (StringUtil.isBlank(cmp.value)) {
      cmp.valueNm = '';
      if (tp === 'S') {
        this.searchVo.orgnMgmtCd = '';
      } else {
        this.detlVo.orgnMgmtCd = '';
      }
      return;
    }

    if (cmp.value.length >= minLen) {
      const comIttOrgnVo:ComIttOrgnVo = new ComIttOrgnVo();
      comIttOrgnVo.orgnCd = cmp.value;
      this.comPopupService.selectComIttOrgnNm(comIttOrgnVo).subscribe(res => {
        if (ObjectUtil.isNotEmpty(res.resultVo)) {
          cmp.valueNm = res.orgnNm;
          if (tp === 'S') {
            this.searchVo.orgnMgmtCd = res.orgnMgmtCd;
          } else {
            this.detlVo.orgnMgmtCd = res.orgnMgmtCd;
          }
        } else {
          cmp.valueNm = this.localeService.translate('L_NOT_FIND');
          if (tp === 'S') {
            this.searchVo.orgnMgmtCd = '';
          } else {
            this.detlVo.orgnMgmtCd = '';
          }
        }
      });
    } else {
      cmp.valueNm = '';
    }
  }

  /**
   * 등록일자 조회
   */
  public event_changedRange(value: Array<string>) {
    this.searchVo.searchKeywordFrom = value[0];
    this.searchVo.searchKeywordTo = value[1];
  }
}
