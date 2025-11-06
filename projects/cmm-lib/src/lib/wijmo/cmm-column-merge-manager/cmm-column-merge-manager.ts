import * as wjcGrid from '@grapecity/wijmo.grid';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';

/**
 * Column Merge
 */
export class CmmColumnMergeManager extends wjcGrid.MergeManager {
  constructor(
    public cols: Array<Number>
  ){
    super();
  }
  override getMergedRange(panel: wjcGrid.GridPanel, r: number, c: number, clip = true): wjcGrid.CellRange {
    // create basic cell range
    const rg = new wjcGrid.CellRange(r, c);

    // expand up/down
    if(this.cols.includes(c)){
      for (let i = rg.row; i < panel.rows.length  - 1; i++) {
        if (panel.getCellData(i, rg.col, true) !== panel.getCellData(i + 1, rg.col, true)) {
          break;
        }
        rg.row2 = i + 1;
      }
      for (let i = rg.row; i > 0; i--) {
        if (panel.getCellData(i, rg.col, true) !== panel.getCellData(i - 1, rg.col, true)) {
          break;
        }
        rg.row = i - 1;
      }
    }

    // done
    return rg;
  }
}