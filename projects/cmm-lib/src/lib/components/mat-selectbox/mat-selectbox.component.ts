import { Component, OnInit, AfterViewInit, ViewChild, Input, Output, EventEmitter, forwardRef, SimpleChanges, OnChanges, ElementRef } from '@angular/core';
import { NG_VALUE_ACCESSOR, ControlValueAccessor, SelectControlValueAccessor } from '@angular/forms';
import { StringUtil } from '../../utils/StringUtil';
import { ItemInf } from '../../model/item-inf';
import { CmmCodeService } from '../../services/cmm-code.service';
import { ObjectUtil } from '../../utils/ObjectUtil';
import { MatSelectChange } from '@angular/material/select';

declare var $: any;

/**
 * Composant SelectBox
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'mat-selectbox',
  templateUrl: './mat-selectbox.component.html',
  styleUrls: ['./mat-selectbox.component.css'],
  providers: [ {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => MatSelectboxComponent),
    multi: true
  } ]
})
export class MatSelectboxComponent implements OnInit, AfterViewInit, ControlValueAccessor, OnChanges {

  @Input() public name = '';
  @Input() public readOnly = false;
  @Input() public searchable = false;
  @Input() public labelType = 'Label'; // Label, Code, CodeLabel
  @Input() public addItem = 'none'; // none, all, select
  @Input() public itemSource: Array<ItemInf> = [];
  @Input() public codeId = '';
  @Input() public removeItem = '';
  @Input() public inGrid = false; // selectbox load in Grid
  @Output() changed: EventEmitter<any> = new EventEmitter();

  public dataSource: Array<ItemInf> = [];
  public noFilterSource: Array<ItemInf> = [];
  private _value = '';

  @ViewChild('inputBox') el?: ElementRef;
  @ViewChild('searchInput') searchInput?: ElementRef;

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
      this.dataSource.push( {item: '', itemNm: '', itemLabel: 'L_AL'} ); // ALL
    }else if(this.addItem === 'select'){
      this.dataSource.push( {item: '', itemNm: '', itemLabel: 'L_SLCT'} ); // Select
    }
    // labelType option
    const removeArr = this.removeItem.split(',');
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
        this.noFilterSource.push(optItem);
      }
    });
  }

  get value(): any {
    return this._value;
  }
  @Input()
  set value(v: any) {
    if (v !== this._value) {
      this._value = v;
      this.onChange(v);
    }
  }

  public writeValue(value: any) {
    this.value = value;
    const this_name = '#' + this.name;
    $(this_name).val(value).trigger('change'); // 초기값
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
  public filterDataSource(input: any) { 
    const filterValue = input.value.toLowerCase();
    this.dataSource = this.noFilterSource.filter(option => option.itemLabel?.toLowerCase().includes(filterValue));
  }

  /**
   * open: true, close: false
   */
  public openedChange(event:boolean){
    if(this.searchable){
      this.searchInput!.nativeElement.value = '';
      this.dataSource = this.noFilterSource;
    }
  }

}
