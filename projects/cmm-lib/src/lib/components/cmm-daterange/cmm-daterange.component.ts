import { Component, OnInit, AfterViewInit, OnDestroy, Input, Output, EventEmitter, ElementRef, ViewChild } from '@angular/core';
import { Direction } from '@angular/cdk/bidi';

import { ObjectUtil } from '../../utils/ObjectUtil';
import { ArrayUtil } from '../../utils/ArrayUtil';
import { DateUtil } from '../../utils/DateUtil';
import { StringUtil } from '../../utils/StringUtil';
import { LocaleConstants } from '../../utils/LocaleConstants';

declare let moment: any;
declare var $: any;

/**
 * Composant DateRange
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'cmm-daterange',
  templateUrl: './cmm-daterange.component.html',
  styleUrls: ['./cmm-daterange.component.css']
})
export class CmmDaterangeComponent implements OnInit, AfterViewInit, OnDestroy {

  @ViewChild('inputBox') el?: ElementRef;
  private dateFormat = LocaleConstants.dateFormat;
  @Input() public name = '';
  @Input() public readOnly = false;
  @Input() public minDate = '';
  @Input() public maxDate = '';
  @Input() public addApply = false;
  @Input() public opens = 'right';
  @Input() public isShowRange = true;
  @Output() public changed = new EventEmitter<any>();
  @Output() public daterangeChange: EventEmitter<any> = new EventEmitter();

  private inputElement = {};
  private _daterange: Array<string> = [];
  public direction: Direction = 'ltr'; // 텍스트 방향

  @Input()
  get daterange(){
    return this._daterange;
  }
  set daterange(value:any){
    if(!value) value = []; // undefined

    if(!ArrayUtil.arraysEqualWithSort(this._daterange, value)){
      this._daterange = value;
      this.changeDateRange();    
    }
  }

  constructor( ) { 
    if( LocaleConstants.locale.startsWith('ar') ) {
      this.direction = 'rtl';
    }else{
      this.direction = 'ltr';
    }
  }

  ngOnInit() {
    
  }

  ngAfterViewInit() {
    this.inputElement = this.el?.nativeElement;
    let dateOption: any = {
      autoUpdateInput: false,
      locale: DateUtil.getDateLocale(LocaleConstants.locale),
      ranges: DateUtil.getDateRange(LocaleConstants.locale),
      opens: this.opens
    };

    if(this.isShowRange === false){
      dateOption = {
        autoUpdateInput: false,
        locale: DateUtil.getDateLocale(LocaleConstants.locale),
        opens: this.opens,
        autoApply: true
      };
    }

    // minimum Date Set
    if(StringUtil.isNotBlank(this.minDate)){
      dateOption['minDate'] = moment(this.minDate, this.dateFormat);
    }
    // maximum Date Set
    if(StringUtil.isNotBlank(this.maxDate)){
      dateOption['maxDate'] = moment(this.maxDate, this.dateFormat);
    }

    $(this.inputElement).daterangepicker(
      dateOption
    );

    // apply daterange
    $(this.inputElement).on('apply.daterangepicker', (ev, picker) => {
      $(this.inputElement).val(picker.startDate.format(this.dateFormat) + ' - ' + picker.endDate.format(this.dateFormat));
      this.formatValue();
    });

    // cancle daterange
    $(this.inputElement).on('cancel.daterangepicker', (ev, picker) => {
      $(this.inputElement).val('');
      this.formatValue();
    });
  }

  ngOnDestroy(): void {
    $(this.inputElement).data('daterangepicker').remove();
  }

  public changeDateRange(){
    if(this.isBlank()){ // if empty
      $(this.inputElement).val('');
      this._daterange = ['', ''];
    }else{
      $(this.inputElement).val(this._daterange[0] + ' - ' + this._daterange[1]);
    }
    this.changed.emit(this._daterange);
    this.daterangeChange.emit(this._daterange);
  }

  public isBlank(): boolean{
    if(ArrayUtil.isEmpty(this.daterange) || StringUtil.isBlank(this.daterange[0]) || StringUtil.isBlank(this.daterange[1])){
      return true;
    }else{
      return false;
    }
  }

  /**
   * Appliquer la plage de dates
   * !==날짜범위 적용==!
   */
  public formatValue(): void {
    const val = $(this.inputElement).val();

    if (ObjectUtil.hasNoValue($(this.inputElement).data('daterangepicker'))) return;

    const dateValid = this.validateDateRange(val);
    if (!dateValid) {
      $(this.inputElement).val('');
      this.daterange = ['', ''];
      return;
    }

    let startRaw = '';
    let endRaw = '';

    if (val.includes(' - ')) {
      const parts = val.split(' - ');
      startRaw = parts[0].trim();
      endRaw = parts[1].trim();
    } else {
      const match = val.match(/(\d{4}[-/]?\d{2}[-/]?\d{2})\D*(\d{4}[-/]?\d{2}[-/]?\d{2})/);
      if (match) {
        startRaw = match[1];
        endRaw = match[2];
      }
    }

    const startDt = moment(startRaw, ['YYYYMMDD', 'YYYY-MM-DD', 'YYYY/MM/DD']).format(this.dateFormat);
    const endDt = moment(endRaw, ['YYYYMMDD', 'YYYY-MM-DD', 'YYYY/MM/DD']).format(this.dateFormat);

    $(this.inputElement).val(`${startDt} - ${endDt}`);

    if ((this.daterange[0] !== startDt) || (this.daterange[1] !== endDt)) {
      this.daterange = [startDt, endDt];
    }
  }




  /**
   * Vérification de la plage de dates
   * !==날짜범위 체크==!
   */
  public validateDateRange(value: string): boolean {
    if (StringUtil.isBlank(value)) return false;

    let dateArr: string[] = [];

    // 기본 포맷: 2025-01-01 - 2025-01-31
    if (value.includes(' - ')) {
      dateArr = value.split(' - ').map(s => s.trim());
    } else {
      // 유효한 날짜 2개가 포함된지 검사 (YYYY[-/]MM[-/]DD)
      const match = value.match(/(\d{4}[-/]?\d{2}[-/]?\d{2})\D*(\d{4}[-/]?\d{2}[-/]?\d{2})/);
      if (match) {
        dateArr = [match[1], match[2]];
      } else {
        return false;
      }
    }

    if (dateArr.length !== 2) return false;

    const startValid = moment(dateArr[0], ['YYYYMMDD', 'YYYY-MM-DD', 'YYYY/MM/DD'], true).isValid();
    const endValid = moment(dateArr[1], ['YYYYMMDD', 'YYYY-MM-DD', 'YYYY/MM/DD'], true).isValid();

    return startValid && endValid;
  }




  /**
   * cliquez sur l'événement dans le bouton Effacer
   */
  public click_clear(): void {
    this.daterange = '';
  }

  public click_showDropdowns(){
    if(!this.readOnly){
      $(this.inputElement).data('daterangepicker').toggle();
    }
  }

  public click_applyCheck(): void {
    this.readOnly = !this.readOnly;
    this.changeDateRange();
  }
}
