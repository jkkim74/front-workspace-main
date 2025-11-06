import { Component, OnInit, AfterViewInit, Input, Output, EventEmitter, forwardRef } from '@angular/core';
import { NG_VALUE_ACCESSOR, ControlValueAccessor } from '@angular/forms';
import { Direction } from '@angular/cdk/bidi';

import { LocaleConstants } from '../../utils/LocaleConstants';
import { StringUtil } from '../../utils/StringUtil';

declare var $: any;

const CMM_YEAR_INPUT_VALUE_ACCESSOR = {
  provide: NG_VALUE_ACCESSOR,
  useExisting: forwardRef(() => CmmYearinputComponent),
  multi: true
};

@Component({
  selector: 'cmm-yearinput',
  templateUrl: './cmm-yearinput.component.html',
  styleUrls: ['./cmm-yearinput.component.css'],
  providers: [ CMM_YEAR_INPUT_VALUE_ACCESSOR ]
})
export class CmmYearinputComponent implements OnInit, AfterViewInit, ControlValueAccessor {

  @Input() public name = '';
  @Input() public readOnly = false;
  @Input() public inGrid = false;
  @Input() public fullDate = '';
  @Input() public opens = 'right bottom'; // left, right, top, bottom
  @Input() public defaultViewDate = false;
  @Output() changed: EventEmitter<any> = new EventEmitter();

  private _value = '';
  public direction: Direction = 'ltr'; // 텍스트 방향

  constructor() { 
    if( LocaleConstants.locale.startsWith('ar') ) {
      this.direction = 'rtl';
    }else{
      this.direction = 'ltr';
    }
  }

  ngOnInit() {

  }

  ngAfterViewInit() {
    if (StringUtil.isEmpty(this.fullDate)) {
      var date = new Date();
    } else {
      var date = new Date(this.fullDate);
    }
    // console.log(fullDate);
    var twoDigitMonth = date.getMonth() + "";
    if (twoDigitMonth.length == 1)
      twoDigitMonth = "0" + twoDigitMonth;
    var twoDigitDate = date.getDate() + "";
    if (twoDigitDate.length == 1)
      twoDigitDate = "0" + twoDigitDate;
    var currentDate = twoDigitMonth + "/" + twoDigitDate + "/" + date.getFullYear();
    var endYear = date.getFullYear();
    // console.log(endYear + ' ' + twoDigitMonth + ' ' + twoDigitDate);
    var endDate = twoDigitMonth + "/" + twoDigitDate + "/" + endYear;

    console.log(date, endYear);
    const this_name = '#' + this.name;
    setTimeout(()=>{
      $(this_name).datepicker({
        minViewMode: 2,
        format: 'yyyy',
        orientation: this.opens,
        autoclose: true,
        defaultViewDate: {
          year: endYear,
          month: twoDigitMonth,
          day: twoDigitDate
        },
      });
  
      $(this_name).datepicker().on('changeYear.datepicker', (e) => {
        this.value = e.date.getFullYear();
      });
    });
  }

  /**
   * Appliqué lors de la modification directe de la valeur INPUT
   * !==INPUT값 직접변경시 적용==!
   */
  public yearChange(event: any){
    this.value = event.target.value;
  }
  public event_yearBlur(event: any){
    this.yearChange(event);
  }

  get value(): any {
    return this._value;
  }

  set value(v: any) {
    if (v !== this._value) {
      this._value = v;
      this.onChange(v);
      this.changed.emit(this.value);
    }
  }

  public writeValue(value: any) {
    this._value = value;
    this.onChange(value);

    const this_name = '#' + this.name;
    $(this_name).val(this._value); // initial value
  }

  onChange = (_) => {};
  onTouched = () => {};
  registerOnChange(fn: (_: any) => void): void { this.onChange = fn; }
  registerOnTouched(fn: () => void): void { this.onTouched = fn; }

  public emitValue(value:any){
    this._value = value;
  }

  /**
   * cliquez sur l'événement dans le bouton Effacer
   */
  public click_clear(): void {
    const this_name = '#' + this.name;
    $(this_name).val(''); // initial value
    this.value = '';
  }

  public click_showDropdowns(){
    if(!this.readOnly){
      const this_name = '#' + this.name;
      $(this_name).datepicker('show');
    }
  }

}
