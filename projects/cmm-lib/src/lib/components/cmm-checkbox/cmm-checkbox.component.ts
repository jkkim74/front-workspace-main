import { Component, OnInit, AfterViewInit, Input, Output, EventEmitter, forwardRef, SimpleChanges, OnChanges } from '@angular/core';
import { NG_VALUE_ACCESSOR, ControlValueAccessor, CheckboxControlValueAccessor } from '@angular/forms';
import { StringUtil } from '../../utils/StringUtil';
import { ItemInf } from '../../model/item-inf';
import { ArrayUtil } from '../../utils/ArrayUtil';
import { ObjectUtil } from '../../utils/ObjectUtil';
import { CmmCodeService } from '../../services/cmm-code.service';
import { ThemePalette } from '@angular/material/core';

/**
 * composant checkbox
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'cmm-checkbox',
  templateUrl: './cmm-checkbox.component.html',
  styleUrls: ['./cmm-checkbox.component.css'],
  providers: [ {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => CmmCheckboxComponent),
    multi: true
  } ]
})
export class CmmCheckboxComponent implements OnInit, AfterViewInit, ControlValueAccessor, OnChanges {

  @Input() public name = '';
  @Input() public readOnly = false;
  @Input() public labelType = 'Label'; // Label, Code, CodeLabel
  @Input() public addItem = 'none'; // none, all
  @Input() public itemSource: Array<ItemInf> = [];
  @Input() public codeId = '';
  @Input() public removeItem = '';
  @Input() public color = '';
  @Input() public checkColor: ThemePalette = 'accent'; // primary, accent, warn
  @Input() public inGrid = false; // load in Grid
  
  @Input() public colWidth = 0; // 6: 2단정렬, 4: 3단정렬, 3: 4단정렬
  @Output() changed: EventEmitter<any> = new EventEmitter();
  public dataSource: Array<ItemInf> = []; // source applied to template

  public isAll = false; // all check state
  private _value: Array<String> = [];
  private allValue: Array<String> = [];

  constructor(
    private cmmCodeService: CmmCodeService
  ) { }

  ngOnInit() {
    if(StringUtil.isNotBlank(this.codeId)){
      this.itemSource = this.cmmCodeService.codeList.get(this.codeId);
    }
    this.makeDataSource();
  }

  ngAfterViewInit() {
    
  }

  /**
   * L'événement est ajouté lorsque l'option est ajoutée
   * !==option추가시 이벤트 발생==!
   */
  ngOnChanges(changes: SimpleChanges): void {
    this.makeDataSource();
  }

  /**
   * build dataSource
   */
  private makeDataSource(){
    if(this.itemSource === undefined){
      let errMsg = 'Can\'t find codeId';
      if(ObjectUtil.hasValue(this.name)){
        errMsg = errMsg+ '(name= '+this.name+ ')';
      }
      // throw new Error(errMsg);
      this.itemSource = [];
    }

    this.dataSource = [];
    this.allValue = [];
    const removeArr = this.removeItem.split(',');
    // labelType option
    this.itemSource.forEach((item: ItemInf, idx: number) => {
      if(removeArr.indexOf(item.item) === -1){ // not an removeItem
        const optItem = Object.assign({}, item); // item copy
        if(this.labelType === 'Code'){
          optItem.itemLabel = item.item;
        }else if(this.labelType === 'CodeLabel'){
          optItem.itemLabel = item.item + ' | ' + item.itemNm;
        }else{
          optItem.itemLabel = item.itemNm;
        }
        this.dataSource.push(optItem);
        this.allValue.push(optItem.item);
      }
    });
  }

  get value(): any {
    return this._value;
  }
  @Input()
  set value(value: any) {
    if(ObjectUtil.hasNoValue(value)){
      value = [];
    }
    if ( ! ArrayUtil.arraysEqual(value, this._value)) {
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
    if(this.value.includes('ALL')){
      this.isAll = true;  
    }if(ArrayUtil.arraysEqual(value, this.allValue)){
      if(! this._value.includes('ALL')){
        this._value.push('ALL');
      }
      this.isAll = true;
    }else{
      this.isAll = false;
    }
  }

  onChange = (_) => {};
  onTouched = () => {};
  registerOnChange(fn: (_: any) => void): void { this.onChange = fn; }
  registerOnTouched(fn: () => void): void { this.onTouched = fn; }

  public checkValue(event){
    this.selectionChanged(event.checked, event.source.value);
  }

  public emitValue(value:any){
    this._value = value;
  }

  /**
   * Effectué lorsque la valeur de iCheck change
   * !==iCheck의 값이 변경되는 경우 수행==!
   */
  public selectionChanged(checked: boolean, value: any){
    let currentValue = JSON.parse(JSON.stringify(this._value)); // copy array
    if(checked){
      if(value === 'ALL'){
        currentValue = this.allValue;
      }else{
        currentValue.push(value);
      }
      
      if(ArrayUtil.arraysEqual(currentValue, this.allValue)){
        if(! this._value.includes('ALL')){
          this._value.push('ALL');
        }
        this.isAll = true;
      }
    }else{ // uncheck
      if(value === 'ALL'){
        currentValue = [];
      }else{
        this._value = this._value.filter(item => item !== 'ALL');
        currentValue = this._value.filter(item => item !== value);
      }
      this.isAll = false;
    }
    
    this.value = currentValue;
    this.changed.emit(this.value); // apply change event
  }

  public includeValue(value){
    return this._value.includes(value);
  }

}

