import { Component, OnInit, Input, Output, EventEmitter, ViewChild } from '@angular/core';

import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import * as wjcXlsx from '@grapecity/wijmo.xlsx';
import * as wjcGridXlsx from '@grapecity/wijmo.grid.xlsx';
import { WjMultiRow } from '@grapecity/wijmo.angular2.grid.multirow';

import { ColumnProvider } from '../../wijmo/ColumnProvider/ColumnProvider';
import { ColumnGroupProvider } from '../../wijmo/ColumnGroupProvider/ColumnGroupProvider';
import { MultiRowProvider } from '../../wijmo/MultiRowProvider/MultiRowProvider';
import { CmmSpinnerService } from '../../services/cmm-spinner.service';
import { CmmInjector } from '../../cmm-lib.module';
import { ExcelInf } from '../../model/excel-inf';

/**
 * Composant Excel export
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'cmm-excel-export',
  templateUrl: './cmm-excel-export.component.html',
  styleUrls: ['./cmm-excel-export.component.css']
})
export class CmmExcelExportComponent implements OnInit {

  @Input() public dataList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  @Input() public fileName = 'excelList.xlsx';
  @Input() public excelFormatItem:any;
  @Input() public multiGridYn = false;

  @Output() public itemSourceChanged = new EventEmitter<any>();
  @Output() public saveError = new EventEmitter<any>();

  @ViewChild('excelGrid') private excelGrid!: WjFlexGrid;
  @ViewChild('multiGrid') private multiGrid!: WjMultiRow;  

  constructor(
    private spinner: CmmSpinnerService
  ) {}

  ngOnInit() {}

  /**
   * Initialiser
   */
  public initialize(columnLayout){
    this.excelGrid.initialize({columns:[]});
    const grid = new ColumnProvider(this.excelGrid, columnLayout);
  }

  public initializeGroup(columnLayout){
    this.excelGrid.initialize({columns:[]});
    const grid = new ColumnGroupProvider(this.excelGrid, columnLayout);
  }

  public initializeMulti(columnLayout){
    this.multiGridYn = true;
    if(this.multiGrid){
      this.multiGrid.rowHeaders.columns.clear();
      const grid = new MultiRowProvider(this.multiGrid, columnLayout);
    }
  }

  public exportMultiSheet(exportArr: Array<ExcelInf>) {
    this.spinner.start();
    let totalCnt = 0;
    const startTime = new Date().getTime();

    const exportBook = new wjcXlsx.Workbook();
    for(let i=0; i<exportArr.length; i++){
      this.excelGrid.initialize({columns: []});
      const grid = new ColumnProvider(this.excelGrid, exportArr[i].layout);
      this.excelGrid.itemsSource = new wjcCore.CollectionView(exportArr[i].dataList);
      totalCnt += exportArr[i].dataList!.length;

      const sheetBook = wjcGridXlsx.FlexGridXlsxConverter.saveAsync(this.excelGrid, {
        includeColumnHeaders: true,
        includeStyles: true,
        formatItem: this.basicFormatItem
      });
      sheetBook.sheets[0].name = exportArr[i].sheetNm;
      exportBook.sheets.push(sheetBook.sheets[0]);
    }
    exportBook.saveAsync(this.fileName,
      (base64?: string) => { // onSaved
        this.spinner.stop();
      },
      (error: any) => { // onError
        this.saveError.emit(error);
        this.spinner.stop();
      },
      (progress: number) => {
        const mLabel = Math.round((new Date().getTime() - startTime) / 1000) + 'Sec';
        const rLabel = Math.round(totalCnt * progress / 100) + ' / ' + totalCnt;
        this.spinner.progress({label: progress + '%', val: progress, mLabel: mLabel, rLabel: rLabel});
      });
    this.itemSourceChanged.emit();
  }

  /**
   * début d'exportation
   */
  public event_itemSourceChanged(excelGrid: WjFlexGrid){
    /*this.spinner.start();
    setTimeout(()=>{
      this.exportExcel(excelGrid);
    }, 100);*/
  }

  public event_multiGrid_itemSourceChanged(excelGrid: WjMultiRow){
    /*this.spinner.start();
    setTimeout(()=>{
      this.exportExcel(excelGrid);
    }, 100);*/
  }

  public download(){
    this.spinner.start();
    setTimeout(()=>{
      if(!this.excelFormatItem){
        this.excelFormatItem = this.basicFormatItem;
      }
      if(this.multiGridYn){
        this.exportMultiExcel(this.multiGrid);
      }else{
        this.exportExcel(this.excelGrid);
      }
    }, 100);
  }

  /**
   * Effectuer l'exportation
   */
  public exportExcel(excelGrid: WjFlexGrid){
    let totalCnt = 0;
    if(this.dataList['items']){
      totalCnt = this.dataList['items'].length;
    }else{
      totalCnt = this.dataList['length'];
    }
    const startTime = new Date().getTime();
    wjcGridXlsx.FlexGridXlsxConverter.saveAsync(excelGrid, {
      includeRowHeaders : true,
      includeColumnHeaders: true,
      includeStyles: true, // !==화면출력 포맷팅을 정의한 itemFormatter의 내용이 반영되지 않음==!
      formatItem: this.excelFormatItem
    }, this.fileName,
    (base64: string, workbook: wjcXlsx.Workbook) => { // onSaved
      this.spinner.stop();
    },
    (error: any) => { // onError
      this.saveError.emit(error);
      this.spinner.stop();
    },
    (progress: number) => {
      const mLabel = Math.round((new Date().getTime() - startTime)/1000) + 'Sec';
      const rLabel = Math.round(totalCnt*progress/100) + ' / ' + totalCnt;
      this.spinner.progress({label: progress+'%', val: progress, mLabel: mLabel, rLabel: rLabel});
    }, true);
    this.itemSourceChanged.emit();
  }

  /**
   * Effectuer l'exportation
   */
  public exportMultiExcel(multiGrid: WjMultiRow){
    let totalCnt = 0;
    if(this.dataList['items']){
      totalCnt = this.dataList['items'].length;
    }else{
      totalCnt = this.dataList['length'];
    }
    const startTime = new Date().getTime();
    wjcGridXlsx.FlexGridXlsxConverter.saveAsync(multiGrid, {
      includeColumnHeaders: true,
      includeStyles: true, // !==화면출력 포맷팅을 정의한 itemFormatter의 내용이 반영되지 않음==!
      formatItem: this.excelFormatItem
    }, this.fileName,
    (base64: string, workbook: wjcXlsx.Workbook) => { // onSaved
      this.spinner.stop();
    },
    (error: any) => { // onError
      this.saveError.emit(error);
      this.spinner.stop();
    },
    (progress: number) => {
      const mLabel = Math.round((new Date().getTime() - startTime)/1000) + 'Sec';
      const rLabel = Math.round(totalCnt*progress/100) + ' / ' + totalCnt;
      this.spinner.progress({label: progress+'%', val: progress, mLabel: mLabel, rLabel: rLabel});
    }, true);
    this.itemSourceChanged.emit();
  }

  /**
   * 엑셀 기본 포맷팅
   */
  private basicFormatItem(args: wjcGridXlsx.XlsxFormatItemEventArgs) {
    const p = args.panel;
    const row = args.row;
    const col = args.col;
    const xlsxCell = args.xlsxCell;
    let cell: HTMLElement;
    // let color: string;


    if (p.cellType === wjcGrid.CellType.Cell) {
      // p.columns[col].dataType: 1(text), 2(number)
      // p.columns[col].align: left, center, right
      cell = args.getFormattedCell();
      xlsxCell.value = cell.textContent!.trim();
      if(p.columns[col].align === 'right'){
        xlsxCell.style!.hAlign = wjcXlsx.HAlign.Right; // 우측정렬
      }else if(p.columns[col].align === 'center'){
        xlsxCell.style!.hAlign = wjcXlsx.HAlign.Center; // 중앙정렬
      }else{
        xlsxCell.style!.hAlign = wjcXlsx.HAlign.Left; // 좌측정렬
      }
      xlsxCell.style!.vAlign = wjcXlsx.VAlign.Center; // 중앙정렬

      const borderLine = new wjcXlsx.WorkbookBorderSetting();
      borderLine.color = '#000000';
      borderLine.style = wjcXlsx.BorderStyle.Thin;
      const borders = new wjcXlsx.WorkbookBorder();
      borders.top = borderLine;
      borders.bottom = borderLine;
      borders.left = borderLine;
      borders.right = borderLine;
      xlsxCell.style!.borders = borders;
    }else{ // Header
      cell = args.getFormattedCell(); // 다국어처리
      xlsxCell.value = cell.textContent!.trim();
      xlsxCell.style!.hAlign = wjcXlsx.HAlign.Center; // 중앙정렬
      xlsxCell.style!.vAlign = wjcXlsx.VAlign.Center;
      xlsxCell.style!.wordWrap = true;

      const borderLine = new wjcXlsx.WorkbookBorderSetting();
      borderLine.color = '#000000';
      borderLine.style = wjcXlsx.BorderStyle.Thin;
      const borders = new wjcXlsx.WorkbookBorder();
      borders.top = borderLine;
      borders.bottom = borderLine;
      borders.left = borderLine;
      borders.right = borderLine;
      xlsxCell.style!.borders = borders;
    }
  }

}
