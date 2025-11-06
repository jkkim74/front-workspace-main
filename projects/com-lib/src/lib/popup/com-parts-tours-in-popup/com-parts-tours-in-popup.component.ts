import { Component, OnInit, ViewChild, ElementRef, OnDestroy, AfterViewInit, Injectable } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { BsModalService } from 'ngx-bootstrap/modal';

import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';

import { CmmCodeService, CmmWjFlexGridComponent, ItemInf, ObjectUtil } from 'cmm-lib';
import { ArrayUtil } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { CmmPagingComponent } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { ComPopupService } from '../../services/com-popup.service';
import { ComPtmtPartsMasterService } from '../../services/com-ptmt-parts-master.service';
import { ComPtmtPartsMasterVo } from '../../model/com-ptmt-part-master-vo';
import { ComPtmtPartsInToursService } from '../../services/pot-ptmt-parts-in-tours.service';
import { ComPtmtPartsInVo } from '../../model/com-ptmt-part-in-vo';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { ComPtmtPartsInVo2 } from '../../model/com-ptmt-part-in-vo2';

@Injectable()
export class ComPartsToursInPopupResolveService {
  constructor(
    private comCodeService: CmmCodeService,
  ) { }

  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return Promise.all([
      this.comCodeService.setComCodeList(
        'COM_0108, POT_0070'
      )
    ]);
  }
}
@Component({
  selector: 'com-parts-tours-in-popup',
  templateUrl: './com-parts-tours-in-popup.component.html',
  styleUrls: ['./com-parts-tours-in-popup.component.css']
})

export class ComPartsToursInPopupComponent implements OnInit, AfterViewInit, OnDestroy {
  public title = '';
  public scrnId = '';
  private formUtil: FormUtil;

  /** inputParameter */
  public cdVdvals: any;
  /** inputParameter */
  public inputParam: any;
  public items: any;
  public uprComnCd: any;
  public uprpartRecvId: any;
  /** outputParameter */
  public outputParam: any;

  /** Grid List */
  public codeDetlList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  /** VO, FROM */
  public searchForm!: FormGroup;
  public partRecvId: any;
  public searchVo: ComPtmtPartsInVo = new ComPtmtPartsInVo();

  public isFirstChk = false;
  // public itemArray: Array<ItemInf> = new Array<ItemInf>();
  public itemArray: Array<ComPtmtPartsInVo2> = new Array<ComPtmtPartsInVo2>();
  public tinTpCdList: Array<ItemInf> = new Array<ItemInf>();

  @ViewChild('flexGrid') private flexGrid!: CmmWjFlexGridComponent;
  @ViewChild('paging') private paging!: CmmPagingComponent;

  constructor(
    public toastr: ToastrService,
    public localeService: CmmLocaleService,
    public modalService: BsModalService,
    public comPtmtPartsInToursService: ComPtmtPartsInToursService,
    public cmmCodeService: CmmCodeService,
    public bsModalRef: BsModalRef,
    public elRef: ElementRef
  ) {
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.searchVo.rentlOffCd = this.inputParam;
    this.scrnId = this.elRef.nativeElement.tagName.toUpperCase();
    this.searchForm = this.formUtil.getFormGroup(this.searchVo);
    // this.cmmCodeService.setCode('POT_0070, COM_0108').subscribe(data => this.tinTpCdList = data);
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      for (let index = 0; index < this.items.length; index++) {
        const element = this.items[index];

        const newItem: ComPtmtPartsInVo2 = {
          partRecvId: element.partsPurchsSeq,
          partsId: element.partsId,
          partsNm: element.partsNm,
          partsSpec: element.partsSpec,
          mchnGrpAlias: element.mchnGrpAlias,
          agncyNm: element.agncyNm,
          inventory: element.inventory,
          purchsUnitAmt: element.purchsUnitAmt,
          rentlOffCd: element.rentlOffCd
        };
        this.itemArray.push(newItem);
      }


      this.click_Reset(); // 검색조건 초기화
      this.click_Search(); // 화면 시작시 조회 한다.
    }, 50);
  }

  ngOnDestroy() {
    if (this.bsModalRef.content) {
      this.bsModalRef.content.closePopup = this.scrnId;
    }
  }

  /**
   * grid Initialize : 그리드 초기화
   */
  public event_initGrid(flexGrid: WjFlexGrid) {
    const gridLayout = [
      { header: '', binding: 'chkSel', width: 40 },
      { header: 'No', binding: 'rnum', width: 70, align: 'center', isReadOnly: true },
      // { header: 'L_PART_ID', binding: 'partRecvId', width: 80, align: 'center' },
      { header: 'L_PART_ID', binding: 'partsId', width: 80, align: 'center', isReadOnly: true },
      { header: 'L_PART_NAME', binding: 'partsNm', width: '2*', align: 'left', isReadOnly: true },
      { header: 'L_PART_SPEC', binding: 'partsSpec', width: '*', align: 'left', isReadOnly: true },
      { header: 'L_MDL_NM', binding: 'mchnFormAlias', width: '*', align: 'left', isReadOnly: true },
      { header: 'L_PART_MODEL_NM', binding: 'mchnGrpAlias', width: '*', align: 'left', isReadOnly: true },
      { header: 'L_BUP_NAME', binding: 'agncyNm', width: '*', align: 'left', isReadOnly: true },
      { header: 'L_PART_PURCHS_YMD', binding: 'purchsYmd', width: '*', align: 'center', isReadOnly: true },
      { header: 'L_PART_PURCHS_QTY', binding: 'purchsQty', width: '*', align: 'right', isReadOnly: true },
      { header: 'L_PART_PER_PURCHS_AMOUNT', binding: 'purchsUnitAmt', width: '*', align: 'right', isReadOnly: true },
      { header: 'L_PART_INVENT_QUA_UNIT', binding: 'inventory', width: '*', align: 'right', isReadOnly: true },
      // { header: 'L_PART_INVENT_UNIT_QUA', binding: 'purchsUnitAmtLast', width: '*', align: 'center' },
      // { header: 'L_PART_INVENT_AMOUNT', binding: 'purchsUnitAmtLast', width: '*', align: 'center' },
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
  }

  /**
   * Search Form Initialize : 조회영역 초기화
   */
  public click_Reset() {
    this.searchVo.partsNm = '';
    this.searchVo.inventYn = 'Y';
    this.codeDetlList = new wjcCore.CollectionView<any>([]);
    this.paging.init();
    this.comPopupService_selectCodeDetlPopList(0);
  }

  /**
   * Search Form Send : 목록 조회
   */
  public click_Search() {
    this.comPopupService_selectCodeDetlPopList(0);
  }

  /**
   * Search Form Send : 목록 조회
   */
  public comPopupService_selectCodeDetlPopList(pageIndex: number) {
    // this.searchVo.comnCd = this.inputParam;
    // this.searchVo.pageIndex = pageIndex;
    // this.searchVo.uprComnCd = this.uprComnCd;
    // this.searchVo.uprCdVdval = this.uprCdVdval;

    this.comPtmtPartsInToursService.selectPartsInPopupList(this.searchVo).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        for (let index = 0; index < res.resultList.length; index++) {
          const element = res.resultList[index];
          element.chkSel = false;
          element.rnum = index + 1;
        }
        this.codeDetlList = new wjcCore.CollectionView(res.resultList); // 조회결과 Grid세팅
        // this.paging.pagingInfo = res.paginationInfo; // 페이징정보 세팅
        this.paging.pagingInfo.totalRecordCount = res.resultList.length;
        this.bsModalRef.content.outputParam = res.resultList[0];

        // 최초에 한번 값을 담는다.
        // if (this.searchVo.frstChk === 'on') {
        //   if (this.cdVdvals !== '') {
        //     for (let i = 0; i < res.resultList.length; i++) {
        //       const newItem: ItemInf = {
        //         item: res.resultList[i].partRecvId,
        //         itemNm: res.resultList[i].partsId
        //       };
        //       this.itemArray.push(newItem);
        //     }
        //     this.searchVo.frstChk = 'off';
        //   }
        //   this.title = res.resultList[0].comnCdNm;
        //   this.isFirstChk = true;
        // }

        // 선택이 되어 있던 대상은 페이지 이동 후 체크 한다.
        for (let i = 0; i < this.codeDetlList.items.length; i++) {
          for (let j = 0; j < this.itemArray.length; j++) {
            if (this.codeDetlList.items[i].partRecvId === this.itemArray[j].partRecvId) {
              this.codeDetlList.items[i].chkSel = true;
            }
          }
        }
      } else {
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.codeDetlList = new wjcCore.CollectionView();
        this.paging.init();
      }
    });
  }

  /**
   * PagingInfo Change Event
   */
  public event_changedPagingInfo(pagingInfo: PaginationInfoVo) {
    this.formUtil.pagingToVo(this.searchVo, pagingInfo);
    if (pagingInfo.totalRecordCount > 0) {
      this.comPopupService_selectCodeDetlPopList(this.searchVo.pageIndex);
    }
  }

  /**
   * Grid Select Event
   */
  public event_selectGrid(value: any) {
    this.outputParam = this.codeDetlList.currentItem; // 그리드 선택시 입력폼 세팅
  }

  /**
   * Grid Select Event
   */
  public click_selectGrid(event) {
    const ht: wjcGrid.HitTestInfo = this.flexGrid.hitTest(event);
    //console.log('ht='+ht);
    console.log('wjcGrid.CellType[ht.cellType]=' + wjcGrid.CellType[ht.cellType]);
    if (wjcGrid.CellType.Cell === ht.cellType) {
      if (this.flexGrid.selectedRows[0].dataItem.chkSel) {
        this.flexGrid.selectedRows[0].dataItem.chkSel = false;
      } else {
        this.flexGrid.selectedRows[0].dataItem.chkSel = true;
      }
      // 그리드의 화면을 갱신합니다.
      this.flexGrid.invalidate(); // 셀의 변경 사항이 반영되도록 무효화
      this.flexGrid.refresh();    // 그리드 다시 그리기
      this.setOutParameter();
      
      // 또는, 데이터가 collectionView에 바인딩되어 있다면
      this.flexGrid.collectionView.refresh();
      // this.outputParam = this.codeDetlList.currentItem as ComPtmtPartsMasterVo;
      // this.click_Confirm(event);
    }
  }

  /**
   * 모달창을 닫는다.
   */
  public click_Close(event: any) {
    this.bsModalRef.hide();
  }

  /**
   * Parent Component로 보낼 값을 세팅한 후 모달창을 닫는다.
   */
  public click_Confirm(event: any) {
    // if (ObjectUtil.isNotEmpty(this.outputParam)) {
    //   this.bsModalRef.content.confirm = true;
    //   this.bsModalRef.content.outputParam = this.outputParam;
    //   this.bsModalRef.hide();
    // }
    if (ObjectUtil.isNotEmpty(this.outputParam)) {
      this.bsModalRef.content.confirm = true;

      this.setOutParameter();

      // 코드, 코드값, 배열 3가지 값을 넘긴다.
      let partRecvId: any[] = [];
      let partsId: any[] = [];
      let partsNm: any[] = [];
      let partsSpec: any[] = [];
      let mchnGrpAlias: any[] = [];
      let rentlOffCd: any[] = [];
      let agncyNm: any[] = [];
      let inventory: any[] = [];
      let purchsUnitAmt: any[] = [];
      // let reprUnitAmt = '';

      for (let i = 0; i < this.itemArray.length; i++) {
        partRecvId.push(this.itemArray[i].partRecvId);
        partsId.push(this.itemArray[i].partsId);
        partsNm.push(this.itemArray[i].partsNm);
        partsSpec.push(this.itemArray[i].partsSpec);
        mchnGrpAlias.push(this.itemArray[i].mchnGrpAlias);
        rentlOffCd.push(this.itemArray[i].rentlOffCd);
        agncyNm.push(this.itemArray[i].agncyNm);
        inventory.push(this.itemArray[i].inventory);
        purchsUnitAmt.push(this.itemArray[i].purchsUnitAmt);
        // reprUnitAmt.push(this.itemArray[i].reprUnitAmt);
      }
      // partRecvId = partRecvId.substr(0, partRecvId.length - 1);
      // partsId = partsId.substr(0, partsId.length - 1);
      // partsNm = partsNm.substr(0, partsNm.length - 1);
      // partsSpec = partsSpec.substr(0, partsSpec.length - 1);
      // mchnGrpAlias = mchnGrpAlias.substr(0, mchnGrpAlias.length - 1);
      // agncyNm = agncyNm.substr(0, agncyNm.length - 1);
      // inventory = inventory.substr(0, inventory.length - 1);
      // purchsUnitAmt = purchsUnitAmt.substr(0, purchsUnitAmt.length - 1);
      // reprUnitAmt = reprUnitAmt.substr(0, reprUnitAmt.length - 1);

      this.outputParam.partRecvId = partRecvId;
      this.outputParam.partsId = partsId;
      this.outputParam.partsNm = partsNm;
      this.outputParam.partsSpec = partsSpec;
      this.outputParam.mchnGrpAlias = mchnGrpAlias;
      this.outputParam.agncyNm = agncyNm;
      this.outputParam.inventory = inventory;
      this.outputParam.purchsUnitAmt = purchsUnitAmt;
      // this.outputParam.partsId = reprUnitAmt;
      this.outputParam.itemArray = this.itemArray;

      this.bsModalRef.content.outputParam = this.outputParam;
      this.bsModalRef.content.closePopup = this.scrnId;
      this.bsModalRef.hide();
    }
  }


  public setOutParameter() {
    // console.log(this.codeDetlList);
    for (let i = 0; i < this.codeDetlList.items.length; i++) {
      const item = this.codeDetlList.items[i];
      // 체크 박스 선택
      if (item.chkSel) {

        let isDupChk = false;

        for (let j = 0; j < this.itemArray.length; j++) {
          if (this.itemArray[j].partRecvId === item.partRecvId) {
            isDupChk = true;
          }
        }

        if (!isDupChk) {
          const newItem: ComPtmtPartsInVo2 = {
            partRecvId: item.partRecvId,
            partsId: item.partsId,
            partsNm: item.partsNm,
            partsSpec: item.partsSpec,
            mchnGrpAlias: item.mchnGrpAlias,
            agncyNm: item.agncyNm,
            inventory: item.inventory,
            purchsUnitAmt: item.purchsUnitAmt,
            rentlOffCd: item.rentlOffCd
          };
          this.itemArray.push(newItem);
        }
      } else { // 체크 박스 미 선택
        for (let j = 0; j < this.itemArray.length; j++) {
          if (this.itemArray[j].partRecvId === item.partRecvId) {
            if (!item.chkSel) {
              this.itemArray.splice(j, 1);
            }
          }
        }
      }
    }
  }
}
