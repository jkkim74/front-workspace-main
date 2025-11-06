import { Component, OnInit, ViewChild, ChangeDetectorRef, ElementRef, OnDestroy, AfterViewInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';
import { BsModalRef } from 'ngx-bootstrap/modal';

import * as wjcCore from '@grapecity/wijmo';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import * as wjcNav from '@grapecity/wijmo.nav'; // tree view

import { CmmPagingComponent } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';

import { FormUtil } from 'cmm-lib';
import { ObjectUtil } from 'cmm-lib';
import { StringUtil } from 'cmm-lib';
import { WijmoUtil } from 'cmm-lib';
import { ArrayUtil } from 'cmm-lib';
import { ItemInf } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { LoginUserInfoVo } from '../../../cmm/model/login-user-info-vo';
import { CmmLoginService } from '../../../cmm/services/cmm-login.service';
import { OgaAprvPrcsVo } from '../../model/oga-aprv-prcs-vo';
import { OgaAprvOrgnVo } from '../../model/oga-aprv-orgn-vo';
import { OgaAprvService } from '../../services/oga-aprv.service';
import { OgaAprlVo } from '../../model/oga-aprl-vo';

/**
 * 결재요청 팝업
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'oga-aprv-rqst-popup',
  templateUrl: './oga-aprv-rqst-popup.component.html',
  styleUrls: ['./oga-aprv-rqst-popup.component.css']
})
export class OgaAprvRqstPopupComponent implements OnInit, AfterViewInit, OnDestroy {
  public title = 'T_APRV_RQST'; // Demander une approbation !==결재요청==!
  public scrnId = '';
  public formUtil: FormUtil;

  public srchVo: OgaAprvPrcsVo = new OgaAprvPrcsVo();
  public aprvVo: OgaAprvPrcsVo = new OgaAprvPrcsVo();
  public orgnTreeVo: OgaAprvOrgnVo = new OgaAprvOrgnVo();
  
  public aprvRqstForm: FormGroup;
  public aprvLineList: wjcCore.CollectionView = new wjcCore.CollectionView();
  public aprvLineOrdList: wjcCore.CollectionView = new wjcCore.CollectionView();
  public treeEmpList: wjcCore.CollectionView = new wjcCore.CollectionView();

  public loginUserInfoVo: LoginUserInfoVo;

  public popupRef: BsModalRef;

  public inputParam: any;
  public outputParam: any;
  
  public treeSource = [];

  public checkYn: Array<ItemInf> = new Array<ItemInf>();

  public hiddend = false;

  public selectItem: string;
  public selectedNode: any;

  @ViewChild('popupPage') private popupPage: CmmPagingComponent;
  @ViewChild('treeView') private treeView: wjcNav.TreeView;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private comCodeService: CmmCodeService,
    private cmmLoginService: CmmLoginService,
    private ogaAprvService: OgaAprvService,
    private changeDetectorRef: ChangeDetectorRef,
    public bsModalRef: BsModalRef,
    public elRef: ElementRef
  ) {
    this.loginUserInfoVo = this.cmmLoginService.loginUserInfoVo;
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.scrnId = this.elRef.nativeElement.tagName.toUpperCase();

    this.aprvRqstForm = this.formUtil.getFormGroup(this.aprvVo, this.aprvVo.aprvRqstValid);
    this.comCodeService.setCode('COM_0016').subscribe(data =>{ this.checkYn = data; });
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_Reset();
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
  public click_Reset() {
    this.treeSource = [];
    this.srchVo = this.inputParam?.paramVo;
    if(!this.srchVo){
      this.srchVo = new OgaAprvPrcsVo();
    }
    this.srchVo.aprvRqstEmpUserId = this.loginUserInfoVo.userId;
    this.aprvVo.emrgAprvRqstYn = 'N';
    this.click_Search();
  }

  /**
   * Réinitialiser la grille de la liste des niveaux d'approbation : Définir la disposition de l'en-tête et la colonne
   * !==결재선 목록 그리드 초기화 : 헤더 및 컬럼의 레이아웃을 정의한다.==!
   */
  public event_initGrid(gridAprvLineList: WjFlexGrid) {
    const code_016 = this.checkYn;
    const gridHeader = [
      { header: 'L_NO',           binding: 'rnum',        width: 50,                    align: 'center' },  // N° !==번호==!
      { header: 'L_APRV_LN_NM',   binding: 'aprlNm',      width: '*',   minWidth: 100,  align: 'left' },  // Nom du niveau d'approbation !==결재선명==!
      { header: 'L_APRV_LN_DESC', binding: 'aprlDesc',    width: '2*',  minWidth: 100,  align: 'left' }, // Description sur le niveau d'approbation !==결재선설명==!
      { header: 'L_BSCS_APRL_YN', binding: 'bscsAprlYn',  width: '*',   minWidth: 100,  align: 'center', dataMap: WijmoUtil.buildDataMap(code_016)}  // Niveau d'approbation par défaut O/N !==기본결재선여부==!
    ];
    const grid = new ColumnProvider(gridAprvLineList, gridHeader);
    WijmoUtil.setTooltip(gridAprvLineList, [1, 2]);
  }

  /**
   * Événement traitement du changement paging de la grille
   * !==PagingInfo Change Event==!
   */
  public event_onChangePagingInfo(pagingInfo: PaginationInfoVo) {
    this.formUtil.pagingToVo(this.srchVo, pagingInfo); // !==페이지정보 SearchVo에 세팅==!
    this.ogaAprvService_selectAplnList(this.srchVo.pageIndex); // !==목록 재조회==!
  }

  /**
   * Réinitialiser la grille de la liste des approbateurs : Définir la disposition de l'en-tête et la colonne
   * !==결재자 목록 그리드 초기화 : 헤더 및 컬럼의 레이아웃을 정의한다.==!
   */
  public event_initDtlGrid(gridAprvLineOrdList: WjFlexGrid) {
    const gridHeader = [
      { header: 'L_NO',         binding: 'aprvOrdr',      width: 50,                    align: 'center' }, // N° !==번호==!
      { header: 'L_APRV_APPN',  binding: 'aprvEmpUserNm', width: '*',   minWidth: 100,  align: 'left' } // Approbateur !==결재자==!
    ];
    const grid = new ColumnProvider(gridAprvLineOrdList, gridHeader);
    WijmoUtil.setTooltip(gridAprvLineOrdList, [1]);
  }

  /**
   * Réinitialiser la grille de l'organigramme : Définir la disposition de l'en-tête et la colonne
   * !==조직도 그리드 초기화 : 헤더 및 컬럼의 레이아웃을 정의한다.==!
   */
  public event_initTreeGrid(gridTreeEmp: WjFlexGrid) {
    const gridHeader = [
      { header: '',           binding: 'chkSel',    width: 40,    isReadOnly:false},
      { header: 'L_USER_ID',  binding: 'userId',    width: 80,                    align: 'center',  isReadOnly:true}, // N˚ matricule solde !==사용자ID==!
      { header: 'L_USER_NM',  binding: 'userNm',    width: '*',   minWidth: 100,  align: 'left',    isReadOnly:true}, // Nom !==이름==!
      { header: 'L_ITT',      binding: 'ittNm',     width: '*',   minWidth: 100,  align: 'left',    isReadOnly:true }, // Institution !==기관==!
      { header: 'L_ORGN',     binding: 'orgnNm',    width: '2*',  minWidth: 100,  align: 'left',    isReadOnly:true } // Bureau !==조직==!
    ];
    const grid = new ColumnProvider(gridTreeEmp, gridHeader);
    WijmoUtil.setTooltip(gridTreeEmp, [2, 3, 4]);
  }

  /**
   * Evénement clique sur le bouton 'Rechercher'
   * !==조회 버튼 click event==!
   */
  public click_Search() {
    this.event_selectTab(0);
  }

  /**
   * !==결재선 조회==!
   */
  public ogaAprvService_selectAplnList(pageIndex: number) {
    const paramVo: OgaAprlVo = new OgaAprlVo();
    paramVo.userId = this.srchVo.aprvRqstEmpUserId;
    this.ogaAprvService.selectAplnList(paramVo).subscribe(res => {
      if (res.resultList.length > 0) {
        this.aprvLineList = new wjcCore.CollectionView(res.resultList); // !==조회결과 Grid세팅==!
        this.popupPage.pagingInfo = res.paginationInfo; // !==페이징정보 세팅==!
      } else {
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO'); // Aucune donnée trouvée. !==조회된 데이터가 없습니다.==!
        this.aprvLineList = new wjcCore.CollectionView();
        this.popupPage.pagingInfo = new PaginationInfoVo();
      }
      this.changeDetectorRef.detectChanges();
    });
  }

  /**
   * Configurer les informations de la demande d'approbation
   * !==결재요청정보 셋팅==!
   */
  public ogaAprvService_selectAprvRqst() {
    this.aprvVo.aprvRqstEmpUserId = this.loginUserInfoVo.userId;
    this.aprvVo.aprvRqstEmpUserNm = this.loginUserInfoVo.userNm;
    this.aprvVo.aprvRqstIttCd = this.loginUserInfoVo.ittCd;
    this.aprvVo.aprvRqstDeptCd = this.loginUserInfoVo.orgnCd;
  }

  /**
   * Evénement clique sur le bouton 'Demander une approbation'
   * !==결재요청==!
   */
  public click_Regist() {
    const validResult = this.formUtil.formValidMessage(this.aprvRqstForm, this.aprvVo);
    if(validResult === 'true'){ // !==Form Validation 결과 이상이 없는 경우==!
      if(this.businessValidation()){
        // !==결재선정보 vo에 setting 작업 필요==!
        this.aprvVo.aprvOrdrLst = new Array();
        this.aprvLineOrdList.items.forEach(e=>{
          this.aprvVo.aprvOrdrLst.push(e);
        });
        // this.aprvVo.aprvOrdrLst = this.aprvLineOrdList.items;
        this.aprvVo.aprvBsopTpCd = this.srchVo.aprvBsopTpCd;
        this.aprvVo.bsopClsfCd = this.srchVo.bsopClsfCd;
        this.aprvVo.aprvReffNo = this.srchVo.aprvReffNo;
        this.aprvVo.aprvDtlScrnUrl = this.srchVo.aprvDtlScrnUrl;
        this.aprvVo.userId = this.loginUserInfoVo.userId;
        if(ObjectUtil.isNotEmpty(this.srchVo.aprvId)){
          this.aprvVo.aprvId = this.srchVo.aprvId;
          this.aprvVo.aprvPrcsSttsCd = this.srchVo.aprvPrcsSttsCd;
        }
        this.ogaAprvService.insertAprvRqst(this.aprvVo).subscribe(res => {

          if(ObjectUtil.isNotEmpty(res.resultVo.errCode) && res.resultVo.errCode === 'msg.00677'){
            this.formUtil.modalMessage('warning', 'msg.00677', 'T_CFRM_RSLT');  // Il existe un(des) document(s) non-approuvé(s). Réessayez ultérieurement. !==완료되지 않은 결재건이 있습니다. 처리 후 다시 시도바랍니다.==!
            return;
          }
          this.formUtil.modalMessage('info', 'msg.00306', 'T_INFO'); // La demande d'approbation est effectuée !==결재요청이 완료되었습니다.==!
          this.outputParam = res.resultVo;
          this.bsModalRef.content.confirm = true;
          this.bsModalRef.content.outputParam = this.outputParam;
          this.bsModalRef.content.closePopup = this.scrnId;
          this.bsModalRef.hide();
        });
      }
    }else{
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * Vérifier la validité
   * !==유효성검사==!
   */
  public businessValidation(){
    if(ObjectUtil.isEmpty(this.aprvVo.aprvRqstEmpUserNm)){
      const validResult = this.localeService.messageformat('msg.00265', [this.localeService.translate('L_REPN')]);  // Demandeur !==요청자==!
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT'); // {0} est un champ obligatoire. !=={0}은 필수 입력사항 입니다.==!
      return false;
    }

    if(ObjectUtil.isEmpty(this.aprvVo.aprvRqstCn)){
      const validResult = this.localeService.messageformat('msg.00265', [this.localeService.translate('L_REQT_CN')]); // Details de la demande !==요청내용==!
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT'); // {0} est un champ obligatoire. !=={0}은 필수 입력사항 입니다.==!
      return false;
    }

    if(this.aprvLineOrdList.items.length === 0){
      const validResult = this.localeService.messageformat('msg.00287', ['1']);
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT'); // Veuillez ajouter au moins {1} approbateur avant l'enregistrement. !=={1}명 이상의 결재자를 등록하세요.==!
      return false;
    }

    // !==중복체크==!
    for(let i = 0; i < this.aprvLineOrdList.items.length; i++){
      for(let j = 0; j < this.aprvLineOrdList.items.length; j++){
        if(i !== j){
          if(this.aprvLineOrdList.items[i].aprvEmpUserId === this.aprvLineOrdList.items[j].aprvEmpUserId){
            const validResult = this.localeService.messageformat('msg.00562', [this.localeService.translate('L_APRV_APPN'), this.aprvLineOrdList.items[i].aprvEmpUserNm]);  // Approbateur !==결재자==!
            this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT'); // {0} déjà existant [{1}] !=={0}가 중복되었습니다. [{1}]==!
            return false;
          }
        }
      }
    }

    return true;
  }

  /**
   * Événement choix d'une ligne de la liste du niveau d'approbation
   * !==Grid Select Event : 결재선 목록에서 행 선택 이벤트==!
   */
  public event_onSelectAprvLineGrid(value: any) {
    if (value.row >= 0) {
      const curVo: OgaAprlVo = this.aprvLineList.currentItem;
      this.aprvVo.aprlSrno = curVo.aprlSrno;
      this.ogaAprvService_selectAprvOrdList(curVo);
    }
  }

  /**
   * Consulter la liste des approbateurs
   * !==결재자목록 조회==!
   */
  public ogaAprvService_selectAprvOrdList(param: OgaAprlVo) {
    this.ogaAprvService.selectAplnDtlList(param).subscribe(res => {
      if (res.resultList.length > 0) {
        this.aprvLineOrdList = new wjcCore.CollectionView(res.resultList);
      } else {
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO'); // Aucune donnée trouvée. !==조회된 데이터가 없습니다.==!
        this.aprvLineOrdList = new wjcCore.CollectionView();
      }
    });
  }

  /**
   * Fermer la fenêtre modalité
   * !==모달창을 닫는다.==!
   */
  public click_Close(event) {
    this.bsModalRef.hide();
  }

  /**
   * Événement lors du choix de l'onglet
   * !==Tab select==!
   */
  public event_selectTab(tabIndex: number){
    if(tabIndex === 0){
      this.hiddend = false;
      this.ogaAprvService_selectAprvRqst();
      this.ogaAprvService_selectAplnList(0);
      this.aprvLineOrdList = null;
      this.aprvVo.aprlSrno = 0;
    }else if(tabIndex === 1){
      this.hiddend = true;
      this.treeEmpList = new wjcCore.CollectionView();
      this.ogaAprvService_selectDeptTreeList();
      this.aprvLineOrdList = new wjcCore.CollectionView();
      this.aprvVo.aprlSrno = 0;
    }
  }

  /**
   * Événement choix de l'organigramme
   * !==Tree 선택==!
   */
  public navTo(treeView: wjcNav.TreeView){
    this.orgnTreeVo.ittCd = treeView.selectedItem.ittCd;
    this.orgnTreeVo.orgnCd = treeView.selectedItem.orgnCd;

    if(ObjectUtil.isNotEmpty(this.orgnTreeVo.orgnCd)) {
      this.ogaAprvService_selectTreeIttUserList(this.orgnTreeVo);
    }
  }

  /**
   * Consulter l'organigramme
   * !==조직도 조회==!
   */
  public ogaAprvService_selectDeptTreeList(){
    // this.orgnTreeVo.ittCd = this.loginUserInfoVo.ittCd; // 조직도 없이 했을 경우
    this.ogaAprvService.selectDeptTreeList(this.orgnTreeVo).subscribe(res => {
      if(ArrayUtil.isNotEmpty(res.resultList)) {
       this.treeSource = ArrayUtil.arrayToTree(res.resultList, {parentProperty: 'pnode', customID: 'cnode'});
     }else{
       this.treeSource = [];
     }
     setTimeout(() => {
       this.setNodeSelected(this.treeView);
     }, 500);
   });
  }

  /**
   * Consulter les utilisateurs organisme
   * !==기관사용자 조회==!
   */
  public ogaAprvService_selectTreeIttUserList(vo: OgaAprvOrgnVo){
    this.ogaAprvService.selectTreeIttUserList(this.orgnTreeVo).subscribe(res => {
      if (res.resultList.length > 0) {
        this.treeEmpList = new wjcCore.CollectionView(res.resultList); // !==조회결과 Grid세팅==!
      } else {
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO'); // Aucune donnée trouvée. !==조회된 데이터가 없습니다.==!
        this.treeEmpList = new wjcCore.CollectionView();
      }
   });
  }

  /**
   * Ajouter un employé choisi sur organigramme à la liste des approbateurs
   * !==조직도에서 선택한 기관사용자를 결재자 리스트에 추가==!
   */
  public click_addAprvIttUser(){
    const items = this.treeEmpList.items;
    let ordr = this.aprvLineOrdList.items.length;

    for(let i = 0; i<items.length; i++){
      if(items[i].chkSel === true){
        // !==중복체크==!
        for(let j = 0; j<this.aprvLineOrdList.items.length; j++){
          if(items[i].userId === this.aprvLineOrdList.items[j].aprvEmpUserId){
            const validResult = this.localeService.messageformat('msg.00562', [this.localeService.translate('L_APRV_APPN'), items[i].userNm]);  // Approbateur !==결재자==!
            this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT'); // {0} déjà existant [{1}] !=={0}가 중복되었습니다. [{1}]==!
            return;
          }
        }
        const dataVo: OgaAprvOrgnVo = items[i];
        const newItem = this.aprvLineOrdList.addNew();

        newItem.aprvOrdr = ordr + 1;
        newItem.aprvEmpUserNm = dataVo.userNm;
        newItem.aprvEmpUserId = dataVo.userId;
        newItem.aprvIttNm = dataVo.ittNm;
        newItem.aprvDeptNm = dataVo.orgnNm;

        ordr = ordr + 1;
      }
    }
  }

  /**
   * Supprimer un approbateur de la liste des approbateurs
   * !==조직도에서 결재자 선택 시 행 삭제 기능==!
   */
  public click_delAprvIttUser(){
    const delItems = this.aprvLineOrdList.currentItem;
    this.aprvLineOrdList.remove(delItems);

    const items = this.aprvLineOrdList.items;
    for(let i = 0; i<items.length; i++){
      items[i].aprvOrdr = i+1;
    }
  }

  /**
   * Événement du choix du nœud spécifique sur l'arborescence des services
   * !==트리 조직도에서 특정 노드 선택==!
   */
  public setNodeSelected(treeView: wjcNav.TreeView){
    const flattenItems = ArrayUtil.flattenItems(this.treeSource, 'children');
    this.selectItem = this.loginUserInfoVo.orgnMgmtCd;
    for(let i = 0; i<flattenItems.length; i++){
      if(StringUtil.isNotEmpty(this.selectItem)){
        if(flattenItems[i].cnode === this.selectItem){
          treeView.selectedNode = null;
          this.selectedNode = treeView.getNode(flattenItems[i]);
        }
      }
    }

    if(ObjectUtil.isNotEmpty(this.selectedNode)){
      this.selectedNode.select();
      this.navTo(treeView);
    }
    this.selectItem = '';
    this.selectedNode = null;
  }
}
