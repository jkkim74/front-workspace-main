import { Component, Injectable, OnInit, AfterViewInit, ChangeDetectorRef, ElementRef } from '@angular/core';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';

import { FormUtil } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';
import { PageHeaderVo } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { ValidVo } from '../../model/valid-vo';

@Injectable()
export class SmpForm011ResolveService {
  constructor(
    private cmmCodeService: CmmCodeService
  ) { }

  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    // 화면 컴포넌트에서 사용될 코드목록을 정의한다.
    return this.cmmCodeService.setCodeList('COL_0014, COL_0013, CLR_0012, CLR_0014');
  }
}

@Component({
  selector: 'smp-form011',
  templateUrl: './smp-form011.component.html',
  styleUrls: ['./smp-form011.component.css']
})
export class SmpForm011Component extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;

  /** Sample Vo */
  public detlVo: ValidVo = new ValidVo();
  public detlForm!: FormGroup;
  /** Required FormControl bind */
  public formRequired:any = {};

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private changeDetector: ChangeDetectorRef,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  /** Page initialize */
  ngOnInit() {
    this.pageHeader.title = 'Validation';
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

  /** Form reset */
  public click_Reset() {
    this.formUtil.changeValidator(this.detlForm, this.detlVo.inputValid);
    this.changeDetector.detectChanges();
    this.formRequired = this.formUtil.getFormRequired(this.detlForm);

    this.detlVo = new ValidVo();
    this.detlVo.required = 'ABCDEF';
    this.detlVo.minLength = 'A';
    this.detlVo.maxLength = 'ABC';
    this.detlVo.byteMin = 'AB';
    this.detlVo.byteMax = 'ABCDEF';
    this.detlVo.lessThan = 99;
    this.detlVo.greaterThan = 11;

    this.detlVo.isDecimal = 123456789.123;
    this.detlVo.patternNumber = 1234567890123.456;
    this.detlVo.email = 'test@test.com';
    this.detlVo.telNumber = '123456789012';
    this.detlVo.isNumber = '123456789012';
    this.detlVo.isAlphabet = 'abcdABCD';
    this.detlVo.isUpperNum = 'ABCD1234';
    this.detlVo.isUpperNum2 = 'ABCD_1234';
    this.detlVo.cntrNo = 'ABCD1234561';
    this.detlVo.hsCd = '123456789012';
    this.detlVo.isTime = '05:42 PM';
    this.detlVo.is24Time = '17:42';
    this.detlVo.isDateTime = '14/02/2022 17:58';
    this.detlVo.isDate = '14/02/2022';
    this.detlVo.nonSpecial = 'ABC!@#$%^';
    this.detlVo.badChar = 'A%B&';
    this.detlVo.equalLength = 'ABC';
    this.detlVo.equalString = 'A1';

    this.detlVo.patternType_clr001 = 'H00012018SAD000001P';
    this.detlVo.patternType_clr002 = 'SDLT12018IMA000001I';
  }

  /**
   * Required Item Check
   */
  public checkRequired(controlNm: string):boolean {
    if (this.formRequired.hasOwnProperty(controlNm)) {
      return this.formRequired[controlNm];
    }else{
      return false;
    }
  }

  /**
   * validation rule 변경
   */
  public click_changeValid(){
    this.detlVo = new ValidVo(); // Form에 매핑되고 있는 vo 초기화 필수
    this.formUtil.changeValidator(this.detlForm, this.detlVo.inputValid2);
    this.changeDetector.detectChanges();
    this.formRequired = this.formUtil.getFormRequired(this.detlForm);
  }

  public click_checkValid() {
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if(validResult === 'true'){ // Form Validation 결과 이상이 없는 경우
      this.formUtil.modalMessage('info', 'Validation 결과 이상이 없습니다.', 'T_INFO');
    }else{ // 이상이 있는 경우
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * Validation Check를 수동으로 하는 경우
   */
  public click_manualValid(controlName){
    const control = this.detlForm.get(controlName);
    control?.clearValidators();
    let validResult = '';
    if(controlName === 'noValid_required'){ // 필수체크는 개별 처리
      const check: any = ValidUtil.required(control!);
      if(check?.required){
        validResult = this.localeService.messageformat('msg.00023'); // 필수항목입니다.
      }
    }else if(controlName === 'noValid_equalLength'){ // 필수체크 외의 항목처리
      control!.setValidators([ValidUtil.equalLength(3), ValidUtil.isAlphabet]);
      validResult = this.formUtil.validTooltip(control!);
    }
    if(validResult){
      this.formUtil.modalMessage('warning', validResult, 'controlName');
    }
  }


}
