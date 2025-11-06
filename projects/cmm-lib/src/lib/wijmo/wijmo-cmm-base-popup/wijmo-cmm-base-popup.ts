import { OnInit, Input, Component } from '@angular/core';
import { BsModalRef } from 'ngx-bootstrap/modal';
import * as wjcGrid from '@grapecity/wijmo.grid';
import { CmmModalSelectComponent } from '../../components/cmm-modal-select/cmm-modal-select.component';

@Component({
  template: ''
})
export class WijmoCmmBasePopup implements OnInit{
  /** binding Cell */
  @Input() cell: any;
  @Input() public codeOnly = false;
  @Input() public readOnly = false;
  @Input() public popupOnly = false;
  @Input() public valueNmProp = ''; // cell값에 매치되는 name값이 vo에 있어야 함
  private _valueNm = '';
  private binding = '';

  @Input()
  get valueNm() {
    return this._valueNm;
  }

  set valueNm(val) {
    this._valueNm = val;
    this.cell.item[this.valueNmProp] = val;
  }
  public popupRef?: BsModalRef;

  protected inited = false;
  protected initedComponent = false;

  ngOnInit() {
    const row = <wjcGrid.Row>this.cell.row;
    const column = <wjcGrid.Column>this.cell.col;
    const grid = row.grid;
    const panel = grid.cells;
    this.binding = grid._getBindingColumn(panel, row.index, column).binding!;
    if(this.cell.item[this.binding] !== '' && this.valueNmProp !== ''){
      this.valueNm = this.cell.item[this.valueNmProp];
    }
  }

  protected chkInitValue(cmp: CmmModalSelectComponent): boolean{
    if(!this.inited && this.cell.item[this.binding] !== '' && this.valueNmProp !== ''){
      cmp.value = this.cell.item[this.binding];
      cmp.valueNm = this.valueNm;
      this.inited = true;
      return false;
    }else{
      if(!this.initedComponent){
        this.initedComponent = true;
        return false;
      }
    }
    return true;
  }

  protected checkClosePopup(popupRef:BsModalRef): boolean{
    if(popupRef.content.closePopup === popupRef.content.scrnId){
      return true;
    }else{
      return false;
    }
  }

  protected cellEditEnded(){
    const row = <wjcGrid.Row>this.cell.row;
    const column = <wjcGrid.Column>this.cell.col;
    const grid = row.grid;
    const panel = grid.cells;
    const cellRange: wjcGrid.CellRange = new wjcGrid.CellRange(row.index, column.index);
    const evt: wjcGrid.CellRangeEventArgs = new wjcGrid.CellRangeEventArgs(panel, cellRange, this.cell.item);
    grid.onCellEditEnded(evt);
    grid.focus();
  }
}
