import { Component, OnInit, AfterViewInit, Input, Output, EventEmitter } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';

import { StringUtil } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { SmpCodeVo } from '../../../model/smp-code-vo';

@Component({
  selector: 'smp-export-detl',
  templateUrl: './smp-export-detl.component.html',
  styleUrls: ['./smp-export-detl.component.css']
})
export class SmpExportDetlComponent implements OnInit, AfterViewInit {
  @Input() public detlVo: SmpCodeVo = new SmpCodeVo();
  public detlForm!: FormGroup;
  @Input() public detlEdit = false; // 상세영역 수정상태
  @Output() public outputEvent: EventEmitter<any> = new EventEmitter();

  private formUtil: FormUtil;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
  ) { 
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit(): void {
    this.detlForm = this.formUtil.getFormGroup(this.detlVo, this.detlVo.inputValid);
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.comp_Reset();
    });
  }

  public comp_Reset(){
    this.detlVo = new SmpCodeVo(); // 상세영역 지우기
    this.detlVo.testCheck = ['Y'];
  }

  /**
   * 등록작업 준비
   */
  public comp_New(){
    this.detlVo = new SmpCodeVo(); // 입력폼 초기화
    this.detlVo.testCheck = ['Y'];
    this.detlVo.useYn = 'Y';
  }

  /**
   * 등록 처리
   */
  public comp_Regist(){
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if(validResult === 'true'){ // Form Validation 결과 이상이 없는 경우
      this.formUtil.toastrMessage('info', 'cmmCodeService.insertCode', 'T_INFO');
      this.outputEvent.emit('Regist');
    }else{ // 이상이 있는 경우
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * 수정 처리
   */
  public comp_Update(){
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if(validResult === 'true'){ // Form Validation 결과 이상이 없는 경우
      this.formUtil.toastrMessage('info', 'cmmCodeService.updateCode', 'T_INFO');
      this.outputEvent.emit('Update');
    }else{ // 이상이 있는 경우
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * 삭제 처리
   */
  public comp_Delete(){
    this.formUtil.confirmMessage((confirmResult)=>{ 
      if(confirmResult){ // 확인버튼 클릭의 경우
        let validResult = false;
        if(StringUtil.isNotBlank(this.detlVo.comnCd)){
          validResult = true;
        }
        if(validResult){ // Validation 결과 이상이 없는 경우
          this.formUtil.toastrMessage('info', 'cmmCodeService.deleteCode', 'T_INFO');
          this.outputEvent.emit('Delete');
        }else{ // 이상이 있는 경우
          this.formUtil.modalMessage('warning', 'msg.00087', 'T_WARN');
        }
      }
    }, 'msg.00004', 'L_CFRM');
  }

  /**
   * History icon 클릭시 이력정보 표시
   */
   public click_History(){
    this.formUtil.showHistory(this.detlVo);
  }

}
