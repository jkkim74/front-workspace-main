import { Component, OnInit, Input } from '@angular/core';
import * as wjcGrid from '@grapecity/wijmo.grid';

/**
 * Wijmo Grid Numberinput
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'com-wijmo-numberinput',
  templateUrl: './wijmo-numberinput.component.html',
  styleUrls: ['./wijmo-numberinput.component.css']
})
export class WijmoNumberinputComponent implements OnInit {

  @Input() public cell: any;
  @Input() public readOnly = false;
  @Input() public digit = '';
  @Input() public nullable = false;
  @Input() public maxLength = 18;

  constructor() { }

  ngOnInit() {
  }

  public event_blured(event){
    const row = <wjcGrid.Row>this.cell.row;
    const column = <wjcGrid.Column>this.cell.col;
    const grid = row.grid;
    const panel = grid.cells;
    const cellRange: wjcGrid.CellRange = new wjcGrid.CellRange(row.index, column.index);
    const evt: wjcGrid.CellRangeEventArgs = new wjcGrid.CellRangeEventArgs(panel, cellRange, this.cell.item);
    grid.onCellEditEnded(evt);
  }

}
