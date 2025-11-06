import { Component, OnInit, AfterViewInit, ViewChild, Input, Output, EventEmitter, forwardRef, SimpleChanges, OnChanges } from '@angular/core';
import { NG_VALUE_ACCESSOR, ControlValueAccessor, SelectControlValueAccessor } from '@angular/forms';
import { StringUtil } from '../../utils/StringUtil';
import { ItemInf } from '../../model/item-inf';
import { ObjectUtil } from '../../utils/ObjectUtil';
import { CmmLocaleService } from '../../services/cmm-locale.service';
import { CmmInjector } from '../../cmm-lib.module';

declare var $: any;

/**
 * Icon SelectBox
 *
 * Jeong SeungJin (2018.04.11)
 */
@Component({
  selector: 'cmm-icon-select',
  templateUrl: './cmm-icon-select.component.html',
  styleUrls: ['./cmm-icon-select.component.css'],
  providers: [ {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => CmmIconSelectComponent),
    multi: true
  } ]
})
export class CmmIconSelectComponent implements OnInit, AfterViewInit, ControlValueAccessor, OnChanges {

  @Input() public name = '';
  @Input() public readOnly = false;
  @Input() public labelType = 'Label'; // Label, Code, CodeLabel
  @Input() public itemSource: Array<ItemInf> = [];
  @Input() public removeItem = '';
  @Output() changed: EventEmitter<any> = new EventEmitter();

  public dataSource: Array<ItemInf> = []; // template에 적용되는 source
  private _value = '';

  constructor( ) {
    const localeService: CmmLocaleService = <CmmLocaleService>CmmInjector.get(CmmLocaleService);
    this.itemSource.push({item: 'fa-folder', itemNm: 'Folder:'+localeService.translate('B_FA_FOLDER'), itemLabel: ''});
    this.itemSource.push({item: 'fa-graduation-cap', itemNm: 'Edit:'+localeService.translate('B_FA_GRADUATION_CAP'), itemLabel: ''});
    this.itemSource.push({item: 'fa-edit', itemNm: 'Edit:'+localeService.translate('B_FA_EDIT'), itemLabel: ''});
    this.itemSource.push({item: 'fa-balance-scale', itemNm: 'Balance:'+localeService.translate('B_FA_BALANCE_SCALE'), itemLabel: ''});
    this.itemSource.push({item: 'fa-hourglass', itemNm: 'Hourglass:'+localeService.translate('B_FA_HOURGLASS'), itemLabel: ''});
    this.itemSource.push({item: 'fa-commenting-o', itemNm: 'Comment:'+localeService.translate('B_FA_COMMENTING_O'), itemLabel: ''});
    this.itemSource.push({item: 'fa-list', itemNm: 'List:'+localeService.translate('B_FA_LIST'), itemLabel: ''});
    this.itemSource.push({item: 'fa-calculator', itemNm: 'Calculator:'+localeService.translate('B_FA_CALCULATOR'), itemLabel: ''});
    this.itemSource.push({item: 'fa-exchange', itemNm: 'Exchange:'+localeService.translate('B_FA_EXCHANGE'), itemLabel: ''});
    this.itemSource.push({item: 'fa-camera', itemNm: 'Camera:'+localeService.translate('B_FA_CAMERA'), itemLabel: ''});
    this.itemSource.push({item: 'fa-search', itemNm: 'Search:'+localeService.translate('B_INQT'), itemLabel: ''});
    this.itemSource.push({item: 'fa-table', itemNm: 'Table:'+localeService.translate('B_FA_TABLE'), itemLabel: ''});
    this.itemSource.push({item: 'fa-files-o', itemNm: 'Files:'+localeService.translate('B_FA_FILES_O'), itemLabel: ''});
    this.itemSource.push({item: 'fa-bar-chart', itemNm: 'Chart:'+localeService.translate('B_FA_BAR_CHART'), itemLabel: ''});
    this.itemSource.push({item: 'fa-file-archive-o', itemNm: 'File:'+localeService.translate('B_FA_FILE_ARCHIVE_O'), itemLabel: ''});
    this.itemSource.push({item: 'fa-map-o', itemNm: 'Map:'+localeService.translate('B_FA_MAP_O'), itemLabel: ''});
    this.itemSource.push({item: 'fa-industry', itemNm: 'Industry:'+localeService.translate('B_FA_INDUSTRY'), itemLabel: ''});
    this.itemSource.push({item: 'fa-group', itemNm: 'Group:'+localeService.translate('B_FA_GROUP'), itemLabel: ''});
    this.itemSource.push({item: 'fa-plane', itemNm: 'Plane:'+localeService.translate('B_FA_PLANE'), itemLabel: ''});
    this.itemSource.push({item: 'fa-ship', itemNm: 'Ship:'+localeService.translate('B_FA_SHIP'), itemLabel: ''});
    this.itemSource.push({item: 'fa-truck', itemNm: 'Truck:'+localeService.translate('B_FA_TRUCK'), itemLabel: ''});
    this.itemSource.push({item: 'fa-train', itemNm: 'Train:'+localeService.translate('B_FA_TRAIN'), itemLabel: ''});
  }

  ngOnInit() {
    this.makeDataSource();
  }

  ngAfterViewInit() {
    const this_name = '#' + this.name;
    const iformat = (icon) => {
      const originalOption = icon.element;
      return '<i class="fa ' + $(originalOption).val() + '"></i> ' + icon.text;
    };
    const select2 = $(this_name).select2({
      width: '100%',
      templateSelection: iformat,
      templateResult: iformat,
      escapeMarkup: function(text){
        return text;
      }
    }); // [select2]컴포넌트 적용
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
      this.selectionChanged(e.params.args.data.id); // {id : text}
    });
    $(this_name).val(this._value).trigger('change'); // 초기값
  }

  // option 추가
  ngOnChanges(changes: SimpleChanges): void {
    this.makeDataSource();
  }

  private makeDataSource(){
    if(this.itemSource === undefined){
      let errMsg = 'Can\'t find codeId';
      if(ObjectUtil.hasValue(this.name)){
        errMsg = errMsg+ '(name= '+this.name+ ')';
      }
      throw new Error(errMsg);
    }

    this.dataSource = [];
    this.dataSource.push( {item: '', itemNm: '', itemLabel: 'L_SLCT'} ); // Select
    // labelType option
    const removeArr = this.removeItem.split(',');
    this.itemSource.forEach((item: ItemInf, idx: number) => {
      if(removeArr.indexOf(item.item) === -1){ // 제외항목이 아닌 경우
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

  set value(v: any) {
    if (v !== this._value) {
      this._value = v;
      this.onChange(v);
    }
  }

  public writeValue(value?: any) {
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

  public selectionChanged(value: any){
    this.value = value;
    this.changed.emit(this.value);
  }

}
