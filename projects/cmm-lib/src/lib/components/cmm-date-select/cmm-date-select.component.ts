import { Component, OnInit, AfterViewInit, Input, Output, EventEmitter, forwardRef, SimpleChanges, OnChanges } from '@angular/core';
import { NG_VALUE_ACCESSOR, ControlValueAccessor, SelectControlValueAccessor } from '@angular/forms';
import { StringUtil } from '../../utils/StringUtil';
import { ItemInf } from '../../model/item-inf';

declare var $: any;

/**
 * Date Select
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'cmm-date-select',
  templateUrl: './cmm-date-select.component.html',
  styleUrls: ['./cmm-date-select.component.css'],
  providers: [ {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => CmmDateSelectComponent),
    multi: true
  } ]
})
export class CmmDateSelectComponent implements OnInit, AfterViewInit, ControlValueAccessor, OnChanges {

  @Input() public name = '';
  @Input() public readOnly = false;
  @Input() public daySelect = true;
  @Output() changed: EventEmitter<any> = new EventEmitter();

  public dayArray: Array<ItemInf> = [];
  public monArray: Array<ItemInf> = [];
  private _value = '//';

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
    setTimeout(()=>{
      // Day Select
      const day_name = '#day_' + this.name;
      if(this.daySelect){
        const selectDay = $(day_name).select2({minimumResultsForSearch: -1}); // [select2]
        selectDay.data('select2').$container.css('width', '25%');
        selectDay.data('select2').$selection.css('height', '30px');
        selectDay.data('select2').$selection.css('font-size', '12px');
        $(day_name).on('select2:selecting', (e) => {
          this.selectionChanged('day', e.params.args.data.id); // {id : text}
        });
      }

      // Month Select
      const month_name = '#month_' + this.name;
      const selectMonth = $(month_name).select2({minimumResultsForSearch: -1}); // [select2]
      selectMonth.data('select2').$container.css('width', '25%');
      selectMonth.data('select2').$selection.css('height', '30px');
      selectMonth.data('select2').$selection.css('font-size', '12px');
      $(month_name).on('select2:selecting', (e) => {
        this.selectionChanged('month', e.params.args.data.id); // {id : text}
      });

      // Year Picker
      const year_name = '#year_' + this.name;
      $(year_name).datepicker({
        minViewMode: 2,
        format: 'yyyy',
        autoclose: true
      });
      $(year_name).datepicker().on('changeYear.datepicker', (e) => {
        this.yearChange(e.date.getFullYear()+'');
      });

      // initial value
      if(this.daySelect){
        if(StringUtil.isBlank(this._value)){
          this._value = '//';
        }else if(this._value.split('/').length !== 3){
          this._value = '//';
        }
        $(day_name).val(this._value.split('/')[0]).trigger('change'); // initial value
        $(month_name).val(this._value.split('/')[1]).trigger('change'); // initial value
        $(year_name).val(this._value.split('/')[2]); // initial value
      }else{
        if(StringUtil.isBlank(this._value)){
          this._value = '/';
        }else if(this._value.split('/').length !== 2){
          this._value = '/';
        }
        $(month_name).val(this._value.split('/')[0]).trigger('change'); // initial value
        $(year_name).val(this._value.split('/')[1]); // initial value
      }
    });
  }

  ngOnChanges(changes: SimpleChanges): void { // option add
    /*if (changes['options'] && this.options) {
      this.options.subscribe(val => this.optionsAsValue = val);
    }*/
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

      const day_name = '#day_' + this.name;
      $(day_name).val(value.split('/')[0]).trigger('change');
      const month_name = '#month_' + this.name;
      $(month_name).val(value.split('/')[1]).trigger('change');
      const year_name = '#year_' + this.name;
      $(year_name).val(value.split('/')[2]);
    }else{
      if(StringUtil.isBlank(value)){
        value = '/';
      }else if(value.split('/').length !== 2){
        value = '/';
      }

      const month_name = '#month_' + this.name;
      $(month_name).val(value.split('/')[0]).trigger('change');
      const year_name = '#year_' + this.name;
      $(year_name).val(value.split('/')[1]);
    }
    this.value = value;
  }

  onChange = (_) => {};
  onTouched = (_: any) => {};
  registerOnChange(fn: (_: any) => void): void { this.onChange = fn; }
  registerOnTouched(fn: () => void): void { this.onTouched = fn; }

  public emitValue(value:any){
    this._value = value;
  }

  /**
   * select change event
   */
  public selectionChanged(tp:string, value: any){
    const dateArr: Array<string> = this.value.split('/');
    if(this.daySelect){
      if(tp === 'day'){
        dateArr[0] = value;
      }else{ // tp = month
        dateArr[1] = value;
      }
    }else{
      dateArr[0] = value;
    }
    this.value = dateArr.join('/');
    this.changed.emit(this.value);
  }

  /**
   * year change event
   */
  public yearChange(year?:string){
    const dateArr: Array<string> = this.value.split('/');
    if(year){ // calendar change
      if(this.daySelect){
        dateArr[2] = year;
      }else{
        dateArr[1] = year;
      }
    }else{ // input change
      const year_name = '#year_' + this.name;
      if(this.daySelect){
        dateArr[2] = $(year_name).val();
      }else{
        dateArr[1] = $(year_name).val();
      }
    }
    this.value = dateArr.join('/');
    this.changed.emit(this.value);
  }

  public event_yearBlur(event: any){
    this.yearChange(event.target.value);
  }

  /**
   * cliquez sur l'événement dans le bouton Effacer
   */
  public click_clear(): void {
    const year_name = '#year_' + this.name;
    $(year_name).val(''); // initial value
    this.yearChange('');
  }

  public click_showDropdowns(){
    if(!this.readOnly){
      const year_name = '#year_' + this.name;
      $(year_name).datepicker('show');
    }
  }

}
