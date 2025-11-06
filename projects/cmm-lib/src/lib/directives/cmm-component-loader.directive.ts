import { Directive, ViewContainerRef } from '@angular/core';

@Directive({
  selector: '[cmmComponentLoader]',
  exportAs: 'cmmComponentLoader'
})
export class CmmComponentLoaderDirective {

  constructor(
    public viewContainerRef: ViewContainerRef
  ) { }

}
