import * as wjcGrid from '@grapecity/wijmo.grid';

/**
 * Footer Merge
 */
export class CmmFooterMergeManager extends wjcGrid.MergeManager {
  constructor(
    // public cols: Array<Number>
  ){
    super();
  }
  override getMergedRange(panel: wjcGrid.GridPanel, r: number, c: number, clip = true): wjcGrid.CellRange|null {
    if (panel.cellType !== wjcGrid.CellType.ColumnFooter) {
      return super.getMergedRange(panel, r, c, clip);
    }

    // create basic cell range
    const rg = new wjcGrid.CellRange(r, c);

    // expand left/right
    for (let i = rg.col; i < panel.columns.length - 1; i++) {
      if (panel.getCellData(rg.row, i, true) !== panel.getCellData(rg.row, i + 1, true)) {
        break;
      }
      rg.col2 = i + 1;
    }
    for (let i = rg.col; i > 0; i--) {
      if (panel.getCellData(rg.row, i, true) !== panel.getCellData(rg.row, i - 1, true)) {
        break;
      }
      rg.col = i - 1;
    }

    // done
    return rg;
  }
}