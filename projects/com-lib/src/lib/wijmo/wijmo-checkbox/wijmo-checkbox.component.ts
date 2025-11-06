import { Component, OnInit, Input } from '@angular/core';
import * as wjcGrid from '@grapecity/wijmo.grid';

/**
 * Wijmo Grid Radiobox
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'com-wijmo-checkbox',
  templateUrl: './wijmo-checkbox.component.html',
  styleUrls: ['./wijmo-checkbox.component.css']
})
export class WijmoCheckboxComponent implements OnInit {

  @Input() cell: any;
  @Input() public labelType = 'Label'; // Label, Code, CodeLabel
  @Input() public addItem = 'none'; // none, all
  @Input() public itemSource = [];
  @Input() public codeId = '';
  @Input() public removeItem = '';
  @Input() public readOnly = false;

  constructor() { }

  ngOnInit() {
  }

  public event_changed(event){
    const row = <wjcGrid.Row>this.cell.row;
    const column = <wjcGrid.Column>this.cell.col;
    const grid = row.grid;
    const panel = grid.cells;
    const cellRange: wjcGrid.CellRange = new wjcGrid.CellRange(row.index, column.index);
    const evt: wjcGrid.CellRangeEventArgs = new wjcGrid.CellRangeEventArgs(panel, cellRange, this.cell.item);
    grid.onCellEditEnded(evt);
  }

}
