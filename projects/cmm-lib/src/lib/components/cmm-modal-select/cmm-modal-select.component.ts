import { Component, OnInit, Input, Output, EventEmitter, forwardRef, SimpleChanges, OnChanges, Injector, ViewContainerRef, AfterViewInit } from '@angular/core';
import { NG_VALUE_ACCESSOR, ControlValueAccessor, AbstractControl, NgControl } from '@angular/forms';
import { Direction } from '@angular/cdk/bidi';
import { ToastrService } from 'ngx-toastr';

import { CmmLocaleService } from '../../services/cmm-locale.service';
import { StringUtil } from '../../utils/StringUtil';
import { PipeUtil } from '../../utils/PipeUtil';
import { FormUtil } from '../../utils/FormUtil';
import { LocaleConstants } from '../../utils/LocaleConstants';

/**
 * SelectBox
 *
 * Jeong SeungJin (2017.09.15)
 */
@Component({
  selector: 'cmm-modal-select',
  templateUrl: './cmm-modal-select.component.html',
  styleUrls: ['./cmm-modal-select.component.css'],
  providers: [ {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => CmmModalSelectComponent),
    multi: true
  } ]
})
export class CmmModalSelectComponent implements OnInit, AfterViewInit, ControlValueAccessor, OnChanges {
  @Input() public name = '';
  @Input() public readOnly = false;
  @Input() public disabled = false;
  @Input() public popupOnly = false;
  @Input() public codeOnly = false;
  @Input() public maxLength = 4000;
  @Input() public inputType = ''; // UPPER
  @Input() public patternType = ''; // textFormat
  @Input() public displayType = 'text'; // text, password
  @Input() public inputSize = 80;  
  @Input() public inGrid = false; // load in Grid
  @Input() public tooltip = '';
  /** value change event */
  @Output() valueChange: EventEmitter<any> = new EventEmitter();
  @Output() valueNmChange: EventEmitter<any> = new EventEmitter();
  /** popup click event */
  @Output() popup: EventEmitter<any> = new EventEmitter();
  /** value Name */
  // @Input() public valueNm = '';
  @Output() blured: EventEmitter<any> = new EventEmitter();
  private _valueNm = '';
  private _value = '';
  public unmask = /[^0-9a-zA-Z]/g; // only number or alphabet
  public isValid = true; // validation
  public inputWidth = '80px';
  public inputHeight = '26px';
  public direction: Direction = 'ltr'; // 텍스트 방향
  private control?: AbstractControl|null;
  private formUtil: FormUtil;
  private isNgControl;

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
    if(this.codeOnly){
      this.inputWidth = '100%';
    }else{
      this.inputWidth = this.inputSize + 'px';
    }

    if(this.inGrid){
      this.inputHeight = '24px'; // padding: 1px
    }

    // if () {
      
    // }
  }

  ngOnChanges(changes: SimpleChanges): void {
    
  }

  ngAfterViewInit() {
    this.isNgControl = this.injector.get(NgControl, null);
    if(this.isNgControl){
      this.formUtil = new FormUtil(this.toastr, this.localeService);
      this.control = this.injector.get(NgControl).control;
    }
  }

  get value(): any {
    return this._value;
  }

  set value(v: any) {
    if(this.inputType === 'UPPER'){
      v = PipeUtil.uppercase(v);
    }
    if (v !== this._value) {
      this._value = v;
      this.onChange(v);
      if(this.isNgControl && this.control && this.control.validator && this.control.validator.length>0){
        this.tooltip = this.formUtil.validTooltip(this.control);
      }
      if(!v){
        this.valueNm = '';
      }
    }
  }

  @Input()
  get valueNm() {
    return this._valueNm;
  }

  set valueNm(val) {
    this._valueNm = val;
    this.valueNmChange.emit(this._valueNm);
  }

  public writeValue(value: any) {
    this.value = value;
    this.valueChange.emit(value);
  }

  onChange = (_) => {};
  onTouched = () => {};
  registerOnChange(fn: (_: any) => void): void { this.onChange = fn; }
  registerOnTouched(fn: () => void): void { this.onTouched = fn; }

  public emitValue(value:any, textInput: HTMLInputElement){
    const pos = textInput.selectionStart; // record cusor position

    if(StringUtil.isNotBlank(this.patternType)){
      const unmaskValue = value.replace(new RegExp(this.unmask), '');
      this.value = unmaskValue;
    }else{
      this.value = value;
    }
    this.valueChange.emit(this.value);

    if(this.inputType === 'UPPER'){
      setTimeout(()=>{
        textInput.setSelectionRange(pos, pos, 'none'); // cusor position change
      });
    }
  }

  public inputChanged(value: any){
    this.value = value;
    this.valueChange.emit(this.value);
  }

  public click_popup(){
    if(!this.readOnly){
      this.popup.emit();
    }
  }

  public formatValue(value){
    let rtnValue = value;
    if(StringUtil.isNotBlank(this.patternType)){
      rtnValue = PipeUtil.textformat(value, this.patternType);
    }
    return rtnValue;
  }

  public event_blur(evt: any): void {
    const notFind = this.localeService.translate('L_NOT_FIND');
    if(!this.codeOnly && (StringUtil.isBlank(this.valueNm) || this.valueNm === notFind)){
      this.value = '';
      this.valueNm = '';
    }
    if(StringUtil.isBlank(this._value)){
      this.isValid = true;
    }else if (evt.target.value !== this.formatValue(this._value)) {
      this.isValid = false;
      this.formUtil.toastrMessage('warning', 'msg.00052', 'T_WARN'); // 입력값을 확인하세요
    }else{
      this.isValid = true;
    }
    this.blured.emit(this.value);
  }

  public keyupEnter(input: any){
    input.dispatchEvent(new Event('blur'));
  }

}
