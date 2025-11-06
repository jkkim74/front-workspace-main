import { Component, OnInit, Input } from '@angular/core';
import * as wjcGrid from '@grapecity/wijmo.grid';

/**
 * Wijmo Grid Textinput
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'com-wijmo-textinput',
  templateUrl: './wijmo-textinput.component.html',
  styleUrls: ['./wijmo-textinput.component.css']
})
export class WijmoTextinputComponent implements OnInit {

  @Input() cell: any;
  @Input() public readOnly = false;
  @Input() public maxLength = 4000;
  @Input() public inputType = ''; // UPPER
  @Input() public patternType = '';

  constructor() { }

  ngOnInit() {
    // console.log(this.cell.item[this.cell.col.binding]);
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
