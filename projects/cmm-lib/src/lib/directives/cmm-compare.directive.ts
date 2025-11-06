import { AfterViewChecked, Directive, ElementRef } from '@angular/core';

@Directive({
  selector: '[cmmCompare]'
})
export class CmmCompareDirective implements AfterViewChecked {

  constructor(private el: ElementRef) {}

  ngAfterViewChecked(): void {
    if(this.el.nativeElement.parentElement.children.length === 4){
      const afText = this.el.nativeElement.firstChild.textContent;  
      const bfText = this.el.nativeElement.parentElement.children[1].firstChild.textContent;
      if(afText !== bfText){
        this.el.nativeElement.classList.add('bgc-yellow-linear');
      }else{
        this.el.nativeElement.classList.remove('bgc-yellow-linear');
      }
    }
  }

}
