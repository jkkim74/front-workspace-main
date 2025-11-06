import { Directive, ElementRef, Input } from '@angular/core';
import { LocaleConstants } from '../utils/LocaleConstants';

@Directive({
  selector: '[cmmSvrUrl]'
})
export class CmmSvrUrlDirective {
  private baseDir: string = LocaleConstants.contextRoot;

  constructor(private el: ElementRef) {
  }

  @Input() set cmmSvrUrl(value:string){
      const slashIdx: number = value.indexOf('/');
      this.el.nativeElement.src = slashIdx===0 ? this.baseDir+value : this.baseDir+ '/' + value;
  }

}
