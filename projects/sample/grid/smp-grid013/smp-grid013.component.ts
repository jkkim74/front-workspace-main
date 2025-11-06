import { Component, OnInit, AfterViewInit, Injectable, ElementRef } from '@angular/core';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';

import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';

import { FormUtil } from 'cmm-lib';
import { PipeUtil } from 'cmm-lib';
import { PageHeaderVo } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';

@Injectable()
export class SmpGrid013ResolveService {
  constructor(
    private cmmCodeService: CmmCodeService
  ) { }

  public codeSet = 'CAG_0059, COM_0010';
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return this.cmmCodeService.setCodeList(this.codeSet);
  }
}

@Component({
  selector: 'smp-grid013',
  templateUrl: './smp-grid013.component.html',
  styleUrls: ['./smp-grid013.component.css']
})
export class SmpGrid013Component extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;

  public gridList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  private itemSource = [
    {chkSel:false, id: '1', code: 'A1', desc: '긴 문자열', text: '가가가가가나나나나나다다다다다라라라라라', number: 20 },
    {chkSel:false, id: '2', code: 'A2', desc: '긴 문자열', text: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', number: 26 },
    {chkSel:false, id: '3', code: 'A1', desc: '스페이스 분리', text: '012345 67890 12345', number: 0 },
    {chkSel:false, id: '4', code: 'A2', desc: '숫자(정수)', text: '가가가가가 나나나나나 다다다다다 라라라라라', number: 123456789012345678901234567890 },
    {chkSel:false, id: '5', code: 'A1', desc: '숫자(실수)', text: 'ABCDEFGHIJKLMN OPQRSTUVWXYZ', number: 1234567890.123456789 },
    {chkSel:false, id: '6', code: 'A2', desc: '숫자(실수2)', text: '', number: 12345678901234567890.123456789 }
  ];

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmCodeService: CmmCodeService,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.pageHeader.title = 'Wordwrap';
    this.pageHeader.scrnId = this.scrnId;
    this.pageHeader.pageGuide = [
      'Default: 사이즈를 초과하는 텍스트에 대해 말줄임(...) 적용',
      'WordWrap: 사이즈를 초과하는 텍스트에 대해 줄내림',
      'Tooltip: 적용 컬럼에 대해 텍스트 클릭시 툴팁 표시'
    ];
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_Reset(); // 검색조건 초기화
    }, 1000);  // GRID생성 후 데이터바인딩으로 wordwrap적용  
  }

  /**
   * Search Form Initialize : 조회영역 초기화
   */
  public click_Reset(){
    this.gridList = new wjcCore.CollectionView(this.itemSource);
  }

  /**
   * grid Initialize : 그리드 초기화(Default)
   */
  public event_initGrid(flexGrid: WjFlexGrid){
    const gridLayout = [
      {header: 'L_ID',   binding: 'id',     width: 40, align: 'center'},
      {header: 'TEXT',   binding: 'text',   width: '*', align: 'left'},
      {header: 'TEXT',   binding: 'text',   width: 100, align: 'left'},
      {header: 'NUMBER', binding: 'number', width: '*', align: 'right'},
      {header: 'NUMBER', binding: 'number', width: 100, align: 'right'}
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
  }

  /**
   * grid Initialize : 그리드 초기화(Wordwrap)
   */
  public event_initWordWrapGrid(flexgrid: WjFlexGrid){
    const gridHeader = [
      {header: 'ID',         binding: 'id',      width: 40, align: 'center'},
      {header: 'TEXT',       binding: 'text',    width: '*', align: 'left'},
      {header: 'TEXT(CSS)',  binding: 'text',    width: 100, align: 'left', wordWrap: true},
      {header: 'WORDWRAP',   binding: 'text',    width: 100, align: 'left', wordWrap: true},
      {header: 'NUMBER',     binding: 'number',  width: '*', align: 'right'}
    ];
    const grid = new ColumnProvider(flexgrid, gridHeader);
    flexgrid.itemFormatter = this.flexGrid_itemFormatter;
  }

  private flexGrid_itemFormatter(p: wjcGrid.GridPanel, r: number, c: number, cell: HTMLElement) {
    if(p.cellType === wjcGrid.CellType.Cell){ // regular cells
      if(c === 2){ // 두번째 컬럼인 경우
        cell.classList.add('wj.wrap');
      }
    }
  }








  /**
   * grid Initialize : 그리드 초기화(tooltip)
   */
  public event_initTooltipGrid(flexGrid: WjFlexGrid){
    const gridLayout = [
      {header: '',      binding: 'chkSel',    width: 40},
      {header: 'ID',      binding: 'id',      width: 40, align: 'center'},
      {header: 'DESC',    binding: 'desc',    width: '*', align: 'left'},
      {header: 'TEXT',    binding: 'text',    width: '*', align: 'left'},
      {header: 'CODE',    binding: 'code',    width: '*', align: 'center'},
      {header: 'CODE',    binding: 'code',    width: '*', align: 'center'},
      {header: 'NUMBER',  binding: 'number',  width: '*', align: 'right'}
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
    flexGrid.itemFormatter = this.tooltipGrid_itemFormatter.bind(this);
  }

  private tooltipGrid_itemFormatter(p: wjcGrid.GridPanel, r: number, c: number, cell: HTMLElement) {
    if(p.cellType === wjcGrid.CellType.Cell) {
      const cellValue = p.getCellData(r, c, false);
      const rowItem = p.rows[r].dataItem;
      const binding = p.columns[c].binding;
      const tooltip = new wjcCore.Tooltip();

      switch (c) {
        case 2 :
          cell.onclick = ()=>tooltip.show(cell, 'Tooltip:'+rowItem.desc);
          break;
        case 4 :
          cell.onclick = ()=>tooltip.show(cell, this.cmmCodeService.getCode('CAG_0059', cellValue));
          break;
        case 5 :
          cell.onclick = ()=>tooltip.show(cell, this.cmmCodeService.getCode('COM_0010', cellValue, 'CodeLabel'));
          break;
        case 6 :
          cell.onclick = ()=>{
            let tooltipContent = '<table><tr><td>' + this.localeService.translate('L_REGST');
            tooltipContent += '</td><td> : ' + rowItem.desc;
            tooltipContent += '</td></tr><tr><td>' + this.localeService.translate('L_RGSR_DT');
            tooltipContent += '</td><td> : ' + rowItem.text;
            tooltipContent += '</td></tr><tr><td>' + this.localeService.translate('L_CHPR');
            tooltipContent += '</td><td> : ' + rowItem.code;
            tooltipContent += '</td></tr><tr><td>' + this.localeService.translate('L_CHG_DT');
            tooltipContent += '</td><td> : ' + rowItem.number;
            tooltipContent += '</td></tr></table>';
            tooltip.show(cell, tooltipContent);
          }
          break;
        default :
          break;
      }
    }
  }

}
