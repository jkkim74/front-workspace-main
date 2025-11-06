import { Component, Injectable, OnInit, AfterViewInit, EventEmitter } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';

import { StringUtil } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { SmpCodeVo } from '../../../model/smp-code-vo';

@Injectable()
export class SmpLoadDetlResolveService {
  constructor(
    private cmmCodeService: CmmCodeService
  ) { }

  public codeSet = 'COM_0016, COM_0022';
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    // 화면 컴포넌트에서 사용될 코드목록을 정의한다.
    return this.cmmCodeService.setCodeList(this.codeSet);
  }
}

@Component({
  selector: 'smp-load-detl',
  templateUrl: './smp-load-detl.component.html',
  styleUrls: ['./smp-load-detl.component.css']
})
export class SmpLoadDetlComponent implements OnInit, AfterViewInit {
  public detlVo: SmpCodeVo = new SmpCodeVo();
  public detlForm!: FormGroup;
  public detlEdit = false; // 상세영역 수정상태
  public outputEvent: EventEmitter<any> = new EventEmitter();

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
