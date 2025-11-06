import { Component, OnInit, AfterViewInit, Input, Output, EventEmitter, forwardRef, SimpleChanges, OnChanges } from '@angular/core';
import { NG_VALUE_ACCESSOR, ControlValueAccessor } from '@angular/forms';
import { StringUtil } from '../../utils/StringUtil';
import { ItemInf } from '../../model/item-inf';

declare var $: any;

/**
 * Date Select
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'mat-date-select',
  templateUrl: './mat-date-select.component.html',
  styleUrls: ['./mat-date-select.component.css'],
  providers: [ {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => MatDateSelectComponent),
    multi: true
  } ]
})
export class MatDateSelectComponent implements OnInit, AfterViewInit, ControlValueAccessor, OnChanges {

  @Input() public name = '';
  @Input() public readOnly = false;
  @Input() public daySelect = true;
  @Output() changed: EventEmitter<any> = new EventEmitter();

  public dayArray: Array<ItemInf> = [];
  public monArray: Array<ItemInf> = [];
  private _value = '';
  public dayValue = '';
  public monthValue = '';
  public yearValue = '';

  constructor() { }

  ngOnInit() {
    this.dayArray.push( {item: '', itemNm: '', itemLabel: 'L_SLCT'} ); // Select
    for(let iDay = 1; iDay<32; iDay++){
      const dayItem = StringUtil.lPad(iDay+'', 2, '0');
      this.dayArray.push( {item: dayItem, itemNm: dayItem, itemLabel: dayItem} );
    }
    this.monArray.push( {item: '', itemNm: '', itemLabel: 'L_SLCT'} ); // Select
    for(let iMon = 1; iMon<13; iMon++){
      const monItem = StringUtil.lPad(iMon+'', 2, '0');
      this.monArray.push( {item: monItem, itemNm: monItem, itemLabel: monItem} );
    }
  }

  ngAfterViewInit() {
    // Year Picker
    const year_name = '#year_' + this.name;
    $(year_name).datepicker({
      minViewMode: 2,
      format: 'yyyy',
      autoclose: true
    });
    $(year_name).datepicker().on('changeYear.datepicker', (e) => {
      this.yearValue = e.date.getFullYear()+'';
      this.selectionChanged();
    });
  }

  ngOnChanges(changes: SimpleChanges): void { 
  }

  get value(): any {
    return this._value;
  }

  set value(v: any) {
    if (v !== this._value) {
      this._value = v;
      this.onChange(v);
    }
  }

  public writeValue(value: string) {
    if(this.daySelect){
      if(StringUtil.isBlank(value)){
        value = '//';
      }else if(value.split('/').length !== 3){
        value = '//';
      }
      this.dayValue = value.split('/')[0];
      this.monthValue = value.split('/')[1];
      this.yearValue = value.split('/')[2];
    }else{
      if(StringUtil.isBlank(value)){
        value = '/';
      }else if(value.split('/').length !== 2){
        value = '/';
      }
      this.monthValue = value.split('/')[0];
      this.yearValue = value.split('/')[1];
    }
    this.value = value;
  }

  onChange = (_) => {};
  onTouched = (_: any) => {};
  registerOnChange(fn: (_: any) => void): void { this.onChange = fn; }
  registerOnTouched(fn: () => void): void { this.onTouched = fn; }

  /**
   * select change event
   */
  public selectionChanged(){
    if(this.daySelect){
      this.value = [this.dayValue, this.monthValue, this.yearValue].join('/');
    }else{
      this.value = [this.monthValue, this.yearValue].join('/');
    }
    this.changed.emit(this.value);
  }

  public click_showDropdowns(){
    if(!this.readOnly){
      const year_name = '#year_' + this.name;
      $(year_name).datepicker('show');
    }
  }

}
