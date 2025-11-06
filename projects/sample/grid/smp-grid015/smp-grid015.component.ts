import { Component, Injectable, OnInit, NgZone, AfterViewInit, ElementRef } from '@angular/core';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';

import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import { WjMultiRow } from '@grapecity/wijmo.angular2.grid.multirow';
import { CellMaker } from '@grapecity/wijmo.grid.cellmaker';

import { FormUtil } from 'cmm-lib';
import { WijmoUtil } from 'cmm-lib';
import { PageHeaderVo } from 'cmm-lib';
import { LocaleConstants } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';

import { CmmCodeService } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { ColumnGroupProvider } from 'cmm-lib';
import { MultiRowProvider } from 'cmm-lib';


@Injectable()
export class SmpGrid015ResolveService {
  constructor(
    private cmmCodeService: CmmCodeService
  ) { }
  // CLR_0047 : 10, 20, 30, 11
  // CAG_0007 : 1, 2, 3, 4, 5
  // CLR_0030 : A, B, C, E
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return this.cmmCodeService.setCodeList('CLR_0047, CAG_0007, CLR_0030');
  }
}

@Component({
  selector: 'smp-grid015',
  templateUrl: './smp-grid015.component.html',
  styleUrls: ['./smp-grid015.component.css']
})
export class SmpGrid015Component extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;
  public gridList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  
  private itemSource = [
    {id: '1', clr0047: '10', cag0007: '1', clr0030: 'A', rating: 1, img: 'assets/img/flag/KR.png' },
    {id: '2', clr0047: '20', cag0007: '2', clr0030: 'B', rating: 2, img: 'assets/img/flag/US.png' },
    {id: '3', clr0047: '30', cag0007: '3', clr0030: 'C', rating: 3, img: 'assets/img/flag/JP.png' },
    {id: '4', clr0047: '11', cag0007: '4', clr0030: 'A', rating: 4, img: 'assets/img/flag/CH.png' },
    {id: '5', clr0047: '10', cag0007: '5', clr0030: 'B', rating: 5, img: 'assets/img/flag/PT.png' },
    {id: '6', clr0047: '20', cag0007: '6', clr0030: 'C', rating: 3, img: 'assets/img/flag/IN.png' }
  ];

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmCodeService: CmmCodeService,
    private zone: NgZone,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.pageHeader.title = 'CellMaker';
    this.pageHeader.scrnId = this.scrnId;
    this.pageHeader.pageGuide = [
      'itemFormatter와 달리 NgZone을 거치지 않고 직접 메소드 호출.',
      '조건에 따른 display가 변경되는 경우에는 itemFormatter 권장'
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
   */
  public event_initGrid(flexGrid: WjFlexGrid){
    const cellColor = CellMaker.makeLink({
      cssClass: 'grid-normal ${value > 19? "text-red": "text-green"}',
      text: '${text}',
      click: (event: MouseEvent, ctx: any) => ''
    });
    
    const cellLink = CellMaker.makeLink({
      cssClass: 'grid-link',
      text: '${text}',
      click: (event: MouseEvent, ctx: any) => this.click_gridButton(ctx)
    });

    const cellButton = CellMaker.makeButton({
      cssClass: 'btn btn-xs btn-primary',
      text: '${text}',
      click: (event: MouseEvent, ctx: any) => this.click_gridButton(ctx) // ctx: CellTemplateContext
    });

    const cellImage = CellMaker.makeImage({
      cssClass: 'cell-img',
      label: 'image',
      click: (event: MouseEvent, ctx: any) => this.click_gridButton(ctx)
    });

    const gridLayout = [
      {header: 'ID',      binding: 'id', width: 30, align: 'center'},
      {header: 'CLR0047',  binding: 'clr0047', width: 50, align: 'center'},
      {header: 'CLR0047',  binding: 'clr0047', width: '*', align: 'center', cellTemplate: cellColor, dataMap: WijmoUtil.buildDataMap('CLR_0047')},
      {header: 'CAG0007',  binding: 'cag0007', width: 50, align: 'center'},
      {header: 'CAG0007',  binding: 'cag0007', width: '*', align: 'center', cellTemplate: cellLink, dataMap: WijmoUtil.buildDataMap('CAG_0007')},
      {header: 'CLR0030',  binding: 'clr0030', width: 50, align: 'center'},
      {header: 'CLR0030',  binding: 'clr0030', width: '*', align: 'center', cellTemplate: cellButton, dataMap: WijmoUtil.buildDataMap('CLR_0030')},
      {header: 'Image',  binding: 'img', width: '*', align: 'center', cellTemplate: cellImage},
    ];
    const grid = new ColumnGroupProvider(flexGrid, gridLayout);
  }

  private click_gridButton(ctx: any) {
    // ctx.col, ctx.row, ctx.item, ctx.value, ctx.text
    this.toastr.success(`value : ${ctx.value}`, '[click_gridButton]');
  }

  /**
   * Grid initailize : 그리드 초기화
   */
  public event_initMultiGrid(multiGrid: WjMultiRow){
    const cellColor = CellMaker.makeLink({
      cssClass: 'grid-normal ${value > 19? "text-red": "text-green"}',
      text: '${text}',
      click: (event: MouseEvent, ctx: any) => ''
    });
    
    const cellLink = CellMaker.makeLink({
      cssClass: 'grid-link',
      text: '${text}',
      click: (event: MouseEvent, ctx: any) => this.click_gridButton(ctx)
    });

    const cellButton = CellMaker.makeButton({
      cssClass: 'btn btn-xs btn-primary',
      text: '${text}',
      click: (event: MouseEvent, ctx: any) => this.click_gridButton(ctx) // ctx: CellTemplateContext
    });

    const cellImage = CellMaker.makeImage({
      cssClass: 'cell-img',
      label: 'image',
      click: (event: MouseEvent, ctx: any) => this.click_gridButton(ctx)
    });

    const gridLayout = [
      { cells: [
        { header: 'L_LWPR_ORGN',      binding: 'id',    width: '*', align: 'center' }
      ]},
      { cells: [
        { header: 'L_BRWS',    binding: 'clr0047', width: '*', align: 'center' },
        { header: 'L_RCPN_TRSM_TP', binding: 'clr0047', width: '*', align: 'center', cellTemplate: cellColor, dataMap: WijmoUtil.buildDataMap('CLR_0047') }
      ]},
      { cells: [
        { header: 'CAG0007(code)',  binding: 'cag0007', width: '*', align: 'center' },
        { header: 'CAG0007(label)', binding: 'cag0007', width: '*', align: 'center', cellTemplate: cellLink, dataMap: WijmoUtil.buildDataMap('CAG_0007') }
      ]},
      { cells: [
        { header: 'CLR0030(code)',  binding: 'clr0030', width: '*', align: 'center' },
        { header: 'CLR0030(label)', binding: 'clr0030', width: '*', align: 'center', cellTemplate: cellButton, dataMap: WijmoUtil.buildDataMap('CLR_0030') }
      ]},
      { cells: [
        { header: 'Image',      binding: 'img',    width: '*', align: 'center', cellTemplate: cellImage }
      ]}
    ];
    const grid = new MultiRowProvider(multiGrid, gridLayout);

    // CLR_0047, CAG_0007, CLR_0030
    WijmoUtil.setMultiTooltip(multiGrid, [1], 2, 0); // 1열-2행중 0행에 툴팁 적용
    WijmoUtil.setMultiTooltip(multiGrid, [1, 2], 2, 1); // 1열2열-2행중 1행(두번째)에 툴팁 적용
    const codeList = {
      column2: this.cmmCodeService.codeList.get('CAG_0007'), // 2열 적용
      column3: this.cmmCodeService.codeList.get('CLR_0030') // 3열 적용
    };
    WijmoUtil.setMultiCodetip(multiGrid, [2, 3], codeList, 2, 0); // 2열과3열 - 2행중 0행에 코드툴팁 적용
  }

  public click_Search(){
    this.gridList = new wjcCore.CollectionView(this.itemSource); // 조회결과 Grid세팅
  }

}

