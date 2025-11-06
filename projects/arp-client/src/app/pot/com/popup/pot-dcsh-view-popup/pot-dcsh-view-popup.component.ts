import { Component, OnInit, ElementRef, OnDestroy, AfterViewInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { BsModalService } from 'ngx-bootstrap/modal';
import unescape from 'lodash/unescape';

import { FormUtil } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';

import { PotDocPrcsSttsVo } from '../../model/pot-doc-prcs-stts-vo';
import { PotPopupService } from '../../service/pot-popup.service';

/**
 * 신고문서 조회 팝업
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'pot-dcsh-view-popup',
  templateUrl: './pot-dcsh-view-popup.component.html',
  styleUrls: ['./pot-dcsh-view-popup.component.css']
})
export class PotDcshViewPopupComponent implements OnInit, AfterViewInit, OnDestroy {
  public title = 'T_CN_VIEW'; // Voir le contenu !==내용보기==!
  public scrnId = '';
  private formUtil: FormUtil;

  /** inputParameter */
  public inputParam: any;
  /** outputParameter */
  public outputParam: any;

  /** VO, FROM */
  public searchVo: PotDocPrcsSttsVo = new PotDocPrcsSttsVo();
  public searchForm: FormGroup;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private potPopupService: PotPopupService,
    public bsModalRef: BsModalRef,
    public elRef: ElementRef
  ) {
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.scrnId = this.elRef.nativeElement.tagName.toUpperCase();
    this.searchForm = this.formUtil.getFormGroup(this.searchVo);
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.formUtil.changeWinSize();
      this.click_Reset();
      this.click_Search();
    });
  }

  ngOnDestroy(){
    this.bsModalRef.content.closePopup = this.scrnId;
  }

  /**
   * Search Form Initialize : 조회영역 초기화
   */
  public click_Reset(){
    this.searchVo = new PotDocPrcsSttsVo();
    this.searchVo = this.inputParam;
  }

  /**
   * Search Form Send : 목록 조회
   */
  public click_Search(){
    this.potiDcshmgmtService_getFileContents(0); // 목록 재조회
  }

  /**
   * Search Form Send : 목록 조회
   */
  public potiDcshmgmtService_getFileContents(pageIndex: number){
    this.searchVo.pageIndex = pageIndex;
    this.potPopupService.getFileContents(this.searchVo).subscribe(res => {
      if(res.result !== null){
        this.searchVo = res.result;
        this.searchVo.fileCntn = unescape(this.searchVo.fileCntn);
      }else{
        this.toastr.info(this.localeService.messageformat('msg.00001'), this.localeService.translate('L_INFO'));
      }
    });
  }

  /**
   * 모달창을 닫는다.
   */
  public click_Close($event){
    this.bsModalRef.hide();
  }

}
