import { Component, OnInit, AfterViewInit, ViewChild, Input, Output, EventEmitter, forwardRef, SimpleChanges, OnChanges, ElementRef } from '@angular/core';
import { NG_VALUE_ACCESSOR, ControlValueAccessor, SelectControlValueAccessor } from '@angular/forms';
import { MatSelectChange } from '@angular/material/select';
import { ObjectUtil } from './../../utils/ObjectUtil';
import { ArrayUtil } from '../../utils/ArrayUtil';
import { StringUtil } from '../../utils/StringUtil';
import { ItemInf } from '../../model/item-inf';
import { CmmCodeService } from '../../services/cmm-code.service';

/**
 * Composant SelectBox2(Code and CodeName)
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'mat-selectbox2',
  templateUrl: './mat-selectbox2.component.html',
  styleUrls: ['./mat-selectbox2.component.css'],
  providers: [ {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => MatSelectbox2Component),
    multi: true
  } ]
})
export class MatSelectbox2Component implements OnInit, AfterViewInit, ControlValueAccessor, OnChanges {
  
  @Input() public name = '';
  @Input() public readOnly = false;
  @Input() public labelType = 'Code'; // Label, Code, CodeLabel
  @Input() public addItem = 'none'; // none, all, select
  @Input() public itemSource: Array<ItemInf> = [];
  @Input() public codeId = '';
  @Input() public removeItem = '';
  @Output() changed: EventEmitter<any> = new EventEmitter();

  public dataSource: Array<ItemInf> = [];
  public noFilterSource: Array<ItemInf> = [];
  public valueNm = '';
  private _value = '';

  @ViewChild('inputBox') el?: ElementRef;
  
  constructor(
    private cmmCodeService: CmmCodeService
  ) { }

  ngOnInit() {
    if(StringUtil.isNotBlank(this.codeId)){
      this.itemSource = this.cmmCodeService.codeList.get(this.codeId);
      if(this.itemSource===undefined){
        let errMsg = 'Can\'t find codeId';
        if(ObjectUtil.hasValue(this.name)){
          errMsg = errMsg+ '(name= '+this.name+ ')';
        }
        // throw new Error(errMsg);
        this.itemSource = [];
      }
    }

    this.makeDataSource();
  }

  ngAfterViewInit() {
    
  }

  ngOnChanges(changes: SimpleChanges): void { // option add
    this.valueNm = '';
    this.makeDataSource();
  }

  /**
   * build dataSource
   */
  private makeDataSource(){
    if(this.itemSource === undefined){
      this.itemSource = [];
    }
    this.dataSource = [];
    this.noFilterSource = [];
    // required option : all, select, none
    if(this.addItem === 'all'){
      this.dataSource.push( {item: '', itemNm: '', itemLabel: 'L_AL'} );
    }else if(this.addItem === 'select'){
      this.dataSource.push( {item: '', itemNm: '', itemLabel: 'L_SLCT'} );
    }
    // labelType option
    const removeArr = this.removeItem.split(',');
    this.itemSource.forEach((item: ItemInf, idx: number) => {
      if(removeArr.indexOf(item.item) === -1){
        const optItem = Object.assign({}, item); // item copy
        if(this.labelType === 'Code'){
          optItem.itemLabel = item.item;
        }else if(this.labelType === 'CodeLabel'){
          optItem.itemLabel = item.item + ' | ' + item.itemNm;
        }else{
          optItem.itemLabel = item.itemNm;
        }
        this.dataSource.push(optItem);
        this.noFilterSource.push(optItem);
      }
    });
  }

  get value(): any {
    return this._value;
  }

  set value(v: any) {
    if (v !== this._value) {
      this._value = v;
      const item = ArrayUtil.findBy(this.dataSource, 'item', v);
      if(item){
        this.valueNm = item.itemNm;
      }
      this.onChange(v);
    }
  }

  public writeValue(value: any) {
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
  public selectionChanged(event: MatSelectChange){
    this.value = event.value;
    this.changed.emit(this.value);
  }

  /**
   * searchInput keyup event
   */
   public filterDataSource(value: string) { 
    const filterValue = value.toLowerCase();
    this.dataSource = this.noFilterSource.filter(option => option.itemLabel?.toLowerCase().includes(filterValue));
  }

}
