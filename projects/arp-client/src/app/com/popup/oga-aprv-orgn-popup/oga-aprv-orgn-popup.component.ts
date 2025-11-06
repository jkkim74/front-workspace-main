import { Component, OnInit, AfterViewInit, ViewChild, ElementRef, OnDestroy } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';
import { BsModalRef } from 'ngx-bootstrap/modal';

import * as wjcCore from '@grapecity/wijmo';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import * as wjcNav from '@grapecity/wijmo.nav';

import { FormUtil } from 'cmm-lib';
import { ObjectUtil } from 'cmm-lib';
import { StringUtil } from 'cmm-lib';
import { WijmoUtil } from 'cmm-lib';
import { ArrayUtil } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';

import { LoginUserInfoVo } from '../../../cmm/model/login-user-info-vo';
import { CmmLoginService } from '../../../cmm/services/cmm-login.service';
import { OgaAprvOrgnVo } from '../../model/oga-aprv-orgn-vo';
import { OgaAprvPrcsVo } from '../../model/oga-aprv-prcs-vo';
import { OgaAprvService } from '../../services/oga-aprv.service';

/**
 * 결재조직 팝업
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'oga-aprv-orgn-popup',
  templateUrl: './oga-aprv-orgn-popup.component.html',
  styleUrls: ['./oga-aprv-orgn-popup.component.css']
})
export class OgaAprvOrgnPopupComponent implements OnInit, AfterViewInit, OnDestroy {
  public title = 'T_APRL_ATR'; // 결재선변경
  public scrnId = '';

  public orgnTreeVo: OgaAprvOrgnVo = new OgaAprvOrgnVo();
  public searchVo: OgaAprvOrgnVo = new OgaAprvOrgnVo();
  public aprvOrdVo: OgaAprvPrcsVo = new OgaAprvPrcsVo();
  public formUtil: FormUtil;
  public searchForm: FormGroup;
  public aprvLineOrdList: wjcCore.CollectionView = new wjcCore.CollectionView();
  public treeEmpList: wjcCore.CollectionView = new wjcCore.CollectionView();

  public loginUserInfoVo: LoginUserInfoVo;

  public selectItem: string;
  public selectedNode: any;

  public popupRef: BsModalRef;

  public inputParam: any;
  public outputParam: any;
  
  public treeSource = [];

  @ViewChild('treeView') private treeView: wjcNav.TreeView;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmLoginService: CmmLoginService,
    private ogaAprvService: OgaAprvService,
    public bsModalRef: BsModalRef,
    private elRef: ElementRef
  ) {
    this.loginUserInfoVo = this.cmmLoginService.loginUserInfoVo;
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.scrnId = this.elRef.nativeElement.tagName.toUpperCase();
    this.searchForm = this.formUtil.getFormGroup(this.searchVo, this.searchVo.searchValid);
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
  public click_Reset() {
    this.treeSource = [];
    this.aprvOrdVo = this.inputParam?.searchVo;
    this.click_Search();
  }

  /**
   * Réinitialiser la grille de la liste des utilisateurs : Définir la disposition de l'en-tête et la colonne
   * !==기관 사용자 목록 그리드 초기화 : 헤더 및 컬럼의 레이아웃을 정의한다.==!
   */
  public event_initTreeGrid(gridTreeEmp: WjFlexGrid) {
    const gridHeader = [
      { header: '',           binding: 'chkSel',  width: 40,    isReadOnly:false },
      { header: 'L_USER_ID',  binding: 'userId',  width: '*',                   align: 'center',  isReadOnly:true }, // ID d'utilisateur !==사용자ID==!
      { header: 'L_USER_NM',  binding: 'userNm',  width: '2*',  minWidth: 100,  align: 'left',    isReadOnly:true } // Nom !==이름==!
    ];
    const grid = new ColumnProvider(gridTreeEmp, gridHeader);
    WijmoUtil.setTooltip(gridTreeEmp, [2]);
  }

  /**
   * Réinitialiser la grille de la liste des approbateurs : Définir la disposition de l'en-tête et la colonne
   * !==결재자 목록 그리드 초기화 : 헤더 및 컬럼의 레이아웃을 정의한다.==!
   */
  public event_initAprvLineOrdGrid(gridAprvLineOrdList: WjFlexGrid) {
    const gridHeader = [
      { header: 'L_NO',         binding: 'aprvOrdr',      width: 50,                    align: 'center' }, // N° !==번호==!
      { header: 'L_APRV_APPN',  binding: 'aprvEmpUserNm', width: '2*',  minWidth: 100,  align: 'left' }, // Approbateur !==결재자==!
      { header: 'L_ITT',        binding: 'aprvIttNm',     width: '*',   minWidth: 100,  align: 'left' }, // Institution !==기관==!
      { header: 'L_DEPT',       binding: 'aprvOrgnNm',    width: '2*',  minWidth: 100,  align: 'left' } // Bureau !==부서==!
    ];
    const grid = new ColumnProvider(gridAprvLineOrdList, gridHeader);
    WijmoUtil.setTooltip(gridAprvLineOrdList, [1, 3]);
  }

  /**
   * Evénement clique sur le bouton 'Rechercher'
   * !==조회 버튼 click event==!
   */
  public click_Search() {
    this.ogaAprvService_selectDeptTreeList();
    this.ogaAprvService_selectAprvOrdList(this.aprvOrdVo);
  }

  /**
   * Consulter la liste des approbateurs
   * !==결재자목록 조회==!
   */
  public ogaAprvService_selectAprvOrdList(vo: OgaAprvPrcsVo){
    this.ogaAprvService.selectAprvOrdList(this.aprvOrdVo).subscribe(res => {
      if (res.resultList.length > 0) {
        this.aprvLineOrdList = new wjcCore.CollectionView(res.resultList); // !==조회결과 Grid세팅==!
        this.aprvLineOrdList.currentPosition = -1;
      } else {
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO'); // Aucune donnée trouvée. !==조회된 데이터가 없습니다.==!
        this.aprvLineOrdList = new wjcCore.CollectionView();
      }
    });
  }

  /**
   * Choisir un service de l'organigramme
   * !==Tree 선택==!
   */
  public navTo(treeView: wjcNav.TreeView, e?: Event){
    this.orgnTreeVo.ittCd = treeView.selectedItem.ittCd;
    this.orgnTreeVo.orgnCd = treeView.selectedItem.orgnCd;
    if(ObjectUtil.isNotEmpty(this.orgnTreeVo.orgnCd)) {
      this.searchVo.userNm = '';
      this.ogaAprvService_selectTreeIttUserList(this.orgnTreeVo);
    }
  }

  /**
   * Consulter l'organigramme
   * !==조직도 조회==!
   */
  public ogaAprvService_selectDeptTreeList(){
    this.orgnTreeVo.ittCd = this.loginUserInfoVo.ittCd;
    this.ogaAprvService.selectDeptTreeList(this.orgnTreeVo).subscribe(res => {
      if(ArrayUtil.isNotEmpty(res.resultList)) {
        this.treeSource = ArrayUtil.arrayToTree(res.resultList, {parentProperty: 'pnode', customID: 'cnode'});
      } else{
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
    this.ogaAprvService.selectTreeIttUserList(vo).subscribe(res => {
      if (res.resultList.length > 0) {
        this.treeEmpList = new wjcCore.CollectionView(res.resultList); // !==조회결과 Grid세팅==!
      } else {
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO'); // Aucune donnée trouvée. !==조회된 데이터가 없습니다.==!
        this.treeEmpList = new wjcCore.CollectionView();
      }
   });
  }

  /**
   * Ajouter un utilisateur organisme choisi sur l'organigramme à la liste des approbateurs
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
        newItem.aprvOrgnNm = dataVo.orgnNm;

        ordr = ordr + 1;
      }
    }
  }

  /**
   * Supprimer un approbateur de la liste des approbateurs
   * !==결재자 리스트에서 삭제==!
   */
  public click_delAprvIttUser(){
    const delItems = this.aprvLineOrdList.currentItem;
    if(ObjectUtil.isNotEmpty(delItems)){
      if(ObjectUtil.isEmpty(delItems.aprvRsltCd) || delItems.aprvRsltCd){
        this.aprvLineOrdList.remove(delItems);

        const items = this.aprvLineOrdList.items;
        for(let i = 0; i<items.length; i++){
          items[i].aprvOrdr = i+1;
        }
      }else{
        const msg = this.localeService.messageformat('msg.00333', [this.localeService.translate('L_DEL')]); // Supprimer !==삭제==!
        this.formUtil.modalMessage('warning', msg, 'T_CFRM_RSLT'); // L'approbateur qui a déjà donné son approbation ne peut pas {0}. !==이미 결재 처리한 결재자는 삭제할 수 없습니다.==!
      }
    }
  }

  /**
   * Sauvegarder une modification
   * !==변경내용 저장==!
   */
  public click_Update(){
    const saveVo: OgaAprvPrcsVo = new OgaAprvPrcsVo();
    saveVo.aprvId = this.aprvOrdVo.aprvId;
    saveVo.userId = this.loginUserInfoVo.userId;

    if(this.businessValidation()){
      this.aprvLineOrdList.items.forEach(e=>{
        saveVo.aprvOrdrLst.push(e);
      });

      this.ogaAprvService.updateAprvOrdr(saveVo).subscribe(res => {
        this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO'); // Modification terminée.  !==수정이 완료되었습니다.==!
        this.outputParam = saveVo;
        this.bsModalRef.content.confirm = true;
        this.outputParam.rtnValue = 'Z';
        this.bsModalRef.content.outputParam = this.outputParam;
        this.bsModalRef.content.closePopup = this.scrnId;
        this.bsModalRef.hide();
      });
    }
  }

  /**
   * Vérifier la validité
   * !==유효성검사==!
   */
  public businessValidation(){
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
   * Fermer la fenêtre modalité
   * !==모달창을 닫는다.==!
   */
  public click_Close($event) {
    this.bsModalRef.hide();
  }

  /**
   * Changer l'ordre des approbateurs
   * !==결재자순번 변경==!
   */
  public click_GridPosChg(param: string){
    const curRow = this.aprvLineOrdList.currentPosition;
    const curItems: OgaAprvPrcsVo = this.aprvLineOrdList.currentItem;
    if(param === 'up'){
      if(curRow >= 0){
        if(ObjectUtil.isEmpty(curItems.aprvRsltCd) || curItems.aprvRsltCd === 'J99'){
          if(curRow-1 < 0){
            console.log('현재 선택된 row는 첫번째 row');
          }else{
            const preItems = this.aprvLineOrdList.items[curRow-1];
            if(ObjectUtil.isNotEmpty(preItems.aprvRsltCd) && preItems.aprvRsltCd !== 'J99'){
              const msg = this.localeService.messageformat('msg.00333', [this.localeService.translate('L_CHG')]); // Modification !==변경==!
              this.formUtil.modalMessage('warning', msg, 'T_CFRM_RSLT'); // L'approbateur qui a déjà donné son approbation ne peut pas {0}. !==이미 결재 처리한 결재자는 {0}할 수 없습니다.==!
            }else{
              this.aprvLineOrdList.beginUpdate();
              // !==수정가능==!
              this.aprvLineOrdList.removeAt(curRow);
              ArrayUtil.insert(this.aprvLineOrdList.items, curRow-1, curItems);
              this.aprvLineOrdList.endUpdate();
              this.aprvLineOrdList.currentPosition = curRow-1;

              // !==순번정하기==!
              for(let i = 0; i < this.aprvLineOrdList.items.length; i++){
                if(ObjectUtil.isNotEmpty(this.aprvLineOrdList.items[i])){
                  if(this.aprvLineOrdList.items[i].aprvOrdr !== i+1){
                    this.aprvLineOrdList.items[i].aprvOrdr = i+1;
                  }
                }
              }
            }
          }
        }else{
          const msg = this.localeService.messageformat('msg.00333', [this.localeService.translate('L_CHG')]); // Modification !==변경==!
          this.formUtil.modalMessage('warning', msg, 'T_CFRM_RSLT');
        }
      }
    } else if(param === 'down'){
      if(curRow >= 0){
        if(ObjectUtil.isEmpty(curItems.aprvRsltCd) || curItems.aprvRsltCd === 'J99'){
          if(curRow+1 >= this.aprvLineOrdList.items.length){
            console.log('현재 선택된 row는 마지막 row');
          }else{
            const nextItems = this.aprvLineOrdList.items[curRow+1];
            if(ObjectUtil.isNotEmpty(nextItems.aprvRsltCd) && nextItems.aprvRsltCd !== 'J99'){
              const msg = this.localeService.messageformat('msg.00333', [this.localeService.translate('L_CHG')]); // Modification !==변경==!
              this.formUtil.modalMessage('warning', msg, 'T_CFRM_RSLT');
            }else{
              this.aprvLineOrdList.beginUpdate();              
              // !==수정가능==!
              this.aprvLineOrdList.removeAt(curRow);
              ArrayUtil.insert(this.aprvLineOrdList.items, curRow+1, curItems);
              this.aprvLineOrdList.endUpdate();
              this.aprvLineOrdList.currentPosition = curRow+1;

              // !==순번정하기==!
              for(let i = 0; i < this.aprvLineOrdList.items.length; i++){
                if(ObjectUtil.isNotEmpty(this.aprvLineOrdList.items[i])){
                  if(this.aprvLineOrdList.items[i].aprvOrdr !== i+1){
                    this.aprvLineOrdList.items[i].aprvOrdr = i+1;
                  }
                }
              }
            }
          }
        }else{
          const msg = this.localeService.messageformat('msg.00333', [this.localeService.translate('L_CHG')]); // Modification !==변경==!
          this.formUtil.modalMessage('warning', msg, 'T_CFRM_RSLT');
        }
      }
    }
  }

  /**
   * Rechercher l'utilisateur organisme par nom
   * !==유관기관 사용자를 직접 이름으로 검색==!
   */
  public ckick_searchUser(){
    // this.searchVo.ittCd = this.loginUserInfoVo.ittCd;
    // this.searchVo.orgnCd = this.loginUserInfoVo.orgnCd;
    this.ogaAprvService_selectTreeIttUserList(this.searchVo);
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
