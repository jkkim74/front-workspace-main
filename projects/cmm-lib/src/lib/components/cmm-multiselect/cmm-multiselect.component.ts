import { Component, OnInit, AfterViewInit, ViewChild, Input, Output, EventEmitter, forwardRef, SimpleChanges, OnChanges } from '@angular/core';
import { NG_VALUE_ACCESSOR, ControlValueAccessor, SelectControlValueAccessor } from '@angular/forms';
import { StringUtil } from '../../utils/StringUtil';
import { ArrayUtil } from '../../utils/ArrayUtil';
import { ItemInf } from '../../model/item-inf';
import { CmmCodeService } from '../../services/cmm-code.service';

declare var $: any;

/**
 * 프로젝트 공통 SelectBox
 *
 * Jeong SeungJin (2017.09.15)
 */
@Component({
  selector: 'cmm-multiselect',
  templateUrl: './cmm-multiselect.component.html',
  styleUrls: ['./cmm-multiselect.component.css'],
  providers: [ {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => CmmMultiselectComponent),
    multi: true
  } ]
})
export class CmmMultiselectComponent implements OnInit, AfterViewInit, ControlValueAccessor, OnChanges {

    @Input() public name = '';
    @Input() public readOnly = false;
    @Input() public labelType = 'Label'; // Label, Code, CodeLabel
    @Input() public addItem = 'none'; // none, all, select
    
    @Input() public itemSource: Array<ItemInf> = [];
    @Input() public codeId = '';
    @Input() public removeItem = '';

    @Input() public max = 5;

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

      this.makeDataSource();
    }

    ngAfterViewInit() {
      const this_name = '#' + this.name;
      const select2 = $(this_name).select2({maximumSelectionLength: this.max}); // [select2]컴포넌트 적용
      select2.data('select2').$selection.css('height', '30px');
      select2.data('select2').$selection.css('font-size', '12px');
      select2.data('select2').$container.css('width', '100%');
      /*
      •select2-close is now select2:close
      •select2-open is now select2:open
      •select2-opening is now select2:opening
      •select2-selecting is now select2:selecting
      •select2-removed is now select2:removed
      •select2-removing is now select2:unselecting
      */
      $(this_name).on('select2:selecting', (e) => {
        this.selectionChanged($(this_name).val(), e.params.args.data.id); // {id : text}
      });
      $(this_name).on('select2:unselecting', (e) => {
        this.unSelectionChanged($(this_name).val(), e.params.args.data.id); // {id : text}
      });

      const valueArr = this._value? this._value.split(','):[]; // 배열로 입력
      $(this_name).val(valueArr).trigger('change'); // 초기값
    }

    // option 추가
    ngOnChanges(changes: SimpleChanges): void {
      this.makeDataSource();
    }

    private makeDataSource(){
      this.dataSource = [];
      // addItem option : all, select, none
      if(this.addItem === 'all'){
        this.dataSource.push( {item: '', itemNm: '', itemLabel: 'L_AL'} );
      }else if(this.addItem === 'select'){
        this.dataSource.push( {item: '', itemNm: '', itemLabel: 'L_SLCT'} );
      }
      // labelType option
      const removeArr = this.removeItem.split(',');
      this.itemSource?.forEach((item: ItemInf, idx: number) => {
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
        }
      });
    }

    get value(): any {
      return this._value;
    }

    set value(v: any) {
      if (v !== this._value) {
        this._value = v;
        this.onChange(v);
      }
    }

    public writeValue(value?: any) {
      this.value = value;
      const this_name = '#' + this.name;
      const valueArr = value? value.split(','):[]; // 배열로 입력
      $(this_name).val(valueArr).trigger('change'); // 초기값
    }

    onChange = (_) => {};
    onTouched = (_: any) => {};
    registerOnChange(fn: (_: any) => void): void { this.onChange = fn; }
    registerOnTouched(fn: () => void): void { this.onTouched = fn; }

    public emitValue(value:any){
      this._value = value;
    }

    public selectionChanged(currentArr:any, value: any){
      currentArr.push(value);
      this.value = currentArr.join();
      this.changed.emit(this.value);
    }

    public unSelectionChanged(currentArr:any, value: any){
      const valueArr = ArrayUtil.remove(currentArr, value);
      this.value = valueArr.join();
      this.changed.emit(this.value);
    }

}
