import { Directive, ElementRef, Input } from '@angular/core';
import { LocaleConstants } from '../utils/LocaleConstants';

@Directive({
  selector: '[cmmRtl]'
  // host: { 'dir': 'rtl' }
})
export class CmmRtlDirective {

  constructor(private el: ElementRef) {
    if( LocaleConstants.locale.startsWith('ar') ) {
      el.nativeElement.dir = 'rtl';
    }else{
      el.nativeElement.dir = 'ltr';
    }
  }

}
