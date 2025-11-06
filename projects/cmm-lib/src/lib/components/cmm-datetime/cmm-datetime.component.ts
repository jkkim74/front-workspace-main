import { Component, OnInit, AfterViewInit, Input, Output, EventEmitter, forwardRef, OnDestroy } from '@angular/core';
import { NgModel, NG_VALUE_ACCESSOR, ControlValueAccessor } from '@angular/forms';
import { Direction } from '@angular/cdk/bidi';

import { DateUtil } from '../../utils/DateUtil';
import { StringUtil } from '../../utils/StringUtil';
import { LocaleConstants } from '../../utils/LocaleConstants';

declare let moment: any;
declare var $: any;

const CMM_DATE_TIME_VALUE_ACCESSOR = {
  provide: NG_VALUE_ACCESSOR,
  useExisting: forwardRef(() => CmmDatetimeComponent),
  multi: true
};

/**
 * Composant DateTime
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'cmm-datetime',
  templateUrl: './cmm-datetime.component.html',
  styleUrls: ['./cmm-datetime.component.css'],
  providers: [ CMM_DATE_TIME_VALUE_ACCESSOR ]
})
export class CmmDatetimeComponent implements OnInit, AfterViewInit, OnDestroy, ControlValueAccessor {

  private dateFormat = LocaleConstants.dateFormat;
  @Input() public name = '';
  @Input() public readOnly = false;
  @Input() public minDate = '';
  @Input() public maxDate = '';
  @Input() public meridian = false;
  @Input() public seconds = false;
  @Input() public inGrid = false;
  @Input() public opens = 'right';
  @Input() public minuteStep = 5;
  @Input() public secondsStep = 5;
  @Output() changed: EventEmitter<any> = new EventEmitter();

  private dt_value = '';
  public tm_value = '';
  public time: Date = new Date();
  private _value = '';
  public inputHeight = '26px';
  public direction: Direction = 'ltr'; // 텍스트 방향

  constructor() { 
    if( LocaleConstants.locale.startsWith('ar') ) {
      this.direction = 'rtl';
    }else{
      this.direction = 'ltr';
    }
  }

  ngOnInit() {
    if(this.inGrid){
      this.inputHeight = '24px'; // padding: 1px
    }
  }

  ngAfterViewInit() {
    const this_name = '#' + this.name;
    // DateInput
    const dt_name = '#dt_' + this.name;
    const this_dateFormat = this.dateFormat;
    let startDt = moment().format(this.dateFormat);
    if(StringUtil.isNotBlank(this._value)){
      startDt = this._value;
    }

    let dateOption: any = {
      locale: DateUtil.getDateLocale(LocaleConstants.locale),
      singleDatePicker: true,
      autoUpdateInput: false,
      opens: this.opens,
      autoApply: true, // 날짜 클릭시 바로 적용
      startDate: moment(startDt, this.dateFormat)
    };

    // minimum Date Set
    if(StringUtil.isNotBlank(this.minDate)){
      dateOption['minDate'] = moment(this.minDate, this.dateFormat);
    }
    // maximum Date Set
    if(StringUtil.isNotBlank(this.maxDate)){
      dateOption['maxDate'] = moment(this.maxDate, this.dateFormat);
    }

    $(dt_name).daterangepicker(
      dateOption,
      (start, end, label) =>{
        this.value = start.format(this.dateFormat);
      }
    ); // initialize

    $(dt_name).on('hide.daterangepicker', (ev, picker) => {
      $(dt_name).val(this.dt_value);
    });

    $(dt_name).on('apply.daterangepicker', (ev, picker) => {
      $(dt_name).val(picker.startDate.format(this_dateFormat));
      this.dateChange();
    }); // apply datetime

    $(dt_name).on('cancel.daterangepicker', function(ev, picker) {
      $(dt_name).val('');
    }); // cancle datetime
  }

  ngOnDestroy(): void {
    const dt_name = '#dt_' + this.name;
    // TODO: 팝업으로 호출시 오류발생 원인 확인 필요
    try {
      $(dt_name).data('daterangepicker').remove();

      const this_name = '#' + this.name;
      $(this_name).html('');
    } catch (error) {
      
    }
  }

  /**
   * Réglage de l'heure
   * !==날짜시간 세팅==!
   */
  private setValue(value: string){
    const dt_name = '#dt_' + this.name;

    let openDate = value;
    if(!DateUtil.isValid(value)){
      openDate = DateUtil.getToday();
    }
    
    if(! $(dt_name).data('daterangepicker')){
      return;
    }
    $(dt_name).data('daterangepicker').setStartDate(openDate);
    $(dt_name).data('daterangepicker').setEndDate(openDate);

    if(StringUtil.isBlank(value)){ // if empty
      this.dt_value = '';
      this.tm_value = '';
      $(dt_name).val('');
      this.tm_value = '';
    }else{
      const valueArr = value.toString().split(' ');
      if(valueArr.length === 1){ // only date is entered
        this.dt_value = valueArr[0];
        this.tm_value = '';
        $(dt_name).val(valueArr[0]);
        this.tm_value = '';
      }else{ // date and time is entered
        this.dt_value = valueArr[0];
        this.tm_value = valueArr[1];
        $(dt_name).val(valueArr[0]);
        this.tm_value = valueArr[1];
      }
    }
    this.time_changeValue(this.tm_value);
  }

  /**
   * Appliqué lors de la modification directe de la valeur INPUT du calendrier
   * !==달력 INPUT값 직접변경시 적용==!
   */
  public dateChange(){
    const dt_name = '#dt_' + this.name;
    this.dt_value = $(dt_name).val();
    this.value = this.dt_value + ' ' + this.tm_value;
  }

  public event_timeBlur(event: FocusEvent) {
    const element: HTMLInputElement = event.target as HTMLInputElement;
    element.value = this.tm_value;
    this.dateChange();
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

    setTimeout(()=>{
      this.setValue(value);
    }, 1);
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
    this.writeValue('');
    this.time = DateUtil.stringToDate(DateUtil.getToday() + ' 00:00:00', '24s');
    setTimeout(()=>{
      this.tm_value = '';
    });
  }

  public click_dateShowDropdowns(){
    if(!this.readOnly){
      const dt_name = '#dt_' + this.name;
      $(dt_name).data('daterangepicker').toggle();
    }
  }

  public time_changeValue(event: string){
    if(!this.validTime(event)){
      return;
    }
    const currentString = DateUtil.getToday() + ' ' + event;
    const currentDate = DateUtil.stringToDate(currentString, '24s');
    this.time_changeTime( currentDate );
  }

  public time_changeTime(event: Date){
    this.time = event;
    let timeFormat = 'HH:mm';
    if(this.seconds){
      timeFormat = 'HH:mm:ss';
    }
    if(this.dt_value){
      this.tm_value = DateUtil.formatDate(event, timeFormat);
    }else{
      this.tm_value = '';
    }
    this.dateChange();
  }

  private validTime(value: string){
    const pattern = /^(([01]?[0-9]|1[0-2]):[0-5][0-9])|(([01]?[0-9]|1[0-2]):[0-5][0-9] [AP]?[M])$/gi;
    const isValid = pattern.test(value);
    if(StringUtil.isBlank(value) || isValid){
      return true;
    }else{
      return false;
    }
  }

}
