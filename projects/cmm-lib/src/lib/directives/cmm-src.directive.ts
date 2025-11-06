import { Directive, ElementRef, Input } from '@angular/core';
import { LocaleConstants } from '../utils/LocaleConstants';

@Directive({
  selector: '[cmmSrc]'
})
export class CmmSrcDirective {
  private baseDir: string = LocaleConstants.contextRoot+'/angular';

  constructor(private el: ElementRef) {
  }

  @Input() set cmmSrc(value:string){
      const slashIdx: number = value.indexOf('/');
      this.el.nativeElement.src = slashIdx===0 ? this.baseDir+value : this.baseDir+ '/' + value;
  }

}
