import { Component, Injectable, OnInit, ElementRef, AfterViewInit } from '@angular/core';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

// FlexGrid
import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';

import { PageHeaderVo } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { BsModalService } from 'ngx-bootstrap/modal';
import { CmmCodeService } from 'cmm-lib';
import { ColumnGroupProvider } from 'cmm-lib';
import { PipeUtil } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';

@Injectable()
export class SmpGrid012ResolveService {
  constructor(
    private cmmCodeService: CmmCodeService
  ) { }

  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    // 화면 컴포넌트에서 사용될 코드목록을 정의한다.
    return this.cmmCodeService.setCodeList('COM_0018, COM073, COM072, COM074');
  }
}

@Component({
  selector: 'smp-grid012',
  templateUrl: './smp-grid012.component.html',
  styleUrls: ['./smp-grid012.component.css']
})
export class SmpGrid012Component extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;
  
  /** Grid List */
  public gridList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  private itemSource = [
    {id: '1', num: 12.638467846,unit: 'LTR', key: 'A12342022123456' },
    {id: '2', num: 0.5,         unit: 'KGM', key: 'A12342022123456' },
    {id: '3', num: 123456789.5, unit: 'GRM', key: 'A12342022123456' },
    {id: '4', num: 12345.555,   unit: 'KWA', key: 'A12342022123456' },
    {id: '5', num: 0,           unit: 'FUT', key: 'A12342022123456' },
    {id: '6', num: 12345,       unit: 'UNT', key: 'A12342022123456' }
  ];

  /**
   * 서비스는 생성자에서 선언한다.(singletone)
   */
  constructor(
    private toastr: ToastrService, // Simple Message
    private localeService: CmmLocaleService, // 다국어 처리
    private modalService: BsModalService, // 모달 메세지
    public elRef: ElementRef
  ) {
    super(elRef);
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  /**
   * Screen Initialize : 초기값 설정
   */
  ngOnInit() {
    this.pageHeader.title = 'Grid Format';
    this.pageHeader.scrnId = this.scrnId;
    this.pageHeader.pageGuide = [
      'Wijmo Format: 그리드 옵션 적용. 숫자에 대해 기본 number포맷 적용',
      'PipeUtil: itemFormat 적용'
    ];
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_Reset(); // 검색조건 초기화
    });  
  }

  public click_Reset(){
    this.gridList = new wjcCore.CollectionView(this.itemSource);
  }

  public click_Search(){
    
  }

  /**
   * wijmo format 적용
   */
  public event_initGrid(flexGrid: WjFlexGrid){
    const gridLayout = [
      {header: 'ID',         binding: 'id', width: 40, align: 'center'},
      {header: 'NO-FORMAT',  binding: 'num', width: '*', align: 'right'},
      {header: 'n0:Number',  binding: 'num', width: '*', align: 'right', format: 'n0'}, // 실수형
      {header: 'n2:Number',  binding: 'num', width: '*', align: 'right', format: 'n2'},
      {header: 'd0:Int',     binding: 'num', width: '*', align: 'right', format: 'd0'}, // 정수형
      {header: 'd2:Int',     binding: 'num', width: '*', align: 'right', format: 'd2'},
      {header: 'p2:Percent', binding: 'num', width: '*', align: 'right', format: 'p2'},
      {header: 'c2:Current', binding: 'num', width: '*', align: 'right', format: 'c2'},
      {header: 'c2€:Current',binding: 'num', width: '*', align: 'right',format: 'c2€'}
    ];
    const grid = new ColumnGroupProvider(flexGrid, gridLayout);
  }

  /**
   * PipeUtil 적용
   */
  public event_initPipeGrid(flexGrid: WjFlexGrid){
    const gridLayout = [
      {header: 'ID',          binding: 'id', width: 40, align: 'center'},
      {header: 'NO-FORMAT',   binding: 'num', width: '*', align: 'right'},
      {header: 'number',      binding: 'num', width: '*', align: 'right'},
      {header: 'digit: 0.0-0',binding: 'num', width: '*', align: 'right'},
      {header: 'digit: 0.0-2',binding: 'num', width: '*', align: 'right'},
      {header: 'digit: 0.2-2',binding: 'num', width: '*', align: 'right'},
      {header: 'percent',     binding: 'num', width: '*', align: 'right'},
      {header: 'currency',    binding: 'num', width: '*', align: 'right'},
      {header: 'unit',        binding: 'num', width: '*', align: 'right'},
      {header: 'textformat',  binding: 'key', width: 150, align: 'center'}
    ];
    const grid = new ColumnGroupProvider(flexGrid, gridLayout);
    flexGrid.itemFormatter = this.flexGrid_itemFormatter;
  }

  private flexGrid_itemFormatter(p: wjcGrid.GridPanel, r: number, c: number, cell: HTMLElement) {
    if(p.cellType === wjcGrid.CellType.Cell){ // regular cells
      let cellValue = p.getCellData(r, c, false); // true: formatted data
      switch (c){ // 컬럼위치
        case 2 :
          cellValue = PipeUtil.number(cellValue);
          break;
        case 3 :
          cellValue = PipeUtil.number(cellValue, '0.0-0');
          break;
        case 4 :
          cellValue = PipeUtil.number(cellValue, '0.0-2');
          break;
        case 5 :
          cellValue = PipeUtil.number(cellValue, '0.2-2');
          break;
        case 6 :
          cellValue = PipeUtil.percent(cellValue, '0.0-2');
          break;
        case 7 :
          cellValue = PipeUtil.currency(cellValue, 'CFA', true); // true: 단위표시, false: 1.2-2 포맷만 적용
          break;
        case 8 :
          cellValue = PipeUtil.unit(cellValue, 'KG', '1.0-0');
          break;
        case 9 :
          cellValue = PipeUtil.textformat(cellValue, 'clr001');
          break;
        default :
          break;
      }
      cell.innerHTML = cellValue;

      // 컬럼단위, 행단위로 css를 적용하는 경우
      if(c === 0){
        p.columns[c].cssClass = 'text-blue';
      }
      if(r === 1){
        p.rows[r].cssClass = 'text-red';
      }
    }
  }

}
