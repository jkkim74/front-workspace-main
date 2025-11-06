import { NgModule, Injector, ErrorHandler, ModuleWithProviders } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HttpClientModule, HttpClientJsonpModule } from '@angular/common/http';
import { GoogleMapsModule } from '@angular/google-maps';
import { YouTubePlayerModule } from '@angular/youtube-player';
import { CookieService } from 'ngx-cookie-service';
// Angular Material
import { MatRadioModule } from '@angular/material/radio';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatSelectModule } from '@angular/material/select';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatDividerModule } from '@angular/material/divider';
import { MatProgressBarModule } from '@angular/material/progress-bar';
// UI Module
import { TranslateModule } from '@ngx-translate/core'; // translate
import { FileUploadModule } from 'ng2-file-upload';
import { ModalModule, MODAL_CONFIG_DEFAULT_OVERRIDE } from 'ngx-bootstrap/modal';
import { TabsModule } from 'ngx-bootstrap/tabs'; 
import { TooltipModule } from 'ngx-bootstrap/tooltip';
import { TimepickerModule } from 'ngx-bootstrap/timepicker';
import { PopoverModule } from 'ngx-bootstrap/popover';
import { NgxExtendedPdfViewerModule } from 'ngx-extended-pdf-viewer';
import { MentionModule } from 'angular-mentions';
import { AngularEditorModule } from '@kolkov/angular-editor';
import { RecaptchaModule } from "ng-recaptcha";
import { QRCodeModule } from 'angularx-qrcode';
import { CalendarModule, DateAdapter } from 'angular-calendar';
import { adapterFactory } from 'angular-calendar/date-adapters/date-fns';
import { ImageViewerModule } from './image-viewer/image-viewer.module';
// Wijmo
import { WjCoreModule } from '@grapecity/wijmo.angular2.core';
import { WjGridModule } from '@grapecity/wijmo.angular2.grid';
import { WjGridMultirowModule } from '@grapecity/wijmo.angular2.grid.multirow';
import { WjNavModule } from '@grapecity/wijmo.angular2.nav';
import { WjInputModule } from '@grapecity/wijmo.angular2.input';
// directive
import { CmmBlurDirective } from './directives/cmm-blur.directive';
import { CmmCollapseDirective } from './directives/cmm-collapse.directive';
import { CmmCompareDirective } from './directives/cmm-compare.directive';
import { CmmComponentLoaderDirective } from './directives/cmm-component-loader.directive';
import { CmmDraggableDirective } from './directives/cmm-draggable.directive';
import { CmmImgBase64Directive } from './directives/cmm-img-base64.directive';
import { CmmMoveBackgroundDirective } from './directives/cmm-move-background.directive';
import { CmmRtlDirective } from './directives/cmm-rtl.directive';
import { CmmSvrUrlDirective } from './directives/cmm-svr-url.directive';
import { CmmSrcDirective } from './directives/cmm-src.directive';
import { CmmValidDirective } from './directives/cmm-valid.directive';
// pipe
import { CmmDatePipe } from './pipe/cmm-date.pipe';
import { CmmLocaleNumberPipe } from './pipe/cmm-locale-number.pipe';
import { CmmNumberPipe } from './pipe/cmm-number.pipe';
import { CmmPercentPipe } from './pipe/cmm-percent.pipe';
import { CmmSafehtmlPipe } from './pipe/cmm-safehtml.pipe';
import { CmmTimestampPipe } from './pipe/cmm-timestamp.pipe';
import { CmmUnitPipe } from './pipe/cmm-unit.pipe';
import { CodePipe } from './pipe/code.pipe';
import { CodelistPipe } from './pipe/codelist.pipe';
import { MessageformatPipe } from './pipe/messageformat.pipe';
import { TextformatPipe } from './pipe/textformat.pipe';
import { TranslatePipe } from './pipe/translate.pipe';
// component
import { CmmLibComponent } from './cmm-lib.component';
import { CmmAutocompleteComponent } from './components/cmm-autocomplete/cmm-autocomplete.component';
import { CmmBase } from './components/cmm-base/cmm-base.component';
import { CmmButtonComponent } from './components/cmm-button/cmm-button.component';
import { CmmCheckboxComponent } from './components/cmm-checkbox/cmm-checkbox.component';
import { CmmCheckynComponent } from './components/cmm-checkyn/cmm-checkyn.component';
import { CmmDateSelectComponent } from './components/cmm-date-select/cmm-date-select.component';
import { CmmDateinputComponent } from './components/cmm-dateinput/cmm-dateinput.component';
import { CmmDaterangeComponent } from './components/cmm-daterange/cmm-daterange.component';
import { CmmDatetimeComponent } from './components/cmm-datetime/cmm-datetime.component';
import { CmmDividerComponent } from './components/cmm-divider/cmm-divider.component';
import { CmmDragMessageComponent } from './components/cmm-drag-message/cmm-drag-message.component';
import { CmmExcelExportComponent } from './components/cmm-excel-export/cmm-excel-export.component';
import { CmmExcelImportComponent } from './components/cmm-excel-import/cmm-excel-import.component';
import { CmmFileBaseComponent } from './components/cmm-file-base/cmm-file-base';
import { CmmFileMultiUploadComponent } from './components/cmm-file-multiupload/cmm-file-multiupload.component';
import { CmmFileSingleUploadComponent } from './components/cmm-file-singleupload/cmm-file-singleupload.component';
import { CmmHtmlEditorComponent } from './components/cmm-html-editor/cmm-html-editor.component';
import { CmmIconSelectComponent } from './components/cmm-icon-select/cmm-icon-select.component';
import { CmmImagePopupComponent } from './components/cmm-image-popup/cmm-image-popup.component';
import { CmmLabelComponent } from './components/cmm-label/cmm-label.component';
import { CmmLoadingSpinnerComponent } from './components/cmm-loading-spinner/cmm-loading-spinner.component';
import { CmmModalMessageComponent } from './components/cmm-modal-message/cmm-modal-message.component';
import { CmmModalMultiComponent } from './components/cmm-modal-multi/cmm-modal-multi.component';
import { CmmModalSelectComponent } from './components/cmm-modal-select/cmm-modal-select.component';
import { CmmMultiselectComponent } from './components/cmm-multiselect/cmm-multiselect.component';
import { CmmNumberinputComponent } from './components/cmm-numberinput/cmm-numberinput.component';
import { CmmPagingComponent } from './components/cmm-paging/cmm-paging.component';
import { CmmPagingComponent2 } from './components/cmm-paging2/cmm-paging2.component';
import { CmmPdfBase } from './components/cmm-pdf-base/cmm-pdf-base.component';
import { CmmPdfPopupComponent } from './components/cmm-pdf-popup/cmm-pdf-popup.component';
import { CmmHelpPopupComponent } from './components/cmm-help-popup/cmm-help-popup.component';
import { CmmPrintBase } from './components/cmm-print-base/cmm-print-base.component';
import { CmmPrintBtnComponent } from './components/cmm-print-btn/cmm-print-btn.component';
import { CmmPrintPdfPopupComponent } from './components/cmm-print-pdf-popup/cmm-print-pdf-popup.component';
import { CmmPrintPopupComponent } from './components/cmm-print-popup/cmm-print-popup.component';
import { CmmQuarteryearComponent } from './components/cmm-quarteryear/cmm-quarteryear.component';
import { CmmRadioboxComponent } from './components/cmm-radiobox/cmm-radiobox.component';
import { CmmRecaptchaComponent } from './components/cmm-recaptcha/cmm-recaptcha.component';
import { CmmSchdlMonthComponent } from './components/cmm-schdl-month/cmm-schdl-month.component';
import { CmmSelectboxComponent } from './components/cmm-selectbox/cmm-selectbox.component';
import { CmmSelectbox2Component } from './components/cmm-selectbox2/cmm-selectbox2.component';
import { CmmTextareaComponent } from './components/cmm-textarea/cmm-textarea.component';
import { CmmTextinputComponent } from './components/cmm-textinput/cmm-textinput.component';
import { CmmTimeinputComponent } from './components/cmm-timeinput/cmm-timeinput.component';
import { CmmViewPopupComponent } from './components/cmm-view-popup/cmm-view-popup.component';
import { CmmYearinputComponent } from './components/cmm-yearinput/cmm-yearinput.component';
import { CmmYoutubePopupComponent } from './components/cmm-youtube-popup/cmm-youtube-popup.component';

import { MatSelectboxComponent } from './components/mat-selectbox/mat-selectbox.component';
import { MatSelectbox2Component } from './components/mat-selectbox2/mat-selectbox2.component';
import { MatDateSelectComponent } from './components/mat-date-select/mat-date-select.component';

import { CmmErrorPopupComponent } from './error-view/cmm-error-popup/cmm-error-popup.component';
import { Error401Component } from './error-view/error-401/error-401.component';
import { Error404Component } from './error-view/error-404/error-404.component';
import { Error404ArpComponent } from './error-view/error-404-arp/error-404-arp.component';
import { Error500Component } from './error-view/error-500/error-500.component';

import { WijmoCmmBasePopup } from './wijmo/wijmo-cmm-base-popup/wijmo-cmm-base-popup';
import { CmmWjFlexGridComponent } from './wijmo/cmm-wj-flex-grid/cmm-wj-flex-grid.component';
import { CmmWjMultiRowComponent } from './wijmo/cmm-wj-multi-row/cmm-wj-multi-row.component';

import { RECAPTCHA_SETTINGS, RecaptchaSettings } from "ng-recaptcha";
import { RECAPTCHA_LANGUAGE } from "ng-recaptcha";
import { LocaleConstants } from './utils/LocaleConstants';
import { CmmPagingComponent3 } from './components/cmm-paging3/cmm-paging3.component';
import { CmmFileSingleUploadArpComponent } from './components/cmm-file-singleupload-arp/cmm-file-singleupload-arp.component';
import { CmmFileMultiUploadArpComponent } from './components/cmm-file-multiupload-arp/cmm-file-multiupload-arp.component';
import { CmmFileBaseComponentArp } from './components/cmm-file-base-arp/cmm-file-base-arp';
import { CmmButtonServiceComponent } from './components/cmm-button-service/cmm-button-service.component';
import { CmmWjFlexGridServiceComponent } from './wijmo/cmm-wj-flex-grid-service/cmm-wj-flex-grid-service.component';
import { CmmModalMessageServiceComponent } from './components/cmm-modal-message-service/cmm-modal-message-service.component';

export let CmmInjector: Injector;

// import $ from 'jquery';
// import * as moment from 'moment';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule,
    HttpClientModule,
    HttpClientJsonpModule,
    GoogleMapsModule,
    YouTubePlayerModule,
    // Angular Material
    MatRadioModule,
    MatCheckboxModule,
    MatSelectModule,
    MatAutocompleteModule,
    MatDividerModule,
    MatProgressBarModule,
    // UI Module
    TranslateModule,
    FileUploadModule,
    ModalModule.forRoot(),
    TabsModule.forRoot(),
    TooltipModule.forRoot(),
    TimepickerModule.forRoot(),
    PopoverModule.forRoot(),
    NgxExtendedPdfViewerModule,
    MentionModule,
    ImageViewerModule.forRoot(),
    AngularEditorModule,
    RecaptchaModule,
    QRCodeModule,
    CalendarModule.forRoot({
      provide: DateAdapter,
      useFactory: adapterFactory,
    }),
    /* Wijmo Module */
    WjCoreModule,
    WjGridModule,
    WjGridMultirowModule,
    WjNavModule,
    WjInputModule
  ],
  declarations: [
    CmmLibComponent,
    // directive
    CmmBlurDirective,
    CmmCollapseDirective,
    CmmCompareDirective,
    CmmComponentLoaderDirective,
    CmmDraggableDirective,
    CmmImgBase64Directive,
    CmmMoveBackgroundDirective,
    CmmRtlDirective,
    CmmSvrUrlDirective,
    CmmSrcDirective,
    CmmValidDirective,
    // pipe
    CmmDatePipe,
    CmmPercentPipe,
    CmmLocaleNumberPipe,
    CmmNumberPipe,
    CmmSafehtmlPipe,
    CmmTimestampPipe,
    CmmUnitPipe,
    CodePipe,
    CodelistPipe,
    MessageformatPipe,
    TextformatPipe,
    TranslatePipe,
    // component
    CmmAutocompleteComponent,
    CmmBase,
    CmmButtonComponent,
    CmmButtonServiceComponent,
    CmmCheckboxComponent,
    CmmCheckynComponent,
    CmmDateSelectComponent,
    CmmDateinputComponent,
    CmmDaterangeComponent,
    CmmDatetimeComponent,
    CmmDividerComponent,
    CmmDragMessageComponent,
    CmmExcelExportComponent,
    CmmExcelImportComponent,
    CmmFileBaseComponent,
    CmmFileBaseComponentArp,
    CmmFileMultiUploadComponent,
    CmmFileMultiUploadArpComponent,
    CmmFileSingleUploadComponent,
    CmmFileSingleUploadArpComponent,
    CmmHtmlEditorComponent,
    CmmIconSelectComponent,
    CmmImagePopupComponent,
    CmmLabelComponent,
    CmmLoadingSpinnerComponent,
    CmmModalMessageComponent,
    CmmModalMessageServiceComponent,
    CmmModalMultiComponent,
    CmmModalSelectComponent,
    CmmMultiselectComponent,
    CmmNumberinputComponent,
    CmmPagingComponent,
    CmmPagingComponent2,
    CmmPagingComponent3,
    CmmPdfBase,
    CmmPdfPopupComponent,
    CmmHelpPopupComponent,
    CmmPrintBase,
    CmmPrintBtnComponent,
    CmmPrintPdfPopupComponent,
    CmmPrintPopupComponent,
    CmmQuarteryearComponent,
    CmmRadioboxComponent,
    CmmRecaptchaComponent,
    CmmSchdlMonthComponent,
    CmmSelectboxComponent,
    CmmSelectbox2Component,
    CmmTextareaComponent,
    CmmTextinputComponent,
    CmmTimeinputComponent,
    CmmViewPopupComponent,
    CmmYearinputComponent,
    CmmYoutubePopupComponent,

    MatSelectboxComponent,
    MatSelectbox2Component,
    MatDateSelectComponent,

    CmmErrorPopupComponent,
    Error401Component,
    Error404Component,
    Error500Component,
    Error404ArpComponent,
    // wijmo
    CmmWjFlexGridComponent,
    CmmWjFlexGridServiceComponent,
    CmmWjMultiRowComponent,
    WijmoCmmBasePopup
  ],
  exports: [
    CmmLibComponent,
    // directive
    CmmBlurDirective,
    CmmCollapseDirective,
    CmmCompareDirective,
    CmmComponentLoaderDirective,
    CmmDraggableDirective,
    CmmImgBase64Directive,
    CmmMoveBackgroundDirective,
    CmmRtlDirective,
    CmmSvrUrlDirective,
    CmmSrcDirective,
    CmmValidDirective,
    // pipe
    CmmDatePipe,
    CmmPercentPipe,
    CmmLocaleNumberPipe,
    CmmNumberPipe,
    CmmSafehtmlPipe,
    CmmTimestampPipe,
    CmmUnitPipe,
    CodePipe,
    CodelistPipe,
    MessageformatPipe,
    TextformatPipe,
    TranslatePipe,
    // component
    CmmAutocompleteComponent,
    CmmBase,
    CmmButtonComponent,
    CmmButtonServiceComponent,
    CmmFileBaseComponent,
    CmmFileBaseComponentArp,
    CmmFileMultiUploadComponent,
    CmmFileMultiUploadArpComponent,
    CmmFileSingleUploadComponent,
    CmmFileSingleUploadArpComponent,
    
    CmmCheckboxComponent,
    CmmCheckynComponent,
    CmmDateSelectComponent,
    CmmDateinputComponent,
    CmmDaterangeComponent,
    CmmDatetimeComponent,
    CmmDividerComponent,
    CmmDragMessageComponent,
    CmmExcelExportComponent,
    CmmExcelImportComponent,
    CmmHtmlEditorComponent,
    CmmIconSelectComponent,
    CmmLabelComponent,
    CmmLoadingSpinnerComponent,
    CmmModalMessageComponent,
    CmmModalMessageServiceComponent,
    CmmModalMultiComponent,
    CmmModalSelectComponent,
    CmmMultiselectComponent,
    CmmNumberinputComponent,
    CmmPagingComponent,
    CmmPagingComponent2,
    CmmPagingComponent3,
    CmmPdfBase,
    CmmPdfPopupComponent,
    CmmHelpPopupComponent,
    CmmPrintBase,
    CmmPrintBtnComponent,
    CmmQuarteryearComponent,
    CmmRadioboxComponent,
    CmmRecaptchaComponent,
    CmmSchdlMonthComponent,
    CmmSelectboxComponent,
    CmmSelectbox2Component,
    CmmTextareaComponent,
    CmmTextinputComponent,
    CmmTimeinputComponent,
    CmmViewPopupComponent,
    CmmYearinputComponent,

    MatSelectboxComponent,
    MatSelectbox2Component,
    MatDateSelectComponent,

    CmmErrorPopupComponent,
    Error401Component,
    Error404Component,
    Error500Component,
    // wijmo
    CmmWjFlexGridComponent,
    CmmWjFlexGridServiceComponent,
    CmmWjMultiRowComponent,
    WijmoCmmBasePopup,
    
    /* Angular Base Module */
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule,
    HttpClientModule,
    /* Wijmo Module */
    WjCoreModule,
    WjGridModule,
    WjGridMultirowModule,
    WjNavModule,
    WjInputModule,
    /* ngx-bootstrap */
    ModalModule,
    TabsModule,
    TooltipModule,
    TimepickerModule,
    PopoverModule,
    /* Etc */
    TranslateModule,
    ImageViewerModule,
    NgxExtendedPdfViewerModule,
    QRCodeModule
  ],
  providers: [
    CookieService,
    // { provide: MODAL_CONFIG_DEFAULT_OVERRIDE, useValue: {ignoreBackdropClick: true} }, // 팝업 닫기
    {
      provide: RECAPTCHA_SETTINGS,
      useValue: { siteKey: LocaleConstants.GOOGLE_RECAPTCHA_SITE_KEY } as RecaptchaSettings,
    },
    {
      provide: RECAPTCHA_LANGUAGE,
      useValue: LocaleConstants.getLanguage() // 자체화면에서 언어가 변경되지 않는 문제 확인
    }
  ]
})
export class CmmLibModule { 
  constructor(
    private injector: Injector
  ) {
    CmmInjector = this.injector;
  }
}
