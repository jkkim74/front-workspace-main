import { Component, OnInit, Input, Output, EventEmitter, forwardRef, Injector, AfterViewInit, ViewContainerRef } from '@angular/core';
import { NG_VALUE_ACCESSOR, ControlValueAccessor, AbstractControl, NgControl } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { CmmLocaleService } from '../../services/cmm-locale.service';
import { StringUtil } from '../../utils/StringUtil';
import { FormUtil } from '../../utils/FormUtil';

/**
 * 프로젝트 공통 TextArea
 *
 * Jeong SeungJin (2018.01.24)
 */
@Component({
  selector: 'cmm-textarea',
  templateUrl: './cmm-textarea.component.html',
  styleUrls: ['./cmm-textarea.component.css'],
  providers: [ {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => CmmTextareaComponent),
    multi: true
  } ]
})
export class CmmTextareaComponent implements OnInit, AfterViewInit, ControlValueAccessor {

  @Input() public name = '';
  @Input() public readOnly = false;
  @Input() public readArea = false; // border 여부
  @Input() public rows = 2;
  @Input() public maxLength = 4000;
  @Input() public maxByte = 4000;
  @Input() public placeholder = '';
  @Input() public mentionItems: Array<any> = []; // '@'단축키로 호출되는 예약어 설정
  @Input() public mentionType = 'string'; // string, object
  @Input() public tabEnable = false;
  @Input() public spellcheck = true;
  @Output() blured: EventEmitter<any> = new EventEmitter();

  private _value = '';
  public isValid = true; // 유효성 검증

  private control?: AbstractControl|null;
  private formUtil: FormUtil;
  private isNgControl;
  public tooltip = '';
  public mentionSelect: (item: any) => (string) = (item: any) => item['label'];

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private injector: Injector,
    private vr: ViewContainerRef
   ) {
    this.formUtil = new FormUtil(toastr, localeService);
   }

  ngOnInit() {
    if(this.mentionType === 'object'){
      this.mentionSelect = (item: any) => item['value'];
    }
  }

  ngAfterViewInit() {
    this.isNgControl = this.injector.get(NgControl, null);
    if(this.isNgControl){
      this.formUtil = new FormUtil(this.toastr, this.localeService);
      this.control = this.injector.get(NgControl).control;
    }
  }

  get value(): any {
    return this._value;
  }

  set value(v: any) {
    if (v !== this._value) {
      this._value = v;
      this.onChange(v);
      if(this.isNgControl && this.control && this.control.validator && this.control.validator.length>0){
        this.tooltip = this.formUtil.validTooltip(this.control);
      }
    }
  }

  public writeValue(value?: any) {
    this.value = value;
  }

  onChange = (_) => {};
  onTouched = () => {};
  registerOnChange(fn: (_: any) => void): void { this.onChange = fn; }
  registerOnTouched(fn: () => void): void { this.onTouched = fn; }

  public emitValue(value:any){
    this.value = value;
  }

  public event_blur(evt: any): void {
    if(StringUtil.isBlank(this._value)){
      this.isValid = true;
    }else if (StringUtil.getByteLength(evt.target.value) > this.maxByte) {
      this.isValid = false;
      const msg = this.localeService.messageformat('msg.00671', [this.maxByte]);
      this.formUtil.toastrMessage('warning', msg, 'T_WARN');
    }else{
      this.isValid = true;
    }
    this.blured.emit(this.value);
  }

  public event_keyDown(evt: KeyboardEvent): void {
    if(evt.key === 'Tab'){
      evt.preventDefault();
      const textArea: HTMLTextAreaElement = evt.target as HTMLTextAreaElement;
      const start = textArea.selectionStart;
      const end = textArea.selectionEnd;
      this.value = this.value.substring(0, start) + "\t" + this.value.substring(end);
      setTimeout(()=>{
        textArea.setSelectionRange(start+1, end+1, 'none');
      });
    }
  }

}
