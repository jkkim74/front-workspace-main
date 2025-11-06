import { Component, OnInit, Injectable, AfterViewInit, ElementRef } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

import { PageHeaderVo } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { BsModalService } from 'ngx-bootstrap/modal';
import { CmmCodeService } from 'cmm-lib';
import { ItemInf } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { ArrayUtil } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { CheckVo } from '../../model/check-vo';

@Injectable()
export class SmpForm005ResolveService {
  constructor(
    private cmmCodeService: CmmCodeService
  ) { }

  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    // 화면 컴포넌트에서 사용될 코드목록을 정의한다.
    return this.cmmCodeService.setCodeList('COM_0040, COM_0036, COM_0018, CLR_0014, POT_0002');
  }
}

@Component({
  selector: 'smp-form005',
  templateUrl: './smp-form005.component.html',
  styleUrls: ['./smp-form005.component.css']
})
export class SmpForm005Component extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;

  public checkVo: CheckVo = new CheckVo();
  public checkForm!: FormGroup;

  public itemSource: Array<ItemInf> = [];

  /** 생성자 */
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

  ngOnInit() {
    this.pageHeader.title = 'CheckBox';
    this.pageHeader.scrnId = this.scrnId;
    this.pageHeader.pageGuide = [
      
    ];

    // 하드코딩된 itemSource
    this.itemSource = [
      {item: '01', itemNm: 'ITEM01'},
      {item: '02', itemNm: 'ITEM02'},
      {item: '03', itemNm: 'ITEM03'}
    ];
    this.itemSource = ArrayUtil.insert(this.itemSource, 3, {item: '04', itemNm: 'ITEM04'});

    this.checkForm = this.formUtil.getFormGroup(this.checkVo, this.checkVo.inputValid);
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_Reset();
    });
  }

  public click_Reset(){
    this.checkVo = new CheckVo();
    this.checkVo.readOnly = ['02', '03'];
    this.checkVo.typeCode = ['02', '03'];
    this.checkVo.typeCodeLabel = ['02', '03'];
    this.checkVo.checkyn2 = 'Y';
  }

  public event_changed(value:any){
    this.formUtil.toastrMessage('info', 'changed: ' + JSON.stringify(value), 'T_INFO');
  }

  public click_checkValid(){
    const validResult = this.formUtil.formValidMessage(this.checkForm, this.checkVo);
    if(validResult === 'true'){ // Form Validation 결과 이상이 없는 경우
      this.formUtil.toastrMessage('info', 'Vaidation 결과 이상이 없습니다.', 'EVENT');
    }else{ // 이상이 있는 경우
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

}
