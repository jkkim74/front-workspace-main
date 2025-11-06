import { Component, OnInit, Input, Output, EventEmitter, ViewChild, ElementRef } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { Direction } from '@angular/cdk/bidi';

import * as wjcCore from '@grapecity/wijmo';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
// Excel
import * as wjcXlsx from '@grapecity/wijmo.xlsx';
import * as wjcGridXlsx from '@grapecity/wijmo.grid.xlsx';

import { CmmLocaleService } from '../../services/cmm-locale.service';
import { LocaleConstants } from '../../utils/LocaleConstants';
import { CmmSpinnerService } from '../../services/cmm-spinner.service';
import { WijmoUtil } from '../../utils/WijmoUtil';
import { ArrayUtil } from '../../utils/ArrayUtil';
import { FormUtil } from '../../utils/FormUtil';
import { ExcelInf } from '../../model/excel-inf';

/**
 * Composant Excel import
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'cmm-excel-import',
  templateUrl: './cmm-excel-import.component.html',
  styleUrls: ['./cmm-excel-import.component.css']
})
export class CmmExcelImportComponent implements OnInit {

  @Input() public layout: Array<any> = [];
  @Input() public multiLayout: Array<ExcelInf> = [];
  @Input() public dataList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  @Input() public headerRows = 3;  
  @Input() public disabled: boolean = false;
  
  @Output() public itemSourceChanged = new EventEmitter<any>();
  @Output() public loadError = new EventEmitter<any>();

  @ViewChild('excelGrid') private excelGrid?: WjFlexGrid;
  @ViewChild('importExcelFile') importExcelFile?: ElementRef;

  private excelFile: File = {} as File;
  private formUtil: FormUtil;
  public direction: Direction = 'ltr'; // 텍스트 방향

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private spinner: CmmSpinnerService
  ) {
    this.formUtil = new FormUtil(toastr, localeService);
    if( LocaleConstants.locale.startsWith('ar') ) {
      this.direction = 'rtl';
    }else{
      this.direction = 'ltr';
    }
  }

  ngOnInit() {}

  /**
   * entrée de fichier initialise
   */
  public reset(){
    this.importExcelFile!.nativeElement.value = '';
    this.dataList = new wjcCore.CollectionView<any>([]);
    this.excelFile = {} as File;
  }

  /**
   * sélectionnez le fichier Excel
   */
  public onChangeFile(event){
    this.excelFile = event.target.files[0];
  }

  /**
   * Effectuer l'importation
   */
  public async importExcel(excelGrid: WjFlexGrid) {
    if(!this.excelFile){
      this.formUtil.toastrMessage('warning', 'msg.00141', 'T_WARN'); // File not found.
      return;
    }
    if(ArrayUtil.isEmpty(this.multiLayout)){ // if singlesheet
      this.spinner.start();
      this.spinner.progress({label: 'loading...', val: 1});
      const columnLayout = JSON.stringify({columns : this.layout});
      if (this.excelFile) {
        wjcGridXlsx.FlexGridXlsxConverter.loadAsync(excelGrid,
          this.excelFile,
          { includeColumnHeaders: true, includeStyles: false },
          (workbook: wjcXlsx.Workbook)=>{ // callback
            this.spinner.progress({label: 'data convert...', val: 1});
            setTimeout(()=>{
              const itemSource = WijmoUtil.getImportedCVData(excelGrid, columnLayout, this.headerRows);
              this.itemSourceChanged.emit(itemSource);
              this.spinner.stop();
            });
          },
          (error: any) => { // onError
            this.loadError.emit(error);
            this.spinner.stop();
          }
        );
      }
    }else{ // if multisheet
      this.importMultiExcel(excelGrid);
    }
  }

  /**
   * Importer une feuille multisheet
   */
  public async importMultiExcel(excelGrid: WjFlexGrid) {
    const multiItemSource = {};
    let loadedSheetCnt = 0;
    this.spinner.start();
    for (let i = 0; i < this.multiLayout.length; i++){

      const columnLayout = JSON.stringify({columns : this.multiLayout[i].layout});
      if (this.excelFile) {
        wjcGridXlsx.FlexGridXlsxConverter.loadAsync(excelGrid,
          this.excelFile,
          { includeColumnHeaders: true, includeStyles: false, sheetIndex: i },
          ()=>{ // callback
            loadedSheetCnt++;
            const itemSource = WijmoUtil.getImportedCVData(excelGrid, columnLayout, this.headerRows);
            multiItemSource[this.multiLayout[i].sheetNm] = itemSource;
            if(loadedSheetCnt === this.multiLayout.length){ // last import
              this.itemSourceChanged.emit(multiItemSource);
              this.spinner.stop();
            }
          },
          (error) => { // onError
            this.loadError.emit(error);
            this.spinner.stop();
          }
        );
      }

    }
  }

  

}
