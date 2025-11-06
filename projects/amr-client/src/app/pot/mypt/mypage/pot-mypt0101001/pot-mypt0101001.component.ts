import { Component, Injectable, OnInit, ViewChild, ViewContainerRef, ElementRef, AfterViewInit } from '@angular/core';
import { ActivatedRoute, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { BsModalService } from 'ngx-bootstrap/modal';

import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';

import { PipeUtil } from 'cmm-lib';
import { ObjectUtil } from 'cmm-lib';
import { ArrayUtil } from 'cmm-lib';
import { StringUtil } from 'cmm-lib';
import { DateUtil } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { WijmoUtil } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { PageHeaderVo } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
import { CmmShareService } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { CmmPagingComponent } from 'cmm-lib';

import { LoginUserInfoVo } from '../../../../cmm/model/login-user-info-vo';
import { CmmLoginService } from '../../../../cmm/services/cmm-login.service';
import { ComCompImportService } from '../../../../com/services/com-comp-import.service';
import { ComMainCntVo } from '../../../../com/model/com-main-cnt-vo';
import { ComNtcMtrService } from '../../../../com/services/com-ntc-mtr.service';
import { PotMytodoVo } from '../model/pot-mytodo-vo';
import { PotMytodoService } from '../service/pot-mytodo.service';

@Injectable({
  providedIn: 'root'
})
export class PotMypt0101001ResolveService {
  constructor(
    private comCodeService: CmmCodeService
  ) { }
  // COM_0013: 할일상태코드
  // COM_0015: 할일업무구분코드
  // COM_0022: 업무분류코드 
  public codeSet = 'COM_0013, COM_0015, COM_0022';
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return this.comCodeService.setCodeList(this.codeSet);
  }
}

/**
 * TODO 조회
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'pot-mypt0101001',
  templateUrl: './pot-mypt0101001.component.html',
  styleUrls: ['./pot-mypt0101001.component.css']
})
export class PotMypt0101001Component extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  public formUtil: FormUtil;

  public searchForm: FormGroup;
  public searchVo: PotMytodoVo = new PotMytodoVo();
  public searchRange: Array<string>;

  public gridList: wjcCore.CollectionView = new wjcCore.CollectionView();

  public popupRef: BsModalRef;
  public loginUserInfoVo: LoginUserInfoVo;
  public isDtlShow = false;
  public mainCnt: ComMainCntVo = new ComMainCntVo();
  public componentRef: any;
  
  @ViewChild('flexGrid') private flexGrid: WjFlexGrid;
  @ViewChild('paging') private paging: CmmPagingComponent;
  @ViewChild('compLoader', {read: ViewContainerRef}) compLoader: ViewContainerRef;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmShareService: CmmShareService,
    private potMytodoService: PotMytodoService,
    private cmmLoginService: CmmLoginService,
    private comCompImportService: ComCompImportService,
    private comNtcMtrService: ComNtcMtrService,
    private route: ActivatedRoute,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.loginUserInfoVo = this.cmmLoginService.loginUserInfoVo;
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.pageHeader.title = 'T_MY_TODO'; // Mon To-do !==나의 할일==!
    this.pageHeader.scrnId = this.scrnId;

    this.searchForm = this.formUtil.getFormGroup(this.searchVo, this.searchVo.searchValid);

    // Navbar에서 팝업호출한 경우
    if(this.dataParameter?.callTp === 'pop'){
      this.potMytodoService_selectTodoData(this.dataParameter.key as string);
    }
  }

  ngAfterViewInit(){
    setTimeout(()=>{
      this.click_Reset();
    });
  }

  /**
   * Réinitialiser
   * !==초기화==!
   */
  public click_Reset(){
    this.searchVo = new PotMytodoVo();
    this.searchVo.searchKeywordFrom = DateUtil.getToday(-7);
    this.searchVo.searchKeywordTo = DateUtil.getToday();
    this.searchRange = [this.searchVo.searchKeywordFrom, this.searchVo.searchKeywordTo];
    this.searchVo.todoSttsCd = 'A';
    this.gridList = new wjcCore.CollectionView<any>([]);
    this.paging.init();

    this.isDtlShow = false;
    this.compLoader.clear();
  }

  /**
   * 그리드 초기화
   */
  public event_initGrid(flexGrid: WjFlexGrid) {
    const gridLayout = [
      {header: 'L_NO',            binding: 'rnum',          width: 50,    align: 'center'}, // N° !==번호==!
      {header: 'L_BSOP_CLSF',     binding: 'bsopClsfCd',    width: '*',   align: 'center',  dataMap: WijmoUtil.buildDataMap('COM_0022')}, // Type de travail !==업무분류==!
      {header: 'L_TODO_BSOP_TP',  binding: 'todoBsopTpCd',  width: '2*',  align: 'left',    dataMap: WijmoUtil.buildDataMap('COM_0015')}, // Catégorie de Mon To-do !==할일업무구분==!
      {header: 'L_REFF_NO',       binding: 'todoReffNo',    width: '*',   align: 'center'}, //  N° de référence !==참조번호==!
      {header: 'L_STTS',          binding: 'todoSttsCd',    width: '*',   align: 'center',  dataMap: WijmoUtil.buildDataMap('COM_0013')}, // Statut !==할일상태코드==!
      {header: 'L_RGSR_DTTM',     binding: 'rgsrDttm',      width: '*',   align: 'center'}  // Moment d'enregistrement !==등록일시==!
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
    WijmoUtil.setTooltip(flexGrid, [2, 4]);
    flexGrid.itemFormatter = this.flexGrid_itemFormatter;
  }

  private flexGrid_itemFormatter(p: wjcGrid.GridPanel, r: number, c: number, cell: HTMLElement) {
    if(p.cellType === wjcGrid.CellType.Cell){ // regular cells
      const cellValue = p.getCellData(r, c, false);
      const binding = p.columns[c].binding;
      switch (binding){
        case 'rgsrDttm' : 
          cell.textContent = PipeUtil.timestamp(cellValue);
          break;
        default :
          break;
      }
    }
  }
  /**
   * Evénement clique sur le bouton 'Rechercher'
   * !==조회 버튼 click event==!
   */
  public click_Search(){
    const validResult = this.formUtil.formValidMessage(this.searchForm, this.searchVo);
    if(validResult === 'true'){
      this.potMytodoService_selectTodoList(0);
    }else{
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * Consulter la liste des Mon To do
   * !==to-do list 조회==!
   */
  public potMytodoService_selectTodoList(pageIndex: number){
    this.searchVo.pageIndex = pageIndex;
    this.searchVo.chpnId = this.loginUserInfoVo.userId;
    this.potMytodoService.selectTodoList(this.searchVo).subscribe(res => {
      if(ArrayUtil.isNotEmpty(res.resultList)){
        this.gridList = new wjcCore.CollectionView(res.resultList);
        this.paging.pagingInfo = res.paginationInfo;
        if(StringUtil.isBlank(this.searchVo.todoId)){
          this.gridList.currentPosition = -1;
        }
      }else{
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO'); // Aucune donnée trouvée. !==조회된 데이터가 없습니다.==!
        this.gridList = new wjcCore.CollectionView<any>([]);
        this.paging.init();
        this.isDtlShow = false;
      }
    });
  }

  /**
   * Événement du changement des informations paging de la grille Mon To do
   * !==to-do PagingInfo Change Event==!
   */
  public event_changedPagingInfo(pagingInfo: PaginationInfoVo){
    this.formUtil.pagingToVo(this.searchVo, pagingInfo);
    if(pagingInfo.totalRecordCount > 0){
      this.potMytodoService_selectTodoList(this.searchVo.pageIndex);
    }
  }

  /**
   * Traiter un événement sur une ligne choisie de la liste
   * !==to-do Detail Grid Select Event==!
   */
  public event_selectGrid(value: any){
    if(value.row >= 0){
      const paramVo: PotMytodoVo = this.gridList.currentItem;
      this.todo_loadReady(paramVo);
    }
  }

  /**
   * Chargement des composants concernés choisis de la liste
   * !==목록에서 선택한 관련 component load==!
   */
  public async todo_loadReady(paramVo:PotMytodoVo){
    const callerNm = PotMypt0101001Component;
    let paramNm = '';

    const component = await this.comCompImportService.importTodoComponent(paramVo.todoBsopTpCd);
    if(component !== null){
      paramNm = component.name;
      this.loadComponent(component, callerNm, paramNm, paramVo);
    }else{
      this.isDtlShow = false;
      this.formUtil.modalMessage('warning', 'msg.00308', 'T_CFRM_RSLT'); // Le composant du détail n'est pas enregistré.  !==세부내용 컴포넌트가 등록되지 않았습니다.==!
    }
  }

  /**
   * Chargement des composants de l'écran concerné de Mon To do
   * !==to-do 화면컴포넌트 로딩==!
   */
  public loadComponent(component, callerNm, paramNm, paramVo:PotMytodoVo) {
    this.compLoader.clear();
    this.componentRef = this.compLoader.createComponent(component).instance;
    this.componentRef.paramVo = paramVo;
    (<CmmBase>this.componentRef).headerVisible = false;
    (<CmmBase>this.componentRef).fieldReadOnly = true;
    (<CmmBase>this.componentRef).dataParameter = {caller: callerNm, param: paramNm};
    this.isDtlShow = true;
    // !==자식 컴포넌트에서 보내는 이벤트 처리==!
    this.componentRef.componentCallBack.subscribe((e: any) => {
      // main count interval
      this.mainCntCall();
      this.click_Search();
    });
    this.componentRef.selectTodoCall();
    this.flexGrid.invalidate();
  }

  /**
   * Réinitialiser le compte numérique sur l'écran principal
   * !==main count interval==!
   */
  public mainCntCall(){
    const mainCntVo: ComMainCntVo = new ComMainCntVo();
    mainCntVo.searchKeywordFrom = DateUtil.getToday();
    this.comNtcMtrService.selectMainCnt(mainCntVo).subscribe((res2)=>{
      const resultVo = res2.resultVo as ComMainCntVo;
      this.mainCnt = resultVo;
      this.cmmShareService.mainCntSubj.next(resultVo);
    });
  }

  /**
   * Événement du traitement du calendrier cible
   * !==SearchRange Change Event : 범위달력 처리 이벤트==!
   */
  public event_changedRange(value: Array<string>){
    this.searchVo.searchKeywordFrom = value[0];
    this.searchVo.searchKeywordTo = value[1];
  }

  /**
   * 팝업호출시 단건 조회
   */
  private potMytodoService_selectTodoData(todoId: string){
    this.searchVo.chpnId = this.loginUserInfoVo.userId;
    this.searchVo.todoId = todoId;
    this.potMytodoService.selectTodoData(this.searchVo).subscribe(res => {
      if(ObjectUtil.isNotEmpty(res.rsltData?.todoId)){
        const todoVo: PotMytodoVo = res.rsltData;
        setTimeout(()=>{
          this.todo_loadReady(todoVo);
        }, 500);
      }
    });
  }
}
