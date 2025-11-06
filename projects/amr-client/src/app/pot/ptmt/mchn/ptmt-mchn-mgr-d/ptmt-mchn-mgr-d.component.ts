import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, HostListener, Injectable, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, ActivatedRouteSnapshot, Router, RouterStateSnapshot } from '@angular/router';
import * as wjcCore from '@grapecity/wijmo';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import * as wjcGrid from '@grapecity/wijmo.grid';
import * as wjcGridPdf from '@grapecity/wijmo.grid.pdf';
import * as wjcPdf from '@grapecity/wijmo.pdf';
import { ArrayUtil, CmmBase, CmmCodeService, CmmExcelExportComponent, CmmFileBaseComponent, CmmFileMultiUploadComponent, CmmFileService, CmmImagePopupComponent, CmmLocaleService, CmmModalSelectComponent, CmmNumberinputComponent, CmmPagingComponent, CmmPrintBtnComponent, CmmSelectboxComponent, CmmWjFlexGridComponent, ColumnProvider, DateUtil, FileVo, FormUtil, ItemInf, LocaleConstants, ObjectUtil, PageHeaderVo, PaginationInfoVo, PipeUtil, ValidUtil, WijmoUtil } from 'cmm-lib';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';
// import { CmmLoginService } from '../../../../cmm/services/cmm-login.service';
import { FormArray, FormGroup, FormBuilder } from '@angular/forms';
import { ComMchnCdPopupComponent, WijmoDateinputComponent } from 'com-lib';
import { CmmLoginService } from 'projects/amr-client/src/app/cmm/services/cmm-login.service';
import { LoginUserInfoVo } from '../../../../cmm/model/login-user-info-vo';
import { PotRtmtReceComListVo } from '../../../rtmt/rece/model/pot-rtmt-rece-com-list-vo';
import { PotRtmtReceComService } from '../../../rtmt/rece/service/pot-rtmt-rececom.service';
import { ComInsrVo } from '../../part/model/com-insr-vo';
import { PotPtmtPartsMasterVo } from '../../part/model/pot-ptmt-part-master-vo';
import { PotPtmtRepaVo } from '../../repa/ptmt-repa-mgr/model/pot-ptmt-repa-vo';
import { PotPtmtRepaService } from '../../repa/ptmt-repa-mgr/service/pot-ptmt-repa.service';
import { PotPtmtMchnVo } from '../model/pot-ptmt-mchn-vo';
import { PotPtmtMchnService } from '../service/pot-ptmt-mchn.service';
import { DatePipe } from '@angular/common';
import { isEmpty } from 'lodash';
import { PlatformLocation } from '@angular/common';
import { PrintmchnService } from '../service/printmchn.service';
import { RtPoti0122004a01Component } from 'projects/sample/com/print/rt-poti-0122-004a01/rt-poti-0122-004a01.component';


@Injectable()
export class MchnMgrDResolveService {

  constructor(
    private comCodeService?: CmmCodeService
  ) { }
  // RTM_0001 교육상태
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return Promise.all([
      this.comCodeService.setComCodeList('RTM_0001,POT_0067,COM_0084,COM_0085,POT_0069,POT_0065,COM_0086, POT_0070, COM_0096, COM_0097, COM_0092, COM_0098, COM_0099, COM_0101, COM_0102, COM_0103, COM_0104, POT_0079, POT_0080, COM_0110, COM_0091, POT_0078, COM_0116, POT_0068, COM_0105, COM_0016')
    ]);
  }
}
@Component({
  selector: './ptmt-mchn-mgr-d',
  templateUrl: './ptmt-mchn-mgr-d.component.html',
  styleUrls: ['./ptmt-mchn-mgr-d.component.css']
})
export class MchnMgrDComponent extends CmmBase implements OnInit {
  id: string;
  public detlVo: PotPtmtMchnVo = new PotPtmtMchnVo();
  public conVo: PotPtmtMchnVo = new PotPtmtMchnVo();
  public receVo: PotRtmtReceComListVo = new PotRtmtReceComListVo();
  public repaVo: PotPtmtRepaVo = new PotPtmtRepaVo();
  public searchVoBefore: PotPtmtMchnVo = new PotPtmtMchnVo();
  //--
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  public RtPoti0122004a01Component = RtPoti0122004a01Component;
  public loginUserInfoVo: LoginUserInfoVo;
  public detlForm: FormGroup;
  private formUtil: FormUtil;
  //--
  public isRegist = false; // 등록준비상태
  public isDel = false; // 등록준비상태
  public detlEdit = true; // 상세영역 수정상태
  public answRegist = false; // 답변준비상태
  public printParam: any;

  public scmiVo: PotPtmtMchnVo = new PotPtmtMchnVo();
  public scmiForm: FormGroup;

  public twoScmiVo: PotPtmtMchnVo = new PotPtmtMchnVo();
  public twoScmiForm: FormGroup;
  public twoScmiList: Array<PotPtmtMchnVo>;
  /** 팝업 레퍼런스(메세지창) */
  public popupRef!: BsModalRef;

  public insrList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public wijmoDateinputComponent = WijmoDateinputComponent;

  public itemSource: Array<ItemInf> = [];
  public fileObj: any;
  public fileObj1: any;
  public fileObj2: any;
  public imgLoaded = false;
  public isLong = true;
  public imgArr: Array<any> = [];
  public imgArr1: Array<any> = [];
  public imgArr2: Array<any> = [];
  public mchnIdList: Array<any> = [];
  public imgSrc: any;
  public imgSrc1: any;
  public imgSrc2: any;
  public imgUrl = '';
  public wonders: any;
  public disuse = false;
  public locationActive = false;
  public first = false;
  public end = false;


  public fileTypes: Array<string> = ['jpg', 'png', 'gif'];

  @ViewChild('flexGrid') private flexGrid: CmmWjFlexGridComponent;
  @ViewChild('flexGrid2') private flexGrid2: CmmWjFlexGridComponent;
  @ViewChild('fileUploader') uploader: CmmFileMultiUploadComponent;
  @ViewChild('fileUploader1') uploader1: CmmFileMultiUploadComponent;
  @ViewChild('fileUploader2') uploader2: CmmFileMultiUploadComponent;
  @ViewChild('paging') private paging: CmmPagingComponent;
  @ViewChild('paging2') private paging2: CmmPagingComponent;

  @ViewChild('wrkAgntAmt') public wrkAgntAmt?: CmmNumberinputComponent;
  @ViewChild('wrkPerHr') public wrkPerHr?: CmmNumberinputComponent;
  @ViewChild('wrkUnit') public wrkUnit?: CmmSelectboxComponent;
  @ViewChild('img') public img?: ElementRef;
  // loginUserInfoVo: import("c:/eGovFrameDev-4.1.0-64bit/workspace/front-workspace/projects/amr-client/src/app/cmm/model/login-user-info-vo").LoginUserInfoVo;

  public viewConfig = {
    btnClass: 'default', // The CSS class(es) that will apply to the buttons
    zoomFactor: 0.1, // The amount that the scale will be increased by
    containerBackgroundColor: '#e4dede', // The color to use for the background. This can provided in hex, or rgb(a).
    primaryColor: '', // Color to use for all buttons image.
    wheelZoom: true, // If true, the mouse wheel can be used to zoom in
    allowFullscreen: true, // If true, the fullscreen button will be shown, allowing the user to enter fullscreen mode
    allowKeyboardNavigation: false, // If true, the left / right arrow keys can be used for navigation
    btnIcons: { // The icon classes that will apply to the buttons. By default, font-awesome is used.
      zoomIn: 'fa fa-plus',
      zoomOut: 'fa fa-minus',
      rotateClockwise: 'fa fa-repeat',
      rotateCounterClockwise: 'fa fa-undo',
      next: 'fa fa-arrow-right',
      prev: 'fa fa-arrow-left',
      fullscreen: 'fa fa-arrows-alt',
    },
    btnShow: {
      zoomIn: true,
      zoomOut: true,
      rotateClockwise: true,
      rotateCounterClockwise: true,
      next: false,
      prev: false,
      fullscreen: true
    }
  };

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    // private potRtmtTrngService: PotRtmtTrngService,
    private cmmLoginService: CmmLoginService,
    private cmmFileService: CmmFileService,
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private printmchnService: PrintmchnService,
    private modalService: BsModalService,
    private potPtmtMchnService: PotPtmtMchnService,
    private potRtmtReceComService: PotRtmtReceComService,
    private potPtmtRepaService: PotPtmtRepaService,
    private PlatformLocation: PlatformLocation,
    private cdr: ChangeDetectorRef,
    public elRef: ElementRef


  ) {
    super(elRef, router, route);
    this.loginUserInfoVo = this.cmmLoginService.loginUserInfoVo;
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  @HostListener('window:message', ['$event'])
  onMessage(event: MessageEvent): void {
    // 팝업 창에서 전송한 데이터 수신
    console.log('event.data=' + event.data);
    const result = event.data;
    this.detlVo.longgrpZip = result.zipNo;
    // this.detlVo.roadNoAddr = result.roadAddrPart1 + result.roadAddrPart2;
    this.detlVo.longgrpAddr = result.jibunAddr + " / " + result.addrDetail;
    // this.detlVo.dtlAddr = result.addrDetail;
  }

  ngOnInit(): void {
    this.pageHeader.scrnId = this.scrnId;
    this.route.params.subscribe(params => {
      this.id = params['id'];
      this.detlForm = this.formUtil.getFormGroup(this.detlVo, this.detlVo.inputValid);
      const state = history.state;
      if (state?.searchVo) {
        this.searchVoBefore = state?.searchVo;
      }
      if (state?.mchnIdList) {
        this.locationActive = true;
        this.mchnIdList = state?.mchnIdList;
        console.log(this.mchnIdList);
        const currentIndex = this.mchnIdList.findIndex(item => item === Number(this.id));
        console.log(currentIndex);
        this.first = currentIndex == 0;
        this.end = currentIndex == this.mchnIdList.length - 1
        console.log(this.first, this.end);
      }
      if (this.id === '_new') {
        this.pageHeader.title = 'T_NW_MCHN_RGSTN';
        this.detlVo = new PotPtmtMchnVo(); // 입력폼 초기화
        this.detlVo.mdpnId = this.loginUserInfoVo.userId;
        //   this.detlVo.mdpnNm = this.loginUserInfoVo.userNm;
        //          this.uploader.setDownloader([]); 
        this.scmiVo = new PotPtmtMchnVo();
        this.twoScmiList = [];

        this.isRegist = true; // 버튼활성화여부 처리
        this.detlEdit = true;
        this.detlVo.satRentlYn = 'N';
        this.detlVo.sunRentlYn = 'N';
        this.detlVo.womFrndYn = 'N';
        this.detlVo.mchnStsCd = 'MS0001';
        this.detlVo.rentlOffCd = 'OFF001';
        this.detlVo.oprtTpCd = 'OP0001';
        this.detlVo.wrkUnit = 'RTU001';
        this.detlVo.insrSbjtCd = 'ISB001';
        this.detlVo.spptGovCd = 'SO0001';
        this.detlVo.spptBizCd = 'SB0001';
        this.detlVo.rentlTpCd = 'RTM001';
        this.detlVo.usgTpCd = 'RUS001';
        this.detlVo.pwrSrcCd = 'PW0001';
        this.detlVo.wrkTpCd = 'RUG001';
        this.detlVo.longgrpTpCd = 'LTG001';
        this.detlVo.dutyFreeFuel = 'OIL0001';





        // this.detlVo.spptGovCd = 'SO0001';

        // this.detlVo.spptBizCd = 'SB0001';
        // this.detlVo.rentlTpCd = 'RTM001';
        // this.detlVo.spptGovCd = 'SO0001';



        // --
        const formVo = new PotPtmtMchnVo();
        this.detlForm = this.formUtil.getMultiFormGroup(this.detlVo
          , [{ field: 'scmiList', validator: formVo.inputValid, formVo: formVo }]
          , this.detlVo.inputValid);
        this.scmiForm = this.formUtil.getFormGroup(this.scmiVo, this.scmiVo.inputValid);
        this.twoScmiForm = this.formUtil.getFormGroup(this.twoScmiVo, this.twoScmiVo.inputValid);

        this.cdr.detectChanges();
        this.event_changedOprtTpCd();
        this.changed_rentlTpCd();
        const mchnId = Number(localStorage.getItem('ptmt-mchn-mgr-d-mchnId'));
        if (mchnId) {
          localStorage.removeItem('ptmt-mchn-mgr-d-mchnId'); // 값 삭제
          this.detlVo.mchnId = mchnId;
          this.selectDetailDulicate();
        }
      } else {
        this.pageHeader.title = 'T_MCHN_DTL';
        this.detlEdit = true;
        this.detlVo.mchnId = Number(this.id);

        const formVo = new PotPtmtMchnVo();
        this.detlForm = this.formUtil.getMultiFormGroup(this.detlVo
          , [{ field: 'scmiList', validator: formVo.inputValid, formVo: formVo }]
          , this.detlVo.inputValid);
        this.scmiForm = this.formUtil.getFormGroup(this.scmiVo, this.scmiVo.inputValid);
        this.twoScmiForm = this.formUtil.getFormGroup(this.twoScmiVo, this.twoScmiVo.inputValid);
        this.selectDetail();
      }
    });

  }

  public gridList: wjcCore.CollectionView;
  public gridList1: wjcCore.CollectionView;
  public gridList2: wjcCore.CollectionView;


  /**
   * 세부정보 불러오기
   */
  private selectDetail(): void {
    this.potPtmtMchnService.selectTrng(this.detlVo).subscribe(res => {
      if (ObjectUtil.isNotEmpty(res.resultVo)) {
        if (ObjectUtil.isNotEmpty(res.resultVo.disposalDt)) {
          res.resultVo.disposalDt = PipeUtil.timestamp(res.resultVo.disposalDt);
        }
        res.resultVo.longgrpTel = PipeUtil.phone(res.resultVo.longgrpTel, 'normal');
        res.resultVo.longgrpBizNo = PipeUtil.BusinessNumber(res.resultVo.longgrpBizNo);
        this.detlVo = res.resultVo;
        if (this.detlVo.delYn == 'Y') {
          this.isDel = true;
        }
        this.changed_rentlTpCd();
        if (['MS0002', 'MS0003', 'MS0004', 'MS0005'].includes(this.detlVo.mchnStsCd)) {
          this.detlVo.mchnStsCd = 'MS0001'
        }
        this.selectFileInfo(this.detlVo.picFilepath, this.uploader, () => {
          this.imageLoadCommon(
            this.uploader,
            f => this.fileObj = f,
            s => this.imgSrc = s,
            s => this.imgArr.push(s),
            (id, srno) => this.fileLoadCommon(id, srno, s => this.imgSrc = s, s => this.imgArr.push(s))
          );
        });

        this.selectFileInfo(this.detlVo.picFilepath1, this.uploader1, () => {
          this.imageLoadCommon(
            this.uploader1,
            f => this.fileObj1 = f,
            s => this.imgSrc1 = s,
            s => this.imgArr1.push(s),
            (id, srno) => this.fileLoadCommon(id, srno, s => this.imgSrc1 = s, s => this.imgArr1.push(s))
          );
        });

        this.selectFileInfo(this.detlVo.picFilepath2, this.uploader2, () => {
          this.imageLoadCommon(
            this.uploader2,
            f => this.fileObj2 = f,
            s => this.imgSrc2 = s,
            s => this.imgArr2.push(s),
            (id, srno) => this.fileLoadCommon(id, srno, s => this.imgSrc2 = s, s => this.imgArr2.push(s))
          );
        });

        this.selectInsrsList(this.detlVo.mchnId);

        if (this.detlVo.mchnStsCd == 'MS0010') {
          this.disuse = true;
        }

        if (this.detlVo.rsvsTpCd == 'OP0001') {
          // 임대
          // this.widrwRsn.readOnly = false;
          this.wrkAgntAmt.readOnly = true;
          this.wrkPerHr.readOnly = true;
          this.wrkUnit.readOnly = true;
          this.event_changedOprtTpCd();
        } else {
          // 임작업
          // this.widrwRsn.readOnly = true;
          // this.widrwRsn.value = '';
          this.wrkAgntAmt.readOnly = false;
          this.wrkPerHr.readOnly = false;
          this.wrkUnit.readOnly = false;
        }
        this.cdr.detectChanges();
      } else {

        this.formUtil.modalMessage('warning', 'msg.01867', 'T_CFRM_RSLT');
        this.detlVo = new PotPtmtMchnVo();
      }
    });
  }

  private selectDetailDulicate(): void {
    this.itemSource = [];
    this.potPtmtMchnService.selectDupliacteMchn(this.detlVo).subscribe(res => {
      if (ObjectUtil.isNotEmpty(res.resultVo)) {
        this.detlVo = res.resultVo;
        this.detlVo.picFilepath = "";
        this.detlVo.picFilepath1 = "";
        this.detlVo.picFilepath2 = "";

        if (this.detlVo.rentlTpCd == "RTM003") {
          this.isLong = true;
          this.detlVo.longgrpRentlAmt = 0;
        } else {
          this.isLong = false;
        }

        if (this.detlVo.rsvsTpCd == 'OP0001') {
          // 임대
          // this.widrwRsn.readOnly = false;
          this.wrkAgntAmt.readOnly = true;
          this.wrkPerHr.readOnly = true;
          this.wrkUnit.readOnly = true;
        } else {
          // 임작업
          // this.widrwRsn.readOnly = true;
          // this.widrwRsn.value = '';
          this.wrkAgntAmt.readOnly = false;
          this.wrkPerHr.readOnly = false;
          this.wrkUnit.readOnly = false;
        }
        this.cdr.detectChanges();
        this.event_changedOprtTpCd();

        // this.potPtmtMchnService.selectTrngList(this.conVo).subscribe(res => {
        //   if (ArrayUtil.isNotEmpty(res.resultList)) {
        //     this.gridList = new wjcCore.CollectionView(res.resultList);
        //     this.paging.pagingInfo = res.paginationInfo;
        //   } else {
        //     this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        //     this.gridList = new wjcCore.CollectionView<any>([]);
        //     this.paging.init();
        //   }
        //   this.gridList.currentPosition = -1; // 목록 select 해제
        //   this.conVo = new PotPtmtMchnVo(); // Detail 초기화

        //   this.isRegist = false;
        //   this.detlEdit = false;
        // });
        // this.itemSource = [
        //   { item: '01', itemNm: 'ITEM01' },
        //   { item: '02', itemNm: 'ITEM02' },
        //   { item: '03', itemNm: 'ITEM03' }
        // ];
        // this.detlForm = this.formUtil.getFormGroup(this.detlVo, this.detlVo.inputValid);

      } else {
        this.formUtil.modalMessage('warning', 'msg.03616', 'T_CFRM_RSLT');
        // this.detlVo = new PotPtmtMchnVo();
      }
    });
  }



  /**
   * 첨부파일 조회
   */
  private selectFileInfo(
    atchFileId: string,
    uploader: CmmFileBaseComponent,
    imageLoadCallback: () => void
  ): void {
    const fileList = [];
    if (atchFileId) {
      this.cmmFileService.selectFiles(atchFileId).subscribe(res => {
        const resItems = res.result;
        for (const item of resItems) {
          const fileVo = <FileVo>item;
          fileList.push(fileVo);
        }
        uploader.setDownloader(fileList);
        imageLoadCallback(); // 파일 세팅 후 이미지 로드 실행
      });
    } else {
      uploader.setDownloader(fileList);
      imageLoadCallback();
    }
  }

  click_searchAddr() {
    window.open("/amr/jsp/jusoPopup", "jusoPop", "scrollbars=yes,width=600,height=400");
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


  public click_mchnMasterPopup(cmp: CmmModalSelectComponent) {
    const initParam = {
      inputParam: 'COM_0018'
    };
    this.popupRef = this.modalService.show(ComMchnCdPopupComponent, { class: 'modal-xlg', ignoreBackdropClick: true, initialState: initParam });
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if (this.formUtil.checkClosePopup(this.popupRef)) {
        if (this.popupRef.content.confirm) {
          const outputParam: any = this.popupRef.content.outputParam;
          cmp.value = outputParam.amdNo; // 코드 세팅
          // cmp.valueNm = outputParam.partsNm; // 코드명 세팅
          this.detlVo.workNm = outputParam.workNm;
          this.detlVo.amdNm = outputParam.amdNm;
          this.detlVo.companyNm = outputParam.companyNm;
          this.detlVo.formNm = outputParam.formNm;
          this.detlVo.amdType = outputParam.amdType;

        }
        subscription.unsubscribe();
      }
    });
  }

  /**
   * 등록
   */
  public click_Regist() {
    if (this.detlVo.rentlTpCd == 'RTM003' && !DateUtil.checkDateRange(this.detlVo.longStrYmd, this.detlVo.longEndYmd)) {
      const msg = this.localeService.messageformat('msg.03614', [this.localeService.translate('L_LONG_START'), this.localeService.translate('L_LONG_END')]);
      this.formUtil.modalMessage('warning', msg, 'T_WARN');
      return;
    }
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if (validResult === 'true') {
      const name = '#tm_detlForm_disposalDt';
      const dt_name = '#dt_detlForm_disposalDt';
      this.detlVo.disposalDt = $(dt_name).val() + ' ' + $(name).val();

      this.detlVo.fileList = this.uploader.uploadedFilesObj;
      this.detlVo.fileList1 = this.uploader1.uploadedFilesObj;
      this.detlVo.fileList2 = this.uploader2.uploadedFilesObj;

      this.conVo = JSON.parse(JSON.stringify(this.detlVo));
      this.conVo.mchnId = null;
      this.conVo.longgrpTel = this.conVo.longgrpTel.replaceAll('-', '');
      this.conVo.longgrpBizNo = this.conVo.longgrpBizNo.replaceAll('-', '');
      this.conVo.disposalDt = new Date(this.conVo.disposalDt);
      if (this.conVo.insrSbjtCd === 'ISB001') {
        this.conVo.insrSbjtStrYmd = '';
        this.conVo.insrSbjtEndYmd = '';
      }
      this.potPtmtMchnService.insertTrng(this.conVo).subscribe(res => {
        if (ObjectUtil.isNotEmpty(res.resultVo)) {
          if (res.resultVo.isExist) {
            this.formUtil.modalMessage('warning', "농기계의 상세명, 기대번호, 임대사업소, 그룹명이 동일한 항목이 이미 존재합니다.", 'T_CFRM_RSLT');
          } else {
            this.formUtil.toastrMessage('info', 'msg.00084', 'T_INFO');
            this._click_List();
          }
        }
      });
    } else {
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  public click_Regist2() {
    if (this.detlVo.rentlTpCd == 'RTM003' && !DateUtil.checkDateRange(this.detlVo.longStrYmd, this.detlVo.longEndYmd)) {
      const msg = this.localeService.messageformat('msg.03614', [this.localeService.translate('L_LONG_START'), this.localeService.translate('L_LONG_END')]);
      this.formUtil.modalMessage('warning', msg, 'T_WARN');
      return;
    }
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if (validResult === 'true') {
      const name = '#tm_detlForm_disposalDt';
      const dt_name = '#dt_detlForm_disposalDt';
      this.detlVo.disposalDt = $(dt_name).val() + ' ' + $(name).val();

      this.detlVo.fileList = this.uploader.uploadedFilesObj;
      this.detlVo.fileList1 = this.uploader1.uploadedFilesObj;
      this.detlVo.fileList2 = this.uploader2.uploadedFilesObj;
      this.conVo = JSON.parse(JSON.stringify(this.detlVo));
      this.conVo.mchnId = null;
      this.conVo.longgrpTel = this.conVo.longgrpTel.replaceAll('-', '');
      this.conVo.longgrpBizNo = this.conVo.longgrpBizNo.replaceAll('-', '');
      this.conVo.disposalDt = new Date(this.conVo.disposalDt);
      this.potPtmtMchnService.insertTrng(this.conVo).subscribe(res => {
        if (ObjectUtil.isNotEmpty(res.resultVo)) {
          if (res.resultVo.isExist) {
            this.formUtil.modalMessage('warning', "농기계의 상세명, 기대번호, 임대사업소, 그룹명이 동일한 항목이 이미 존재합니다.", 'T_CFRM_RSLT');
          } else {
            this.formUtil.toastrMessage('info', 'msg.00084', 'T_INFO');
            this.uploader.setUploaderClear();
            this.imgSrc = '/amr/angular/assets/img/no-image.gif';
            this.uploader.setDownloader(new Array<FileVo>);
            this.uploader1.setUploaderClear();
            this.imgSrc1 = '/amr/angular/assets/img/no-image.gif';
            this.uploader1.setDownloader(new Array<FileVo>);
            this.uploader2.setUploaderClear();
            this.imgSrc2 = '/amr/angular/assets/img/no-image.gif';
            this.uploader2.setDownloader(new Array<FileVo>);
          }
        }
      });
    } else {
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  public click_Last() {
    this.itemSource = [];
    this.potPtmtMchnService.selectLastMchn(this.detlVo).subscribe(res => {
      if (ObjectUtil.isNotEmpty(res.resultVo)) {
        this.detlVo = res.resultVo;
        this.detlVo.picFilepath = "";
        this.detlVo.picFilepath1 = "";
        this.detlVo.picFilepath2 = "";

        if (this.detlVo.rsvsTpCd == 'OP0001') {
          // 임대
          // this.widrwRsn.readOnly = false;
          this.wrkAgntAmt.readOnly = true;
          this.wrkPerHr.readOnly = true;
          this.wrkUnit.readOnly = true;
        } else {
          // 임작업
          // this.widrwRsn.readOnly = true;
          // this.widrwRsn.value = '';
          this.wrkAgntAmt.readOnly = false;
          this.wrkPerHr.readOnly = false;
          this.wrkUnit.readOnly = false;
        }
        this.cdr.detectChanges();
        this.event_changedOprtTpCd();

        // this.potPtmtMchnService.selectTrngList(this.conVo).subscribe(res => {
        //   if (ArrayUtil.isNotEmpty(res.resultList)) {
        //     this.gridList = new wjcCore.CollectionView(res.resultList);
        //     this.paging.pagingInfo = res.paginationInfo;
        //   } else {
        //     this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        //     this.gridList = new wjcCore.CollectionView<any>([]);
        //     this.paging.init();
        //   }
        //   this.gridList.currentPosition = -1; // 목록 select 해제
        //   this.conVo = new PotPtmtMchnVo(); // Detail 초기화

        //   this.isRegist = false;
        //   this.detlEdit = false;
        // });
        // this.itemSource = [
        //   { item: '01', itemNm: 'ITEM01' },
        //   { item: '02', itemNm: 'ITEM02' },
        //   { item: '03', itemNm: 'ITEM03' }
        // ];
        // this.detlForm = this.formUtil.getFormGroup(this.detlVo, this.detlVo.inputValid);

      } else {
        this.formUtil.modalMessage('warning', 'msg.03616', 'T_CFRM_RSLT');
        // this.detlVo = new PotPtmtMchnVo();
      }
    });
  }

  /**
 * 수정
 */
  public click_Update() {
    if (this.detlVo.rentlTpCd == 'RTM003' && !DateUtil.checkDateRange(this.detlVo.longStrYmd, this.detlVo.longEndYmd)) {
      const msg = this.localeService.messageformat('msg.03614', [this.localeService.translate('L_LONG_START'), this.localeService.translate('L_LONG_END')]);
      this.formUtil.modalMessage('warning', msg, 'T_WARN');
      return;
    }
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if (validResult === 'true') {
      this.detlVo.fileList = this.uploader.uploadedFilesObj;
      this.detlVo.fileList1 = this.uploader1.uploadedFilesObj;
      this.detlVo.fileList2 = this.uploader2.uploadedFilesObj;

      const name = '#tm_detlForm_disposalDt';
      const dt_name = '#dt_detlForm_disposalDt';
      this.detlVo.disposalDt = $(dt_name).val() + ' ' + $(name).val();
      this.conVo = JSON.parse(JSON.stringify(this.detlVo));
      this.conVo.longgrpTel = this.conVo.longgrpTel.replaceAll('-', '');
      this.conVo.longgrpBizNo = this.conVo.longgrpBizNo.replaceAll('-', '');
      this.conVo.disposalDt = new Date(this.conVo.disposalDt);
      this.potPtmtMchnService.updateTrng(this.conVo).subscribe(res => {
        if (ObjectUtil.isNotEmpty(res.resultVo)) {
          if (res.resultVo.isExist) {
            this.formUtil.modalMessage('warning', "농기계의 상세명, 기대번호, 임대사업소, 그룹명이 동일한 항목이 이미 존재합니다.", 'T_CFRM_RSLT');
          } else {
            this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
            this.detlVo = new PotPtmtMchnVo(); // 입력폼 초기화
            this.detlVo.mchnId = Number(this.id);
            this.selectDetail();
          }
        }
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
          const name = '#tm_detlForm_disposalDt';
          const dt_name = '#dt_detlForm_disposalDt';
          this.detlVo.disposalDt = $(dt_name).val() + ' ' + $(name).val();
          this.detlVo.disposalDt = new Date(this.detlVo.disposalDt);
          this.potPtmtMchnService.deleteTrng(this.detlVo).subscribe(res => {
            this.formUtil.modalMessage('info', 'msg.00086', 'T_INFO');
            this._click_List();
          });
        }
      }, 'msg.00004', 'L_CFRM');
    } else {
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  public click_Restore() {
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if (validResult === 'true') {
      this.formUtil.confirmMessage((confirmResult) => {
        if (confirmResult) {
          const name = '#tm_detlForm_disposalDt';
          const dt_name = '#dt_detlForm_disposalDt';
          this.detlVo.disposalDt = $(dt_name).val() + ' ' + $(name).val();
          this.detlVo.disposalDt = new Date(this.detlVo.disposalDt);
          this.potPtmtMchnService.restoreTrng(this.detlVo).subscribe(res => {
            this.formUtil.modalMessage('info', 'msg.00086', 'T_INFO');
            this._click_List();
          });
        }
      }, '복원 하시겟습니까?', 'L_CFRM');
    } else {
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  public click_Duplicate() {
    localStorage['ptmt-mchn-mgr-d-mchnId'] = this.detlVo.mchnId;
    this.detlVo = new PotPtmtMchnVo();
    this.PlatformLocation.replaceState({ searchVo: JSON.stringify(this.searchVoBefore) }, null, null);
    this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
      this.router.navigate(['/pot/ptmt/mchn/ptmt-mchn-mgr-d/d', '_new'], { replaceUrl: true });
    });
    // .then(() => {
    //   // navigate 후 새로고침
    //   window.location.reload();
    // });
  }

  /**
* 이력정보 표시
*/
  public click_History() {
    this.formUtil.showHistory(this.detlVo);
  }

  /**
   * 임대이력
   * @param flexGrid 
   */
  public event_initGrid(flexGrid: WjFlexGrid) {
    // var s = 'trnStrYmd'.concat('trnEndYmd');
    const gridLayout = [
      { header: 'No.', binding: 'rnum', width: 50, align: 'center' },
      { header: 'L_RSRV_NO', binding: 'rcptSeq', width: 100, align: 'center' },
      // { header: 'L_DLVRY_DT', binding: 'disposalDt', width: '*', align: 'center' },
      // { header: 'L_PART_PURCHS_DT', binding: 'storDt', width: '*', align: 'center' },
      { header: 'L_RSRV_DT', binding: 'rentBgnYmd', width: '*', align: 'center' },
      { header: 'L_XPIR_DT_01', binding: 'rentEndYmd', width: '*', align: 'center' },
      { header: 'L_REPN_NM', binding: 'mbrNm', width: '*', align: 'center' },
      { header: 'L_ID', binding: 'mbrId', width: '*', align: 'center' },
      { header: 'L_RENT_FEE', binding: 'rentlAmt', width: '*', align: 'center' },
      { header: 'L_PAY_FEE', binding: 'payAmt', width: '*', align: 'center' },
      { header: 'L_RENT_STAT', binding: 'odrStsCd', width: '*', align: 'center', dataMap: WijmoUtil.buildDataMap('POT_0078') },
      { header: 'L_EXPRT_MEMO', binding: 'dlvryMm', width: '*', align: 'center' },
      { header: 'L_RCPT_MEOMO', binding: 'storMm', width: '*', align: 'center' },
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
    this.selecRecetList(0);
    flexGrid.itemFormatter = this.flexGrid_itemFormatter;
  }

  private flexGrid_itemFormatter(p: wjcGrid.GridPanel, r: number, c: number, cell: HTMLElement) {
    if (p.cellType === wjcGrid.CellType.Cell) { // regular cells
      const cellValue = p.getCellData(r, c, false);
      const binding = p.columns[c].binding;
      var formatValue = p.getCellData(r, c, true);
      const rowData = p.rows[r].dataItem;
      let html = '';

      switch (binding) {
        case 'disposalDt':
          formatValue = PipeUtil.timestampYYYYMMDD(rowData.disposalDt);
          break;
        case 'storDt':
          formatValue = PipeUtil.timestampYYYYMMDD(rowData.storDt);
          break;
        default:
          break;
      }

      html = '<div>' + formatValue + '</div>';
      if (cell.innerHTML !== html) {
        cell.innerHTML = html;
      }
    }
  }

  /**
   * 임대이력 조회
   */
  public selecRecetList(pageIndex: number) {
    this.receVo.mchnId = parseInt(this.id);
    this.potRtmtReceComService.selectRcecComListEx(this.receVo).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        this.gridList = new wjcCore.CollectionView(res.resultList);
        // this.paging.pagingInfo = res.paginationInfo;
        this.paging.pagingInfo.totalRecordCount = res.resultList.length;
      } else {
        // this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.gridList = new wjcCore.CollectionView<any>([]);
      }
      this.gridList.currentPosition = -1; // 목록 select 해제
      this.receVo = new PotRtmtReceComListVo(); // Detail 초기화
      //      this.uploader.setDownloader([]);
      // this.scmiVo = new PotMyptNtarScmiVo();
    });
  }

  public event_changedPagingInfo(pagingInfo: PaginationInfoVo) {
    // this.formUtil.pagingToVo(this.conVo, pagingInfo);
    // if (pagingInfo.totalRecordCount > 0) {
    //   this.potPtmtMchnService_selectBupaList(this.conVo.pageIndex);
    // }
  }

  public onRemoveClick(index: number): void {
    switch (index) {
      case 0:
        this.imgSrc = '/amr/angular/assets/img/no-image.gif';
        break;
      case 1:
        this.imgSrc1 = '/amr/angular/assets/img/no-image.gif';
        break;
      case 2:
        this.imgSrc2 = '/amr/angular/assets/img/no-image.gif';
        break;
    }
  }

  private clickPreviewPopupCommon(
    filesObj: any,
    setFileObj: (file: any) => void,
    setImgSrc: (src: string) => void,
    pushImgArr: (src: string) => void
  ): void {
    if (filesObj.type === 'removed') {
      setImgSrc('/amr/angular/assets/img/no-image.gif');
      return;
    }

    const fileObj = filesObj.uploadedFilesObj[filesObj.uploadedFilesObj.length - 1];
    setFileObj(fileObj);

    this.cmmFileService.tempImgView(fileObj.tempAtchFileId).subscribe((resp: any) => {
      const file: File = resp;
      const mimeType = file.type;
      if (!mimeType.match(/image\/*/)) {
        console.log('Only images are supported.');
        return;
      }

      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const result = reader.result as string;
        setImgSrc(result);
        pushImgArr(result);
      };
    });
  }

  public click_test(filesObj: any) {
    const initParam = {
      subTitle: 'Test Image',
      fileObj: filesObj,
      // popupHeight: '400px'
    };
    this.popupRef = this.modalService.show(CmmImagePopupComponent, { class: 'modal-md', initialState: initParam });
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if (this.formUtil.checkClosePopup(this.popupRef)) {
        subscription.unsubscribe();
      }
    });
  }

  private imageLoadCommon(
    uploader: CmmFileBaseComponent,
    setFileObj: (any: any) => void,
    setImgSrc: (src: string) => void,
    pushImgArr: (src: string) => void,
    fileLoadFunc: (atchFileId: string, atchFileSrno: string) => void
  ): void {
    try {
      const fileObj = uploader.downloader[0] as any;
      console.log("image load", fileObj);
      setFileObj(fileObj);

      if (fileObj.atchFileId) {
        fileLoadFunc(fileObj.atchFileId, fileObj.atchFileSrno);
      } else {
        const imgSrc = `/cmm/tempImgView.do?tempAtchFileId=${fileObj.tempAtchFileId}`;
        setImgSrc(imgSrc);
        pushImgArr(LocaleConstants.contextRoot + imgSrc);
      }
    } catch (error) {
      console.error("imageLoadCommon error", error);
    }
  }

  private fileLoadCommon(
    atchFileId: string,
    atchFileSrno: string,
    setImgSrc: (src: string) => void,
    pushImgArr: (src: string) => void
  ): void {
    this.cmmFileService.imgView(atchFileId, atchFileSrno).subscribe((resp: any) => {
      const file: File = resp;
      const mimeType = file.type;
      if (!mimeType.match(/image\/*/)) {
        console.log('Only images are supported.');
        return;
      }

      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const result = reader.result as string;
        setImgSrc(result);
        pushImgArr(result);
      };
    });
  }

  public onFileChanged(index: number, filesObj: any) {
    const setFileObj = [f => this.fileObj = f, f => this.fileObj1 = f, f => this.fileObj2 = f][index];
    const setImgSrc = [s => this.imgSrc = s, s => this.imgSrc1 = s, s => this.imgSrc2 = s][index];
    const pushImgArr = [s => this.imgArr.push(s), s => this.imgArr1.push(s), s => this.imgArr2.push(s)][index];

    this.clickPreviewPopupCommon(filesObj, setFileObj, setImgSrc, pushImgArr);
  }


  /**
   * 임대보류
   * @param flexGrid 
   */
  public event_initGrid1(flexGrid: WjFlexGrid) {

    let gridLayout = [];
    gridLayout = [
      { header: 'L_RSRV_NO', binding: 'rcptSeq', width: 100, align: 'center' },
      { header: 'L_ACAP_DT', binding: 'rcptDt', width: '*', align: 'center' },
      { header: 'L_RCPNT', binding: 'rcptUsrId', width: '*', align: 'center' },
      { header: 'L_REPN_NM', binding: 'mbrNm', width: '*', align: 'center' },
      { header: 'L_WRKR', binding: 'workerNm', width: '*', align: 'center' },
      { header: 'L_RSRV_DT', binding: 'rentBgnYmd', width: '*', align: 'center' },
      { header: 'L_XPIR_DT_01', binding: 'rentEndYmd', width: '*', align: 'center' },
      { header: 'L_RNTL_FEE', binding: 'rentlAmt', width: '*', align: 'center' },
      { header: 'L_OTSTD_AMT', binding: 'payAmt', width: '*', align: 'center' },
      { header: 'L_PRCS_STTS', binding: 'odrStsCd', width: '*', align: 'center', dataMap: WijmoUtil.buildDataMap('POT_0078') },
    ];
    WijmoUtil.setGridHeader(flexGrid);
  }

  /**
   * 정비이력
   * @param flexGrid 
   */
  public event_initGrid2(flexGrid: WjFlexGrid) {

    let gridLayout = [];
    gridLayout = [
      { header: this.localeService.translate('No'), binding: 'rnum', width: 70, align: 'center' },
      { header: this.localeService.translate('L_MTN_NO'), binding: 'reprRcptId', width: 100, align: 'center' },
      { header: this.localeService.translate('L_MTN_YMD'), binding: 'reprYmd', width: '*', align: 'center' },
      { header: this.localeService.translate('L_MCHN_NM'), binding: 'amdNm', width: '*', align: 'left' },
      { header: this.localeService.translate('L_MCHN_JOB'), binding: 'workNm', width: '*', align: 'left' },
      { header: this.localeService.translate('L_MCHN_GRP'), binding: 'mchnGrpNm', width: '*', align: 'left' },
      { header: this.localeService.translate('L_MCHN_DTL'), binding: 'mchnDtlNm', width: '*', align: 'left' },
      { header: this.localeService.translate('L_ DFCT_NM'), binding: 'defectNm', width: '*', align: 'left' },
      { header: this.localeService.translate('L_MCHN_CHK_DTL'), binding: 'reprCntnts', width: '*', align: 'left' },
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
    this.potPrtmtRepaService_selectBupaList(0);
  }

  /**
 * 조회 리스트
 */
  public potPrtmtRepaService_selectBupaList(pageIndex: number) {
    // this.conVo.pageIndex = pageIndex;
    this.repaVo.mchnId = this.id;
    this.potPtmtRepaService.selectTrngList(this.repaVo).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        this.gridList2 = new wjcCore.CollectionView(res.resultList);
        // this.paging.pagingInfo = res.paginationInfo;
        this.paging2.pagingInfo.totalRecordCount = res.resultList.length;
      } else {
        // this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.gridList2 = new wjcCore.CollectionView<any>([]);
        this.paging2.init();
      }
      this.gridList2.currentPosition = -1; // 목록 select 해제
      this.repaVo = new PotPtmtRepaVo(); // Detail 초기화
      //      this.uploader.setDownloader([]);

      // this.scmiVo = new PotMyptNtarScmiVo();

      // this.isRegist = false;
      // this.detlEdit = false;
    });
  }

  public event_clickGrid(e: MouseEvent) {
    const ht: wjcGrid.HitTestInfo = this.flexGrid2.hitTest(e);
    //console.log('ht='+ht);
    console.log('wjcGrid.CellType[ht.cellType]=' + wjcGrid.CellType[ht.cellType]);
    if (wjcGrid.CellType.Cell === ht.cellType) {
      try {
        let conVo = new PotPtmtRepaVo();
        conVo = ObjectUtil.copy(this.gridList2.currentItem);
        console.log(conVo);
        this.router.navigate(['../../../../repa/ptmt-repa-mgr-d/d', conVo.reprRcptId], { relativeTo: this.route });
      } catch (error) {
      }
    }
  }
  /**
   * 출고량, 출고단가 입력시 출고금액 자동 설정
   */
  public event_cellEditEnded(editGrid: WjFlexGrid, event: wjcGrid.CellRangeEventArgs) {
    // const newVal = editGrid.getCellData(event.row, event.col, false); // 포맷되지 않은 데이터
    // const formatVal = editGrid.getCellData(event.row, event.col, true);
    if (event.col == 6 || event.col == 7) {
      // var partsQty = editGrid.getCellData(event.row, 4, false);
      // var reprQty = editGrid.getCellData(event.row, 6, false);
      // if (reprQty > partsQty) { // 출고량이 재고량보다 많은지 확인
      //   this.formUtil.modalMessage('warning', 'msg.03595', 'T_WARNfrr');
      //   editGrid.setCellData(event.row, 6, 0);
      // } else {
      //   var sum = editGrid.getCellData(event.row, 6, false) * editGrid.getCellData(event.row, 7, false);
      //   editGrid.setCellData(event.row, 8, sum);
      // }
      var sum = editGrid.getCellData(event.row, 6, false) * editGrid.getCellData(event.row, 7, false);
      editGrid.setCellData(event.row, 8, sum);
    }
  }

  public click_insertEditRow(editList: wjcCore.CollectionView) {
    let addItem;
    addItem = new ComInsrVo();
    editList.beginUpdate();
    editList.addNew(addItem, true);
    editList.endUpdate(); // 변경된 itemList를 그리드에 반영
  }

  /**
   * row Delete Button Event
   */
  public click_deleteEditRow(editList: wjcCore.CollectionView) {
    editList.beginUpdate();
    for (let i = editList.items.length - 1; i >= 0; i--) {
      const item: PotPtmtPartsMasterVo = editList.items[i];
      if (item.chkSel) editList.remove(item);
    }
    editList.endUpdate(); // 변경된 itemList를 그리드에 반영
  }

  private selectInsrsList(mchnId: number) {
    this.potPtmtMchnService.selectInsrList(mchnId).subscribe(res => {
      this.insrList = new wjcCore.CollectionView(ArrayUtil.fill(res.resultList, 'chkSel', false)); // 조회결과 Grid세팅
      console.debug('res=' + res);
    });
  }

  public click_applyAll(editList: wjcCore.CollectionView) {
    let isUpdate = true;
    for (let index = 0; index < editList.items.length; index++) {
      const element = editList.items[index];
      if (isEmpty(element.maintFromYmd) || isEmpty(element.maintToYmd)) {
        this.formUtil.modalMessage('warning', 'msg.00014', 'T_WARN');
        return;
      }
      if (!DateUtil.checkDateRange(element.maintFromYmd, element.maintToYmd)) {
        this.formUtil.modalMessage('warning', 'msg.01230', 'T_WARN');
        return;
      }
    }


    if (editList.items.length == 0) {
      this.potPtmtMchnService.applyDeleteAll(this.detlVo.mchnId).subscribe(res => {
        if (res.result === 'success') {
          this.selectDetail();
          this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
        }
      });
    } else {
      ArrayUtil.fill(editList.items, 'mchnId', this.detlVo.mchnId);
      this.potPtmtMchnService.applyAll(editList.items).subscribe(res => {
        if (res.result === 'success') {
          this.selectDetail();
          this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
        }
      });
    }
  }

  public event_selectTab(tabIndex: number, event: any) {
    if (!event.hasOwnProperty('tabset')) {
      return;
    }
  }

  public event_changedOprtTpCd() {
    console.log(this.detlVo.oprtTpCd);
    if (this.id !== '_new') {
      if (this.detlVo.oprtTpCd == 'OP0001') {
        // 임대
        // this.widrwRsn.readOnly = false;
        this.wrkAgntAmt.readOnly = true;
        this.wrkPerHr.readOnly = true;
        this.wrkUnit.readOnly = true;
      } else {
        // 임작업
        // this.widrwRsn.readOnly = true;
        // this.widrwRsn.value = '';
        this.wrkAgntAmt.readOnly = false;
        this.wrkPerHr.readOnly = false;
        this.wrkUnit.readOnly = false;
        this.wrkAgntAmt.value = 0;
        this.wrkPerHr.value = 0;
      }
    }
  }

  public changed_rentlTpCd() {
    // 장기임대시
    if (this.detlVo.rentlTpCd == "RTM003") {
      this.isLong = true;
    } else {
      this.isLong = false;
    }
  }

  public handleEvent(event: CustomEvent) {
    // console.log(`${event.name} has been click on img ${event.imageIndex + 1}`);

    // switch (event.name) {
    //   case 'print':
    //     console.log('run print logic');
    //     break;
    // }
  }

  /**
  * Excel 출력: 목록형태로 출력
  */
  public click_exportListGroupExcel(excelExport: CmmExcelExportComponent) {
    const excelLayout = [
      { header: 'No.', binding: 'rnum', width: 50, align: 'center' },
      { header: 'L_RSRV_NO', binding: 'rcptSeq', width: 100, align: 'center' },
      { header: 'L_RSRV_DT', binding: 'rentBgnYmd', width: 150, align: 'center' },
      { header: 'L_XPIR_DT_01', binding: 'rentEndYmd', width: 150, align: 'center' },
      { header: 'L_REPN_NM', binding: 'mbrNm', width: 100, align: 'center' },
      { header: 'L_ID', binding: 'mbrId', width: 100, align: 'center' },
      { header: 'L_RENT_FEE', binding: 'rentlAmt', width: 120, align: 'center' },
      { header: 'L_PAY_FEE', binding: 'payAmt', width: 120, align: 'center' },
      { header: 'L_EXPRT_MEMO', binding: 'dlvryMm', width: 200, align: 'center' },
      { header: 'L_RCPT_MEOMO', binding: 'storMm', width: 200, align: 'center' },
    ];
    // const excelLayout = this.gridLayout;
    excelExport.initialize(excelLayout); // 출력형식 지정
    excelExport.dataList = this.gridList; // 조회결과 세팅 및 출력
    // excelExport.fileName = this.detlVo.userNm + '(' + this.detlVo.userId + ')_임대이력.xlsx';
    excelExport.fileName = this.detlVo.mchnDtlNm + '_임대이력.xlsx'; // 파일 명 수정 필요
    excelExport.download();
  }

  /**
   * GridList PDF 출력
   */

  public exportPDF_Grid(flexGrid: WjFlexGrid) {
    console.log(this.gridList);
    const grid = new wjcGrid.FlexGrid('#grid'); // 헤더및 목록
    console.log(grid);
    try {
      const columns = [ // Detail 목록 설정
        { header: this.localeService.translate('No.'), binding: 'rnum', width: 50, align: 'center' },
        { header: this.localeService.translate('L_RSRV_NO'), binding: 'rcptSeq', width: 100, align: 'center' },
        { header: this.localeService.translate('L_RSRV_DT'), binding: 'rentBgnYmd', width: 150, align: 'center' },
        { header: this.localeService.translate('L_XPIR_DT_01'), binding: 'rentEndYmd', width: 150, align: 'center' },
        { header: this.localeService.translate('L_REPN_NM'), binding: 'mbrNm', width: 100, align: 'center' },
        { header: this.localeService.translate('L_ID'), binding: 'mbrId', width: 100, align: 'center' },
        { header: this.localeService.translate('L_RENT_FEE'), binding: 'rentlAmt', width: 120, align: 'center' },
        { header: this.localeService.translate('L_PAY_FEE'), binding: 'payAmt', width: 120, align: 'center' },
        { header: this.localeService.translate('L_EXPRT_MEMO'), binding: 'dlvryMm', width: 200, align: 'center' },
        { header: this.localeService.translate('L_RCPT_MEOMO'), binding: 'storMm', width: 200, align: 'center' },
      ];
      // const gridTitle = this.localeService.translate('T_MBMT_LIST');

      grid.initialize({
        autoGenerateColumns: false,
        allowMerging: wjcGrid.AllowMerging.All,
        columns: columns,
        headersVisibility: wjcGrid.HeadersVisibility.Column,
        itemsSource: this.gridList // 조회결과 세팅 및 출력
      });

      // const gridTitle = '[ FlexGrid Title ]';

      // wjcGridPdf.FlexGridPdfConverter.export(grid, this.localeService.translate('T_MBMT_LIST') + '.pdf', {
      wjcGridPdf.FlexGridPdfConverter.export(grid, this.detlVo.mchnDtlNm + '_임대이력', { // 파일 명 수정 필요
        maxPages: 10,
        exportMode: wjcGridPdf.ExportMode.All,
        scaleMode: wjcGridPdf.ScaleMode.PageWidth,
        // customCellContent: true, // Grid출력시 설정된 itemFormatter 적용 여부
        embeddedFonts: [
          {
            source: "/amr/angular/assets/font/malgun.ttf",
            name: "malgun",
            style: "normal",
            weight: "normal",
            sansSerif: true
          }
        ],
        documentOptions: {
          pageSettings: {
            layout: wjcPdf.PdfPageOrientation.Landscape,
            size: wjcPdf.PdfPageSize.A4,
          },
          header: {

            declarative: {
              // text: gridTitle + '\t&[Page]\\&[Pages]'
              text: '\t&[Page]\\&[Pages]',

            }
          },
          footer: {
            declarative: {
              text: '\t&[Page]\\&[Pages]'
            }
          },
          info: {
            author: 'C1',
            title: 'PdfDocument sample',
            keywords: 'PDF, C1, sample',
            subject: 'PdfDocument'
          }
        },
        styles: {
          cellStyle: {
            backgroundColor: '#ffffff',
            borderColor: '#c6c6c6',
            font: {
              family: "malgun"
            }
          },
          altCellStyle: {
            backgroundColor: '#f9f9f9'
          },
          groupCellStyle: {
            backgroundColor: '#dddddd'
          },
          headerCellStyle: {
            backgroundColor: '#eaeaea'
          }
        }
      });
    } finally {
      if (grid) {
        grid.dispose();
      }
    }
  }

  /**
  * Excel 출력: 목록형태로 출력
  */
  public click_exportrentListGroupExcel(excelExport: CmmExcelExportComponent) {
    const excelLayout = [
      { header: 'No.', binding: 'rnum', width: 50, align: 'center' },
      { header: 'L_MTN_NO', binding: 'reprRcptId', width: 100, align: 'center' },
      { header: 'L_MTN_YMD', binding: 'reprYmd', width: 150, align: 'center' },
      { header: 'L_MTN_YMD', binding: 'reprYmd', width: 150, align: 'center' },
      { header: 'L_ DFCT_NM', binding: 'defectNm', width: 200, align: 'center' },
      { header: 'L_MCHN_CHK_DTL', binding: 'reprCntnts', width: 70, align: 'center' },
      { header: 'L_PART_TRANS_QUA', binding: 'partsTotCnt', width: 90, align: 'center' },
      { header: 'L_TRANS_AMT', binding: 'paidAmt', width: 120, align: 'center' },
      { header: 'L_PYBL_YN', binding: 'paidAmt', width: 120, align: 'center' },
      { header: 'L_WRKR', binding: 'reprRp', width: 100, align: 'center' },
    ];
    // const excelLayout = this.gridLayout;
    excelExport.initialize(excelLayout); // 출력형식 지정
    excelExport.dataList = this.gridList2; // 조회결과 세팅 및 출력
    // excelExport.fileName = this.detlVo.userNm + '(' + this.detlVo.userId + ')_임대이력.xlsx';
    excelExport.fileName = this.detlVo.mchnDtlNm + '_정비이력.xlsx'; // 파일명 변경 필요
    excelExport.download();
  }

  /**
   * GridList PDF 출력
   */

  public exportPDF_rentGrid(flexGrid: WjFlexGrid) {
    console.log(this.gridList);
    const grid = new wjcGrid.FlexGrid('#grid'); // 헤더및 목록
    console.log(grid);
    try {
      const columns = [ // Detail 목록 설정
        { header: this.localeService.translate('No.'), binding: 'rnum', width: 50, align: 'center' },
        { header: this.localeService.translate('L_MTN_NO'), binding: 'reprRcptId', width: 100, align: 'center' },
        { header: this.localeService.translate('L_MTN_YMD'), binding: 'reprYmd', width: 150, align: 'center' },
        { header: this.localeService.translate('L_MTN_YMD'), binding: 'reprYmd', width: 150, align: 'center' },
        { header: this.localeService.translate('L_ DFCT_NM'), binding: 'defectNm', width: 200, align: 'center' },
        { header: this.localeService.translate('L_MCHN_CHK_DTL'), binding: 'reprCntnts', width: 70, align: 'center' },
        { header: this.localeService.translate('L_PART_TRANS_QUA'), binding: 'partsTotCnt', width: 90, align: 'center' },
        { header: this.localeService.translate('L_TRANS_AMT'), binding: 'paidAmt', width: 120, align: 'center' },
        { header: this.localeService.translate('L_PYBL_YN'), binding: 'paidAmt', width: 120, align: 'center' },
        { header: this.localeService.translate('L_WRKR'), binding: 'reprRp', width: 100, align: 'center' },
      ];
      // const gridTitle = this.localeService.translate('T_MBMT_LIST');

      grid.initialize({
        autoGenerateColumns: false,
        allowMerging: wjcGrid.AllowMerging.All,
        columns: columns,
        headersVisibility: wjcGrid.HeadersVisibility.Column,
        itemsSource: this.gridList2 // 조회결과 세팅 및 출력
      });

      // const gridTitle = '[ FlexGrid Title ]';

      // wjcGridPdf.FlexGridPdfConverter.export(grid, this.localeService.translate('T_MBMT_LIST') + '.pdf', {
      wjcGridPdf.FlexGridPdfConverter.export(grid, this.detlVo.mchnDtlNm + '_정비이력', {  // 파일명 변경 필요
        maxPages: 10,
        exportMode: wjcGridPdf.ExportMode.All,
        scaleMode: wjcGridPdf.ScaleMode.PageWidth,
        // customCellContent: true, // Grid출력시 설정된 itemFormatter 적용 여부
        embeddedFonts: [
          {
            source: "/amr/angular/assets/font/malgun.ttf",
            name: "malgun",
            style: "normal",
            weight: "normal",
            sansSerif: true
          }
        ],
        documentOptions: {
          pageSettings: {
            layout: wjcPdf.PdfPageOrientation.Landscape,
            size: wjcPdf.PdfPageSize.A4,
          },
          header: {

            declarative: {
              // text: gridTitle + '\t&[Page]\\&[Pages]'
              text: '\t&[Page]\\&[Pages]',

            }
          },
          footer: {
            declarative: {
              text: '\t&[Page]\\&[Pages]'
            }
          },
          info: {
            author: 'C1',
            title: 'PdfDocument sample',
            keywords: 'PDF, C1, sample',
            subject: 'PdfDocument'
          }
        },
        styles: {
          cellStyle: {
            backgroundColor: '#ffffff',
            borderColor: '#c6c6c6',
            font: {
              family: "malgun"
            }
          },
          altCellStyle: {
            backgroundColor: '#f9f9f9'
          },
          groupCellStyle: {
            backgroundColor: '#dddddd'
          },
          headerCellStyle: {
            backgroundColor: '#eaeaea'
          }
        }
      });
    } finally {
      if (grid) {
        grid.dispose();
      }
    }
  }

  public blured_longgrpTel() {
    this.detlVo.longgrpTel = PipeUtil.phone(this.detlVo.longgrpTel, 'normal');
  }
  public blured_longgrpBizNo() {
    this.detlVo.longgrpBizNo = PipeUtil.BusinessNumber(this.detlVo.longgrpBizNo);
  }

  public click_printAllPopup(printSad: CmmPrintBtnComponent) {
    const selectedRowData = this.detlVo;

    if (selectedRowData != null) {
      this.printmchnService.processAndPrint(selectedRowData);
    }
  }

  public click_mchnManagement() {
    const selectedRowData = this.detlVo;
    if (selectedRowData != null) {
      this.printmchnService.mchnManagePrint(selectedRowData);
    }
  }

  public changed_mchnStsCd(event: any) {
    if (this.detlVo.mchnStsCd == 'MS0010') {
      this.disuse = true;
    } else {
      this.disuse = false;
    }
  }


  _click_Before() {
    try {
      // 현재 mchnId가 mchnList에서 몇 번째에 있는지 찾음
      const currentIndex = this.mchnIdList.findIndex(item => item === this.detlVo.mchnId);

      // 이전 항목이 있는 경우에만 처리
      if (currentIndex > 0) {
        const prevMchnId = this.mchnIdList[currentIndex - 1];

        this.PlatformLocation.replaceState({ searchVo: JSON.stringify(this.searchVoBefore) }, null, null);

        // 이전 mchnId로 상세 페이지 이동
        this.router.navigate(['/pot/ptmt/mchn/ptmt-mchn-mgr-d/d', prevMchnId], {
          state: { mchnIdList : this.mchnIdList, searchVo: this.searchVoBefore }
        });
      }
    } catch (error) {
    }
  }

  _click_After() {
    try {
      // 현재 mchnId가 mchnList에서 몇 번째에 있는지 찾음
      const currentIndex = this.mchnIdList.findIndex(item => item === this.detlVo.mchnId);

      // 이전 항목이 있는 경우에만 처리
      if (currentIndex < this.mchnIdList.length - 1) {
        const prevMchnId = this.mchnIdList[currentIndex + 1];

        this.PlatformLocation.replaceState({ searchVo: JSON.stringify(this.searchVoBefore) }, null, null);

        // 이전 mchnId로 상세 페이지 이동
        this.router.navigate(['/pot/ptmt/mchn/ptmt-mchn-mgr-d/d', prevMchnId], {
          state: { mchnIdList : this.mchnIdList, searchVo: this.searchVoBefore }
        });
      }
    } catch (error) {
    }
  }

  click_List() {
    this.PlatformLocation.replaceState({ searchVo: JSON.stringify(this.searchVoBefore) }, null, null);
    this.router.navigate(['/pot/ptmt/mchn/ptmt-mchn-mgr'], {
      state: { searchVo: this.searchVoBefore }
    });
  }

}