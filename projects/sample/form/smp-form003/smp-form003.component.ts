import { Component, OnInit, AfterViewInit, ElementRef, Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';

import { PageHeaderVo } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { NumberVo } from '../../model/number-vo';

@Injectable()
export class SmpForm003ResolveService {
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
  selector: 'smp-form003',
  templateUrl: './smp-form003.component.html',
  styleUrls: ['./smp-form003.component.css']
})
export class SmpForm003Component extends CmmBase implements OnInit, AfterViewInit {
  /** 페이지 헤더 */
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  /** Form Util */
  public formUtil: FormUtil;

  public numberVo: NumberVo = new NumberVo();
  public numberForm!: FormGroup;
  
  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit(): void {
    this.pageHeader.title = 'NumberInput';
    this.pageHeader.scrnId = this.scrnId;
    this.pageHeader.pageGuide = [
      
    ];    

    this.numberForm = this.formUtil.getFormGroup(this.numberVo, this.numberVo.inputValid);
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_Reset();
    });
  }

  public click_Reset(){
    this.numberVo = new NumberVo();
    this.numberVo.num = 123456789012345.67;
    this.numberVo.int = 12345678901234567;
    this.numberVo.n2 = 12345.12;
    this.numberVo.n6 = 12345.123456;
    this.numberVo.max = 999;
    this.numberVo.maxLen = 123;
    this.numberVo.nullable = null;
    this.numberVo.selectbox = 'COM';
  }

  public click_checkValid(){
    const validResult = this.formUtil.formValidMessage(this.numberForm, this.numberVo);
    if(validResult === 'true'){ // Form Validation 결과 이상이 없는 경우
      this.formUtil.toastrMessage('info', 'Vaidation 결과 이상이 없습니다.', 'EVENT');
    }else{ // 이상이 있는 경우
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  public event_blured(value:any){
    this.formUtil.toastrMessage('info', 'blured : ' + value, 'EVENT');
  }
}
