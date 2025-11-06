import { ChangeDetectorRef, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { CmmBase, CmmFileMultiUploadComponent, CmmFileService, CmmLocaleService, FileVo, FormUtil, ObjectUtil, PageHeaderVo, StringUtil } from 'cmm-lib';
import { BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';
import { CmmLoginService } from '../../../cmm/services/cmm-login.service';
import { PotMyptNtarVo } from '../../../pot/mypt/cmmn/model/pot-mypt-ntar-vo';
import { PotPtmtQestAnswVo } from '../../../pot/ptmt/cmmn/model/pot-ptmt-qest-answ-vo';
import { PotPtmtQestService } from '../../../pot/ptmt/cmmn/service/pot-ptmt-qest.service';
import { FormArray, FormGroup } from '@angular/forms';
import { LoginUserInfoVo } from '../../../cmm/model/login-user-info-vo';
import { PotMyptNtarScmiVo } from '../../../pot/mypt/cmmn/model/pot-mypt-ntar-scmi-vo';
import { PotMyptNtarService } from '../../../pot/mypt/cmmn/service/pot-mypt-ntar.service';
import { PotMyptNtarRcogVo } from '../../../pot/mypt/cmmn/model/pot-mypt-ntar-rcog-vo';

@Component({
  selector: 'rtm-comu0600002-d',
  templateUrl: './rtm-comu0600002-d.component.html',
  styleUrls: ['./rtm-comu0600002-d.component.css']
})
export class RtmComu0600002DComponent extends CmmBase implements OnInit {
  id: string;
  public detlVo: PotMyptNtarVo = new PotMyptNtarVo();
  //--
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  public loginUserInfoVo: LoginUserInfoVo;
  public detlForm: FormGroup;
  private formUtil: FormUtil;
  //--
  public isRegist = false; // 등록준비상태
  public detlEdit = false; // 상세영역 수정상태
  public answRegist = false; // 답변준비상태

  public scmiVo: PotMyptNtarScmiVo = new PotMyptNtarScmiVo();
  public scmiForm: FormGroup;

  public twoScmiVo: PotMyptNtarScmiVo = new PotMyptNtarScmiVo();
  public twoScmiForm: FormGroup;
  public twoScmiList: Array<PotMyptNtarScmiVo>;

  @ViewChild('fileUploader') uploader: CmmFileMultiUploadComponent;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private potMyptNtarService: PotMyptNtarService,
    private cmmLoginService: CmmLoginService,
    private cmmFileService: CmmFileService,
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cdr: ChangeDetectorRef,
    public elRef: ElementRef
  ) {
    super(elRef, router, route);
    this.loginUserInfoVo = this.cmmLoginService.loginUserInfoVo;
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit(): void {
    this.pageHeader.title = 'T_BBS';
    this.pageHeader.scrnId = this.scrnId;
    this.route.params.subscribe(params => {
      this.id = params['id'];
      console.log('id=' + this.id);
      if (this.id === '_new') {
        this.detlVo = new PotMyptNtarVo(); // 입력폼 초기화
        this.detlVo.mdpnId = this.loginUserInfoVo.userId;
        this.detlVo.mdpnNm = this.loginUserInfoVo.userNm;
        //        this.uploader.setDownloader([]); 
        this.scmiVo = new PotMyptNtarScmiVo();
        this.twoScmiList = [];

        this.isRegist = true; // 버튼활성화여부 처리
        this.detlEdit = true;
        this.answRegist = false;
        // --
        const formVo = new PotMyptNtarScmiVo();
        this.detlForm = this.formUtil.getMultiFormGroup(this.detlVo
          , [{ field: 'scmiList', validator: formVo.inputValid, formVo: formVo }]
          , this.detlVo.inputValid);
        this.scmiForm = this.formUtil.getFormGroup(this.scmiVo, this.scmiVo.inputValid);
        this.twoScmiForm = this.formUtil.getFormGroup(this.twoScmiVo, this.twoScmiVo.inputValid);
        // -- 
      } else {
        this.detlVo.ntarSrno = Number(this.id);
        const formVo = new PotMyptNtarScmiVo();
        this.detlForm = this.formUtil.getMultiFormGroup(this.detlVo
          , [{ field: 'scmiList', validator: formVo.inputValid, formVo: formVo }]
          , this.detlVo.inputValid);
        this.scmiForm = this.formUtil.getFormGroup(this.scmiVo, this.scmiVo.inputValid);
        this.twoScmiForm = this.formUtil.getFormGroup(this.twoScmiVo, this.twoScmiVo.inputValid);
        this.selectDetail();
      }
    });
  }

  /**
   * 상세 내용 조회
   */
  private selectDetail() {
    this.resetFormArray();
    const control = <FormArray>this.detlForm.controls['scmiList'];
    this.potMyptNtarService.selectNtar(this.detlVo).subscribe(res => {
      if (ObjectUtil.isNotEmpty(res.resultVo)) {
        this.detlVo = res.resultVo;
        if (this.detlVo.mdpnId === this.loginUserInfoVo.userId) {
          this.detlEdit = true;
        } else {
          this.detlEdit = false;
        }
        for (let i = 0; i < this.detlVo.scmiList.length; i++) {
          this.detlVo.scmiList[i].ntarSrno = this.detlVo.ntarSrno;
          this.detlVo.scmiList[i].upYn = false;
          this.detlVo.scmiList[i].twoDepScmiList.forEach((item: PotMyptNtarScmiVo) => {
            item.up2Yn = false;
          });
          const formVo: PotMyptNtarScmiVo = new PotMyptNtarScmiVo();
          const formGroup = this.formUtil.getFormGroup(this.detlVo.scmiList[i], formVo.inputValid);
          control.push(formGroup);
        }
        this.selectFileInfo();
        this.createDynamicScmiList(this.detlVo.scmiList.length); // 댓글목록 생성?
        this.scmiVo = new PotMyptNtarScmiVo();
        this.answRegist = true;
      } else {
        this.formUtil.modalMessage('warning', 'msg.01867', 'T_CFRM_RSLT');
        this.detlVo = new PotMyptNtarVo();
        this.detlVo.scmiList = [];
        this.twoScmiList = [];
      }
    });
  }

  /**
   * 다중 폼 유효성 검사를 위한 폼 데이터 배열
   */
  get formData(): FormArray {
    const formArr: FormArray = <FormArray>this.detlForm.get('scmiList');
    return formArr;
  }

  /**
   * 다중폼 컨트롤 초기화
   */
  private resetFormArray() {
    const control = <FormArray>this.detlForm.controls['scmiList'];
    if (control.length > 0) {
      const len = control.length;
      for (let i = 0; i < len; i++) {
        control.removeAt(0);
      }
    }
  }

  /**
   * 등록
   */
  public click_Regist() {
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if (validResult === 'true') {
      this.detlVo.fileList = this.uploader.uploadedFilesObj;
      this.potMyptNtarService.insertNtar(this.detlVo).subscribe(res => {
        this.formUtil.toastrMessage('info', 'msg.00084', 'T_INFO');
        this._click_List();
      });
    } else {
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * 수정
   */
  public click_Update() {
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if (validResult === 'true') {
      this.detlVo.fileList = this.uploader.uploadedFilesObj;
      this.potMyptNtarService.updateNtar(this.detlVo).subscribe(res => {
        this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
        this.selectDetail();
      });
    } else {
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * 삭제
   */
  public click_Delete() {
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if (validResult === 'true') {
      this.formUtil.confirmMessage((confirmResult) => {
        if (confirmResult) {
          this.potMyptNtarService.deleteNtar(this.detlVo).subscribe(res => {
            this.formUtil.modalMessage('info', 'msg.00086', 'T_INFO');
            this._click_List();
          });
        }
      }, 'msg.00004', 'L_CFRM');
    } else {
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }



  /**
   * 추천
   */
  public click_Rcog() {
    if (this.detlVo.ntarSrno > 0) {
      const rcogVo: PotMyptNtarRcogVo = new PotMyptNtarRcogVo();
      const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
      if (validResult === 'true') {
        rcogVo.ntarSrno = this.detlVo.ntarSrno;
        this.potMyptNtarService.rcogNtar(rcogVo).subscribe(res => {
          this.formUtil.modalMessage('info', 'msg.00285', 'T_INFO');
          //            this.potMyptNtarService_selectNtarList(this.searchVo.pageIndex);
        });
      } else {
        this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
      }
    } else {
      this.formUtil.modalMessage('warning', 'msg.00933', 'T_INFO');
    }
  }

  /**
   * 댓글 등록
   */
  public click_RegistScmi() {
    this.scmiVo.ntarSrno = this.detlVo.ntarSrno;
    this.scmiVo.scmiMdpnId = this.loginUserInfoVo.userId;
    const validResult = this.formUtil.formValidMessage(this.scmiForm, this.scmiVo);
    if (validResult === 'true') {
      this.potMyptNtarService.insertNtarScmi(this.scmiVo).subscribe(res => {
        this.formUtil.toastrMessage('info', 'msg.00084', 'T_INFO');
        this.selectDetail();
      });
    } else {
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  public click_RegistTwoScmi(idx: number) {
    this.twoScmiList[idx].ntarSrno = this.detlVo.ntarSrno;
    this.twoScmiList[idx].uprScmiSrno = this.detlVo.scmiList[idx].scmiSrno;
    this.twoScmiList[idx].scmiMdpnId = this.loginUserInfoVo.userId;
    const validResult = this.formUtil.formValidMessage(this.twoScmiForm, this.twoScmiList[idx]);
    if (validResult === 'true') {
      this.potMyptNtarService.insertNtarScmi(this.twoScmiList[idx]).subscribe(res => {
        this.formUtil.toastrMessage('info', 'msg.00084', 'T_INFO');
        this.selectDetail();
      });
    } else {
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * 댓글 수정
   */
  public click_UpdateScmi(idx: number) {
    if (StringUtil.isBlank(this.detlVo.scmiList[idx].scmiCn)) {
      this.formUtil.modalMessage('info', 'msg.00734', 'T_INFO'); // 댓글 내용은 필수항목입니다.
    } else {
      this.potMyptNtarService.updateNtarScmi(this.detlVo.scmiList[idx]).subscribe(res => {
        this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
        this.selectDetail();
      });
    }
  }

  public click_UpdateTwoScmi(idx: number, jdx: number) {
    if (StringUtil.isBlank(this.detlVo.scmiList[idx].twoDepScmiList[jdx].scmiCn)) {
      this.formUtil.modalMessage('info', 'msg.00734', 'T_INFO'); // 댓글 내용은 필수항목입니다.
    } else {
      this.detlVo.scmiList[idx].twoDepScmiList[jdx].ntarSrno = this.detlVo.scmiList[idx].ntarSrno;
      this.detlVo.scmiList[idx].twoDepScmiList[jdx].uprScmiSrno = this.detlVo.scmiList[idx].scmiSrno;
      this.detlVo.scmiList[idx].twoDepScmiList[jdx].scmiMdpnId = this.loginUserInfoVo.userId;
      this.potMyptNtarService.updateNtarScmi(this.detlVo.scmiList[idx].twoDepScmiList[jdx]).subscribe(res => {
        this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
        this.selectDetail();
      });
    }
  }

  /**
   * 댓글 삭제
   */
  public click_DeleteScmi(idx: number) {
    this.formUtil.confirmMessage((confirmResult) => {
      if (confirmResult) {
        this.potMyptNtarService.deleteNtarScmi(this.detlVo.scmiList[idx]).subscribe(res => {
          this.formUtil.modalMessage('info', 'msg.00086', 'T_INFO');
          this.selectDetail();
        });
      }
    }, 'msg.00004', 'L_CFRM');
  }

  public click_DeleteTwoScmi(idx: number, jdx: number) {
    this.formUtil.confirmMessage((confirmResult) => {
      if (confirmResult) {
        this.detlVo.scmiList[idx].twoDepScmiList[jdx].ntarSrno = this.detlVo.scmiList[idx].ntarSrno;
        this.detlVo.scmiList[idx].twoDepScmiList[jdx].uprScmiSrno = this.detlVo.scmiList[idx].scmiSrno;
        this.potMyptNtarService.deleteNtarScmi(this.detlVo.scmiList[idx].twoDepScmiList[jdx]).subscribe(res => {
          this.formUtil.modalMessage('info', 'msg.00086', 'T_INFO');
          this.selectDetail();
        });
      }
    }, 'msg.00004', 'L_CFRM');
  }

  /**
   * 댓글목록 생성
   */
  public createDynamicScmiList(cnt: number) {
    this.twoScmiList = [];
    for (let i = 0; i < cnt; i++) {
      const scmiVo = new PotMyptNtarScmiVo();
      scmiVo.up2Yn = false;
      this.twoScmiList.push(scmiVo);
    }
  }


  /**
   * 댓글 수정 동적폼 생성
   */
  public click_SetUpdateScmi(idx: number) {
    if (this.detlVo.scmiList[idx].upYn) { // 열린창을 다시 누르면
      this.detlVo.scmiList[idx].upYn = false; // 닫기
    } else { // 닫힌창을 누른 경우
      this.closeScmiInput(); // 다른 모든 댓글창 닫고
      this.detlVo.scmiList[idx].upYn = true; // 열기
    }
    this.cdr.detectChanges();
  }

  public click_SetUpdateTwoScmi(idx: number, jdx: number) {
    if (this.detlVo.scmiList[idx].twoDepScmiList[jdx].up2Yn) { // 열린창을 다시 누르면
      this.detlVo.scmiList[idx].twoDepScmiList[jdx].up2Yn = false; // 닫기
    } else { // 닫힌창을 누른 경우
      this.closeScmiInput(); // 다른 모든 댓글창 닫고
      this.detlVo.scmiList[idx].twoDepScmiList[jdx].up2Yn = true; // 열기
    }
    this.cdr.detectChanges();
  }

  public click_plusScmi(idx: number) {
    if (this.twoScmiList[idx].up2Yn) { // 열린창을 다시 누르면
      this.twoScmiList[idx].up2Yn = false; // 닫기
    } else { // 닫힌창을 누른 경우
      this.closeScmiInput(); // 다른 모든 댓글창 닫고
      this.twoScmiList[idx].up2Yn = true; // 열기
    }
    this.cdr.detectChanges();
  }

  private closeScmiInput() {
    this.detlVo.scmiList = this.detlVo.scmiList.map(item => {
      item.upYn = false;
      return item;
    });

    for (let idx = 0; idx < this.detlVo.scmiList.length; idx++) {
      this.detlVo.scmiList[idx].twoDepScmiList = this.detlVo.scmiList[idx].twoDepScmiList.map(item => {
        item.up2Yn = false;
        return item;
      });
    }

    this.twoScmiList = this.twoScmiList.map(item => {
      item.up2Yn = false;
      return item;
    });
  }

  /**
   * 이력정보 표시
   */
  public click_History() {
    this.formUtil.showHistory(this.detlVo);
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
    } else {
      this.uploader.setDownloader(fileList);
    }
  }
}
