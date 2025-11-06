import { Component, OnInit, AfterViewInit, ViewChild, Input, Output, EventEmitter, forwardRef, SimpleChanges, OnChanges, ElementRef, Renderer2 } from '@angular/core';
import { NG_VALUE_ACCESSOR, ControlValueAccessor } from '@angular/forms';
import { StringUtil } from '../../utils/StringUtil';
import { ItemInf } from '../../model/item-inf';
import { CmmCodeService } from '../../services/cmm-code.service';
import { ObjectUtil } from '../../utils/ObjectUtil';

declare var $: any;

@Component({
  selector: 'cmm-selectbox',
  templateUrl: './cmm-selectbox.component.html',
  styleUrls: ['./cmm-selectbox.component.css'],
  providers: [{
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => CmmSelectboxComponent),
    multi: true
  }]
})
export class CmmSelectboxComponent implements OnInit, AfterViewInit, ControlValueAccessor, OnChanges {

  @ViewChild('inputBox') el?: ElementRef;
  @Input() public name = '';
  @Input() public readOnly = false;
  @Input() public searchable = false;
  @Input() public labelType = 'Label';
  @Input() public addItem = 'none';
  @Input() public itemSource: Array<ItemInf> = [];
  @Input() public codeId = '';
  @Input() public removeItem = '';
  @Input() public filterItem = '';
  @Input() public inGrid = false;
  @Input() public dropdownItemCount: number = 6;  // 👈 추가된 입력값
  @Output() changed: EventEmitter<any> = new EventEmitter();

  private inputElement: any;
  public dataSource: Array<ItemInf> = [];
  private _value = '';

  constructor(
    private cmmCodeService: CmmCodeService,
    private renderer: Renderer2
  ) {}

  ngOnInit() {
    if (StringUtil.isNotBlank(this.codeId)) {
      this.itemSource = this.cmmCodeService.codeList.get(this.codeId) || [];
    }
    this.makeDataSource();
  }

  ngAfterViewInit() {
    this.inputElement = this.el?.nativeElement;
    
    // 드롭다운 높이 계산 (1개의 옵션 높이는 약 40px)
    const dropdownMaxHeight = this.dropdownItemCount * 40 + 'px';

    let select2Config: any = {
      width: '100%',
      dropdownCssClass: 'custom-select2-dropdown'
    };

    if (this.inGrid || !this.searchable) {
      select2Config.minimumResultsForSearch = -1;
    }

    const select2 = $(this.inputElement).select2(select2Config);

    if (this.inGrid) {
      select2.data('select2').$selection.css({ height: '23px', fontSize: '12px' });
      select2.data('select2').$container.css('height', '23px');
    } else {
      select2.data('select2').$selection.css({ height: '30px', fontSize: '12px' });
    }

    // 동적 스타일 추가
    const styleTag = document.createElement('style');
    styleTag.innerHTML = `
      .custom-select2-dropdown .select2-results {
        max-height: ${dropdownMaxHeight} !important;
        overflow-y: auto !important;
      }
    `;
    // this.renderer.appendChild(document.head, styleTag);

    $(this.inputElement).on('select2:selecting', (e) => {
      this.selectionChanged(e.params.args.data.id);
    });

    $(this.inputElement).val(this._value).trigger('change'); // 초기 값 설정
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.makeDataSource();
    setTimeout(() => {
      $(this.inputElement).val(this._value).trigger('change');
    });
  }

  private makeDataSource() {
    if (!this.itemSource) {
      this.itemSource = [];
    }

    this.dataSource = [];
    
    if (this.addItem === 'all') {
      this.dataSource.push({ item: '', itemNm: '', itemLabel: 'L_AL' });
    } else if (this.addItem === 'select') {
      this.dataSource.push({ item: '', itemNm: '', itemLabel: 'L_SLCT' });
    }

    if (this.filterItem) {
      this.itemSource = this.itemSource.filter(item => StringUtil.splitEqual(this.filterItem, item.item));
    }

    const removeArr = this.removeItem.split(',');
    this.itemSource.forEach((item: ItemInf) => {
      if (!removeArr.includes(item.item)) {
        const optItem = { ...item };
        optItem.itemLabel = this.labelType === 'Code' ? item.item 
          : this.labelType === 'CodeLabel' ? `${item.item} | ${item.itemNm}`
          : item.itemNm;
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
    $(`#${this.name}`).val(value).trigger('change');
  }

  onChange = (_) => {};
  onTouched = (_: any) => {};
  registerOnChange(fn: (_: any) => void): void { this.onChange = fn; }
  registerOnTouched(fn: () => void): void { this.onTouched = fn; }

  public emitValue(value: any) {
    this._value = value;
  }

  public selectionChanged(value: any) {
    this.value = value;
    this.changed.emit(this.value);
  }
}
