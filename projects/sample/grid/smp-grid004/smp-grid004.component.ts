import { Component, Injectable, OnInit, ElementRef, AfterViewInit } from '@angular/core';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';

import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';
import { WjMultiRow } from '@grapecity/wijmo.angular2.grid.multirow';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';

import { PageHeaderVo } from 'cmm-lib';
import { CmmCodeVo } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { ArrayUtil } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { ObjectUtil } from 'cmm-lib';
import { StringUtil } from 'cmm-lib';
import { WijmoUtil } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';

import { WijmoCoPopupComponent } from 'com-lib';
import { WijmoCoDclrCdPopupComponent } from 'com-lib';
import { WijmoDateinputComponent } from 'com-lib';
import { WijmoTextinputComponent } from 'com-lib';
import { WijmoCodeDetlPopupComponent } from 'com-lib';
import { WijmoSelectboxComponent } from 'com-lib';
import { WijmoCheckboxComponent } from 'com-lib';
import { WijmoRadioboxComponent } from 'com-lib';
import { WijmoNumberinputComponent } from 'com-lib';
import { WijmoDatetimeComponent } from 'com-lib';
import { SmpCodeVo } from '../../model/smp-code-vo';

@Injectable()
export class SmpGrid004ResolveService {
  constructor(
    private cmmCodeService: CmmCodeService
  ) { }

  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    // 화면 컴포넌트에서 사용될 코드목록을 정의한다.
    return this.cmmCodeService.setCodeList('COM_0016, CAG_0004, COM_0022');
  }
}

@Component({
  selector: 'smp-grid004',
  templateUrl: './smp-grid004.component.html',
  styleUrls: ['./smp-grid004.component.css']
})
export class SmpGrid004Component extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;
  
  /** Sample Vo */
  public searchVo: CmmCodeVo = new CmmCodeVo();
  public searchForm!: FormGroup;
  
  /** Detail Vo */
  public detlVo: SmpCodeVo = new SmpCodeVo();
  public detlForm!: FormGroup;
  
  /** Grid List */
  public gridList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public editList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  public editRow = ''; // 편집대상 
  
  public wijmoDateinputComponent = WijmoDateinputComponent;
  public wijmoDatetimeComponent = WijmoDatetimeComponent;
  public wijmoTextinputComponent = WijmoTextinputComponent;
  public wijmoNumberinputComponent = WijmoNumberinputComponent;
  public wijmoSelectboxComponent = WijmoSelectboxComponent;
  public wijmoCheckboxComponent = WijmoCheckboxComponent;
  public wijmoRadioboxComponent = WijmoRadioboxComponent;
  public wijmoCodeDetlPopupComponent = WijmoCodeDetlPopupComponent;
  public wijmoCoPopupComponent = WijmoCoPopupComponent;
  public wijmoCoDclrCdPopupComponent = WijmoCoDclrCdPopupComponent;

  public com0016DataMap = WijmoUtil.buildDataMap('COM_0016', 'CODELABEL', 'select');

  /**
   * 서비스는 생성자에서 선언한다.(singletone)
   */
  constructor(
    private toastr: ToastrService, // Simple Message
    private localeService: CmmLocaleService, // 다국어 처리
    private modalService: BsModalService, // 모달 메세지
    private cmmCodeService: CmmCodeService, // 처리대상 서비스
    public elRef: ElementRef
  ) {
    super(elRef);
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  /**
   * Screen Initialize : 초기값 설정
   */
  ngOnInit() {
    this.pageHeader.title = 'GRID EDIT';
    this.pageHeader.scrnId = this.scrnId;
    this.pageHeader.pageGuide = [
      '서버 전송전 목록을 편집하고자 하는 경우에는 상세입력 후 그리드 반영을 표준으로 함',
      '그리드 내에서 직접 편집하는 경우, 텍스트, 숫자, 선택의 3가지 유형을 기본 제공',
      '그리드 내에서 달력, 코드 등의 편집을 하는 경우, 공통에서 제공하는 wijmo컴포넌트 적용'
    ];

    this.searchForm = this.formUtil.getFormGroup(this.searchVo);
    this.detlForm = this.formUtil.getFormGroup(this.detlVo);
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_Reset(); // 검색조건 초기화
    });
  }

  /**
   * Search Form Initialize : 조회영역 초기화
   */
  public click_Reset(){
    this.searchVo.comnCd = '';
    this.searchVo.comnCdNm = '';
    this.detlVo = new SmpCodeVo();
    this.gridList = new wjcCore.CollectionView<any>([]);
    this.editList = new wjcCore.CollectionView<any>([]);
  }

  /**
   * Grid initailize : 그리드 초기화
   */
  public event_initGrid(flexGrid: WjFlexGrid){
    const gridLayout = [
      {header: '', binding: 'chkSel', width: 40},
      {header: 'L_COMN_CD_ID',   binding: 'comnCd',     width: 100, align: 'center', isReadOnly: true},
      {header: 'L_COMN_CD_NM',   binding: 'comnCdNm',   width: '*', align: 'left', isReadOnly: true},
      {header: 'NUMBER',         binding: 'pageSize',   width: 100, align: 'right', format:'n0', isReadOnly: true},
      {header: 'L_BSOP_CLSF_CD', binding: 'bsopClsfCd', width: 200, align: 'center', dataMap: WijmoUtil.buildDataMap('COM_0022'), isReadOnly: true}
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
  }

  /**
   * 그리드 선택
   */
  public event_selectGrid(event: wjcGrid.CellRangeEventArgs){
    if(event.row >= 0){
      this.detlVo = ObjectUtil.copy(this.gridList.currentItem);
      this.editRow = this.detlVo.comnCd;
    }
  }

  /**
   * 신규입력 준비
   */
  public click_newRow(){
    this.editRow = 'NEW';
    this.detlVo = new SmpCodeVo();
  }

  /**
   * 상세영역 그리드 저장
   */
  public click_saveRow(){
    this.gridList.beginUpdate();
    if(this.editRow === 'NEW'){
      this.gridList.items.push(this.detlVo); // itemList 추가
    }else{
      this.gridList.items.some((item: SmpCodeVo, idx: number)=>{
        if(item.comnCd === this.editRow){
          this.gridList.items[idx] = this.detlVo;
          return true;
        }else{
          return false;
        }
      });
    }
    this.gridList.endUpdate(); // 변경된 itemList를 그리드에 반영
    
    // 상세영역 초기화
    this.detlVo = new SmpCodeVo();
    this.editRow = '';
    this.gridList.currentPosition = -1;
  }

  /**
   * 체크선택 삭제
   */
  public click_delRow(){
    this.gridList.beginUpdate();
    const items = this.gridList.items;
    for(let i = this.gridList.items.length-1; i>=0; i--){
      if(items[i].chkSel){
        this.gridList.removeAt(i); // itemList 삭제
      }
    }
    this.gridList.endUpdate(); // 변경된 itemList를 그리드에 반영

    // 상세영역 초기화
    this.detlVo = new SmpCodeVo();
    this.editRow = '';
    this.gridList.currentPosition = -1;
  }




  /**             Basic Edit in Grid               */

  /**
   * Grid initailize : 그리드 초기화
   */
  public event_initEditGrid(flexGrid: WjFlexGrid){
    const gridLayout = [
      {header: '', binding: 'chkSel', width: 40},
      {header: 'READ COLUMN', binding: 'comnCd',     width: 100, align: 'center', isReadOnly: true},
      {header: 'TEXT EDIT',   binding: 'comnCdNm',   width: '*', align: 'left', cssClass: 'wijmo-cell-edit'},
      {header: 'INT EDIT',    binding: 'pageSize',   width: 100, align: 'right', format: 'n0', cssClass: 'wijmo-cell-edit'},
      {header: 'NUMBER EDIT', binding: 'pageUnit',   width: 100, align: 'right', format: 'n2', cssClass: 'wijmo-cell-edit'},
      {header: 'SELECT EDIT', binding: 'bsopClsfCd', width: 200, align: 'center', dataMap: WijmoUtil.buildDataMap('COM_0022', 'CODELABEL'), cssClass: 'wijmo-cell-edit'}
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
  }

  /**
   * row insert Button Event
   */
   public click_insertEditRow(editList: wjcCore.CollectionView){
    const addItem = new SmpCodeVo();
    addItem.chkSel = false;
    addItem.comnCd = 'CODE_' + StringUtil.lPad(editList.items.length + 1, 4, '0');
    addItem.bsopClsfCd = 'COM';
    editList.beginUpdate();
    // this.editList.items.push(addItem); // itemList 추가
    editList.addNew(addItem, true);
    editList.endUpdate(); // 변경된 itemList를 그리드에 반영
  }

  /**
   * row Delete Button Event
   */
  public click_deleteEditRow(editList: wjcCore.CollectionView){
    editList.beginUpdate();
    // const items = this.editList.items;
    for(let i = editList.items.length-1; i>=0; i--){
      const item: SmpCodeVo = editList.items[i];
      if(item.chkSel) editList.remove(item);
    }
    editList.endUpdate(); // 변경된 itemList를 그리드에 반영
  }

  







  /**             Component Edit in Grid               */
  public event_initCompGrid(flexgrid: WjFlexGrid){
    flexgrid.itemFormatter = this.flexGrid_itemFormatter;
    WijmoUtil.setGridHeader(flexgrid);
  }
  private flexGrid_itemFormatter(p: wjcGrid.GridPanel, r: number, c: number, cell: HTMLElement) {
    if(p.cellType === wjcGrid.CellType.Cell){ // regular cells
      const cellValue = p.getCellData(r, c, false);
      const formatValue = p.getCellData(r, c, true);
      switch (c){ // 컬럼위치
        case 1 :
          if(StringUtil.splitEqual('CAG_0001, CAG_0004', cellValue)){
            cell.classList.add('text-red');
          }
          break;
        default :
          break;
      }
    }
  }



  /**             Component Edit in MultiGrid               */
  public event_initCompMultiGrid(multiGrid: WjMultiRow){
    WijmoUtil.setMultiGridHeader(multiGrid);
  }

  

  /**
   * Search Form Send : 목록 조회
   */
  public click_Search(){
    const validResult = this.formUtil.formValidMessage(this.searchForm, this.searchVo);
    if(validResult === 'true'){ // Form Validation 결과 이상이 없는 경우
      this.cmmCodeService_selectListCode(0); // 목록 조회
    }else{ // 이상이 있는 경우
      this.formUtil.modalMessage('danger', validResult, 'T_ERR');
    }
  }

  /**
   * cmmCodeService.selectListCode
   */
  public cmmCodeService_selectListCode(pageIndex:number){
    this.searchVo.pageIndex = pageIndex;
    this.cmmCodeService.selectListCode(this.searchVo).subscribe(res => {
      const aplyList = new Array();
      for(let i = 0; i<5; i++ ){
        aplyList.push(res.resultList[i]);
      }
      aplyList[0].xtrnOfrYn = 'M000000000071H1'; // wijmoCoPopupComponent's Code column
      aplyList[0].searchKeyword = 'asd123456789'; // wijmoCoPopupComponent's CodeName column
      aplyList[1].xtrnOfrYn = 'M100900029359K'; // wijmoCoPopupComponent's Code column
      aplyList[1].searchKeyword = '"CAM.OFFSHORE PETROLEUM"'; // wijmoCoPopupComponent's CodeName column
      this.editList = new wjcCore.CollectionView(ArrayUtil.fill(aplyList, 'chkSel', false)); // 조회결과 Grid세팅
      this.detlVo = this.editList.currentItem;
    });
  }

  /**
   * cell값을 변경완료하기전 event
   * 변경전, 변경후 값을 추출할 수 있으나, 변경후 값은 formated value만 추출가능
   * 취소처리가 가능
   */
  /*public event_cellEditEnding(editGrid: WjFlexGrid, event: wjcGrid.CellEditEndingEventArgs){
    const oldVal = editGrid.getCellData(event.row, event.col, false); // 포맷되지 않은 데이터
    const newVal = editGrid.activeEditor.value; // formated value
    
    this.formUtil.toastrMessage('info', oldVal + ' => ' + newVal, '[Change]');
    if(newVal === 'N'){
      return; // 변경 취소
    }
  }*/

  /**
   * cell값이 변경완료된 후 event
   * 변경후 값만 추출할 수 있으나, format value, unformat value 모두 추출 가능
   * 취소처리가 불가
   */
  public event_cellEditEnded(editGrid: WjFlexGrid, event: wjcGrid.CellRangeEventArgs){
    const newVal = editGrid.getCellData(event.row, event.col, false); // 포맷되지 않은 데이터
    const formatVal = editGrid.getCellData(event.row, event.col, true);

    const chkVo = new SmpCodeVo();
    const chkForm: FormGroup = this.formUtil.getFormGroup(chkVo, chkVo.inputValid);
    this.formUtil.cellEditValid(chkForm, event);
  }

  /**
   * Grid Click Event
   */
  /*public event_changeAllCheck(editGrid: WjFlexGrid, event: MouseEvent){
    const ht = editGrid.hitTest(event);
    if(ht.col === 0){ // 첫번째 컬럼을 클릭한 경우
      if (ht.panel === editGrid.columnHeaders && ht.col === 0) { // header인 경우
        const items = editGrid.itemsSource.items;
        const chkItems = ArrayUtil.filterBy(items, 'chkSel', true);
        for(let i = 0; i<chkItems.length; i++){
          console.log(chkItems[i]);
        }
        event.preventDefault();
      }else if(ht.panel === editGrid.cells){ // row인 경우
        // const cellValue = ht.panel.getCellData(ht.row, ht.col, false);
        const rowValue = ht.panel.rows[ht.row].dataItem; // 행의 데이터값
        console.log(rowValue);
      }
    }
  }*/
}

