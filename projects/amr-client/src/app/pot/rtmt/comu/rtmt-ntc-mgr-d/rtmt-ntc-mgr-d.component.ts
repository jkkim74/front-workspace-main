import { AfterViewInit, Component, ElementRef, Injectable, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, ActivatedRouteSnapshot, Router, RouterStateSnapshot } from '@angular/router';
import { CmmBase, CmmCodeService, CmmFileMultiUploadComponent, CmmFileService, CmmLocaleService, FileVo, FormUtil, PageHeaderVo, StringUtil } from 'cmm-lib';
import { BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';
import { PotRtmtNtcMgrService } from '../service/pot-rtmt-ntcmgr.service';
import { AbstractControl, FormGroup } from '@angular/forms';
import { PotRtmtNtcMgrVo } from '../model/pot-rtmt-ntcmgr-vo';
import { LoginUserInfoVo } from '../../../../cmm/model/login-user-info-vo';
import { CmmLoginService } from '../../../../cmm/services/cmm-login.service';
import { PlatformLocation } from '@angular/common';


@Injectable()
export class RtmtNtcMgrDResolveService {
  constructor(
    private comCodeService: CmmCodeService
  ) { }

  public codeSet = 'POT_0004, POT_0052, COM_0016, COM_0033, COM_9309';
  // COM_9309: 공지사항 처리상태코드
  // D01(접수), I01(결재요청), J02(반려/재검토), J03(기각), N03(완료)
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return this.comCodeService.setCodeList(this.codeSet);
  }
}


@Component({
  selector: 'rtmt-ntc-mgr-d',
  templateUrl: './rtmt-ntc-mgr-d.component.html',
  styleUrls: ['./rtmt-ntc-mgr-d.component.css']
})
export class RtmtNtcMgrDComponent extends CmmBase implements OnInit, AfterViewInit {
  id: string;
  public detlVo: PotRtmtNtcMgrVo = new PotRtmtNtcMgrVo();
  //--
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  public searchVoBefore: PotRtmtNtcMgrVo = new PotRtmtNtcMgrVo();
  public loginUserInfoVo: LoginUserInfoVo;
  public detlForm: FormGroup;
  private formUtil: FormUtil;
  public ntcMtrSrnoList: Array<any> = [];
  //--
  public detlEdit = true; // 상세영역 수정상태
  public isRegist = false; // 등록준비상태
  public isBlt = false; // 등록준비상태
  public locationActive = false;
  public first = false;
  public end = false;
  @ViewChild('fileUploader') uploader: CmmFileMultiUploadComponent;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmLoginService: CmmLoginService,
    private cmmCodeService: CmmCodeService,
    private cmmFileService: CmmFileService,
    private potPtmtNtcMtrService: PotRtmtNtcMgrService,
    private router: Router,
    private route: ActivatedRoute,
    private PlatformLocation: PlatformLocation,
    public elRef: ElementRef
  ) {
    super(elRef, router, route);
    this.loginUserInfoVo = this.cmmLoginService.loginUserInfoVo;
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }
  ngAfterViewInit(): void {
    /*
    setTimeout(()=>{
    });
    */
  }

  ngOnInit(): void {
    this.pageHeader.scrnId = this.scrnId;
    this.route.params.subscribe(params => {
      this.id = params['id'];
      console.log('id=' + this.id);
      const state = history.state;
      if (state?.searchVo) {
        this.searchVoBefore = state?.searchVo;
      }
      if (state?.ntcMtrSrnoList) {
        this.locationActive = true;
        this.ntcMtrSrnoList = state?.ntcMtrSrnoList;
        console.log(this.ntcMtrSrnoList);
        const currentIndex = this.ntcMtrSrnoList.findIndex(item => item === Number(this.id));
        console.log(currentIndex);
        this.first = currentIndex == 0;
        this.end = currentIndex == this.ntcMtrSrnoList.length - 1
        console.log(this.first, this.end);
      }
      if (this.id === '_new') {
        this.pageHeader.title = '공지사항 신규등록';
        this.isRegist = true;
        this.detlForm = this.formUtil.getFormGroup(this.detlVo, this.detlVo.inputValid);
        this.detlVo.mdpnId = this.loginUserInfoVo.userNm;
      } else {
        this.pageHeader.title = 'T_NTC_DTL';
        this.detlVo.ntcMtrSrno = Number(this.id);
        const formVo = new PotRtmtNtcMgrVo();
        this.detlForm = this.formUtil.getFormGroup(this.detlVo, this.detlVo.inputValid);
        this.selectDetail();
      }
      const ppupBltnYnCtrl = this.detlForm.get('ppupBltnYn');
      const ppupEndDateCtrl = this.detlForm.get('bltnEndYmd');

      if (ppupBltnYnCtrl && ppupEndDateCtrl) {
        // 최초 상태 제어
        this.updateEndDateField(ppupBltnYnCtrl.value, ppupEndDateCtrl);

        // 변경 시 반응
        ppupBltnYnCtrl.valueChanges.subscribe(value => {
          this.updateEndDateField(value, ppupEndDateCtrl);
        });
      }
    });
  }
  private updateEndDateField(value: string, endDateCtrl: AbstractControl) {
    if (value === 'Y') {
      this.isBlt = false;
    } else {
      this.isBlt = true;
      // endDateCtrl.setValue(null); // 또는 '' 초기화 방식에 맞게
    }
  }

  /**
   * 상세 내용 조회
   */
  private selectDetail() {
    // 공자시항 상세정보 조회 및 조회횟수 증가
    this.potPtmtNtcMtrService.selectNtcmtr(this.detlVo).subscribe(res => {
      if (StringUtil.isNotEmpty(res.resultVo)) {
        this.detlVo = res.resultVo;
        this.selectFileInfo();
        this.detlEdit = true;
      } else {
        this.formUtil.modalMessage('warning', 'msg.01867', 'T_CFRM_RSLT');
      }
    });
  }


  /**
   * 등록
   */
  public click_Regist() {
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if (validResult === 'true') {
      this.detlVo.fileList = this.uploader.uploadedFilesObj;
      this.potPtmtNtcMtrService.insertNtcmtr(this.detlVo).subscribe(res => {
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
      this.potPtmtNtcMtrService.updateNtcmtr(this.detlVo).subscribe(res => {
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
          this.potPtmtNtcMtrService.deleteNtcmtr(this.detlVo).subscribe(res => {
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

  /**
   * 이력정보 표시
   */
  public click_History() {
    this.formUtil.showHistory(this.detlVo);
  }

  _click_Before() {
    try {
      // 현재 mchnId가 mchnList에서 몇 번째에 있는지 찾음
      const currentIndex = this.ntcMtrSrnoList.findIndex(item => item === this.detlVo.ntcMtrSrno);

      // 이전 항목이 있는 경우에만 처리
      if (currentIndex > 0) {
        const prevMchnId = this.ntcMtrSrnoList[currentIndex - 1];

        this.PlatformLocation.replaceState({ searchVo: JSON.stringify(this.searchVoBefore) }, null, null);

        // 이전 mchnId로 상세 페이지 이동
        this.router.navigate(['/pot/rtmt/comu/rtmt-ntc-mgr-d/d', prevMchnId], {
          state: { ntcMtrSrnoList: this.ntcMtrSrnoList, searchVo: this.searchVoBefore }
        });
      }
    } catch (error) {
    }
  }

  _click_After() {
    try {
      // 현재 mchnId가 mchnList에서 몇 번째에 있는지 찾음
      const currentIndex = this.ntcMtrSrnoList.findIndex(item => item === this.detlVo.ntcMtrSrno);

      // 이전 항목이 있는 경우에만 처리
      if (currentIndex < this.ntcMtrSrnoList.length - 1) {
        const prevMchnId = this.ntcMtrSrnoList[currentIndex + 1];

        this.PlatformLocation.replaceState({ searchVo: JSON.stringify(this.searchVoBefore) }, null, null);

        // 이전 mchnId로 상세 페이지 이동
        this.router.navigate(['/pot/rtmt/comu/rtmt-ntc-mgr-d/d', prevMchnId], {
          state: { ntcMtrSrnoList: this.ntcMtrSrnoList, searchVo: this.searchVoBefore }
        });
      }
    } catch (error) {
    }
  }

  click_List() {
    this.PlatformLocation.replaceState({ searchVo: JSON.stringify(this.searchVoBefore) }, null, null);
    this.router.navigate(['/pot/rtmt/comu/rtmt-ntc-mgr'], {
      state: { searchVo: this.searchVoBefore }
    });
  }
}
