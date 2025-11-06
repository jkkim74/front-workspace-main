
import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';
import { CmmInjector } from '../../cmm-lib.module';
import { CmmLocaleService } from '../../services/cmm-locale.service';

import { ObjectUtil } from '../../utils/ObjectUtil';

/**
 * Extension that creates column groups for @see:FlexGrid controls.
 */
export class ColumnGroupProvider {
  _g: wjcGrid.FlexGrid;
  _groups: any[];
  _selectOnClick: boolean;

  /**
   * Initializes a new instance of a @see:ColumngroupCreator object.
   *
   * @param grid The @see:FlexGrid object that owns this @see:DetailMergeManager.
   * @param columnGroups Array containing objects with @see:Column properties and
   * an optional "columns" property that contains sub-columns.
   */
  constructor(grid: wjcGrid.FlexGrid, columnGroups: any[]) {
    this._g = grid;
    this._groups = columnGroups;
    this._selectOnClick = true;

    // view size update
    grid.updatedView.addHandler((event)=>{
      if(ObjectUtil.hasValue(event.hostElement) && ObjectUtil.hasValue(event.hostElement.clientWidth)){
        const bfClientWidth = event.hostElement.clientWidth;
        setTimeout(()=>{
          if(ObjectUtil.hasValue(event.hostElement) && ObjectUtil.hasValue(event.hostElement.clientWidth)){
            if(bfClientWidth !== event.hostElement.clientWidth){
              grid.invalidate();
            }
          }
        }, 100);
      }
    });

    // create the columns
    grid.autoGenerateColumns = false;
    this._createColumnGroups(columnGroups, 0);

    // merge the headers
    this._mergeColumnGroups();

    // minWidth setting
    this.setColumnMinWidth();

    // center-align headers vertically and horizontally
    grid.formatItem.addHandler(function (s, e: wjcGrid.FormatItemEventArgs) {
      if (e.panel === grid.columnHeaders) {
        const col = grid.columns[e.col]; // e.col : column index
        if(e.col === 0 && col.binding === 'chkSel'){
          col.allowSorting = false; // sorting 불가

          let cnt = 0; // 데이터 중 체크된 건 조회
          for (let i = 0; i < grid.rows.length; i++) {
              if (grid.getCellData(i, e.col, false) === true){
                cnt++;
              }
          }
          e.cell.innerHTML = ''; // 초기화
          e.cell.innerHTML = '<input id="allCheck" type="checkbox"> ' + e.cell.innerHTML;
          const cb = e.cell.firstChild as HTMLInputElement;
          cb.checked = cnt > 0;
          cb.indeterminate = cnt > 0 && cnt < grid.rows.length;
          // checkbox click event
          cb.addEventListener('click', function (event) {
            grid.beginUpdate();
            for (let i = 0; i < grid.rows.length; i++) {
              // grid.setCellData(i, e.col, cb.checked);
              grid.setCellData(i, 0, cb.checked);
            }
            grid.endUpdate();
          });

          wjcCore.setCss(e.cell, {
            display: 'flex',
            'justify-content': 'center',
            'align-items': 'center'
          });
        }else{ // checkbox 이외의 컬럼
          wjcCore.setCss(e.cell, {
            display: 'flex',
            'justify-content': 'center',
            'align-items': 'center'
          });
          let required = '';
          // let colHeader:string = e.cell.innerHTML; // col.header를 쓰면 그룹헤더와 차일드헤더가 같게됨
          let colHeader:string = e.panel.getCellData(e.row, e.col, false);
          if(col.width === 0){
            colHeader = ' ';
          }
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
          e.cell.innerHTML = `<div name="H_${col.binding}">` + required + tranLabel + suffix + '</div>';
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

    // select column groups by clicking the merged headers
    grid.addEventListener(grid.hostElement, 'click', (e) => {
      if (this._selectOnClick) {
        const ht = grid.hitTest(e);
        if (ht.panel === grid.columnHeaders) {
          const rng = grid.getMergedRange(grid.columnHeaders, ht.row, ht.col, false) || ht.range;
          grid.select(new wjcGrid.CellRange(0, rng.col, grid.rows.length - 1, rng.col2));
          e.preventDefault();
        }
      }
    });

    // prevent sort/drag when selectOnClick is true
    /*grid.sortingColumn.addHandler((s, e: wjcGrid.CellRangeEventArgs) => {
      if (this._selectOnClick) {
        e.cancel = true;
      }
    });*/
    grid.draggingColumn.addHandler((s, e: wjcGrid.CellRangeEventArgs) => {
      if (this._selectOnClick) {
        e.cancel = true;
      }
    });
  }

  // ** object model
  get selectOnClick(): boolean {
    return this._selectOnClick;
  }
  set selectOnClick(value: boolean) {
    this._selectOnClick = wjcCore.asBoolean(value);
  }

  // ** implementation

  // create the column groups
  _createColumnGroups(groups: any[], level: number) {
    // prepare to generate columns
    const colHdrs = this._g.columnHeaders;
    // colHdrs.columns.clear();
    colHdrs.rows.defaultSize = 26;
    this._g.rows.defaultSize = 26;

    // add an extra header row if necessary
    if (level >= colHdrs.rows.length) {
      colHdrs.rows.splice(colHdrs.rows.length, 0, new wjcGrid.Row());
    }

    // loop through the groups adding columns or groups
    for (let i = 0; i < groups.length; i++) {
      const group = groups[i];
      if (!group.columns) {
        // create a single column
        const col = new wjcGrid.Column();

        // copy properties from group
        for (const prop in group) {
            if (prop in col) {
                col[prop] = group[prop];
            }
        }

        // add the new column to the grid, set the header
        this._g.columns.push(col);
        colHdrs.setCellData(level, colHdrs.columns.length - 1, group.header);
      } else {
        // get starting column index for this group
        const colIndex = colHdrs.columns.length;

        // create columns for this group
        this._createColumnGroups(group.columns, level + 1);

        // set headers for this group
        for (let j = colIndex; j < colHdrs.columns.length; j++) {
            colHdrs.setCellData(level, j, group.header);
        }
      }
    }
  }

  // merge the column group headers
  _mergeColumnGroups() {

    // merge headers
    const colHdrs = this._g.columnHeaders;
    this._g.allowMerging = wjcGrid.AllowMerging.ColumnHeaders;

    // merge horizontally
    for (let r = 0; r < colHdrs.rows.length; r++) {
      colHdrs.rows[r].allowMerging = true;
    }

    // merge vertically
    for (let c = 0; c < colHdrs.columns.length; c++) {
      colHdrs.columns[c].allowMerging = true;
    }

    // fill empty cells with content from cell above
    for (let c = 0; c < colHdrs.columns.length; c++) {
      for (let r = 1; r < colHdrs.rows.length; r++) {
        let hdr = colHdrs.getCellData(r, c, true);
        if (!hdr || hdr === colHdrs.columns[c].binding) {
          hdr = colHdrs.getCellData(r - 1, c, true);
          colHdrs.setCellData(r, c, hdr);
        }
      }
    }

    // handle top-left panel
    for (let c = 0; c < this._g.topLeftCells.columns.length; c++) {
      this._g.topLeftCells.columns[c].allowMerging = true;
    }
  }

  /** minWidth Setting */
  private setColumnMinWidth(){
    this._g.columns.forEach((item: any, idx: number)=>{
      if(!item.minWidth){
        item.minWidth = 40; // 최소 사이즈
      }
    });
  }
}
// }
