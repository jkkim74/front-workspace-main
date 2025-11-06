import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({ selector: '[cmmBlur]' })
export class CmmBlurDirective {
  constructor(private el: ElementRef) {}

  @HostListener('click', ['$event']) onMouseClick(event: MouseEvent) {
    this.el.nativeElement.blur();
  }
}
