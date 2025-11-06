import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PotPtmtQestVo } from '../model/pot-ptmt-qest-vo';
import { FormArray, FormGroup } from '@angular/forms';
import { LoginUserInfoVo } from '../../../../cmm/model/login-user-info-vo';
import { CmmBase, CmmFileMultiUploadComponent, CmmFileService, CmmLocaleService, FileVo, FormUtil, PageHeaderVo, StringUtil } from 'cmm-lib';
import { PotPtmtQestService } from '../service/pot-ptmt-qest.service';
import { PotPtmtQestAnswVo } from '../model/pot-ptmt-qest-answ-vo';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';
import { CmmLoginService } from '../../../../cmm/services/cmm-login.service';


@Component({
  selector: 'pot-ptmt0209002-d',
  templateUrl: './pot-ptmt0209002-d.component.html',
  styleUrls: ['./pot-ptmt0209002-d.component.css']
})
export class PotPtmt0209002DComponent extends CmmBase implements OnInit {
  id: string;
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  public loginUserInfoVo: LoginUserInfoVo;
  public detlVo: PotPtmtQestVo = new PotPtmtQestVo();
  public detlForm: FormGroup;
  public answForm: FormGroup;

  private formUtil: FormUtil;
  public answRegist = false;
  public answVo: PotPtmtQestAnswVo = new PotPtmtQestAnswVo();

  @ViewChild('fileUploader') uploader: CmmFileMultiUploadComponent;
  
  constructor(
      private router: Router,
      private route: ActivatedRoute,
      private potPtmtQestService: PotPtmtQestService,
      private cmmLoginService: CmmLoginService,
      private cmmFileService: CmmFileService,
      private toastr: ToastrService,
      private localeService: CmmLocaleService,
      private modalService: BsModalService,
      public  elRef: ElementRef
    ) { 
      super(elRef, router, route);
      this.loginUserInfoVo = this.cmmLoginService.loginUserInfoVo;
      this.formUtil = new FormUtil(toastr, localeService, modalService);
    }
  
  ngOnInit(): void {
    this.pageHeader.title = 'T_QUES_RSPN_MGMT';
    this.pageHeader.scrnId = this.scrnId;
    this.route.params.subscribe(params => {
      this.id = params['id'];
      console.log('id='+this.id);
      this.detlVo.qestSrno = Number(this.id);
      const formVo = new PotPtmtQestAnswVo();
      this.detlForm = this.formUtil.getMultiFormGroup(this.detlVo
        , [{ field: 'answList', validator: formVo.updateValid, formVo: formVo }]
        , this.detlVo.inputValid);
      this.answForm = this.formUtil.getFormGroup(this.answVo, this.answVo.inputValid);
      this.selectDetail();
    });
    
  }

  
  /**
   * 다중 폼 유효성 검사를 위한 폼 데이터 배열
   */
  get formData(): FormArray {
    const formArr: FormArray = <FormArray>this.detlForm.get('answList');
    return formArr;
  }

  /**
   * 다중폼 컨트롤 초기화
   */
  resetFormArray(){
    const control = <FormArray>this.detlForm.controls['answList'];
    if (control.length > 0) {
      const len = control.length;
      for (let i = 0; i < len; i++) {
        control.removeAt(0);
      }
    }
  }


  /**
   * 답변 수정
   */
  public click_UpdateAnsw(idx: number) {
    if (StringUtil.isBlank(this.detlVo.answList[idx].answCn)) {
      this.formUtil.modalMessage('info', 'msg.01870', 'T_INFO'); // 답변내역을 입력 하십시오.
    } else {
      this.potPtmtQestService.updateQestAnsw(this.detlVo.answList[idx]).subscribe(res => {
        this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
        this.selectDetail();
      });
    }
  }

  /**
   * 답변 삭제
   */
  public click_DeleteAnsw(idx: number) {
    this.formUtil.confirmMessage((confirmResult) => {
      if (confirmResult) {
        this.potPtmtQestService.deleteQestAnsw(this.detlVo.answList[idx]).subscribe(res => {
          this.formUtil.modalMessage('info', 'msg.00086', 'T_INFO');
          this.selectDetail();
        });
      }
    }, 'msg.00004', 'L_CFRM');
  }

  
  /**
   * Q&A 상세조회
   */
  private selectDetail() {
    this.resetFormArray();
    const control = <FormArray>this.detlForm.controls['answList'];
    this.potPtmtQestService.selectQest(this.detlVo).subscribe(res => {
      if (StringUtil.isNotEmpty(res.resultVo)) {
        this.detlVo = res.resultVo;
        for (let i = 0; i < this.detlVo.answList.length; i++) {
          this.detlVo.answList[i].qestSrno = this.detlVo.qestSrno;
          this.detlVo.answList[i].upYn = false;
          const formVo: PotPtmtQestAnswVo = new PotPtmtQestAnswVo();
          const formGroup = this.formUtil.getFormGroup(this.detlVo.answList[i], formVo.updateValid);
          control.push(formGroup);
        }
        this.answRegist = true;
        this.selectFileInfo();
        this.answVo = new PotPtmtQestAnswVo();
      } else {
        this.formUtil.modalMessage('warning', 'msg.01867', 'T_CFRM_RSLT');
        this.detlVo = new PotPtmtQestVo();
        this.detlVo.answList = null;
      }
    });
  }

  /**
   * 첨부파일 조회
   */
  private selectFileInfo() {
    const fileList = [];
    if (this.detlVo.atchFileId) {
      this.cmmFileService.selectFiles(this.detlVo.atchFileId).subscribe(res => {
        const resItems = res.result;
        for (const item of resItems) {
          const fileVo = <FileVo>item;
          fileList.push(fileVo);
        }
        this.uploader.setDownloader(fileList);
      });
    }else {
      this.uploader.setDownloader(fileList);
    }
  }

  /**
  * 답변 등록
  */
  public click_RegistAnsw() {
    this.answVo.qestSrno = this.detlVo.qestSrno;
    const validResult = this.formUtil.formValidMessage(this.answForm, this.answVo);
    if (validResult === 'true') {
      this.potPtmtQestService.insertQestAnsw(this.answVo).subscribe(res => {
        this.formUtil.toastrMessage('info', 'msg.00084', 'T_INFO');
        this.selectDetail();
      });
    } else {
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

    
  /**
   * 답변 수정 폼
   */
  public click_SetUpdateAnsw(idx: number) {
    this.detlVo.answList[idx].upYn = !this.detlVo.answList[idx].upYn;
  }

  /**
   * 이력정보 표시
   */
  public click_History(){
    this.formUtil.showHistory(this.detlVo);
  }

}
