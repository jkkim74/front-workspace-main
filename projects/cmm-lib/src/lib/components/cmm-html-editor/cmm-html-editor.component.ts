import { Component, OnInit, Input, Output, EventEmitter, forwardRef, Injector, AfterViewInit, ViewContainerRef, SimpleChanges } from '@angular/core';
import { NG_VALUE_ACCESSOR, ControlValueAccessor, AbstractControl, NgControl } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { CmmLocaleService } from '../../services/cmm-locale.service';
import { StringUtil } from '../../utils/StringUtil';
import { FormUtil } from '../../utils/FormUtil';
import { AngularEditorConfig } from '@kolkov/angular-editor';

/**
 * 프로젝트 공통 html editor
 *
 * Jeong SeungJin (2021.11.20)
 */
@Component({
  selector: 'cmm-html-editor',
  templateUrl: './cmm-html-editor.component.html',
  styleUrls: ['./cmm-html-editor.component.css'],
  providers: [ {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => CmmHtmlEditorComponent),
    multi: true
  } ]
})
export class CmmHtmlEditorComponent implements OnInit, AfterViewInit, ControlValueAccessor {

  @Input() public name = '';
  @Input() public readOnly = false;
  @Input() public enableToolbar = true;
  @Input() public height = 200;
  @Input() public placeholder = '';
  @Input() public maxByte = 1024*1024*10; // 10Mbyte
  @Output() blured: EventEmitter<any> = new EventEmitter();

  private _value = '';
  public isValid = true; // 유효성 검증

  private control?: AbstractControl | null;
  private formUtil: FormUtil;
  private isNgControl;
  public tooltip = '';

  public editorConfig: AngularEditorConfig = {};
  public toolbarHiddenButtons = [
    [
      // 'undo',
      // 'redo',
      // 'bold',
      // 'italic',
      // 'underline',
      // 'strikeThrough',
      // 'subscript',
      // 'superscript',
      // 'justifyLeft',
      // 'justifyCenter',
      // 'justifyRight',
      // 'justifyFull',
      // 'indent',
      // 'outdent',
      // 'insertUnorderedList',
      // 'insertOrderedList',
      // 'heading',
      // 'fontName'
    ],
    [
      // 'fontSize',
      // 'textColor',
      // 'backgroundColor',
      'customClasses',
      // 'link',
      // 'unlink',
      // 'insertImage',
      'insertVideo',
      // 'insertHorizontalRule',
      // 'removeFormat',
      // 'toggleEditorMode'
    ]
  ]

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private injector: Injector,
    private vr: ViewContainerRef
   ) {
    this.formUtil = new FormUtil(toastr, localeService);
   }

  ngOnInit() {
    this.editorConfig = {
      editable: !this.readOnly,
      enableToolbar: this.enableToolbar,
      spellcheck: false,
      height: this.height + 'px',
      minHeight: '0',
      maxHeight: 'auto',
      width: 'auto',
      minWidth: '0',
      translate: 'yes',
      showToolbar: true,
      // placeholder: 'Enter text here... (최대 5000자)',
      defaultParagraphSeparator: '',
      defaultFontName: '',
      defaultFontSize: '',
      fonts: [
        {class: 'arial', name: 'Arial'},
        {class: 'times-new-roman', name: 'Times New Roman'},
        {class: 'calibri', name: 'Calibri'},
        {class: 'comic-sans-ms', name: 'Comic Sans MS'}
      ],
      /*customClasses: [
        {
          name: 'quote',
          class: 'quote',
        },
        {
          name: 'redText',
          class: 'redText'
        },
        {
          name: 'titleText',
          class: 'titleText',
          tag: 'h1',
        },
      ],*/
      // uploadUrl: 'v1/image',
      // upload: (file: File) => { ... }
      uploadWithCredentials: false,
      sanitize: false,
      toolbarPosition: 'top',
      toolbarHiddenButtons: this.toolbarHiddenButtons
    };
  }

  ngAfterViewInit() {
    this.isNgControl = this.injector.get(NgControl, null);
    if(this.isNgControl){
      this.formUtil = new FormUtil(this.toastr, this.localeService);
      this.control = this.injector.get(NgControl).control;
    }
  }

  ngOnChanges(changes: SimpleChanges) {
    if(changes.hasOwnProperty('readOnly')){
      this.editorConfig.editable = !this.readOnly;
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
    }else if (StringUtil.getByteLength(this.value) > this.maxByte) {
      this.isValid = false;
      const msg = this.localeService.messageformat('msg.00671', [this.maxByte]);
      this.formUtil.toastrMessage('warning', msg, 'T_WARN');
    }else{
      this.isValid = true;
    }
    this.blured.emit(this.value);
  }

}
