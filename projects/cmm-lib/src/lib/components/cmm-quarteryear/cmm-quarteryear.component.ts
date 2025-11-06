import { Component, OnInit, AfterViewInit, Input, Output, EventEmitter, forwardRef } from '@angular/core';
import { NgModel, NG_VALUE_ACCESSOR, ControlValueAccessor } from '@angular/forms';
import { Direction } from '@angular/cdk/bidi';

import { LocaleConstants } from '../../utils/LocaleConstants';

declare var $: any;

const CMM_QUARTER_YEAR_VALUE_ACCESSOR = {
  provide: NG_VALUE_ACCESSOR,
  useExisting: forwardRef(() => CmmQuarteryearComponent),
  multi: true
};

@Component({
  selector: 'cmm-quarteryear',
  templateUrl: './cmm-quarteryear.component.html',
  styleUrls: ['./cmm-quarteryear.component.css'],
  providers: [ CMM_QUARTER_YEAR_VALUE_ACCESSOR ]
})
export class CmmQuarteryearComponent implements OnInit, AfterViewInit, ControlValueAccessor {

  @Input() public name = '';
  @Input() public readOnly = false;
  @Input() public inGrid = false;
  @Input() public opens = 'right bottom'; // left, right, top, bottom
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
    let monthShort: Array<string> = [];
    if(LocaleConstants.locale === 'fr-FR'){
      monthShort = ['janv.&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;févr.&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;mars',
      'avr.&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;mai&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;juin',
      'juil.&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;août&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;sept.',
      'oct.&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;nov.&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;déc.',
      '', '', '', '', '', '', '', ''];
    }else{
      monthShort = ['Jan&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Feb&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Mar',
      'Apr&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;May&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Jun',
      'Jul&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Aug&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Sep',
      'Oct&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Nov&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Dec',
      '', '', '', '', '', '', '', ''];
    }
    $.fn.datepicker.dates['qtrs'] = {
      days: ['Sunday', 'Moonday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      daysShort: ['Sun', 'Moon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
      daysMin: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'],
      months: ['Q1', 'Q2', 'Q3', 'Q4', '', '', '', '', '', '', '', ''],
      monthsShort: monthShort,
      today: 'Today',
      clear: 'Clear',
      format: 'mm/dd/yyyy',
      titleFormat: 'MM yyyy',
      /* Leverages same syntax as 'format' */
      weekStart: 0
    };

    setTimeout(()=>{
      const this_name = '#' + this.name;
      $(this_name).datepicker({
        minViewMode: 1,
        format: 'MM yyyy',
        language: 'qtrs',
        forceParse: false,
        orientation: this.opens,
        autoclose: true
      }).on('show', (event)=>{
        /*$('.month').each((index, element) => {
          if(index > 3){
            $(element).hide();
          }
        });*/
      });
  
      $(this_name).datepicker().on('changeMonth.datepicker', (e) => {
        const monthNum = e.date.getMonth() + 1;
        this.value = 'Q' + monthNum + ' ' + e.date.getFullYear();
      });
      $(this_name).val(this._value); // initial value
    });
  }

  /**
   * Appliqué lors de la modification directe de la valeur INPUT
   * !==INPUT값 직접변경시 적용==!
   */
  public yearChange(){
    const this_name = '#' + this.name;
    this.value = $(this_name).val();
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
