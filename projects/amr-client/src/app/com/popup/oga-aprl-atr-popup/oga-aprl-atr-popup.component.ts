import { Component, OnInit, ElementRef, OnDestroy, AfterViewInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';
import { BsModalRef } from 'ngx-bootstrap/modal';

import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';

import { CmmLocaleService } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { ObjectUtil } from 'cmm-lib';
import { StringUtil } from 'cmm-lib';
import { ArrayUtil } from 'cmm-lib';
import { WijmoUtil } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { CmmModalSelectComponent } from 'cmm-lib';
import { ComIttUserPopupComponent } from 'com-lib';

import { OgaAprlVo } from '../../model/oga-aprl-vo';
import { OgaAprvOrdrVo } from '../../model/oga-aprv-ordr-vo';
import { LoginUserInfoVo } from '../../../cmm/model/login-user-info-vo';
import { CmmLoginService } from '../../../cmm/services/cmm-login.service';
import { OgaAprvService } from '../../services/oga-aprv.service';

/**
 * 결재선 수정 팝업
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'oga-aprl-atr-popup',
  templateUrl: './oga-aprl-atr-popup.component.html',
  styleUrls: ['./oga-aprl-atr-popup.component.css']
})
export class OgaAprlAtrPopupComponent implements OnInit, AfterViewInit, OnDestroy {
  public formUtil: FormUtil;
  public title = 'T_APRL_ATR'; // 결재선변경
  public scrnId = '';

  public searchVo: OgaAprlVo = new OgaAprlVo();
  public aprlVo: OgaAprlVo = new OgaAprlVo();
  public aprlForm: FormGroup;
  public itemVo: OgaAprvOrdrVo = new OgaAprvOrdrVo();
  public itemForm: FormGroup;

  public aprlEmpList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  public popupRef: BsModalRef;
  public loginUserInfoVo: LoginUserInfoVo;

  public inputParam: any;
  public outputParam: any;

  public editState = '';
  private editResultGrid: WjFlexGrid;
  public editResultList: wjcCore.CollectionView = new wjcCore.CollectionView();
  
  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmLoginService: CmmLoginService,
    private ogaAprvService: OgaAprvService,
    public bsModalRef: BsModalRef,
    public elRef: ElementRef
  ) {
    this.loginUserInfoVo = this.cmmLoginService.loginUserInfoVo;
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.scrnId = this.elRef.nativeElement.tagName.toUpperCase();

    this.aprlForm = this.formUtil.getFormGroup(this.aprlVo, this.aprlVo.inputValid);
    this.itemForm = this.formUtil.getFormGroup(this.itemVo, this.itemVo.inputValid);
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
   * 초기화
   */
  public click_Reset(){
    this.searchVo = this.inputParam?.searchVo;
    this.aprlEmpList = null;
    this.click_Search();
  }

  /**
   * 그리드 초기화 : 헤더 및 컬럼의 레이아웃을 정의한다.
   */
  public event_initGrid(flexGrid: WjFlexGrid){
    const gridHeader = [
      {header: '',              binding: 'chkSel',        width: 40,    isReadOnly:false},
      {header: 'L_NO',          binding: 'aprvOrdr',      width: 50,                    align: 'center',  isReadOnly:true},  // 번호
      {header: 'L_APRV_APPN',   binding: 'aprvEmpUserNm', width: '*',   minWidth: 100,  align: 'center',  isReadOnly:true},  // 결재자
      {header: 'L_ITT',         binding: 'aprvIttNm',     width: '*',   minWidth: 100,  align: 'center',  isReadOnly:true},  // 기관
      {header: 'L_ORGN',        binding: 'aprvOrgnNm',    width: '2*',  minWidth: 100,  align: 'left',    isReadOnly:true}   // 조직
    ];
    const grid = new ColumnProvider(flexGrid, gridHeader);
    WijmoUtil.setTooltip(flexGrid, [2, 4]);
  }

  /**
   * Evénement clique sur le bouton 'Rechercher'
   * !==조회 버튼 click event==!
   */
  public click_Search(){
    this.ogaAprvService_selectAplnChange(this.searchVo);
  }

  /**
   * Consulter la liste
   * !==Grid Search : 목록 조회==!
   */
  public ogaAprvService_selectAplnChange(vo: OgaAprlVo){
    this.ogaAprvService.selectAplnChange(this.searchVo).subscribe(res => {
      if(ObjectUtil.hasNoValue(res.resultData)){
        this.aprlVo = new OgaAprlVo();
      }else{
        this.aprlVo = res.resultData;
      }

      if(res.resultList.length > 0){
        this.aprlEmpList = new wjcCore.CollectionView(res.resultList); // !==조회결과 Grid세팅==!
      }else{
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO'); // Aucune donnée trouvée. !==조회된 데이터가 없습니다.==!
        this.aprlEmpList = new wjcCore.CollectionView();
      }
    });
  }

  /**
   * Événement choix d'une ligne de la liste
   * !==Grid Select Event==!
   */
  public event_onSelectAprlEmpGrid(value: any){
    if(value.row >= 0){
      this.editState = 'editItem';
      this.itemVo = ObjectUtil.copy(this.aprlEmpList.currentItem);
    }
  }

  /**
   * Sauvegarder l'historique de la modification du niveau d'approbation
   * !==결재선 변경내역 저장==!
   */
  public click_Regist(){
    if(this.businessValidation()){
      this.aprlVo.userId = this.loginUserInfoVo.userId;
      this.aprlVo.aprvId = this.searchVo.aprvId;
      this.aprlVo.aprvOrdrLst = new Array();
      this.aprlEmpList.items.forEach(e=>{
        this.aprlVo.aprvOrdrLst.push(e);
      });

      this.ogaAprvService.updateAplnChange(this.aprlVo).subscribe(res => {
        this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO'); // La modifiation est effectuée. !==수정이 완료되었습니다.==!
        this.outputParam = this.aprlVo;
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
    if(this.aprlEmpList.items.length === 0){
      const validResult = this.localeService.messageformat('msg.00287', ['1']);
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT'); // Veuillez ajouter au moins {1} approbateur avant l'enregistrement. !=={1}명 이상의 결재자를 등록하세요.==!
      return false;
    }

    for(let i = 0; i < this.aprlEmpList.items.length; i++){
      for(let j = 0; j < this.aprlEmpList.items.length; j++){
        if(i !== j){
          if(this.aprlEmpList.items[i].aprvEmpUserId === this.aprlEmpList.items[j].aprvEmpUserId){
            const validResult = this.localeService.messageformat('msg.00562', [this.localeService.translate('L_APRV_APPN'), this.aprlEmpList.items[i].aprvEmpUserNm]);  // Approbateur !==결재자==!
            this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT'); // {0} déjà existant [{1}] !=={0}가 중복되었습니다. [{1}]==!
            return false;
          }
        }
      }
    }

    return true;
  }

  /**
   * Ajouter une nouvelle ligne
   * !==item Add : 신규 행 추가==!
   */
  public click_insertItemGrid(flexGrid: WjFlexGrid){
    this.initItemVo();
    if(this.aprlEmpList.items.length === 0){ // !==기존 item이 없는 경우==!
      this.itemVo.aprlDtlSrno = 1;
      this.itemVo.aprvOrdr = 1;
    }else{
      const lastItem: OgaAprvOrdrVo = this.aprlEmpList.items[this.aprlEmpList.items.length-1];
      this.itemVo.aprlDtlSrno = lastItem.aprlDtlSrno + 1;
      this.itemVo.aprvOrdr = this.aprlEmpList.items.length + 1;
    }
    this.editState = 'newItem';
  }

  /**
   * Refléter des informations de la grille modifiées
   * !==item Save : 변경된 그리드 정보를 반영==!
   */
  public click_updateItemGrid(flexGrid: WjFlexGrid){
    if(ObjectUtil.isEmpty(this.editState)){
      /** Pour enregistrer un nouvel approbateur,  cliquez sur le bouton "nouveau", puis enregistrez un approbateur. !==결재자 신규 등록 시, 신규버튼을 클릭 후 결재자를 입력하세요.==! */
      this.formUtil.modalMessage('warning', 'msg.00703', 'T_CFRM_RSLT');
      return;
    }else{
      if(ObjectUtil.isEmpty(this.itemVo.aprvEmpUserId)){
        const validResult = this.localeService.messageformat('msg.00265', [this.localeService.translate('L_APRV_APPN')]); // Approbateur !==결재자==!
        this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT'); // {0} est un champ obligatoire. !=={0}은 필수 입력사항 입니다.==!
        return;
      }
    }
    this.aprlEmpList.beginUpdate(); // !==변경된 itemList를 그리드에 반영 시작==!
    if(this.editState === 'newItem'){
      const removedItem: OgaAprvOrdrVo = ArrayUtil.findArray(this.aprlEmpList.itemsRemoved, 'aprlDtlSrno', this.itemVo.aprlDtlSrno); // !==삭제항목==!
      if(ObjectUtil.hasValue(removedItem)){ // !==기존 삭제항목과 itemNo가 같은 경우==!
        this.aprlEmpList.itemsRemoved.remove(removedItem); // !==삭제목록 삭제==!
        this.aprlEmpList.itemsEdited.push(this.itemVo); // !==변경목록 추가==!
      }else{ // !==기존 삭제건이 아닌 추가항목의 경우==!
        // this.aprlEmpList.addNew(this.itemVo, true); // !==추가목록 추가==! // 
        this.aprlEmpList.itemsAdded.push(this.itemVo); // !==추가목록 추가==!
      }
      this.aprlEmpList.items.push(this.itemVo); // !==itemList 추가==!
    }else if(this.editState === 'editItem'){
      const bfItem: OgaAprvOrdrVo = this.aprlEmpList.items[this.aprlEmpList.currentPosition]; // !==기존 항목==!
      if(! ObjectUtil.isEqual(bfItem, this.itemVo)){ // !==항목이 변경된 경우==!
        const addedItem: OgaAprvOrdrVo = ArrayUtil.findArray(this.aprlEmpList.itemsAdded, 'aprlDtlSrno', this.itemVo.aprlDtlSrno); // !==추가항목==!
        const editedItem: OgaAprvOrdrVo = ArrayUtil.findArray(this.aprlEmpList.itemsEdited, 'aprlDtlSrno', this.itemVo.aprlDtlSrno); // !==변경항목==!
        if(ObjectUtil.hasValue(addedItem)){ // !==기존 추가항목의 경우==!
          const addedIdx = this.aprlEmpList.itemsAdded.indexOf(addedItem);
          this.aprlEmpList.itemsAdded[addedIdx] = this.itemVo;
        }else if(ObjectUtil.hasValue(editedItem)){ // !==기존 변경항목의 경우==!
          const editedIdx = this.aprlEmpList.itemsEdited.indexOf(editedItem);
          this.aprlEmpList.itemsEdited[editedIdx] = this.itemVo;
        }else{ // !==새로운 변경항목의 경우==!
          this.aprlEmpList.itemsEdited.push(this.itemVo);
        }
        this.aprlEmpList.items[this.aprlEmpList.currentPosition] = this.itemVo; // !==itemList 변경==!
      }else{ // !==변경이 없는 경우==!
        console.log('unchanged');
      }
    }

    this.aprlEmpList.endUpdate(); // !==변경된 itemList를 그리드에 반영==!
    // !==중복체크==!
    for(let p = 0; p < this.aprlEmpList.items.length; p++){
      for(let q = 0; q < this.aprlEmpList.items.length; q++){
        if(p !== q){
          if(this.aprlEmpList.items[p].aprvEmpUserId === this.aprlEmpList.items[q].aprvEmpUserId){
            const validResult = this.localeService.messageformat('msg.00562', [this.localeService.translate('L_APRV_APPN'), this.aprlEmpList.items[p].aprvEmpUserNm]);  // Approbateur !==결재자==!
            this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT'); // {0} déjà existant [{1}] !=={0}가 중복되었습니다. [{1}]==!
            return;
          }
        }
      }
    }
    this.aprlEmpList.currentPosition = -1; // !==그리드 선택 해제==!
    this.editState = '';
    this.itemVo = new OgaAprvOrdrVo();
    this.click_eidtGridState(this.editResultGrid); // !!==추가 변경항목 정리==!
  }

  /**
   * Supprimer une ligne de la grille
   * !==item Delete : 그리드 행 삭제==!
   */
  public click_deleteItemGrid(flexGrid: WjFlexGrid){
    const items = this.aprlEmpList.items;
    // console.log(items.length);
    
    this.aprlEmpList.beginUpdate(); // !==변경된 itemList를 그리드에 반영 시작==!

    for(let i = items.length-1; i>=0; i--){
      if(items[i].chkSel === true){
        if(ObjectUtil.isEmpty(items[i].aprvRsltCd) || items[i].aprvRsltCd === 'J99'){
          const delVo: OgaAprvOrdrVo = items[i];
          const addedItem: OgaAprvOrdrVo = ArrayUtil.findArray(this.aprlEmpList.itemsAdded, 'aprlDtlSrno', delVo.aprlDtlSrno); // !==추가항목==!
          const editedItem: OgaAprvOrdrVo = ArrayUtil.findArray(this.aprlEmpList.itemsEdited, 'aprlDtlSrno', delVo.aprlDtlSrno); // !==변경항목==!
          if(ObjectUtil.hasValue(addedItem)){ // !==기존 추가항목의 경우==!
            this.aprlEmpList.itemsAdded.remove(delVo); // !==추가목록 삭제==!
            // !==삭제목록 추가 없음==!
          }else if(ObjectUtil.hasValue(editedItem)){ // !==기존 변경항목의 경우==!
            this.aprlEmpList.itemsEdited.remove(delVo); // !==변경항목 삭제==!
            this.aprlEmpList.itemsRemoved.push(delVo); // !==삭제목록 추가==!
          }else{ // !==추가 또는 변경항목이 아닌 경우==!
            this.aprlEmpList.itemsRemoved.push(delVo); // !==삭제목록 추가==!
          } // !==삭제 -> 생성 -> 삭제의 경우==!
          this.aprlEmpList.remove(delVo); // !==itemList 삭제==!
        }else{
          const msg = this.localeService.messageformat('msg.00333', [this.localeService.translate('L_DEL')]); // Supprimer !==삭제==!
          this.formUtil.modalMessage('warning', msg, 'T_CFRM_RSLT'); // L'approbateur qui a déjà donné son approbation ne peut pas {0}. !==이미 결재 처리한 결재자는 삭제할 수 없습니다.==!
        }
      }

      // !==순번정하기==!
      if(ObjectUtil.isNotEmpty(items[i])){
        if(items[i].aprvOrdr !== i+1){
          items[i].aprvOrdr = i+1;
        }
      }
    }

    this.aprlEmpList.endUpdate(); // !==변경된 itemList를 그리드에 반영==!
    this.aprlEmpList.currentPosition = -1; // !==그리드 선택 해제==!
    this.editState = '';
    this.itemVo = new OgaAprvOrdrVo();
    this.click_eidtGridState(this.editResultGrid); // !==추가 변경항목 정리==!
  }

  /**
   * Traiter l'historique de l'ajout, la suppression et la modification des éléments
   * !==항목 추가, 삭제, 수정 이력 처리==!
   */
  public click_eidtGridState(editResultGrid: WjFlexGrid){
    this.editResultList = new wjcCore.CollectionView(); // !==목록 초기화==!

    this.aprlEmpList.itemsAdded.forEach( (item, idx) => {
      item.editTp = 'I';
      this.editResultList.items.push(item);
    });
    this.aprlEmpList.itemsEdited.forEach( (item, idx) => {
      item.editTp = 'U';
      this.editResultList.items.push(item);
    });
    this.aprlEmpList.itemsRemoved.forEach( (item, idx) => {
      item.editTp = 'D';
      this.editResultList.items.push(item);
    });

    this.aprlVo.aprvOrdrLst = new Array();
    this.editResultList.items.forEach(e=>{
      this.aprlVo.aprvOrdrLst.push(e);
    });
  }

  /**
   * Réinitialisation pour ajouter une nouvelle ligne de la grille
   * !==Grid 신규 추가를 위한 초기화 작업==!
   */
  private initItemVo(){
    this.itemVo = new OgaAprvOrdrVo();
    this.itemVo.chkSel = false;
  }

  /**
   * Réinitialiser le nom de l'utilisateur lors du changement des informations de l'utilisateur organisme
   * !==기관사용자 정보 변경 시 사용자명 clear==!
   */
  public event_changeUserId(cmp: CmmModalSelectComponent){
    if(StringUtil.isBlank(cmp.value)){
      cmp.valueNm = '';
      return;
    }
  }

  /**
   * Événement de l'appel de la  fenêtre pop-up de de l'utilisateur organisme
   * !==cmm-modal-select : 기관사용자 popup 이벤트 처리==!
   */
  public click_popupIttUser(cmp: CmmModalSelectComponent){
    const initParam = { };
    this.popupRef = this.modalService.show(ComIttUserPopupComponent, {class: 'modal-lg', initialState: initParam});

    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if(this.formUtil.checkClosePopup(this.popupRef)){
        if(this.popupRef.content.confirm){
          const outputParam: any = this.popupRef.content.outputParam;
          cmp.value = outputParam.userId;
          cmp.valueNm = outputParam.userNm;
          this.itemVo.aprvEmpUserId = outputParam.userId;
          this.itemVo.aprvEmpUserNm = outputParam.userNm;
          this.itemVo.aprvIttNm = outputParam.ittNm;
          this.itemVo.aprvOrgnNm = outputParam.orgnNm;
        }
        subscription.unsubscribe();
      }
    });
  }

  /**
   * Fermer la fenêtre modalité
   * !==모달창을 닫는다.==!
   */
  public click_Close(event){
    this.bsModalRef.hide();
  }

  /**
   * Changer l'ordre des approbateurs
   * !==결재자순번 변경==!
   */
  public click_GridPosChg(param: string){
    const curRow = this.aprlEmpList.currentPosition;
    const curItems: OgaAprvOrdrVo = this.aprlEmpList.currentItem;
    if(param === 'up'){
      if(curRow >= 0){
        if(ObjectUtil.isEmpty(curItems.aprvRsltCd) || curItems.aprvRsltCd === 'J99'){
          if(curRow-1 < 0){
            console.log('the currently selected row is the first row');
          }else{
            this.aprlEmpList.beginUpdate(); // !==변경된 itemList를 그리드에 반영 시작==!
            const preItems = this.aprlEmpList.items[curRow-1];
            if(ObjectUtil.isNotEmpty(preItems.aprvRsltCd) && preItems.aprvRsltCd !== 'J99'){
              const msg = this.localeService.messageformat('msg.00333', [this.localeService.translate('L_CHG')]); // Modification !==변경==!
              this.formUtil.modalMessage('warning', msg, 'T_CFRM_RSLT'); // L'approbateur qui a déjà donné son approbation ne peut pas {0}. !==이미 결재 처리한 결재자는 {0}할 수 없습니다.==!
            }else{
              // !==수정가능==!
              this.aprlEmpList.removeAt(curRow);
              ArrayUtil.insert(this.aprlEmpList.items, curRow-1, curItems);
              this.aprlEmpList.endUpdate();
              this.aprlEmpList.currentPosition = curRow-1;

              // !==순번정하기==!
              for(let i = 0; i < this.aprlEmpList.items.length; i++){
                if(ObjectUtil.isNotEmpty(this.aprlEmpList.items[i])){
                  if(this.aprlEmpList.items[i].aprvOrdr !== i+1){
                    this.aprlEmpList.items[i].aprvOrdr = i+1;
                    this.aprlEmpList.items[i].aprlDtlSrno = i+1;
                  }
                }
              }
            }
          }
          this.itemVo = ObjectUtil.copy(this.aprlEmpList.currentItem);
        }else{
          const msg = this.localeService.messageformat('msg.00333', [this.localeService.translate('L_CHG')]); // Modification !==변경==!
          this.formUtil.modalMessage('warning', msg, 'T_CFRM_RSLT');
        }
      }
    } else if(param === 'down'){
      if(curRow >= 0){
        if(ObjectUtil.isEmpty(curItems.aprvRsltCd) || curItems.aprvRsltCd === 'J99'){
          if(curRow+1 >= this.aprlEmpList.items.length){
            console.log('the currently selected row is the final row');
          }else{
            this.aprlEmpList.beginUpdate(); // !==변경된 itemList를 그리드에 반영 시작==!
            const nextItems = this.aprlEmpList.items[curRow+1];
            if(ObjectUtil.isNotEmpty(nextItems.aprvRsltCd) && nextItems.aprvRsltCd !== 'J99'){
              const msg = this.localeService.messageformat('msg.00333', [this.localeService.translate('L_CHG')]); // Modification !==변경==!
              this.formUtil.modalMessage('warning', msg, 'T_CFRM_RSLT');
            }else{
              // !==수정가능==!
              this.aprlEmpList.removeAt(curRow);
              ArrayUtil.insert(this.aprlEmpList.items, curRow+1, curItems);
              this.aprlEmpList.endUpdate();
              this.aprlEmpList.currentPosition = curRow+1;

              // !==순번정하기==!
              for(let i = 0; i < this.aprlEmpList.items.length; i++){
                if(ObjectUtil.isNotEmpty(this.aprlEmpList.items[i])){
                  if(this.aprlEmpList.items[i].aprvOrdr !== i+1){
                    this.aprlEmpList.items[i].aprvOrdr = i+1;
                    this.aprlEmpList.items[i].aprlDtlSrno = i+1;
                  }
                }
              }
            }
          }
          this.itemVo = ObjectUtil.copy(this.aprlEmpList.currentItem);
        }else{
          const msg = this.localeService.messageformat('msg.00333', [this.localeService.translate('L_CHG')]); // Modification !==변경==!
          this.formUtil.modalMessage('warning', msg, 'T_CFRM_RSLT');
        }
      }
    }
  }
}
