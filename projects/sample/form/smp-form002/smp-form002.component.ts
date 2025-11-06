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
import { TextVo } from '../../model/text-vo';

@Injectable()
export class SmpForm002ResolveService {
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
  selector: 'smp-form002',
  templateUrl: './smp-form002.component.html',
  styleUrls: ['./smp-form002.component.css']
})
export class SmpForm002Component extends CmmBase implements OnInit, AfterViewInit {
  /** 페이지 헤더 */
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  /** Form Util */
  public formUtil: FormUtil;

  public textVo: TextVo = new TextVo();
  public textForm!: FormGroup;
  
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
    this.pageHeader.title = 'TextInput';
    this.pageHeader.scrnId = this.scrnId;
    this.pageHeader.pageGuide = [
      
    ];    

    this.textForm = this.formUtil.getFormGroup(this.textVo, this.textVo.inputValid);
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_Reset();
    });
  }

  public click_Reset(){
    this.textVo = new TextVo();
    this.textVo.noPattern = '';

    this.textVo.hsCd = '010121000000';
    this.textVo.col001 = 'CMDP22018AMD000001I';
    this.textVo.clr001 = 'H00012018SAD000001P';
    this.textVo.cag001 = 'A00012018CAG000001I';
    this.textVo.selectbox = 'COM';
    

    this.textVo.sadRefNo = 'SDLT12018IMA000001I';
    this.textVo.cagMgmtNo = 'A000120180000010001001';
    this.textVo.hblRgsrNo = 'A000120180000010001';
    this.textVo.extrcRqstNo = 'A000120180000010001';
    this.textVo.extrcRprtNo = 'A000120180000010001';
    this.textVo.mnfsMdfyRqstNo = 'A000120180000010001';
    this.textVo.lclrRqstNo = 'ABC!!';
    this.textVo.ldunRqstNo = 'A0001201800000101';
    this.textVo.ldunRprtNo = 'A0001201800000101';
    this.textVo.loadRqstNo = 'A000120180000010001';
    this.textVo.loadModyRqstNo = 'A000120180000010001';
    this.textVo.loadRprtNo = 'A0001201800000101';
    this.textVo.trnhRqstNo = 'A000120180000010001';
    
    
    this.textVo.tinNo = 'M123456789012A';
  }

  public click_checkValid(){
    const validResult = this.formUtil.formValidMessage(this.textForm, this.textVo);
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
