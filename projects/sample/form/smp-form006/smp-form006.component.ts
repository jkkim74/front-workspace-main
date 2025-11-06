import { Component, OnInit, Injectable, AfterViewInit, ElementRef } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';

import { PageHeaderVo } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';

import { CmmCodeService } from 'cmm-lib';
import { ItemInf } from 'cmm-lib';
import { ArrayUtil } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { RadioVo } from '../../model/radio-vo';

@Injectable()
export class SmpForm006ResolveService {
  constructor(
    private cmmCodeService: CmmCodeService
  ) { }

  public codeSet = 'COM_0016, COM_0018, CLR_0014, COM_0040';

  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return this.cmmCodeService.setCodeList(this.codeSet);
  }
}

@Component({
  selector: 'smp-form006',
  templateUrl: './smp-form006.component.html',
  styleUrls: ['./smp-form006.component.css']
})
export class SmpForm006Component extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;

  public radioVo: RadioVo = new RadioVo();
  public radioForm!: FormGroup;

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
    this.pageHeader.title = 'RadioBox';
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

    this.radioForm = this.formUtil.getFormGroup(this.radioVo, this.radioVo.inputValid);
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_Reset();
    });
  }

  public click_Reset(){
    this.radioVo = new RadioVo();
    this.radioVo.readOnly = '02';
    this.radioVo.typeCode = '02';
  }

  public event_changed(value:any){
    this.formUtil.toastrMessage('info', 'changed: ' + JSON.stringify(value), 'T_INFO');
  }

  public click_checkValid(){
    const validResult = this.formUtil.formValidMessage(this.radioForm, this.radioVo);
    if(validResult === 'true'){ // Form Validation 결과 이상이 없는 경우
      this.formUtil.toastrMessage('info', 'Vaidation 결과 이상이 없습니다.', 'EVENT');
    }else{ // 이상이 있는 경우
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

}
