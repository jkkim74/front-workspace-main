import { Component, Injectable, OnInit, AfterViewInit, ElementRef } from '@angular/core';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

// FlexGrid
import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import { WjMultiRow } from '@grapecity/wijmo.angular2.grid.multirow';

import { PageHeaderVo } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { WijmoUtil } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { BsModalService } from 'ngx-bootstrap/modal';
import { CmmCodeService } from 'cmm-lib';
import { ColumnGroupProvider } from 'cmm-lib';
import { MultiRowProvider } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';

// declare var $: any;

@Injectable()
export class SmpGrid008ResolveService {
  constructor(
    private cmmCodeService: CmmCodeService
  ) { }

  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    // 화면 컴포넌트에서 사용될 코드목록을 정의한다.
    return this.cmmCodeService.setCodeList('CLR_0047, CAG_0007, CLR_0030');
    // CLR_0047 : 10, 20, 30, 11
    // CAG_0007 : 1, 2, 3, 4, 5
    // CLR_0030 : A, B, C, E
  }
}

@Component({
  selector: 'smp-grid008',
  templateUrl: './smp-grid008.component.html',
  styleUrls: ['./smp-grid008.component.css']
})
export class SmpGrid008Component extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;
  public gridList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  
  private itemSource = [
    {id: '1', clr0047: '10', cag0007: '1', clr0030: 'A' },
    {id: '2', clr0047: '20', cag0007: '2', clr0030: 'B' },
    {id: '3', clr0047: '30', cag0007: '3', clr0030: 'C' },
    {id: '4', clr0047: '11', cag0007: '4', clr0030: 'A' },
    {id: '5', clr0047: '10', cag0007: '5', clr0030: 'B' },
    {id: '6', clr0047: '20', cag0007: '6', clr0030: 'C' }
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

  /**
   * Screen Initialize : 초기값 설정
   */
  ngOnInit() {
    this.pageHeader.title = 'ITEM FORMATTER';
    this.pageHeader.scrnId = this.scrnId;
    this.pageHeader.pageGuide = [
      '목록의 CELL별 컨트롤이 필요한 경우에 대한 예시'
    ];
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_Reset();
    });
  }

  public click_Reset(){
    this.gridList = new wjcCore.CollectionView<any>([]);
  }

  /**
   * grid Initialize : 그리드 초기화
   * 헤더 및 컬럼의 레이아웃을 정의한다.
   */
  public event_initGrid(flexGrid: WjFlexGrid){
    const gridLayout = [
      {header: 'ID',      binding: 'id', width: 30, align: 'center', cssClass: 'bg-green'},
      {header: 'CLR0047',  binding: 'clr0047', width: 50, align: 'center'},
      {header: 'CLR0047',  binding: 'clr0047', width: '*', align: 'center', dataMap: WijmoUtil.buildDataMap('CLR_0047')},
      {header: 'CAG0007',  binding: 'cag0007', width: 50, align: 'center', cssClass: 'text-red'},
      {header: 'CAG0007',  binding: 'cag0007', width: '*', align: 'center', dataMap: WijmoUtil.buildDataMap('CAG_0007')},
      {header: 'CLR0030',  binding: 'clr0030', width: 50, align: 'center'},
      {header: 'CLR0030',  binding: 'clr0030', width: '*', align: 'center', dataMap: WijmoUtil.buildDataMap('CLR_0030')},
      {header: 'SIGNAL',  binding: 'clr0030', width: '*', align: 'center'}
    ];
    const grid = new ColumnGroupProvider(flexGrid, gridLayout);
    flexGrid.itemFormatter = this.flexGrid_itemFormatter.bind(this);
  }

  private flexGrid_itemFormatter(p: wjcGrid.GridPanel, r: number, c: number, cell: HTMLElement) {
    if(p.cellType === wjcGrid.CellType.Cell){ // regular cells
      const cellValue = p.getCellData(r, c, false);
      const formatValue = p.getCellData(r, c, true);
      const binding = p.columns[c].binding;
      const color01 = {'10': 'blue', '20': 'aqua', '30': 'green', '40': 'yellow', '50': 'red'};
      const color02 = {'A': 'primary', 'B': 'warning', 'C': 'success'};

      switch (c){ // 컬럼위치
        case 2 :
          cell.style.color = color01[cellValue];
          break;
        case 4 :
          cell.classList.add('grid-link');
          cell.onclick = ()=>this.click_linkText(cellValue);
          break;
        case 6 :
          cell.innerHTML = `<button class="btn btn-xs btn-primary">${formatValue}</button>`;
          const button = cell.firstChild as HTMLElement;
          button.onclick = ()=>this.click_linkButton(cellValue);
          break;
        case 7 :
          cell.classList.add('fa', 'fa-circle', `text-${color02[cellValue]}`);
          cell.textContent = '';
          break;
        default :
          break;
      }
    }
  }

  /**
   * 링크 클릭시 수행
   */
  public click_linkText(value: string){
    this.toastr.success(`value : ${value}`, '[click_linkText]');
  }

  /**
   * 버튼 클릭시 수행
   */
  public click_linkButton(value: string){
    this.toastr.success(`value : ${value}`, '[click_linkButton]');
  }

  /**
   * Grid initailize : 그리드 초기화
   */
  public event_initMultiGrid(multiGrid: WjMultiRow){
    const gridLayout = [
      { cells: [
        { header: 'L_LWPR_ORGN',      binding: 'id',    width: '*', align: 'center' }
      ]},
      { cells: [
        { header: 'L_BRWS',    binding: 'clr0047', width: '*', align: 'center' },
        { header: 'L_RCPN_TRSM_TP', binding: 'clr0047', width: '*', align: 'center', dataMap: WijmoUtil.buildDataMap('CLR_0047') }
      ]},
      { cells: [
        { header: 'CAG0007(code)',  binding: 'cag0007', width: '*', align: 'center' },
        { header: 'CAG0007(label)', binding: 'cag0007', width: '*', align: 'center', dataMap: WijmoUtil.buildDataMap('CAG_0007') }
      ]},
      { cells: [
        { header: 'CLR0030(code)',  binding: 'clr0030', width: '*', align: 'center' },
        { header: 'CLR0030(label)', binding: 'clr0030', width: '*', align: 'center', dataMap: WijmoUtil.buildDataMap('CLR_0030') }
      ]}
    ];
    const grid = new MultiRowProvider(multiGrid, gridLayout);
    multiGrid.itemFormatter = this.multiGrid_itemFormatter.bind(this);

    // CLR_0047, CAG_0007, CLR_0030
    WijmoUtil.setMultiTooltip(multiGrid, [1], 2, 0); // 1열-2행중 0행에 툴팁 적용
    WijmoUtil.setMultiTooltip(multiGrid, [1, 2], 2, 1); // 1열2열-2행중 1행(두번째)에 툴팁 적용
    const codeList = {
      column2: this.cmmCodeService.codeList.get('CAG_0007'), // 2열 적용
      column3: this.cmmCodeService.codeList.get('CLR_0030') // 3열 적용
    };
    WijmoUtil.setMultiCodetip(multiGrid, [2, 3], codeList, 2, 0); // 2열과3열 - 2행중 0행에 코드툴팁 적용
  }

  private multiGrid_itemFormatter(p: wjcGrid.GridPanel, r: number, c: number, cell: HTMLElement) {
    if(p.cellType === wjcGrid.CellType.Cell){ // regular cells
      const cellValue = p.getCellData(r, c, false);
      const formatValue = p.getCellData(r, c, true);
      const binding = p.grid._getBindingColumn(p, r, p.columns[c]).binding;
      const color01 = {'10': 'blue', '20': 'aqua', '30': 'green', '40': 'yellow', '50': 'red'};

      switch (c){ // 컬럼위치
        case 1 :
          if(r % 2 === 1) cell.style.color = color01[cellValue];
          break;
        case 2 :
          if(r % 2 === 1){
            cell.classList.add('grid-link');
            cell.onclick = ()=>this.click_linkText(cellValue);
          }
          break;
        case 3 :
          if(r % 2 === 1){
            cell.innerHTML = `<button class="btn btn-xs btn-primary">${formatValue}</button>`;
            const button = cell.firstChild as HTMLElement;
            button.onclick = ()=>this.click_linkButton(cellValue);
          }
          break;
        default :
          break;
      }
    }
  }

  public click_Search(){
    this.gridList = new wjcCore.CollectionView(this.itemSource); // 조회결과 Grid세팅
  }

}

