import { ChangeDetectorRef, Component, ElementRef, Injectable, OnInit, ViewChild } from '@angular/core';
import { Router, ActivatedRoute, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { ArrayUtil, CmmBase, CmmCodeService, CmmFileMultiUploadComponent, CmmFileService, CmmLocaleService, CmmPrintBtnComponent, CmmWjFlexGridComponent, ColumnProvider, FileVo, FormUtil, ItemInf, ObjectUtil, PageHeaderVo, PaginationInfoVo, PipeUtil, StringUtil, WijmoUtil } from 'cmm-lib';
import { BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';
// import { CmmLoginService } from '../../../../cmm/services/cmm-login.service';
import { FormArray, FormGroup } from '@angular/forms';
// import { LoginUserInfoVo } from '../../../../cmm/model/login-user-info-vo';
import { CmmLoginService } from 'projects/amr-client/src/app/cmm/services/cmm-login.service';
import { PotRtmtReceService } from '../../rece/service/pot-rtmt-rece.service';
import { ComCertVo } from '../../../symt/mbmt/model/com-cert-vo';
import { ComTrnVo } from '../../../symt/mbmt/model/com-trn-vo';
import { LoginUserInfoVo } from 'projects/amr-client/src/app/cmm/model/login-user-info-vo';
import { RtmtReceDResolveService } from '../../rece/rtmt-rece-mgr-d/rtmt-rece-mgr-d.component';
import { PotRtmtReceComVo } from '../../rece/model/pot-rtmt-rece-com-vo';
import { PotRtmtReceComService } from '../../rece/service/pot-rtmt-rececom.service';
import { PotRtmtReceComIdVo } from '../../rece/model/pot-rtmt-rece-com-id-vo';
import { PotRtmtReceVo } from '../../rece/model/pot-rtmt-rece-vo';
import { PotRtmtReceComListVo } from '../../rece/model/pot-rtmt-rece-com-list-vo';
import { PotRtmtReceDeliveryVo } from '../../rece/model/pot-rtmt-rece-delivery-vo';
import { size } from 'lodash';
import { PrintService } from '../../rece/service/print.service';
import { RtClri0103017s01Component } from "projects/sample/com/print/rt-clri-0103-017s01/rt-clri-0103-017s01.component";
import { RtClri0103019s01Component } from "projects/sample/com/print/rt-clri-0103-019s01/rt-clri-0103-019s01.component";


@Injectable()
export class RtmtWorkComMgrDResolveService {

  constructor(
    private comCodeService?: CmmCodeService
  ) { }
  // RTM_0001 교육상태
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return Promise.all([
      this.comCodeService.setComCodeList('POT_0078, POT_0070, COM_0107, POT_0065, COM_0090, POT_0071, POT_0081, RTM_0002, COM_0116, RTM_0004')
    ]);
  }
}
@Component({
  selector: 'rtmt-work-com-mgr-d',
  templateUrl: './rtmt-work-com-mgr-d.component.html',
  styleUrls: ['./rtmt-work-com-mgr-d.component.css']
})
export class RtmtWorkComMgrDComponent extends CmmBase implements OnInit {
  id: string;
  public searchVo: PotRtmtReceComVo = new PotRtmtReceComVo();
  public detlVo: PotRtmtReceComVo = new PotRtmtReceComVo();
  public searchVo1: PotRtmtReceDeliveryVo = new PotRtmtReceDeliveryVo();
  public IdVo: PotRtmtReceComIdVo = new PotRtmtReceComIdVo();

  public isAgrPrint = false;
  public isSafePrint = false;

  public coAGRPrint = false;
  public coSafePrint = false;

  public reserveRentl = false;

  public RtClri0103017s01Component = RtClri0103017s01Component;
  public RtClri0103019s01Component = RtClri0103019s01Component;
  //--
  public conVo: PotRtmtReceVo = new PotRtmtReceVo();
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  public itemSource2: Array<ItemInf> = [];
  public loginUserInfoVo: LoginUserInfoVo;
  public detlForm: FormGroup;
  private formUtil: FormUtil;
  //--
  public isRegist = false; // 등록준비상태
  public detlEdit = false; // 상세영역 수정상태
  public answRegist = false; // 답변준비상태
  public isIn = false;
  public isDlvry = false;

  public printParam: any;

  public scmiForm: FormGroup;
  public pot0067DataMap;
  public pot0068DataMap;
  public rentlTpCd = 'RTM001';

  public insrList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public certList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public trnList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  @ViewChild('flexGrid') private flexGrid: CmmWjFlexGridComponent;
  @ViewChild('fileUploader') uploader: CmmFileMultiUploadComponent;
  //    loginUserInfoVo: import("c:/eGovFrameDev-4.1.0-64bit/workspace/front-workspace/projects/amr-client/src/app/cmm/model/login-user-info-vo").LoginUserInfoVo;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    // private potRtmtTrngService: PotRtmtTrngService,
    private cmmLoginService: CmmLoginService,
    private cmmCodeService: CmmCodeService,
    private printService: PrintService,
    private cmmFileService: CmmFileService,
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private potRtmtReceComService: PotRtmtReceComService,
    private potRtmtReceService: PotRtmtReceService,
    private cdr: ChangeDetectorRef,
    public elRef: ElementRef


  ) {
    super(elRef, router, route);
    this.loginUserInfoVo = this.cmmLoginService.loginUserInfoVo;
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit(): void {
    this.pageHeader.title = '농작업이력'; // 농작업이력
    // this.pageHeader.scrnId = this.scrnId;
    this.route.params.subscribe(params => {
      this.pot0067DataMap = WijmoUtil.buildDataMap('POT_0067', 'CODELABEL', 'select');
      this.pot0068DataMap = WijmoUtil.buildDataMap('POT_0068', 'CODELABEL', 'select');
      this.id = params['id'];
      console.log('id=' + this.id);
      this.detlForm = this.formUtil.getFormGroup(this.detlVo, this.detlVo.inputValid);

      this.coAGRPrint = this.cmmCodeService.getParam("P_PRINT_AGR") === "Y";
      this.coSafePrint = this.cmmCodeService.getParam("P_PRINT_SAFE") === "Y";
      this.reserveRentl = this.cmmCodeService.getParam("P_RESERVE_RENTL") === 'Y';

      this.detlVo.rcptSeq = this.id;
      this.IdVo.rcptSeq = this.id;
      this.detlForm = this.formUtil.getFormGroup(this.detlVo, this.detlVo.inputValid);
      this.potPrtmtBupaService_selectBupaList();
      this.selectDetail();
      {
      }
    });
  }
  public gridList: wjcCore.CollectionView;

  public potPrtmtBupaService_selectBupaList() {
    let itemSource = [];
    this.potRtmtReceService.selectDeliService(this.searchVo1).subscribe(resWkType => {
      if (StringUtil.isNotEmpty(resWkType.resultList)) {
        let elementWkType = resWkType.resultList;
        for (let index = 0; index < size(elementWkType); index++) {
          // elementWkType[index].wkType
          if (StringUtil.isNotBlank(elementWkType[index].daId)) {
            itemSource.push({ item: elementWkType[index].daId, itemNm: elementWkType[index].daNm });
          }
          // this.itemSource.push({ item: '직접입력', itemNm: '직접입력' });
        }
      }
      // itemSource.push({ item: '기타', itemNm: '기타' });
      // itemSource.push({ item: '직접입력', itemNm: '직접입력' });
      this.itemSource2 = itemSource;
    });
  }


  /**
   * 세부정보 불러오기
   */
  private selectDetail(): void {
    this.potRtmtReceComService.selectRcecCom(this.detlVo).subscribe(res => {
      if (ObjectUtil.isNotEmpty(res.resultVo)) {
        this.detlVo = res.resultVo;
        this.detlVo.dlvryDt = PipeUtil.timestamp(this.detlVo.dlvryDt);
        this.detlVo.storDt = PipeUtil.timestamp(this.detlVo.storDt);

        this.detlVo.phoneNumber = this.phoneFormatter(this.detlVo);
        this.detlVo.mobileNumber = this.mobileFormatter(this.detlVo);
        this.detlVo.reductionRate = this.detlVo.reductionRate * 100;
        console.log(this.detlVo.dlvryType);
        if (this.detlVo.dlvryType == 'DLI001') {
          this.isDlvry = false;
        } else {
          this.isDlvry = true;
        }
        if (this.detlVo.odrStsCd == 'ODR004') {
          this.isIn = true;
          this.isAgrPrint = true;
          this.isSafePrint = true;
        } else {
          this.isIn = false;
          this.isAgrPrint = false;
          this.isSafePrint = false;
        }
        // PipeUtil.timestamp(historyVo.frstRgsrDttm);

      } else {
        this.formUtil.modalMessage('warning', 'msg.01867', 'T_CFRM_RSLT');
        this.detlVo = new PotRtmtReceComVo();
      }
    });
  }


  /**
   * 입고취소
   */
  public click_Cancel() {
    this.conVo.rcptSeq = this.detlVo.rcptSeq;
    this.conVo.rentEndYmd = this.detlVo.rentEndYmd;
    this.conVo.rentlTpCd = this.detlVo.rentlTpCd;
    this.conVo.odrStsCd = this.detlVo.odrStsCd;
    this.conVo.ycgMbrNo = this.detlVo.ycgMbrNo;
    this.conVo.rentlOffCd = this.detlVo.rentlOffCd;
    this.potRtmtReceService.selectRcptSeqEnd(this.conVo).subscribe((res) => {
      const itemCount = res.resultList.length;
      this.conVo = JSON.parse(JSON.stringify(this.detlVo));
      this.conVo.dlvryDt = new Date(this.conVo.dlvryDt);
      this.conVo.rcptDt = new Date(this.conVo.dlvryDt);
      this.conVo.storDt = new Date(this.conVo.storDt);

      const processCancellation = (isAll: boolean) => {
        const cancelService = isAll
          ? this.potRtmtReceService.cancelRcecInCancelAll(this.conVo)
          : this.potRtmtReceService.cancelRcecInCancel(this.conVo);

        cancelService.subscribe((res) => {
          if (ObjectUtil.isNotEmpty(res.resultVo)) {
            this.formUtil.toastrMessage("info", "msg.00085", "T_INFO");
          } else {
            this.formUtil.toastrMessage("warning", "msg.01424", "T_WARN");
          }
          this._click_List();
        });
      };

      const confirmIndividualCancel = () => {
        this.formUtil.confirmMessage((confirmResult) => {
          if (confirmResult) {
            processCancellation(false);
          }
        }, "msg.03610", "T_WARN");
      };

      if (itemCount > 1) {
        this.formUtil.confirmMessage(
          (confirmResult) => {
            if (confirmResult) {
              processCancellation(true);
            } else {
              confirmIndividualCancel();
            }
          },
          `동일한 일자에 입고한 농기계가 ${itemCount}건 있습니다. 일괄입고취소 하겠습니까?`,
          "T_WARN"
        );
      } else {
        confirmIndividualCancel();
      }
    });
  }

  /**
   * 다중 폼 유효성 검사를 위한 폼 데이터 배열
   */
  //   get formData(): FormArray {
  //   const formArr: FormArray = <FormArray>this.detlForm.get('scmiList');
  //   return formArr;
  // }

  /**
   * 다중폼 컨트롤 초기화
   */
  private resetFormArray() {
    //   const control = <FormArray>this.detlForm.controls['scmiList'];
    //   if (control.length > 0) {
    //     const len = control.length;
    //     for (let i = 0; i < len; i++) {
    //       control.removeAt(0);
    //     }
    //   }
  }
  public click_insertEditRow(editList: wjcCore.CollectionView, type: string) {
    let addItem;
    // switch (type){
    //   case 'insr' :
    //     addItem = new ComInsrVo();
    //     break;
    //   case 'cert':
    //     addItem = new ComCertVo();
    //     break;
    //   case 'trn':
    //     addItem = new ComTrnVo();
    //     break;
    //   case '신청내역':
    //     break;
    // }
    // editList.beginUpdate();
    // editList.addNew(addItem, true);
    // editList.endUpdate(); // 변경된 itemList를 그리드에 반영
  }

  private selectInsrsList(userId: string) {
    // this.potSymtMemberService.selectInsrList(userId).subscribe(res => {
    //   this.insrList = new wjcCore.CollectionView(ArrayUtil.fill(res.resultList, 'chkSel', false)); // 조회결과 Grid세팅
    //   console.debug('res='+res);
    // });
  }

  public click_applyAll(editList: wjcCore.CollectionView, type: string) {
    // if(editList.items.length==0){
    //   this.potSymtMemberService.applyDeleteAll(this.detlVo.userId, type).subscribe(res => {
    //     if(res.result === 'success'){
    //       this.formUtil.modalMessage('info', 'msg.01940', 'T_INFO');
    //     }
    //   });
    // }else{
    //   ArrayUtil.fill(editList.items, 'userId', this.detlVo.userId);
    //   this.potSymtMemberService.applyAll(editList.items, type).subscribe(res => {
    //     if(res.result === 'success'){
    //       this.formUtil.modalMessage('info', 'msg.01940', 'T_INFO');
    //     }
    //   });
    // }
  }

  public click_deleteEditRow(editList: wjcCore.CollectionView, type: string) {
    // editList.beginUpdate();
    // switch (type){
    //   case 'insr' :
    //     for(let i = editList.items.length-1; i>=0; i--){
    //       const item: ComInsrVo = editList.items[i];
    //       if(item.chkSel) editList.remove(item);
    //     }
    //     break;
    //   case 'cert':
    //     for(let i = editList.items.length-1; i>=0; i--){
    //       const item: ComCertVo = editList.items[i];
    //       if(item.chkSel) editList.remove(item);
    //     }
    //     break;
    //   case 'trn':
    //     for(let i = editList.items.length-1; i>=0; i--){
    //       const item: ComTrnVo = editList.items[i];
    //       if(item.chkSel) editList.remove(item);
    //     }
    //     break;
    //   case '신청내역':
    //     break;
    // }

    // editList.endUpdate(); // 변경된 itemList를 그리드에 반영
  }


  public event_initGrid(flexGrid: WjFlexGrid) {
    // var s = 'trnStrYmd'.concat('trnEndYmd');
    const gridLayout = [
      { header: 'L_RSRV_NO', binding: 'rcptSeq', width: 100, align: 'center' },
      { header: 'L_REPN_NM', binding: 'rcptDt', width: '*', align: 'center' },
      { header: 'L_RSRV_DT', binding: 'rcptUsrId', width: '*', align: 'center' },
      { header: 'L_ACAP_DT', binding: 'mbrNm', width: '*', align: 'center' },
      { header: 'L_DLVRY_DT', binding: 'rcptUsrId', width: '*', align: 'center' },
      { header: 'L_RENTL_END_YMD', binding: 'rent_bgn_ymd', width: '*', align: 'center' },
      { header: 'L_ACTL_RENTL_END_YMD', binding: 'faxNo', width: '*', align: 'center' },
      { header: 'L_RSN', binding: 'faxNo', width: '1.5*', align: 'center' },
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
    this.PotRtmtReceService_selectBupaList(0);
  }

  public PotRtmtReceService_selectBupaList(pageIndex: number) {
    // this.searchVo.pageIndex = pageIndex;
    // this.potPtmtMchnService.selectTrngList(this.searchVo).subscribe(res => {
    //   if (ArrayUtil.isNotEmpty(res.resultList)) {
    //     this.gridList = new wjcCore.CollectionView(res.resultList);
    //     this.paging.pagingInfo = res.paginationInfo;
    //   } else {
    //     this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
    //     this.gridList = new wjcCore.CollectionView<any>([]);
    //     this.paging.init();
    //   }
    //   this.gridList.currentPosition = -1; // 목록 select 해제
    //   this.detlVo = new PotPtmtMchnVo(); // Detail 초기화
    //   //      this.uploader.setDownloader([]);

    //   // this.scmiVo = new PotMyptNtarScmiVo();

    //   this.isRegist = false;
    //   this.detlEdit = false;
    // });
  }


  public event_clickGrid(e: MouseEvent) {
    const ht: wjcGrid.HitTestInfo = this.flexGrid.hitTest(e);
    console.log('ht=' + ht);
    console.log('wjcGrid.CellType[ht.cellType]=' + wjcGrid.CellType[ht.cellType]);
    // if (wjcGrid.CellType.ColumnHeader !== ht.cellType) {
    //   this.detlVo = ObjectUtil.copy(this.gridList.currentItem);
    //   this.router.navigate(['./d', this.detlVo.agncyId], { relativeTo: this.route });
    // }
  }

  public event_changedPagingInfo(pagingInfo: PaginationInfoVo) {
    // this.formUtil.pagingToVo(this.searchVo, pagingInfo);
    // if (pagingInfo.totalRecordCount > 0) {
    //   this.potPtmtMchnService_selectBupaList(this.searchVo.pageIndex);
    // }
  }
  /**
   * 등록
   */
  public click_Regist() {
    //   const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    //   if (validResult === 'true') {
    //     this.potPtmtRepaService.insertTrng(this.detlVo).subscribe(res => {
    //       this.formUtil.toastrMessage('info', 'msg.00084', 'T_INFO');
    //       this._click_List();
    //     });
    //   } else {
    //     this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    //   }
  }


  private mobileFormatter(outputParam: any): string {
    var formatValue = '';

    formatValue = outputParam.celPhFst + '-' + outputParam.celPhMdl + '-' + outputParam.celPhLst;
    if (formatValue === '--') formatValue = '';
    return formatValue;
  }

  private phoneFormatter(outputParam: any): string {
    var formatValue = '';

    formatValue = outputParam.phNoFst + '-' + outputParam.phNoMdl + '-' + outputParam.phNoLst;
    if (formatValue === '--') formatValue = '';
    return formatValue;
  }

  /**
   * 삭제
   */
  public click_Delete() {
    // const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    // if (validResult === 'true') {
    //   this.formUtil.confirmMessage((confirmResult) => {
    //     if (confirmResult) {
    //       this.potPtmtRepaService.deleteTrng(this.detlVo).subscribe(res => {
    //         this.formUtil.modalMessage('info', 'msg.00086', 'T_INFO');
    //         this._click_List();
    //       });
    //     }
    //   }, 'msg.00004', 'L_CFRM');
    // } else {
    //   this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    // }
  }

  /**
   * 이력정보 표시
   */
  public click_History() {
    this.formUtil.showHistory(this.detlVo);
  }

  public event_selectTab(tabIndex: number, event: any) {
    if (!event.hasOwnProperty('tabset')) {
      return;
    }
  }

  public changed_dlvryAgent(e: any) {
    if (this.detlVo.dlvryType == 'DLI001') {
      console.log('DLI001');
      this.isDlvry = false;
    } else {
      console.log('DLI000');
      this.isDlvry = true;
    }
  }

  public click_agencyapplication() {
    this.printService.processAndPrintAgency(this.detlVo);
  }

  //안전신청서
  public click_printSafePopup() {
    this.printService.processAndPrintSafe(this.detlVo);
  }
}
