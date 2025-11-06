import { Component, OnInit, AfterViewInit, ElementRef, OnDestroy } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';
import { BsModalRef } from 'ngx-bootstrap/modal';

import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';

import { CmmLocaleService } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { PipeUtil } from 'cmm-lib';
import { WijmoUtil } from 'cmm-lib';
import { ItemInf } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { LoginUserInfoVo } from '../../../cmm/model/login-user-info-vo';
import { OgaAprvPrcsVo } from '../../model/oga-aprv-prcs-vo';
import { CmmLoginService } from '../../../cmm/services/cmm-login.service';
import { OgaAprvService } from '../../services/oga-aprv.service';

/**
 * 결재이력 팝업
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'oga-aprv-hist-popup',
  templateUrl: './oga-aprv-hist-popup.component.html',
  styleUrls: ['./oga-aprv-hist-popup.component.css']
})
export class OgaAprvHistPopupComponent implements OnInit, AfterViewInit, OnDestroy {
  public title = 'T_APRV_HIST_INQT'; // 결재이력조회
  public scrnId = '';
  public formUtil: FormUtil;

  public searchVo: OgaAprvPrcsVo = new OgaAprvPrcsVo();
  public aprvHstVo: OgaAprvPrcsVo = new OgaAprvPrcsVo();
  public aprvHstForm: FormGroup;
  public aprvHistoryList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  public loginUserInfoVo: LoginUserInfoVo;

  public inputParam: any;
  public outputParam: any;

  public code9305: Array<ItemInf> = new Array<ItemInf>();
  public data: Array<ItemInf> = new Array<ItemInf>();

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private comCodeService: CmmCodeService,
    private cmmLoginService: CmmLoginService,
    private ogaAprvService: OgaAprvService,
    public bsModalRef: BsModalRef,
    public elRef?: ElementRef
  ) {
    this.loginUserInfoVo = this.cmmLoginService.loginUserInfoVo;
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.scrnId = this.elRef.nativeElement.tagName.toUpperCase();

    this.data = this.comCodeService.codeList.get('COM_9305');
    this.comCodeService.setCode('COM_9305').subscribe(data =>{ this.code9305 = data; });
    this.aprvHstForm = this.formUtil.getFormGroup(this.aprvHstVo, this.aprvHstVo.inputValid);
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_Reset(); // 검색조건 초기화
    });
  }

  ngOnDestroy(){
    if(this.bsModalRef.content){
      this.bsModalRef.content.closePopup = this.scrnId;
    }
  }

  /**
   * Réinitialiser
   * !==초기화==!
   */
  public click_Reset(){
    setTimeout(()=>{
      this.formUtil.changeWinSize(); // selectBox resize
    });

    this.searchVo = this.inputParam?.searchVo;
    this.ogaAprvService_selectAprvHistoryList(this.searchVo);
  }

  /**
   * Consulter l'historique de l'approbation
   * !==결재이력조회==!
   */
  public ogaAprvService_selectAprvHistoryList(vo:OgaAprvPrcsVo){
    this.ogaAprvService.selectAprvHistoryList(vo).subscribe(res => {
      if(res.resultList.length > 0){
        this.aprvHistoryList = new wjcCore.CollectionView(res.resultList); // !==조회결과 Grid세팅==!
      }else{
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO'); // Aucune donnée trouvée. !==조회된 데이터가 없습니다.==!
        this.aprvHistoryList = new wjcCore.CollectionView();
      }
    });
  }

  /**
   * Réinitialiser la grille de la liste de l'historique de l'approbation : Définir la disposition de l'en-tête et la colonne
   * !==결재이력 목록 그리드 초기화 : 헤더 및 컬럼의 레이아웃을 정의한다.==!
   */
  public event_initGrid(gridAprvHistoryList: WjFlexGrid){
    const gridHeader = [
      {header: 'L_NO',          binding: 'aprvOrdr',      width: 50,                    align: 'center'},  // N° !==번호==!
      {header: 'L_APRV_APPN',   binding: 'aprvEmpUserNm', width: '*',   minWidth: 100,  align: 'center'}, // Approbateur !==결재자==!
      {header: 'L_APRV_DTTM',   binding: 'aprvPrcsDttm',  width: '*',   minWidth: 100,  align: 'center'},  // Date d'approbation !==결재일시==!
      {header: 'L_APRV_OPIN',   binding: 'aprvOpinCn',    width: '2*',  minWidth: 100,  align: 'left'}, // Avis sur l'approbation !==결재의견==!
      {header: 'L_APRV_TP',     binding: 'aprvRsltCd',    width: '*',   minWidth: 100,  align: 'center', dataMap: WijmoUtil.buildDataMap(this.code9305)}  // Type d'approbation !==결재구분==!
    ];
    gridAprvHistoryList.itemFormatter = this.flexGrid_itemDttmFormatter;
    const grid = new ColumnProvider(gridAprvHistoryList, gridHeader);
    WijmoUtil.setTooltip(gridAprvHistoryList, [1, 3]);
  }

  private flexGrid_itemDttmFormatter(p: wjcGrid.GridPanel, r: number, c: number, cell: HTMLElement) {
    if(p.cellType === wjcGrid.CellType.Cell){ // regular cells
      const cellValue = p.getCellData(r, c, false);
      const binding = p.columns[c].binding;
      switch (binding){
        case 'aprvPrcsDttm' :
          cell.textContent = PipeUtil.timestamp(cellValue);
          break;
        default :
          break;
      }
    }
  }  

  /**
   * Événement choix d'une ligne de la liste de l'historique de l'approbation
   * !==Grid Select Event : 결재이력 목록에서 행 선택 이벤트==!
   */
  public event_onSelectAprvHistory(value: any){
    if(value.row >= 0){
      this.aprvHstVo = this.aprvHistoryList.currentItem; // !==그리드 선택시 입력폼 세팅==!
    }
  }

  /**
   * Fermer la fenêtre modalité
   * !==모달창을 닫는다.==!
   */
  public click_Close($event){
    this.bsModalRef.hide();
  }
}
