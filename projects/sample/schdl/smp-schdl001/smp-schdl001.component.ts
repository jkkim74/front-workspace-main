import { Component, OnInit, AfterViewInit, ElementRef } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';
import { BsModalRef } from 'ngx-bootstrap/modal';

import { PageHeaderVo } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { ArrayUtil } from 'cmm-lib';
import { DateUtil } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
import { StringUtil } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { FormGroup } from '@angular/forms';
import { SchdlVo } from '../../model/schdl-vo';
import { SmpSchdlPopupComponent } from '../../com/popup/smp-schdl-popup/smp-schdl-popup.component';

@Component({
  selector: 'smp-schdl001',
  // changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './smp-schdl001.component.html',
  styleUrls: ['./smp-schdl001.component.css']
})
export class SmpSchdl001Component extends CmmBase implements OnInit, AfterViewInit {

  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;

  /** Detail Form */
  public detlVo: SchdlVo = new SchdlVo();
  public detlForm!: FormGroup;

  public schdDate = '';
  public schdlList: Array<any> = [];
  public isRegist = false; // 등록준비상태
  public detlEdit = false; // 상세영역 수정상태

  public popupRef?: BsModalRef;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmCodeService: CmmCodeService,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  /**
   * Screen Initialize : 초기값 설정
   */
  ngOnInit() {
    this.pageHeader.title = 'Monthly Schedule: CRUD';
    this.pageHeader.scrnId = this.scrnId;
    this.pageHeader.pageGuide = [
      
    ];
    this.detlForm = this.formUtil.getFormGroup(this.detlVo, this.detlVo.inputValid);
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_Reset();
    });    
  }

  /**
   * Search Form Initialize : 조회영역 초기화
   */
  public click_Reset(){
    this.schdlList = [];
    this.isRegist = false;
    this.detlEdit = false;
  }

  public click_Search(){
    const schdl001 = new SchdlVo();
    schdl001.schdlId = 'schdl001';
    schdl001.title = 'Schedule Title';
    schdl001.startDt = DateUtil.getToday();
    schdl001.endDt = DateUtil.getToday(1);
    schdl001.schdlDetl = '[12:00] Schedule Detail';
    this.schdlList.push(schdl001);
    this.schdlList = [...this.schdlList]; // update trigger

  }

  public event_dayClick(event){
    console.log(event);
  }

  public event_eventClick(event){
    console.log(event);

    this.detlVo = ArrayUtil.findBy(this.schdlList, 'schdlId', event.event.id);

    if(event.action === 'View'){
      const initParam = {
        detlVo : this.detlVo
      };
      this.popupRef = this.modalService.show(SmpSchdlPopupComponent, {class: 'modal-lg', initialState: initParam});
      const subscription = this.modalService.onHidden.subscribe((reason: string) => {
        if(this.formUtil.checkClosePopup(this.popupRef)){
          subscription.unsubscribe();
        }
      });
    }else{ // Edit, Delete
      this.detlEdit = true;
    }
  }

  /**
   * [New]Button 처리 : 등록작업 준비
   */
   public click_New(){
    this.detlVo = new SchdlVo(); // 입력폼 초기화
    this.detlVo.startDt = DateUtil.getToday();
    this.isRegist = true; // 버튼활성화여부 처리
    this.detlEdit = true;
  }

  /**
   * [Regist]Button 처리 : cmmCodeService.insertCode 호출
   */
  public click_Regist(){
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if(validResult === 'true'){ // Form Validation 결과 이상이 없는 경우
      this.schdlList.push(this.detlVo);
      this.schdlList = [...this.schdlList]; // update trigger
      this.formUtil.toastrMessage('info', 'cmmCodeService.insertCode', 'T_INFO');
      this.isRegist = false;
      this.detlEdit = false;
    }else{ // 이상이 있는 경우
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * [Update]Button 처리 : cmmCodeService.updateCode 호출
   */
  public click_Update(){
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if(validResult === 'true'){ // Form Validation 결과 이상이 없는 경우
      this.schdlList.some((item)=>{
        if(item.schdlId === this.detlVo.schdlId){
          item = this.detlVo;
          return true;
        }else{
          return false;
        }
      });
      this.schdlList = [...this.schdlList]; // update trigger
      this.formUtil.toastrMessage('info', 'cmmCodeService.updateCode', 'T_INFO');
      this.isRegist = false;
      this.detlEdit = false;
    }else{ // 이상이 있는 경우
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * [Delete]Button 처리 : cmmCodeService.deleteCode 호출
   */
  public click_Delete(){
    this.formUtil.confirmMessage((confirmResult)=>{ 
      if(confirmResult){ // 확인버튼 클릭의 경우
        // 삭제대상 validation 수행
        let validResult = false;
        if(StringUtil.isNotBlank(this.detlVo.schdlId)){
          validResult = true;
        }
        if(validResult){ // Validation 결과 이상이 없는 경우
          this.schdlList = ArrayUtil.removeBy(this.schdlList, 'schdlId', this.detlVo.schdlId);
          this.formUtil.toastrMessage('info', 'cmmCodeService.deleteCode', 'T_INFO');
          this.isRegist = false;
          this.detlEdit = false;
        }else{ // 이상이 있는 경우
          this.formUtil.modalMessage('warning', 'msg.00087', 'T_WARN');
        }
      }
    }, 'msg.00004', 'L_CFRM');
  }

}
