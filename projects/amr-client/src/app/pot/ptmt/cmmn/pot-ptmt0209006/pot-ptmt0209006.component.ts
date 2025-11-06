import { ActivatedRouteSnapshot, RouterStateSnapshot, ActivatedRoute } from '@angular/router';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { BsModalService } from 'ngx-bootstrap/modal';
import { Component, OnInit, ViewChild, Injectable, ElementRef, AfterViewInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import * as wjcCore from '@grapecity/wijmo';

import { CmmBase } from 'cmm-lib';
import { CmmFileMultiUploadComponent } from 'cmm-lib';
import { CmmFileService } from 'cmm-lib';
import { CmmModalSelectComponent } from 'cmm-lib';
import { CmmPagingComponent } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
import { ComEmpPopupComponent } from 'com-lib';
import { DateUtil } from 'cmm-lib';
import { FileVo } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { ItemInf } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { PageHeaderVo } from 'cmm-lib';

import { StringUtil } from 'cmm-lib';
import { ComOrgnPopupComponent } from 'com-lib';
import { Subscription } from 'rxjs';
import { ComOrgnInfoVo } from 'com-lib';
import { ComPopupService } from 'com-lib';
import { ObjectUtil } from 'cmm-lib';

import { LoginUserInfoVo } from '../../../../cmm/model/login-user-info-vo';
import { CmmLoginService } from '../../../../cmm/services/cmm-login.service';
import { PotPtmtNtcMtrService } from '../service/pot-ptmt-ntcmtr.service';
import { PotPtmtNtcMtrVo } from '../model/pot-ptmt-ntcmtr-vo';

@Injectable()
export class PotPtmt0209006ResolveService {
  constructor(
    private comCodeService: CmmCodeService
  ){}

  public codeSet = 'POT_0004, POT_0052, COM_0033';
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot){
    // 화면 컴포넌트에서 사용될 코드 목록을 정의한다.
    return Promise.all([
      this.comCodeService.setComCodeList(this.codeSet)
    ]);
  }
}

/**
 * 결재전용 공지사항 상세
 *
 * jsj 
 */
@Component({
  selector: 'pot-ptmt0209006',
  templateUrl: './pot-ptmt0209006.component.html',
  styleUrls: ['./pot-ptmt0209006.component.css']
})
export class PotPtmt0209006Component extends CmmBase implements OnInit, AfterViewInit { // , PotiElctaprvInterface

  /** PotiElctaprvInterface */
  public aprvId= '';
  public aprvPrcsSttsCd = '';
  public aprvReffNo = '';
  public bsopClsfCd = '';
  public aprvBsopTpCd = '';
  public aprvDtlScrnUrl = '';
  /** PotiElctaprvInterface */

  public pageHeader: PageHeaderVo = new PageHeaderVo();
  public loginUserInfoVo: LoginUserInfoVo;
  public searchVo: PotPtmtNtcMtrVo = new PotPtmtNtcMtrVo();
  public searchForm: FormGroup;
  public searchRange: Array<string>;
  public detailForm: FormGroup;

  public detlVo: PotPtmtNtcMtrVo = new PotPtmtNtcMtrVo();
  public codePot0004: Array<ItemInf>;
  public codeCom0033: Array<ItemInf>;
  public currentPosi: number;

  public orgnMgmtCds: Array<string>;
  public orgnCds: Array<string>;
  public orgnNms: Array<string>;

  /** Grid List */
  public itemList: wjcCore.CollectionView;
  public isRegistered = false;

  private formUtil: FormUtil;

  /** 팝업 레퍼런스(팝업창) */
  public popupRef: BsModalRef;

  /** 팝업 레퍼런스(팝업창) */
  public popupComDetlCdRef: BsModalRef;

  /** Paging Info : Template에서 선언된 DOM은 ViewChild로 읽어옴  */
  @ViewChild(CmmPagingComponent) private pagination: CmmPagingComponent;
  @ViewChild('fileUploader') fileUploader: CmmFileMultiUploadComponent;

  constructor(
    private toastr: ToastrService, // Simple Message
    private localeService: CmmLocaleService, // 다국어 처리
    private modalService: BsModalService, // 모달 메세지
    private potPtmtNtcMtrService: PotPtmtNtcMtrService,
    private comCodeService: CmmCodeService,
    private comPopupService: ComPopupService, // !==공통팝업 서비스==!
    private route: ActivatedRoute, // Resolve guard에서 조회된 데이터를 불러올 경우 처리
    private cmmLoginService: CmmLoginService,
    private cmmFileService: CmmFileService,
    public  elRef: ElementRef
  ) {
    super(elRef);
    this.loginUserInfoVo = this.cmmLoginService.loginUserInfoVo;
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  /**
   * 초기값 설정
   */
  ngOnInit() {
    this.pageHeader.title = 'T_DTL_CN'; // 상세내역
    this.pageHeader.scrnId = this.scrnId;

    // FormGroup 생성시 validation Rule을 지정한다.
    this.searchForm = this.formUtil.getFormGroup(this.searchVo, this.searchVo.searchValid);
    this.detailForm = this.formUtil.getFormGroup(this.detlVo, this.searchVo.inputValid);
    this.codePot0004 = this.comCodeService.codeList.get('POT_0004');
    this.codeCom0033 = this.comCodeService.codeList.get('COM_0033');
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_Reset(); // 검색조건 초기화
    });
  }

  /**
   * 조회영역 초기화
   */
   public click_Reset(){
    this.searchVo.trgtAppClsfCdVal = '';
    this.searchVo.orgnMgmtCd = '';
    this.searchVo.ntcTpCd = '';
    this.searchVo.mdpnId = '';
    this.searchVo.ntcTtle = '';
    this.searchVo.makeDttmFrom = DateUtil.formatDate(DateUtil.addDays(new Date(), -7));
    this.searchVo.makeDttmTo = DateUtil.getToday();
    this.searchRange = [this.searchVo.makeDttmFrom, this.searchVo.makeDttmTo];
    this.itemList = null; // 목록 비우기
    this.detlVo = new PotPtmtNtcMtrVo(); // 상세영역 지우기
    const fileList = [];
    this.fileUploader.setDownloader(fileList);
  }

  /**
   * 결재전용 공지사항 상세내용 조회
   */
  public potPtmtNtcMtrServiceSelectNtcmtr(){
      this.potPtmtNtcMtrService.selectNtcmtr(this.detlVo).subscribe(res => {
        this.orgnMgmtCds = new Array<string>();
        this.orgnCds = new Array<string>();
        this.orgnNms = new Array<string>();

        if(StringUtil.isNotEmpty(res.resultVo)){
          this.detlVo = res.resultVo;

          let trgtAppClsfCd = '';
          for(let i = 0; i < this.detlVo.inputTrgtAppClsfCdVal.length; i++){
            trgtAppClsfCd = trgtAppClsfCd + ', '+ this.detlVo.inputTrgtAppClsfCdVal[i];
          }
          this.detlVo.trgtAppClsfCdVal = trgtAppClsfCd.substring(2);
          if(this.detlVo.orgnMgmtCd !== null && this.detlVo.orgnMgmtCd !== ''){
            this.detlVo.ntcPtCd = '02';
            const orgnMgmtCds = this.detlVo.orgnMgmtCd.split(',');
            const orgnCds = this.detlVo.orgnCd.split(',');
            const orgnNms = this.detlVo.orgnNm.split(',');
            this.orgnMgmtCds = new Array<string>(orgnNms.length);
            this.orgnCds = new Array<string>(orgnNms.length);
            this.orgnNms = new Array<string>(orgnNms.length);
            let spanStr = '';
            for(let i = 0; i<orgnMgmtCds.length; i++){
              this.orgnMgmtCds[i] = orgnMgmtCds[i];
              this.orgnCds[i] = orgnCds[i];
              this.orgnNms[i] = orgnNms[i];
              spanStr = spanStr + '<span style="color: rgb(27, 153, 139);">['+this.orgnCds[i]+']'+' '+this.orgnNms[i]+'</span><br>';
            }
            $('[name="orgnSpan"]').html(spanStr);
          }else{
            $('[name="orgnSpan"]').html('');
          }
          this.selectFileInfo();
        }
      });
  }

  /**
   * 첨부파일 조회
   */
  private selectFileInfo(){
    const fileList = [];
    if ( this.detlVo.atchFileId !== null && this.detlVo.atchFileId !== ''){
      this.cmmFileService.selectFiles(this.detlVo.atchFileId).subscribe(res => {
        const resItems = res.result;
        for (const item of resItems) {
          const fileVo = <FileVo>item;
          fileList.push(fileVo);
        }
        this.fileUploader.setDownloader(fileList);
      });
    }else {
      this.fileUploader.setDownloader(fileList);
    }
  }

  /**
   * 내결재관리 화면에서 화면 로드 시 데이터 조회하는 함수
   */
  public selectAfCall() {
    this.detlVo.ntcMtrSrno = +this.aprvReffNo;
    this.potPtmtNtcMtrServiceSelectNtcmtr();
  }

}
