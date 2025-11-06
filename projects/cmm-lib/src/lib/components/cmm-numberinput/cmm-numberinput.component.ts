import { Component, OnInit, Input, Output, EventEmitter, forwardRef, Injector, AfterViewInit, ViewContainerRef } from '@angular/core';
import { NG_VALUE_ACCESSOR, ControlValueAccessor, AbstractControl, NgControl } from '@angular/forms';
import { Direction } from '@angular/cdk/bidi';
import { ToastrService } from 'ngx-toastr';
import { TooltipDirective } from 'ngx-bootstrap/tooltip';

import { FormUtil } from '../../utils/FormUtil';
import { PipeUtil } from '../../utils/PipeUtil';
import { StringUtil } from '../../utils/StringUtil';
import { LocaleConstants } from '../../utils/LocaleConstants';
import { CmmLocaleService } from '../../services/cmm-locale.service';

/**
 * Composant Numberinput
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'cmm-numberinput',
  templateUrl: './cmm-numberinput.component.html',
  styleUrls: ['./cmm-numberinput.component.css'],
  providers: [ {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => CmmNumberinputComponent),
    multi: true
  } ]
})
export class CmmNumberinputComponent implements OnInit, AfterViewInit, ControlValueAccessor {

  @Input() public name = '';
  @Input() public readOnly = false;
  @Input() public maxLength = 18;
  @Input() public nullable = false; // !==null값 허용여부==!
  /**
   * Formatage des valeurs de type numérique
   * digit : {minIntegerDigits}.{minFractionDigits}-{maxFractionDigits}
   * minIntegerDigits : Minimum number of integer digits. Default is 1.
   * minFractionDigits : Minimum number of fraction digits. Default is 0.
   * maxFractionDigits : Maximum number of fraction digits. Default is 3.
   */
  @Input() public digit = '';
  @Input() public placeholder = '';
  @Input() public inGrid = false;
  @Input() public groupInput = false;
  public tooltip = '';
  
  @Output() blured: EventEmitter<any> = new EventEmitter();

  private _value = 0;
  public formatedValue: string|null = '0'; // !==Component에 표시되는 값==!
  public frUnmask = /[^0-9,\-]/g; // !==프랑스식 숫자나 콤마(,)만 허용==!
  public enUnmask = /[^0-9.\-]/g; // !==영미식 숫자나 점(.)만 허용==!
  public isValid = true;
  private control?: AbstractControl|null;
  private formUtil: FormUtil;
  private isNgControl;
  public inputHeight = '26px';
  public direction: Direction = 'ltr'; // 텍스트 방향

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private injector: Injector,
    private vr: ViewContainerRef
  ) {
    this.formUtil = new FormUtil(toastr, localeService);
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
    this.isNgControl = this.injector.get(NgControl, null);
    if(this.isNgControl){
      this.formUtil = new FormUtil(this.toastr, this.localeService);
      this.control = this.injector.get(NgControl).control;
      const tooc = this.injector.get(TooltipDirective, false);
    }
  }

  get value(): any {
    return this._value;
  }

  set value(v: any) {
    if (v !== this._value) {
      this._value = v;
      this.onChange(v);
      if(this.isNgControl && this.control && this.control.validator && this.control.validator.length>0){
        this.tooltip = this.formUtil.validTooltip(this.control);
      }
    }
  }

  public writeValue(value: any) {
    this.formatedValue = this.formatValue(value); // !==바인딩되어 입력되는 값을 formating하여 화면에 표시==!
    this.value = value;
  }

  onChange = (_) => {};
  onTouched = () => {};
  registerOnChange(fn: (_: any) => void): void { this.onChange = fn; }
  registerOnTouched(fn: () => void): void { this.onTouched = fn; }

  /**
   * ngModelChange
   * !==화면으로 부터 입력값의 변경이 발생되는 경우 진행==!
   */
  public emitValue(value:any){
    if(this.validNumber(value)){ // !==입력값이 숫자인 경우==!
      const unformatValue = this.unformatValue(value); // !==문자를 숫자로 치환==!
      const formatValue = this.formatValue(unformatValue); // !==숫자를 포매팅. digit적용==!
      this.value = this.unformatValue(formatValue); // !==digit적용된 숫자를 적용==!
    }else{ // !==입력값이 숫자가 아닌 경우==!
      this.formatedValue = this.formatValue(this._value);
    }
  }

  /**
   * valeur de format
   * !==숫자값의 formating 처리==!
   */
  public formatValue(value): string | null{
    if(this.nullable && StringUtil.isBlank(value+'')){
      return null;
    }
    const rtnValue = PipeUtil.number(value, this.digit);
    return rtnValue;
  }

  /**
   * valeur de format
   * !==입력된 문자열을 unformating하여 숫자형으로 변환==!
   */
  public unformatValue(value: string|null): number|null{
    if(this.nullable && StringUtil.isBlank(value)){
      return null;
    }
    if(value === '-' || StringUtil.isBlank(value)){
      return 0;
    }
    let strValue = '';
    if(LocaleConstants.getLocale() === 'fr-FR'){
      strValue = value!.replace(new RegExp(this.frUnmask), '').replace(',', '.');
    }else{
      strValue = value!.replace(new RegExp(this.enUnmask), '');
    }
    const numValue = Number(strValue);
    return numValue;
  }

  /**
   * événement de flou
   * !==Component로 부터 blur되는 경우 최종 formating처리하여 화면에 표시==!
   */
  public event_blur(evt: any): void {
    this.formatedValue = this.formatValue(this._value);
    if (this.unformatValue(evt.target.value) !== this._value) {
      this.isValid = false;
      this.formUtil.toastrMessage('warning', 'msg.00051', 'T_WARN');
    }else{
      this.isValid = true;
    }
    evt.target.value = this.formatedValue;
    this.blured.emit(this.value);
  }

  /**
   * validation
   * !==입력값이 숫자형으로 처리가 가능한 값인지 체크==!
   */
  private validNumber(value: string): boolean{
    let chkValid = true;
    let decimalPoint = ','; // !==프랑스식 소수점==!
    let pattern = /[0-9,\- ]/g; // !==프랑스식 허용값==!
    if(LocaleConstants.getLocale() === 'fr-FR'){
      decimalPoint = ',';
      pattern = /[0-9,\- ]/g;
    }else{
      decimalPoint = '.';
      pattern = /[0-9.,\-]/g;
    }

    const strValue = value.replace(new RegExp(pattern), '');
    if(! StringUtil.isBlank(strValue)){ // !==숫자형으로 허용되는 값 이외의 문자가 존재하는 경우==!
      chkValid = false;
    }

    if(value.split(decimalPoint).length > 2){ // !==소수점이 2개 이상인 경우==!
      chkValid = false;
    }

    this.isValid = chkValid;
    return chkValid;
  }

  /**
   * cliquez sur l'événement dans le bouton Effacer
   */
  public click_clear(): void {
    this.writeValue(0);
  }


}
