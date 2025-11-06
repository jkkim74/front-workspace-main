import { Component, OnInit, AfterViewInit, OnDestroy, Input, Output, EventEmitter, forwardRef, SimpleChanges, OnChanges, ElementRef, ViewChild } from '@angular/core';
import { NgModel, NG_VALUE_ACCESSOR, ControlValueAccessor } from '@angular/forms';
import { Direction } from '@angular/cdk/bidi';

import { DateUtil } from '../../utils/DateUtil';
import { StringUtil } from '../../utils/StringUtil';
import { LocaleConstants } from '../../utils/LocaleConstants';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';
import { FormUtil } from '../../utils/FormUtil';
import { CmmLocaleService } from '../../services/cmm-locale.service';

declare let moment: any;
declare var $: any;

const CMM_DATE_INPUT_VALUE_ACCESSOR = {
  provide: NG_VALUE_ACCESSOR,
  useExisting: forwardRef(() => CmmDateinputComponent),
  multi: true
};

/**
 * Composant DateInput
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'cmm-dateinput',
  templateUrl: './cmm-dateinput.component.html',
  styleUrls: ['./cmm-dateinput.component.css'],
  providers: [CMM_DATE_INPUT_VALUE_ACCESSOR]
})
export class CmmDateinputComponent implements OnInit, AfterViewInit, OnDestroy, ControlValueAccessor, OnChanges {
  @ViewChild('inputBox') el?: ElementRef;
  @Input() public name = '';
  @Input() public readOnly = false;
  @Input() public minDate = '';
  @Input() public maxDate = '';
  @Input() public inGrid = false;
  @Input() public opens = 'right';
  @Output() changed: EventEmitter<any> = new EventEmitter();

  private dateFormat = LocaleConstants.dateFormat;
  public placeholder = 'JJ/MM/AAAA';
  private _value = '';
  private inputElement = {};
  public inputHeight = '26px';
  public direction: Direction = 'ltr'; // 텍스트 방향
  private formUtil: FormUtil;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
  ) {
    this.formUtil = new FormUtil(toastr, localeService, modalService);
    if (LocaleConstants.locale.startsWith('ar')) {
      this.direction = 'rtl';
    } else {
      this.direction = 'ltr';
    }
  }

  ngOnInit() {
    if (this.inGrid) {
      this.inputHeight = '24px'; // padding: 1px
    }
  }

  ngAfterViewInit() {
    this.inputElement = this.el?.nativeElement;
    this.makeDataSource();
  }

  ngOnDestroy(): void {
    $(this.inputElement).data('daterangepicker').remove();
  }

  ngOnChanges(changes: SimpleChanges): void { // option add
    console.log("ngOnChanges")
    if (changes.hasOwnProperty('minDate') || changes.hasOwnProperty('maxDate')) {
      this.makeDataSource();
    }
    console.log(LocaleConstants.locale);
    if (LocaleConstants.locale === 'fr-FR') {
      this.placeholder = 'JJ/MM/AAAA';
    } else if (LocaleConstants.locale === 'en-US' || LocaleConstants.locale === 'ko-KR') {
      console.log(LocaleConstants.dateFormat);
      this.placeholder = LocaleConstants.dateFormat;
    } else {
      this.placeholder = LocaleConstants.dateFormat;
    }
  }

  public makeDataSource() {
    console.log("makeDataSource")
    const this_dateFormat = this.dateFormat;
    let startDt = moment().format(this.dateFormat);
    if (StringUtil.isNotBlank(this._value)) {
      startDt = this._value;
    }
    const dateOption = {
      locale: DateUtil.getDateLocale(LocaleConstants.locale),
      singleDatePicker: true,
      autoUpdateInput: false,
      autoApply: true, // 날짜 클릭시 바로 적용
      startDate: moment(startDt, this.dateFormat),
      opens: this.opens
    };

    // minimum Date Set
    if (StringUtil.isNotBlank(this.minDate)) {
      dateOption['minDate'] = moment(this.minDate, this.dateFormat);
    }
    // maximum Date Set
    if (StringUtil.isNotBlank(this.maxDate)) {
      dateOption['maxDate'] = moment(this.maxDate, this.dateFormat);
    }

    $(this.inputElement).daterangepicker( // initialize
      dateOption,
      (start, end, label) => {
        this.value = start.format(this.dateFormat);
      }
    );

    $(this.inputElement).on('hide.daterangepicker', (ev, picker) => {
      $(this.inputElement).val(this._value);
    });

    $(this.inputElement).on('apply.daterangepicker', (ev, picker) => {
      $(this.inputElement).val(picker.startDate.format(this_dateFormat));
      this.value = $(this.inputElement).val();
    }); // apply dateinput

    $(this.inputElement).on('cancel.daterangepicker', (ev, picker) => {
      $(this.inputElement).val('');
    }); // cancle dateinput

    $(this.inputElement).val(this._value); // initial value
  }

  /**
   * Appliqué lors de la modification directe de la valeur INPUT du calendrier
   * !==달력 INPUT값 직접변경시 적용==!
   */
  public dateChange() {
    console.log("dateChange")
    let inputValue = ($(this.inputElement) as any).val()?.trim();

    if (!inputValue) {
      this.value = '';
      return;
    }

    // 숫자만 남기기
    inputValue = inputValue.replace(/[^0-9]/g, '');

    // 8자리 이상이면 앞의 8자리만 자르기
    if (inputValue.length >= 8) {
      inputValue = inputValue.substring(0, 8);
    } else {
      console.log("8자리 이하")
      this.formUtil.toastrMessage("warning", "YYYYMMDD 형식(8자리)으로 입력해 주세요.\n8자리로 입력하지 않을 경우 날짜가 정상적으로 등록되지 않을 수 있습니다.", "T_WARN");
      // 8자리가 안 되면 처리하지 않음
      this.value = '';
      ($(this.inputElement) as any).val('');
      return;
    }

    // yyyy-MM-dd 형태로 변환
    const formatted = `${inputValue.substring(0, 4)}-${inputValue.substring(4, 6)}-${inputValue.substring(6, 8)}`;

    // moment 유효성 체크
    if (moment(formatted, this.dateFormat, true).isValid()) {
      this.value = formatted;
      ($(this.inputElement) as any).val(formatted);
    } else {
      this.value = '';
      ($(this.inputElement) as any).val('');
    }

    const daterangepicker = ($(this.inputElement) as any).data('daterangepicker');
    if (daterangepicker) {
      daterangepicker.hide();
    }
  }

  get value(): any {
    return this._value;
  }

  set value(v: any) {
    console.log("Setvalue")
    if (v !== this._value) {
      this._value = v;
      this.onChange(v);
      this.changed.emit(this.value);
    }
  }

  public writeValue(value: any) {
    console.log("writeValue")
    if (this._value !== value) {
      this.value = value;
      setTimeout(() => {
        let openDate = value;
        if (!DateUtil.isValid(value)) {
          openDate = DateUtil.getToday();
        }
        try {
          $(this.inputElement).data('daterangepicker').setStartDate(openDate);
          $(this.inputElement).data('daterangepicker').setEndDate(openDate);
        } catch (error) {
          console.log(error);
        }
      }, 1);
    }
    $(this.inputElement).val(value); // initial value
  }

  onChange = (_) => { console.log("onChange") };
  onTouched = () => { console.log("onTouched") };
  registerOnChange(fn: (_: any) => void): void { this.onChange = fn; console.log("registerOnChange") }
  registerOnTouched(fn: () => void): void { this.onTouched = fn; console.log("registerOnTouched") }

  public emitValue(value: any) {
    console.log("emitValue")
    this._value = value;
  }

  /**
   * cliquez sur l'événement dans le bouton Effacer
   */
  public click_clear(): void {
    console.log("click_clear")
    this.writeValue('');
  }

  public click_showDropdowns() {
    console.log("click_showDropdowns")
    if (!this.readOnly) {
      $(this.inputElement).data('daterangepicker').toggle();
    }
  }

}