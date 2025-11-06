import { Component, OnInit, Input, Output, EventEmitter, forwardRef, SimpleChanges, OnChanges, AfterViewInit } from '@angular/core';
import { NG_VALUE_ACCESSOR, ControlValueAccessor } from '@angular/forms';

/**
 * SelectBox
 *
 * Jeong SeungJin (2017.09.15)
 */
@Component({
  selector: 'cmm-modal-multi',
  templateUrl: './cmm-modal-multi.component.html',
  styleUrls: ['./cmm-modal-multi.component.css'],
  providers: [ {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => CmmModalMultiComponent),
    multi: true
  } ]
})
export class CmmModalMultiComponent implements OnInit, AfterViewInit, ControlValueAccessor, OnChanges {
  @Input() public name = '';
  @Input() public readOnly = false;
  // css클래스 적용
  // text-red, text-yellow, text-aqua, text-blue, text-black, text-green, text-purple
  @Input() public valueColor = 'text-green'; 
  @Input() public labelColor = 'text-aqua';
  /** value change event */
  @Output() valueChange: EventEmitter<any> = new EventEmitter();
  /** popup click event */
  @Output() popup: EventEmitter<any> = new EventEmitter();
  private _valueNm = '';
  private _value = '';

  public valueArr = [];
  public valueNmArr: Array<string> = [];
  public displayLabels: Array<any> = [];

  constructor(
  ) {
    
  }

  ngOnInit() {
  }

  ngOnChanges(changes: SimpleChanges): void {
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
      if(v){
        this.valueArr = v.split(',');
      }else{
        this.valueArr = [];
      }
    }
  }

  @Input()
  get valueNm() {
    return this._valueNm;
  }

  set valueNm(val) {
    this._valueNm = val;
    
    if(val){
      this.valueNmArr = val.split(',');
    }else{
      this.valueNmArr = [];
    }
  }

  public writeValue(value: any) {
    this.value = value;
    this.valueChange.emit(value);
  }

  onChange = (_) => {};
  onTouched = () => {};
  registerOnChange(fn: (_: any) => void): void { this.onChange = fn; }
  registerOnTouched(fn: () => void): void { this.onTouched = fn; }

  public init(): void{
    this.value = '';
    this.valueArr = [];
    this.valueNmArr = [];
    this.displayLabels = [];
  }

  public click_popup(){
    if(!this.readOnly){
      this.popup.emit();
    }
  }

  public displayValueList(){
    this.displayLabels = [];
    for(let i=0; i<this.valueArr.length; i++){
      this.displayLabels.push({
        value: this.valueArr[i],
        valueColor: this.valueColor,
        label: this.valueNmArr[i],
        labelColor: this.labelColor
      });
    }
  }

}
