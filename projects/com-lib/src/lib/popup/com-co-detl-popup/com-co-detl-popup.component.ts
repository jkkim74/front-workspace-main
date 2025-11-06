import { BsModalRef } from 'ngx-bootstrap/modal';
import { BsModalService } from 'ngx-bootstrap/modal';
import { Component, OnInit, ElementRef, OnDestroy, AfterViewInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';

import { ComCoVo } from '../../model/com-co-vo';
import { ComPopupService } from './../../services/com-popup.service';
import { FormUtil } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';

/**
 *
 * !==업체상세 팝업==!
 *
 * Park HanJung
 */
@Component({
  selector: 'com-co-detl-popup',
  templateUrl: './com-co-detl-popup.component.html',
  styleUrls: ['./com-co-detl-popup.component.css']
})
export class ComCoDetlPopupComponent implements OnInit, AfterViewInit, OnDestroy {
  public title = 'T_CO_DTL_INQT';
  public scrnId = '';
  private formUtil: FormUtil;
  /** inputParameter */
  public tin: any;
  public inputParam: any;
  /** outputParameter */
  public outputParam: any;
  /** Required FormControl bind */
  public formRequired:any = {};

  /** VO, FROM */
  public searchForm!: FormGroup;
  public comCoDetlForm!: FormGroup;
  public searchVo: ComCoVo = new ComCoVo();
  public comCoDetlVo: ComCoVo = new ComCoVo();

  constructor(
    public toastr: ToastrService,
    public localeService: CmmLocaleService,
    public modalService: BsModalService,
    public comPopupService: ComPopupService,
    public bsModalRef: BsModalRef,
    public elRef: ElementRef
  ) {
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.scrnId = this.elRef.nativeElement.tagName.toUpperCase();
    this.searchForm = this.formUtil.getFormGroup(this.searchVo, this.searchVo.searchValid);
    this.comCoDetlForm = this.formUtil.getFormGroup(this.comCoDetlVo);
    // dynamic required object
    this.formRequired = this.formUtil.getFormRequired(this.searchForm);
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.formUtil.changeWinSize();
      this.click_Search();
    }, 50);
  }

  ngOnDestroy(){
    if(this.bsModalRef.content){
      this.bsModalRef.content.closePopup = this.scrnId;
    }
  }

  /**
   * Search Form Send : 목록 조회
   */
  public click_Search(){
    this.comPopupService_selectComCoDetl();
  }

  /**
   * Search Form Send : 목록 조회
   */
  public comPopupService_selectComCoDetl(){
    this.searchVo.tin = this.tin;
    this.comPopupService.selectComCoDetl(this.searchVo).subscribe(res => {
      if(res.resultVo !== null){
        this.comCoDetlVo = res.resultVo; // 조회결과 Grid세팅
        this.bsModalRef.content.outputParam = res.resultVo;
      }else{
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.comCoDetlVo = new ComCoVo();
      }
    });
  }

  /**
   * 모달창을 닫는다.
   */
  public click_Close(event: any){
    this.bsModalRef.hide();
  }
}
