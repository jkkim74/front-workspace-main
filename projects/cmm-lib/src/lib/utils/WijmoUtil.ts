import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';
import * as wjcMultiRow from '@grapecity/wijmo.grid.multirow';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import { WjMultiRow } from '@grapecity/wijmo.angular2.grid.multirow';

import { ObjectUtil } from './ObjectUtil';
import { PipeUtil } from './PipeUtil';
import { StringUtil } from './StringUtil';
import { ItemInf } from '../model/item-inf';

import { CmmCodeService } from '../services/cmm-code.service';
import { CmmLocaleService } from '../services/cmm-locale.service';
import { CmmShareService } from '../services/cmm-share.service';
import { CmmInjector } from '../cmm-lib.module';

/**
 * Wijmo Flexgrid Utility
 *
 * Jeong SeungJin
 */
export class WijmoUtil {

  /**
   * Renvoie un DataMap lors du traitement des valeurs de code dans le type SelectBox dans Wijmo Grid
   * !==Wijmo Grid내에서 SelectBox형태의 코드값을 처리할 경우 DataMap을 반환함==!
   * items : codeList, labelType: CODE, CODELABEL, LABEL(DEFAULT)
   * addItem: all, select, none
   */
  public static buildDataMap(codeSet: Array<ItemInf> | string, labelType?: string, addItem?: string) {
    if(!CmmInjector){
      return new wjcGrid.DataMap([], 'item', 'itemLabel');
    }
    const localeService = <CmmLocaleService>CmmInjector.get(CmmLocaleService);
    const cmmCodeService = <CmmCodeService>CmmInjector.get(CmmCodeService);
    let items: Array<ItemInf> = [];
    if(typeof codeSet === 'string'){
      items = cmmCodeService.codeList.get(codeSet);
    }else{
      items = codeSet;
    }
    const map: Array<any> = [];
    
    if(addItem === 'all'){
      map.push({ item: '', itemLabel: localeService.translate('L_AL') }); // ALL
    }else if(addItem === 'select'){
      map.push({ item: '', itemLabel: localeService.translate('L_SLCT') }); // Select
    }
    items?.forEach(item => {
      if (labelType === 'CODE') {
        map.push({item: item.item, itemLabel: item.item});
      } else if (labelType === 'CODELABEL') {
        map.push({item: item.item, itemLabel: item.item + '|' + item.itemNm});
      } else {
        map.push({item: item.item, itemLabel: item.itemNm});
      }
    });
    return new wjcGrid.DataMap(map, 'item', 'itemLabel');
  }

  /**
   * 그리드 click이벤트에서 cell정보 조회
   * cellType: 0(empty), 1(data), 2(header)
   */
  public static getCell(event: MouseEvent){
    let target: any;
    if(ObjectUtil.hasValue(event.target!['wj-cell-index'])){
      target = event.target!['wj-cell-index'];
    }else{
      target = event.target!['parentElement']['wj-cell-index'];
    }
    if(!target){
      return {cellType: 0}; // empty cell
    }
    
    const panel: wjcGrid.GridPanel = target.panel;
    return {
      row: target.row,
      col: target.col,
      binding: panel.grid._getBindingColumn(panel, target.row, panel.columns[target.col]).binding,
      cellType: panel.cellType, // 1: Data, 2: Header
      panel: panel,
      cellValue: panel.getCellData(target.row, target.col, false),
      formatValue: panel.getCellData(target.row, target.col, true),
      rowItem: panel.rows[target.row].dataItem
    };
  }

  /**
   * Afficher les données chargées lors de l'importation d'Excel
   * !==Excel import시 Load된 데이터를 조회==!
   */
  public static getImportedCVData(flexGrid: WjFlexGrid, columnLayout: string, headerRows: number=1): Array<any>{
    const itemList: Array<any> = [];
    const layout = JSON.parse(columnLayout).columns;
    const rowStart = headerRows-1;
    for(let r = rowStart; r<flexGrid.rows.length; r++){
      const item = {};
      for(let c = 0; c<flexGrid.columns.length; c++){
        const binding = this.getLayoutBinding(layout, flexGrid.columns[c].header!);
        if(StringUtil.isBlank(binding)){
          continue;
        }
        
        let cellData = this.removeHTML( flexGrid.getCellData(r, c, false) );
        if(cellData === 'undefined'){
          cellData = '';
        }
        if(ObjectUtil.hasValue(layout[c].dataType)){
          if(layout[c].dataType === 'String'){
            item[binding] = cellData+'';
          }else if(layout[c].dataType === 'Number'){
            item[binding] = Number(cellData);
          }else{
            item[binding] = cellData;  
          }
        }else{
          item[binding] = cellData;
        }
      }
      itemList.push(item);
    }
    return itemList;
  }

  public static removeHTML(str: any){ 
    const tmp = document.createElement('DIV');
    tmp.innerHTML = str;
    return tmp.textContent || tmp.innerText || '';
  }

  /**
   * Extraction de l'en-tête de correspondance des informations de liaison à partir de columnLayout de FlexGrid
   * !==FlexGrid의 columnLayout으로 부터 header와 매칭되는 binding 정보를 추출==!
   */
  public static getLayoutBinding(layout: Array<any>, header: string): string{
    const localeService = <CmmLocaleService>CmmInjector.get(CmmLocaleService);
    let tranLabel = null;
    let binding = '';
    for(const item of layout){
      tranLabel = localeService.translate(item['header']); // translated header
      if(tranLabel === header){
        binding = item['binding'];
      }
    }
    return binding;
  }

  /**
   * Créez une info-bulle pour la colonne correspondant à colIdx dans FlexGrid.
   * !==FlexGrid의 colIdx에 해당하는 컬럼에 대해 tooltip을 생성한다.==!
   */
  public static setTooltip(flexgrid: WjFlexGrid, colIdx:Array<number>){
    let rng: wjcGrid.CellRange = new wjcGrid.CellRange();
    const tooltip = new wjcCore.Tooltip();
    if(!ObjectUtil.hasValue(flexgrid.hostElement)){
      return;
    }
    flexgrid.addEventListener(flexgrid.hostElement, 'click', (e) => {
      const _ht = flexgrid.hitTest(e);
      if (!_ht.range.equals(rng)) {
        // new cell selected , show tooltip
        if (_ht.cellType === wjcGrid.CellType.Cell) {
          rng = _ht.range;
          if(colIdx.includes(rng.col)){
            const cellElement = document.elementFromPoint(e.clientX, e.clientY);
            const cellBounds = flexgrid.getCellBoundingRect(_ht.row, _ht.col);
            const data = wjcCore.escapeHtml(flexgrid.getCellData(rng.row, rng.col, true));
            const tooltipContent = `${data}`;
            tooltip.show(cellElement, tooltipContent, cellBounds);
          }
        }
      }
    });
    flexgrid.addEventListener(flexgrid.hostElement, 'mouseout', (e) => {
      if(tooltip.isVisible){
        tooltip.hide();
      }
    });
  }

  /**
   * Créez une info-bulle pour la colonne correspondant à colIdx dans FlexGrid.
   * !==FlexGrid의 colIdx에 해당하는 컬럼에 대해 Code tooltip을 생성한다.==!
   */
  public static setCodetip(flexgrid: WjFlexGrid, colIdx:Array<number>, codeList:any){
    let rng: wjcGrid.CellRange = new wjcGrid.CellRange();
    const tooltip = new wjcCore.Tooltip();
    if(!ObjectUtil.hasValue(flexgrid.hostElement)){
      return;
    }
    flexgrid.addEventListener(flexgrid.hostElement, 'click', (e) => {
      const _ht = flexgrid.hitTest(e);
      if (!_ht.range.equals(rng)) {
        if (_ht.cellType === wjcGrid.CellType.Cell) {
          rng = _ht.range;
          if(colIdx.includes(rng.col)){
            const cellElement = document.elementFromPoint(e.clientX, e.clientY);
            const cellBounds = flexgrid.getCellBoundingRect(_ht.row, _ht.col);
            const data = wjcCore.escapeHtml(flexgrid.getCellData(rng.row, rng.col, false));
            const tooltipContent = PipeUtil.code(data, codeList['column'+rng.col]);
            tooltip.show(cellElement, tooltipContent, cellBounds);
          }
        }
      }
    });
    flexgrid.addEventListener(flexgrid.hostElement, 'mouseout', (e) => {
      if(tooltip.isVisible){
        tooltip.hide();
      }
    });
  }

  /**
   * Supprimez l'info-bulle.
   * !==툴팁을 제거한다.==!
   */
  public static removeTooltip(flexgrid: WjFlexGrid){
    if(!ObjectUtil.hasValue(flexgrid.hostElement)){
      return;
    }
    flexgrid.removeEventListener(flexgrid.hostElement, 'click');
  }

  /**
   * Créez une info-bulle pour la colonne correspondant à colIdx dans FlexGrid.
   * !==FlexGrid의 colIdx에 해당하는 컬럼에 대해 tooltip을 생성한다.==!
   */
  public static setMultiTooltip(flexgrid: WjMultiRow, colIdx:Array<number>, rows:number, rowIdx:number){
    let rng: wjcGrid.CellRange = new wjcGrid.CellRange();
    const tooltip = new wjcCore.Tooltip();
    if(!ObjectUtil.hasValue(flexgrid.hostElement)){
      return;
    }
    flexgrid.hostElement.addEventListener('click', (e) => {
      const _ht = flexgrid.hitTest(e);
      if (!_ht.range.equals(rng)) {
        // new cell selected , show tooltip
        if (_ht.cellType === wjcGrid.CellType.Cell) {
          rng = _ht.range;
          if(colIdx.includes(rng.col) && ((rng.row)%rows === rowIdx)){
            const cellElement = document.elementFromPoint(e.clientX, e.clientY);
            const cellBounds = flexgrid.getCellBoundingRect(_ht.row, _ht.col);
            const data = wjcCore.escapeHtml(flexgrid.getCellData(rng.row, rng.col, true));
            const tooltipContent = `${data}`;
            tooltip.show(flexgrid.hostElement, tooltipContent, cellBounds);
          }
        }
      }
    });
    flexgrid.hostElement.addEventListener('mouseout', (e) => {
      if(tooltip.isVisible){
        tooltip.hide();
      }
    });
  }

  /**
   * Créez une info-bulle pour la colonne correspondant à colIdx dans FlexGrid.
   * !==FlexGrid의 colIdx에 해당하는 컬럼에 대해 Code tooltip을 생성한다.==!
   */
  public static setMultiCodetip(flexgrid: WjMultiRow, colIdx:Array<number>, codeList:any, rows:number, rowIdx:number){
    let rng: wjcGrid.CellRange = new wjcGrid.CellRange();
    const tooltip = new wjcCore.Tooltip();
    if(!ObjectUtil.hasValue(flexgrid.hostElement)){
      return;
    }
    flexgrid.hostElement.addEventListener('click', (e) => {
      const _ht = flexgrid.hitTest(e);
      if (!_ht.range.equals(rng)) {
        if (_ht.cellType === wjcGrid.CellType.Cell) {
          rng = _ht.range;
          if(colIdx.includes(rng.col) && ((rng.row)%rows === rowIdx)){
            const cellElement = document.elementFromPoint(e.clientX, e.clientY);
            const cellBounds = flexgrid.getCellBoundingRect(_ht.row, _ht.col);
            const data = wjcCore.escapeHtml(flexgrid.getCellData(rng.row, rng.col, false));
            const tooltipContent = PipeUtil.code(data, codeList['column'+rng.col]);
            tooltip.show(flexgrid.hostElement, tooltipContent, cellBounds);
          }
        }
      }
    });
    flexgrid.hostElement.addEventListener('mouseout', (e) => {
      if(tooltip.isVisible){
        tooltip.hide();
      }
    });
  }

  /**
   * Gestion de l'en-tête dans une grille basée sur un modèle
   * !==Template기반 그리드에서 Header처리==!
   */
  public static setGridHeader(flexgrid: WjFlexGrid){
    const cmmShareService = <CmmShareService>CmmInjector.get(CmmShareService);
    cmmShareService.sidebarToggleSubj.subscribe(()=>{
      setTimeout(()=>{
        flexgrid.invalidate();
      }, 500);
    });
    flexgrid.columnHeaders.rows.defaultSize = 26;
    flexgrid.rows.defaultSize = 26;

    flexgrid.formatItem.addHandler(function(s, e: wjcGrid.FormatItemEventArgs) {
      if (e.panel === flexgrid.columnHeaders) {
        const col = flexgrid.columns[e.col]; // e.col : column index

        if(e.col === 0 && col.binding === 'chkSel'){
          col.allowSorting = false; // sorting diable

          let cnt = 0; // checked Item
          for (let i = 0; i < flexgrid.rows.length; i++) {
              if (flexgrid.getCellData(i, e.col, false) === true){
                cnt++;
              }
          }
          e.cell.innerHTML = ''; // initialize
          e.cell.innerHTML = '<input id="allCheck" type="checkbox"> ' + e.cell.innerHTML;
          const cb = e.cell.firstChild as HTMLInputElement;
          cb.checked = cnt > 0;
          cb.indeterminate = cnt > 0 && cnt < flexgrid.rows.length;
          // checkbox click event
          cb.addEventListener('click', function (event) {
            flexgrid.beginUpdate();
            for (let i = 0; i < flexgrid.rows.length; i++) {
              flexgrid.setCellData(i, e.col, cb.checked);
            }
            flexgrid.endUpdate();
          });

          wjcCore.setCss(e.cell, {
            textAlign: 'center'
          });
        }else{ // general header column
          wjcCore.setCss(e.cell, {
            display: 'table',
            tableLayout: 'fixed'
          });
          let required = '';
          let colHeader:string = col.header!;
          if(colHeader.charAt(0) === '*'){
            required = '<span style="color: red">* </span>';
            colHeader = colHeader.substring(1);
          }
          const delimiterIdx = colHeader.indexOf('!');
          let suffix = '';
          if(delimiterIdx >= 0){
            suffix = colHeader.substring(delimiterIdx+1);
            colHeader = colHeader.substring(0, delimiterIdx);
          }
          const localeService = <CmmLocaleService>CmmInjector.get(CmmLocaleService);
          const tranLabel = localeService.translate(colHeader);
          e.cell.innerHTML = '<div>' + required + tranLabel + suffix + '</div>';
          wjcCore.setCss(<HTMLElement>e.cell.children[0], {
            display: 'table-cell',
            verticalAlign: 'middle',
            textAlign: 'center',
            whiteSpace: 'normal',
            textOverflow: 'clip'
          });
        }
      }
    });
  }

  /**
   * Gestion de l'en-tête dans une grille basée sur un modèle
   * !==Template기반 그리드에서 Header처리==!
   */
   public static setMultiGridHeader(multiGrid: WjMultiRow){
    const cmmShareService = <CmmShareService>CmmInjector.get(CmmShareService);
    cmmShareService.sidebarToggleSubj.subscribe(()=>{
      setTimeout(()=>{
        multiGrid.invalidate();
      }, 500);
    });
    multiGrid.columnHeaders.rows.defaultSize = 26;
    multiGrid.rows.defaultSize = 26;

    multiGrid.formatItem.addHandler(function(s, e: wjcGrid.FormatItemEventArgs) {
      if (e.panel === multiGrid.columnHeaders) {
        const col = multiGrid.columns[e.col]; // e.col : column index
        
        if(e.col === 0 && col.binding === 'chkSel'){
          col.allowSorting = false; // sorting diable

          let cnt = 0; // checked Item
          for (let i = 0; i < multiGrid.rows.length; i++) {
              if (multiGrid.getCellData(i, e.col, false) === true){
                cnt++;
              }
          }
          e.cell.innerHTML = ''; // initialize
          e.cell.innerHTML = '<input id="allCheck" type="checkbox"> ' + e.cell.innerHTML;
          const cb = e.cell.firstChild as HTMLInputElement;
          cb.checked = cnt > 0;
          cb.indeterminate = cnt > 0 && cnt < multiGrid.rows.length;
          // checkbox click event
          cb.addEventListener('click', function (event) {
            multiGrid.beginUpdate();
            for (let i = 0; i < multiGrid.rows.length; i++) {
              multiGrid.setCellData(i, e.col, cb.checked);
            }
            multiGrid.endUpdate();
          });

          wjcCore.setCss(e.cell, {
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center'
          });
        }else{ // general header column
          let required = '';
          let colHeader:string = e.panel.getCellData(e.row, e.col, false);
          if(colHeader.charAt(0) === '*'){
            required = '<span style="color: red">* </span>';
            colHeader = colHeader.substring(1);
          }
          const delimiterIdx = colHeader.indexOf('!');
          let suffix = '';
          if(delimiterIdx >= 0){
            suffix = colHeader.substring(delimiterIdx+1);
            colHeader = colHeader.substring(0, delimiterIdx);
          }
          const localeService = <CmmLocaleService>CmmInjector.get(CmmLocaleService);
          const tranLabel = localeService.translate(colHeader);
          e.cell.innerHTML = '<div>' + required + tranLabel + suffix + '</div>';
          wjcCore.setCss(<HTMLElement>e.cell.children[0], {
            display: 'table-cell',
            verticalAlign: 'middle',
            textAlign: 'center',
            whiteSpace: 'normal',
            textOverflow: 'clip'
          });
          wjcCore.setCss(e.cell, {
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center'
          });
        }
      }
    });
  }
}
