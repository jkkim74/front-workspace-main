import { Component, Injectable, OnInit, AfterViewInit, ViewChild, ElementRef } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';

import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';

import { ObjectUtil } from 'cmm-lib';
import { ArrayUtil } from 'cmm-lib';
import { StringUtil } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { WijmoUtil } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { ItemInf } from 'cmm-lib';
import { PageHeaderVo } from 'cmm-lib';
import { CmmCodeVo } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { SmpCodeVo } from '../../model/smp-code-vo';
import { ComDynamicLayoutVo } from 'com-lib';
import { ComDynamicService } from 'com-lib';
import { ComDynamicGridInputComponent } from 'com-lib';
import { SmpDynamicService } from '../../services/smp-dynamic.service';

@Injectable()
export class SmpDynamic008ResolveService {
  constructor(
    private cmmCodeService: CmmCodeService
  ) { }

  public codeSet = 'COM_0003, COM_0006, COM_0016, COM_0022, CAG_0001';
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return this.cmmCodeService.setCodeList(this.codeSet);
  }
}

/**
 * !==가변컬럼처리==!
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'smp-dynamic008',
  templateUrl: './smp-dynamic008.component.html',
  styleUrls: ['./smp-dynamic008.component.css']
})
export class SmpDynamic008Component extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;
  
  public searchVo: CmmCodeVo = new CmmCodeVo();
  public searchForm!: FormGroup;
  public detlVo: SmpCodeVo = new SmpCodeVo();
  public detlForm!: FormGroup;
  public bfVo: SmpCodeVo = new SmpCodeVo();

  public editList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public searchTp: Array<ItemInf> = [];

  public isRegist = false;
  public detlEdit = false;

  public dynamicLayout: Array<any> = [];
  public bizValidScript = '';

  @ViewChild('dynamicGrid') private dynamicGrid!: ComDynamicGridInputComponent;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmCodeService: CmmCodeService,
    private comDynamicService: ComDynamicService,
    private smpDynamicService: SmpDynamicService,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit(): void {
    this.pageHeader.title = 'Dynamic Column Grid Modify Input';
    this.pageHeader.scrnId = this.scrnId;
    this.pageHeader.pageGuide = [
      
    ];
    
    this.searchForm = this.formUtil.getFormGroup(this.searchVo);
    this.detlForm = this.formUtil.getFormGroup(this.detlVo, this.detlVo.inputValid);
    this.searchTp = [
      {item: 'BSC', itemNm: 'Basic Type'},
      {item: 'OTH', itemNm: 'Other Type'}
    ];
    this.searchVo.searchCondition = 'BSC';
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_Reset();
    });
  }

  /**
   * Search Form Initialize : 조회영역 초기화
   */
  public click_Reset(){
    this.smpDynamicService.selectDynamicGridLayout(this.searchVo.searchCondition).subscribe((res: any) => {
      res.resultList.map((item: ComDynamicLayoutVo) => item.chkSel = false);
      this.editList = new wjcCore.CollectionView(res.resultList);
      if(res.bizValidScript) {
        this.bizValidScript = res.bizValidScript;
      }
      this.click_applyLayout();
    });

    this.detlVo = new SmpCodeVo();
    this.bfVo = new SmpCodeVo();

    this.isRegist = false;
    this.detlEdit = false;
  }

  /**
   * grid Initialize : 그리드 초기화
   */
  public event_initEditGrid(editGrid: WjFlexGrid){
    const codeWidth = this.comDynamicService.codeWidth;
    const codeInput = this.comDynamicService.codeInput;
    const gridLayout = [
      {header: '', binding: 'chkSel', width: 40},
      {header: 'LABEL',     binding: 'label',  width: 150, cssClass: 'wijmo-cell-edit'},
      {header: 'PROP_NM',   binding: 'propNm', width: 100, cssClass: 'wijmo-cell-edit'},
      {header: 'INPUT',     binding: 'input',  width: 100, dataMap: WijmoUtil.buildDataMap(codeInput), cssClass: 'wijmo-cell-edit'},
      {header: 'WIDTH',     binding: 'width',  width: 100, dataMap: WijmoUtil.buildDataMap(codeWidth), cssClass: 'wijmo-cell-edit'},
      {header: 'GRID_WIDTH',binding: 'gridWidth', width: 90, cssClass: 'wijmo-cell-edit'},
      {header: 'VALIDATION',binding: 'valid',  width: '*', cssClass: 'wijmo-cell-edit'}
    ];
    const grid = new ColumnProvider(editGrid, gridLayout);
  }

  /**
   * 조회버튼 클릭
   */
  public click_Search(){
    const validResult = this.formUtil.formValidMessage(this.searchForm, this.searchVo);
    if(validResult === 'true'){
      this.cmmCodeService_selectListCode(0);
    }else{
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * 목록 조회
   */
  public cmmCodeService_selectListCode(pageIndex: number){
    this.searchVo.pageIndex = pageIndex;
    this.cmmCodeService.selectListCode(this.searchVo).subscribe(res => {
      if(ArrayUtil.isNotEmpty(res.resultList)){
        this.detlVo = res.resultList[0];
        this.detlVo.dynamicData = ArrayUtil.copy(this.smpDynamicService.dynamicData);
        this.detlVo.itemList = this.smpDynamicService.dynamicDataList();

        this.bfVo = ObjectUtil.copy(this.detlVo);
      }else{
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
      }
      this.isRegist = false;
      this.detlEdit = true;
    });
  }

  public event_cellEditEnded(editGrid: WjFlexGrid, event: wjcGrid.CellRangeEventArgs){
    const chkVo = new ComDynamicLayoutVo();
    // const chkForm: FormGroup = this.formUtil.getFormGroup(chkVo, chkVo.inputValid);
    // this.formUtil.cellEditValid(chkForm, event);
  }

  /**
   * [New]Button 처리 : 등록작업 준비
   */
  public click_New(){
    this.detlVo = new SmpCodeVo();
    this.isRegist = true;
    this.detlEdit = true;
  }

  /**
   * [Regist]Button 처리 : cmmCodeService.insertCode 호출
   */
  public click_Regist(){
    let validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if(validResult !== 'true'){ // Form Validation 결과 이상이 있는 경우
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
      return;
    }
    // 서버처리 진행
    this.formUtil.toastrMessage('info', 'msg.00084', 'T_INFO');
  }

  /**
   * [Update]Button 처리 : cmmCodeService.updateCode 호출
   */
  public click_Update(){
    console.log('detlVo.itemList', this.detlVo.itemList);
    console.log('itemList', this.dynamicGrid.itemList);
    let validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if(validResult !== 'true'){ // Form Validation 결과 이상이 있는 경우
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
      return;
    }
    // 서버처리 진행
    this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
  }

  /**
   * [Delete]Button 처리 : cmmCodeService.deleteCode 호출
   */
  public click_Delete(){
    if(StringUtil.isBlank(this.detlVo.comnCd)){
      this.formUtil.modalMessage('warning', 'msg.00087', 'T_WARN'); // 삭제대상을 확인할 수 없습니다.
      return;
    }
    this.formUtil.confirmMessage((confirmResult: boolean)=>{ 
      if(confirmResult){ // 확인버튼 클릭의 경우
        this.formUtil.modalMessage('info', 'msg.00086', 'T_INFO');
      }
    }, 'msg.00004', 'L_CFRM'); // 삭제하시겠습니까?
  }

  /**
   * row insert Button Event
   */
  public click_insertEditRow(editList: wjcCore.CollectionView){
    const addItem = new ComDynamicLayoutVo();
    addItem.chkSel = false;
    addItem.input = 'textinput';
    addItem.width = 'HALF';
    addItem.gridWidth = '*';
    editList.beginUpdate();
    editList.addNew(addItem, true);
    editList.endUpdate(); // 변경된 itemList를 그리드에 반영
  }

  /**
   * row Delete Button Event
   */
  public click_deleteEditRow(editList: wjcCore.CollectionView){
    editList.beginUpdate();
    for(let i = editList.items.length-1; i>=0; i--){
      const item: ComDynamicLayoutVo = editList.items[i];
      if(item.chkSel) editList.remove(item);
    }
    editList.endUpdate(); // 변경된 itemList를 그리드에 반영
  }

  public click_changePosition(direction: string){
    let selItems: Array<any> = this.editList.items.filter(item => item.chkSel);
    const firstIdx = this.editList.items.indexOf(selItems[0]);
    const lastIdx = this.editList.items.indexOf(selItems[selItems.length-1]);
    if(direction === 'up' && firstIdx === 0){
      return;
    }
    if(direction === 'down'){
      if(lastIdx === this.editList.itemCount-1){
        return;
      }
      selItems = selItems.reverse();
    }
    this.editList.beginUpdate();
    selItems.forEach((item, idx) => {
      const fromIdx = this.editList.items.indexOf(item);      
      this.editList.items.splice(fromIdx, 1);
      if(direction === 'up'){
        this.editList.items.splice(fromIdx-1, 0, item);
      }else{ // down
        this.editList.items.splice(fromIdx+1, 0, item);
      }
    });
    this.editList.endUpdate();
  }

  /**
   * Layout change
   */
  public click_applyLayout(){
    this.dynamicLayout = ArrayUtil.copy(this.editList.items);
  }

}

