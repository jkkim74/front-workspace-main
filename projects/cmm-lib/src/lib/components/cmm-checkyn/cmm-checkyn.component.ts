import { Component, OnInit, AfterViewInit, ViewChild, Input, Output, EventEmitter, forwardRef, SimpleChanges, OnChanges, ElementRef } from '@angular/core';
import { NG_VALUE_ACCESSOR, ControlValueAccessor, CheckboxControlValueAccessor } from '@angular/forms';
import { ArrayUtil } from '../../utils/ArrayUtil';
import { ThemePalette } from '@angular/material/core';

/**
 * composant checkbox(Y/N)
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'cmm-checkyn',
  templateUrl: './cmm-checkyn.component.html',
  styleUrls: ['./cmm-checkyn.component.css'],
  providers: [ {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => CmmCheckynComponent),
    multi: true
  } ]
})
export class CmmCheckynComponent implements OnInit, AfterViewInit, ControlValueAccessor, OnChanges {
  @Input() public name = '';
  @Input() public readOnly = false;
  @Input() public checkLabel = '';
  @Input() public color = ''; // label Color
  @Input() public checkColor: ThemePalette = 'accent';
  
  @Output() changed: EventEmitter<any> = new EventEmitter();
  public checked = false;

  private _value = 'N';

  constructor() { }

  ngOnInit() {
    
  }

  ngAfterViewInit() {
    
  }

  ngOnChanges(changes: SimpleChanges): void {
    
  }

  get value(): any {
    return this._value;
  }
  @Input()
  set value(value: any) {
    if (value !== this._value) {
      this._value = value;
      this.onChange(value);
    }
  }

  /**
   * Se produit lors de la réception de la valeur de l'écran
   * !==화면으로부터 value를 입력받을때 발생==!
   */
  public writeValue(value?: any) {
    this.value = value;

    // setting iCheck value
    if(ArrayUtil.isNotEmpty(value)){
      if(value === 'Y'){
        this.checked = true;
      }else{
        this.checked = false;
      }
      this.selectionChanged(this.checked);
    }
  }

  onChange = (_) => {};
  onTouched = () => {};
  registerOnChange(fn: (_: any) => void): void { this.onChange = fn; }
  registerOnTouched(fn: () => void): void { this.onTouched = fn; }

  public checkValue(event){
    this.selectionChanged(event.checked);
  }

  public emitValue(value:any){
    this._value = value;
  }

  /**
   * Effectué lorsque la valeur de iCheck change
   * !==iCheck의 값이 변경되는 경우 수행==!
   */
  public selectionChanged(checked: boolean){
    let currentValue = this._value;
    if(checked){
      currentValue = 'Y';
    }else{ // uncheck
      currentValue = 'N';
    }
    this.value = currentValue;
    this.changed.emit(this.value);
  }

}

