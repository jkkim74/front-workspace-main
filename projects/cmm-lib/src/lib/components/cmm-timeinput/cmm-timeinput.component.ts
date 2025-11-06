import { Component, OnInit, AfterViewInit, Input, Output, EventEmitter, forwardRef } from '@angular/core';
import { NgModel, NG_VALUE_ACCESSOR, ControlValueAccessor } from '@angular/forms';
import { Direction } from '@angular/cdk/bidi';

import { DateUtil } from '../../utils/DateUtil';
import { StringUtil } from '../../utils/StringUtil';
import { LocaleConstants } from '../../utils/LocaleConstants';

const CMM_TIME_INPUT_VALUE_ACCESSOR = {
  provide: NG_VALUE_ACCESSOR,
  useExisting: forwardRef(() => CmmTimeinputComponent),
  multi: true
};

/**
 * Composant TimeInput
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'cmm-timeinput',
  templateUrl: './cmm-timeinput.component.html',
  styleUrls: ['./cmm-timeinput.component.css'],
  providers: [ CMM_TIME_INPUT_VALUE_ACCESSOR ]
})
export class CmmTimeinputComponent implements OnInit, AfterViewInit, ControlValueAccessor {

  @Input() public name = '';
  @Input() public readOnly = false;
  @Input() public meridian = false; // true(12hour), false(24hour)
  @Input() public seconds = false; // true(show), false(hide)
  @Input() public minuteStep = 5;
  @Input() public secondsStep = 5;
  @Output() changed: EventEmitter<any> = new EventEmitter();
  @Output() blured: EventEmitter<any> = new EventEmitter();

  private _value = '';
  public time: Date = new Date();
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
    this.changeValue(value);
  }

  onChange = (_) => {};
  onTouched = () => {};
  registerOnChange(fn: (_: any) => void): void { this.onChange = fn; }
  registerOnTouched(fn: () => void): void { this.onTouched = fn; }

  /**
   * cliquez sur l'événement dans le bouton Effacer
   */
  public click_clear(): void {
    this.time = DateUtil.stringToDate(DateUtil.getToday() + ' 00:00:00', '24s');
    setTimeout(()=>{
      this.value = '';
    });
  }

  public changeValue(event: string){
    if(!this.validTime(event)){
      return;
    }
    const currentString = DateUtil.getToday() + ' ' + event;
    const currentDate = DateUtil.stringToDate(currentString, '24s');
    this.changeTime( currentDate );
  }

  public changeTime(event: Date){
    this.time = event;
    let timeFormat = 'HH:mm';
    if(this.seconds){
      timeFormat = 'HH:mm:ss';
    }
    this.value = DateUtil.formatDate(event, timeFormat);
  }

  public event_blur(event: FocusEvent) {
    const element: HTMLInputElement = event.target as HTMLInputElement;
    element.value = this.value;
    this.blured.emit(this.value);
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
