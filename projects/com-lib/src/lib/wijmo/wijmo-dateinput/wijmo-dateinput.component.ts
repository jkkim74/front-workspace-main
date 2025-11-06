import { Component, OnInit, Input } from '@angular/core';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import { ObjectUtil } from 'cmm-lib';

/**
 * Wijmo Grid Dateinput
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'com-wijmo-dateinput',
  templateUrl: './wijmo-dateinput.component.html',
  styleUrls: ['./wijmo-dateinput.component.css']
})
export class WijmoDateinputComponent implements OnInit {

  @Input() cell: any;
  @Input() public readOnly = false;
  public name = '';

  constructor() { }

  ngOnInit() {
    if(ObjectUtil.hasValue(this.cell)){
      this.name = (this.cell.col.binding + (this.cell.row.index + 1)).toString();
    }
  }

  public event_changed(value: string){
    const flexgrid: WjFlexGrid = this.cell.col.grid;
    flexgrid.invalidate();
  }

}
