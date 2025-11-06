import { Component, OnInit, Input, Output, EventEmitter, forwardRef, Injector, AfterViewInit, ViewContainerRef } from '@angular/core';
import { NG_VALUE_ACCESSOR, ControlValueAccessor, NgControl, AbstractControl } from '@angular/forms';
import { FormControl } from '@angular/forms';
import { Direction } from '@angular/cdk/bidi';
import { Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { ToastrService } from 'ngx-toastr';

import { StringUtil } from '../../utils/StringUtil';
import { PipeUtil } from '../../utils/PipeUtil';
import { FormUtil } from '../../utils/FormUtil';
import { LocaleConstants } from '../../utils/LocaleConstants';
import { CmmLocaleService } from '../../services/cmm-locale.service';

/**
 * Composant Textinput
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'cmm-autocomplete',
  templateUrl: './cmm-autocomplete.component.html',
  styleUrls: ['./cmm-autocomplete.component.css'],
  providers: [ {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => CmmAutocompleteComponent),
    multi: true
  } ]
})
export class CmmAutocompleteComponent implements OnInit, AfterViewInit, ControlValueAccessor {
  @Input() public name = '';
  @Input() public readOnly = false;
  @Input() public maxLength = 4000;
  @Input() public inputType = ''; // UPPER
  @Input() public patternType = ''; // textFormat
  @Input() public displayType = 'text'; // text, password
  @Input() public placeholder = '';
  @Input() public inGrid = false;
  @Input() public groupInput = false; // 2개이상의 컴포넌트를 결합시킬때, [X]버튼 위치 조정

  public myControl = new FormControl('');
  @Input() itemSource: string[] = [];
  public filteredOptions?: Observable<string[]>;

  public tooltip = '';
  
  @Output() blured: EventEmitter<any> = new EventEmitter();

  private _value = '';
  private control?: AbstractControl | null;
  private formUtil: FormUtil;
  private isNgControl;
  public unmask = /[^0-9a-zA-Z]/g;
  public isValid = true; // validation
  public isFocus = false;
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

    this.filteredOptions = this.myControl.valueChanges.pipe(
      startWith(''),
      map(value => this._filter(value || '')),
    );
  }

  ngAfterViewInit() {
    this.isNgControl = this.injector.get(NgControl, null);
    if(this.isNgControl){
      this.formUtil = new FormUtil(this.toastr, this.localeService);
      this.control = this.injector.get(NgControl).control;
    }
  }

  private _filter(value: string): string[] {
    const filterValue = value.toLowerCase();

    return this.itemSource.filter(option => option.toLowerCase().includes(filterValue));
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
    }
  }

  public writeValue(value: any) {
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
  public emitValue(value:any, textInput: HTMLInputElement){
    let pos = textInput.selectionStart; // record cusor position

    let unmaskValue = value;
    if(StringUtil.isNotBlank(this.patternType)){
      unmaskValue = value.replace(new RegExp(this.unmask), '');
    }
    this.value = unmaskValue;

    if(this.inputType === 'UPPER'){
      setTimeout(()=>{
        if(pos === value.length){
          pos = textInput.selectionStart;
        }
        textInput.setSelectionRange(pos, pos, 'none'); // cusor position change
      });
    }
  }

  /**
   * valeur de format
   * !==pattern이 적용되는 경우 formating 처리==!
   */
  public formatValue(value){
    let rtnValue = value;
    if(StringUtil.isNotBlank(this.patternType)){
      rtnValue = PipeUtil.textformat(value, this.patternType);
      if(this.inputType === 'UPPER'){
        rtnValue = PipeUtil.uppercase(rtnValue);
      }
    }
    return rtnValue;
  }

  /**
   * événement de flou
   * !==Component로 부터 blur되는 경우 최종 formating처리하여 화면에 표시==!
   */
  public event_blur(evt: any): void {
    if(StringUtil.isBlank(this._value)){
      this.isValid = true;
    }else if (evt.target.value !== this.formatValue(this._value)) {
      this.isValid = false;
    }else{
      this.isValid = true;
    }
    this.blured.emit(this.value);
  }

  public event_selected(event){
    event.option._selected = false;
  }

  /**
   * cliquez sur l'événement dans le bouton Effacer
   */
  public click_clear(): void {
    this.value = '';
    this.blured.emit('');
  }

}

