import { Component, OnInit, Input } from '@angular/core';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import { ObjectUtil } from 'cmm-lib';

/**
 * Wijmo Grid Datetime
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'com-wijmo-datetime',
  templateUrl: './wijmo-datetime.component.html',
  styleUrls: ['./wijmo-datetime.component.css']
})
export class WijmoDatetimeComponent implements OnInit {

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
