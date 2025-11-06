import { Component, OnInit, AfterViewInit, ElementRef } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';

import { CmmBase } from 'cmm-lib';
import { PageHeaderVo } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';

import { FormUtil } from 'cmm-lib';
import { DateUtil } from 'cmm-lib';
import { DicesSampleService } from '../../services/dices-sample.service';
import { DateVo } from '../../model/date-vo';
import { SmpComCodeVo } from '../../com/model/smp-com-code-vo';

@Component({
  selector: 'smp-form004',
  templateUrl: './smp-form004.component.html',
  styleUrls: ['./smp-form004.component.css']
})

export class SmpForm004Component extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;

  public dateVo: DateVo = new DateVo();
  public dateForm!: FormGroup;
  public maxDate = DateUtil.getToday();
  public minDate = DateUtil.getToday();

  public searchRange: Array<string> = [];

  public isRouted = false;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private dicesSampleService: DicesSampleService, // 화면 라우팅을 위한 공유서비스
    private router: Router,
    private activateRoute: ActivatedRoute,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.pageHeader.title = 'DateInput';
    this.pageHeader.scrnId = this.scrnId;
    this.pageHeader.pageGuide = [
      
    ];

    // 메뉴를 통하지 않고 화면간 이동인 경우
    this.sub = this.activateRoute.queryParams.subscribe(params => {
      const caller = params['caller'];
      if(caller === 'SMP-GRID002'){
        const sendParam:SmpComCodeVo = this.dicesSampleService.grid002Param.sendParam;
        this.formUtil.toastrMessage('info', caller + '로부터 화면이 이동되었습니다. 목록버튼이 보여집니다. : ' + sendParam.comnCd, 'T_INFO');
        this.isRouted = true;
      }
    });

    // formGroup1 지정
    /*this.comCodeForm1 = new FormBuilder().group(this.comCodeVo1);
    this.comCodeForm1.controls.comnCdNm.valueChanges.subscribe(e=>{
      console.log('e='+e);
    });*/
    this.dateForm = this.formUtil.getFormGroup(this.dateVo, this.dateVo.inputValid);
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_Reset();
    });
  }

  public click_Reset() {
    this.dateVo = new DateVo();
    this.dateVo.dateinput = DateUtil.getToday();
    this.dateVo.readOnly = DateUtil.getToday();
    this.dateVo.dateSelect = DateUtil.getToday();
    this.dateVo.yearinput = '2023';
  }

  public event_changedDate(value){
    this.formUtil.toastrMessage('info', 'changed: ' + value, 'T_INFO');
  }

  public event_changedDaterange(value){
    this.formUtil.toastrMessage('info', 'changed: ' + JSON.stringify(value), 'T_INFO');
  }

  public click_routeGrid002(){
    this.formUtil.toastrMessage('success', `목록으로 이동합니다.`, '[linkText]');
    const caller = this.pageHeader.scrnId;
    this.router.navigate(['/sample/grid/smp-grid002'], {queryParams: {caller: caller}});
  }

  public click_checkValid(){
    const validResult = this.formUtil.formValidMessage(this.dateForm, this.dateVo);
    if(validResult === 'true'){ // Form Validation 결과 이상이 없는 경우
      this.formUtil.toastrMessage('info', 'Vaidation 결과 이상이 없습니다.', 'EVENT');
    }else{ // 이상이 있는 경우
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

}
