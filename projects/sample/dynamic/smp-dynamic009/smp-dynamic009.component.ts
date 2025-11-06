import { Component, Injectable, OnInit, AfterViewInit, ViewChild, ElementRef } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';

import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';

import { ArrayUtil } from 'cmm-lib';
import { ObjectUtil } from 'cmm-lib';
import { DateUtil } from 'cmm-lib';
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
export class SmpDynamic009ResolveService {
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
  selector: 'smp-dynamic009',
  templateUrl: './smp-dynamic009.component.html',
  styleUrls: ['./smp-dynamic009.component.css']
})
export class SmpDynamic009Component extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;
  
  public searchVo: CmmCodeVo = new CmmCodeVo();
  public searchForm!: FormGroup;
  public detlVo: SmpCodeVo = new SmpCodeVo();
  public bfVo: SmpCodeVo = new SmpCodeVo();

  public editList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public searchTp: Array<ItemInf> = [];

  public dynamicLayout: Array<any> = [];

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
    this.pageHeader.title = 'Dynamic Column Grid Modify View';
    this.pageHeader.scrnId = this.scrnId;
    this.pageHeader.pageGuide = [
      
    ];
    
    this.searchForm = this.formUtil.getFormGroup(this.searchVo);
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
      this.click_applyLayout();
    });

    this.detlVo = new SmpCodeVo();
    this.bfVo = new SmpCodeVo();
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

        // 1번데이터 수정
        const item = this.detlVo.itemList.find(item => item.rnum === 1 && item.propNm === 'apreEmp');
        item.value = 'CUPIA-1A';
        // 3번데이터 삭제
        this.detlVo.itemList = this.detlVo.itemList.filter(item => item.rnum !== 3);
        // 4번데이터 추가
        ObjectUtil.copy(this.detlVo.dynamicData).forEach((item, idx) => {
          // if(idx > 9) return;
          item['rnum'] = 4;
          if(item.propNm === 'apreEmp') item.value += '-4';
          if(item.propNm === 'prcsDt') item.value = DateUtil.getToday(6);
          this.detlVo.itemList.push(item);
        });
        console.log('itemList', this.detlVo.itemList);
        
      }else{
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
      }
    });
  }

  public event_cellEditEnded(editGrid: WjFlexGrid, event: wjcGrid.CellRangeEventArgs){
    const chkVo = new ComDynamicLayoutVo();
    // const chkForm: FormGroup = this.formUtil.getFormGroup(chkVo, chkVo.inputValid);
    // this.formUtil.cellEditValid(chkForm, event);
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

