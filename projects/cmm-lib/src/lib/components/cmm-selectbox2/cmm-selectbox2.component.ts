import { ObjectUtil } from './../../utils/ObjectUtil';
import { Component, OnInit, AfterViewInit, ViewChild, Input, Output, EventEmitter, forwardRef, SimpleChanges, OnChanges, ElementRef } from '@angular/core';
import { NG_VALUE_ACCESSOR, ControlValueAccessor, SelectControlValueAccessor } from '@angular/forms';
import { StringUtil } from '../../utils/StringUtil';
import { ItemInf } from '../../model/item-inf';
import { CmmCodeService } from '../../services/cmm-code.service';
import { ArrayUtil } from '../../utils/ArrayUtil';

declare var $: any;

/**
 * Composant SelectBox2(Code and CodeName)
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'cmm-selectbox2',
  templateUrl: './cmm-selectbox2.component.html',
  styleUrls: ['./cmm-selectbox2.component.css'],
  providers: [ {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => CmmSelectbox2Component),
    multi: true
  } ]
})
export class CmmSelectbox2Component implements OnInit, AfterViewInit, ControlValueAccessor, OnChanges {

  @ViewChild('inputBox') el?: ElementRef;
  @Input() public name = '';
  @Input() public readOnly = false;
  @Input() public searchable = false;
  @Input() public labelType = 'Code'; // Label, Code, CodeLabel
  @Input() public addItem = 'none'; // none, all, select
  @Input() public itemSource: Array<ItemInf> = [];
  @Input() public codeId = '';
  @Input() public removeItem = '';
  @Output() changed: EventEmitter<any> = new EventEmitter();

  private inputElement = {};
  public dataSource: Array<ItemInf> = [];
  public valueNm = '';
  private _value = '';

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
    this.inputElement = this.el?.nativeElement;
    let select2Config = {};
    if(!this.searchable){
      select2Config = {minimumResultsForSearch: -1}; // no-Search
    }else{
      select2Config = {width: 'resolve'};
      // select2Config = {width: 'element'};
    }
    const select2 = $(this.inputElement).select2(select2Config); // [select2]
    select2.data('select2').$selection.css('height', '30px');
    select2.data('select2').$selection.css('font-size', '12px');
    /*
    •select2-close is now select2:close
    •select2-open is now select2:open
    •select2-opening is now select2:opening
    •select2-selecting is now select2:selecting
    •select2-removed is now select2:removed
    •select2-removing is now select2:unselecting
    */
    $(this.inputElement).on('select2:selecting', (e) => {
      this.selectionChanged(e.params.args.data.id); // {id : text}
    });
    $(this.inputElement).val(this._value).trigger('change'); // initial value
  }

  ngOnChanges(changes: SimpleChanges): void { // option add
    this.valueNm = '';
    this.makeDataSource();
  }

  /**
   * build dataSource
   */
  private makeDataSource(){
    if(this.itemSource===undefined){
      let errMsg = 'Can\'t find codeId';
      if(ObjectUtil.hasValue(this.name)){
        errMsg = errMsg+ '(name= '+this.name+ ')';
      }
      // throw new Error(errMsg);
      this.itemSource = [];
    }
    this.dataSource = [];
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
      if(ObjectUtil.hasValue(item)){
        this.valueNm = item!.itemNm;
      }
      this.onChange(v);
    }
  }

  public writeValue(value: any) {
    this.value = value;
    $(this.inputElement).val(value).trigger('change'); // initial value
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
  public selectionChanged(value: any){
    this.value = value;
    this.changed.emit(this.value);
  }

}
