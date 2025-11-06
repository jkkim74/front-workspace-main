import { Component, OnInit, AfterViewInit, ViewChild, Input, Output, EventEmitter, forwardRef, SimpleChanges, OnChanges } from '@angular/core';
import { NG_VALUE_ACCESSOR, ControlValueAccessor, RadioControlValueAccessor } from '@angular/forms';
import { StringUtil } from '../../utils/StringUtil';
import { ItemInf } from '../../model/item-inf';
import { CmmCodeService } from '../../services/cmm-code.service';
import { ObjectUtil } from '../../utils/ObjectUtil';
import { ThemePalette } from '@angular/material/core';

/**
 * 프로젝트 공통 RadioBox
 *
 * Jeong SeungJin (2017.11.15)
 */
@Component({
  selector: 'cmm-radiobox',
  templateUrl: './cmm-radiobox.component.html',
  styleUrls: ['./cmm-radiobox.component.css'],
  providers: [ {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => CmmRadioboxComponent),
    multi: true
  } ]
})
export class CmmRadioboxComponent implements OnInit, AfterViewInit, ControlValueAccessor, OnChanges {

  @Input() public name = '';
  @Input() public readOnly = false;
  @Input() public labelType = 'Label'; // Label, Code, CodeLabel
  @Input() public addItem = 'none'; // none, all
  
  @Input() public itemSource: Array<ItemInf> = [];
  @Input() public codeId = '';
  @Input() public removeItem = '';

  @Input() public color = '';
  @Input() public checkColor: ThemePalette = 'accent'; // primary, accent, warn
  @Input() public inGrid = false; // selectbox load in Grid
  @Input() public colWidth = 0; // 6: 2단정렬, 4: 3단정렬, 3: 4단정렬
  public marginTop = '2px';
  @Output() changed: EventEmitter<any> = new EventEmitter();
  public dataSource: Array<ItemInf> = []; // template에 적용되는 source

  private _value = '';
  

  constructor(
    private cmmCodeService: CmmCodeService // 코드 서비스
  ) { }

  ngOnInit() {
    if(StringUtil.isNotBlank(this.codeId)){
      this.itemSource = this.cmmCodeService.codeList.get(this.codeId);
    }
    if(this.inGrid){
      this.marginTop = '-5px'; // padding: 1px
    }

    this.makeDataSource();
  }

  ngAfterViewInit() {
    
  }

  // option 추가
  ngOnChanges(changes: SimpleChanges): void {
    this.makeDataSource();
  }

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
    if(this.addItem === 'all'){
      this.dataSource.push( {item: '', itemNm: '', itemLabel: 'L_AL'} ); // ALL
    }
    // labelType option
    const removeArr = this.removeItem.split(',');
    this.itemSource.forEach((item: ItemInf, idx: number) => {
      if(removeArr.indexOf(item.item) === -1){
        const optItem = Object.assign({}, item); // item 복제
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
  @Input()
  set value(v: any) {
    if (v !== this._value) {
      this._value = v;
      this.onChange(v);
    }
  }

  public writeValue(value: any) {
    this.value = value;
  }

  onChange = (_) => {};
  onTouched = () => {};
  registerOnChange(fn: (_: any) => void): void { this.onChange = fn; }
  registerOnTouched(fn: () => void): void { this.onTouched = fn; }

  public checkValue(event){
    this.selectionChanged(event.value);
  }

  public emitValue(value:any){
    this._value = value;
  }

  public selectionChanged(value: any){
    this.value = value;
    this.changed.emit(this.value); // change event 적용
  }

}

