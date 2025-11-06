import { Directive, ElementRef, OnInit } from '@angular/core';

@Directive({
  selector: '[cmmCollapse]'
})
export class CmmCollapseDirective implements OnInit{

  constructor(private el: ElementRef) {}

  ngOnInit(): void {
    let insertHtml =  '<div class="box-tools pull-right">';
    insertHtml +=       '<button type="button" class="btn btn-box-tool" data-widget="collapse"><i class="fa fa-minus"></i></button>';
    insertHtml +=     '</div>'
    // beforebegin, afterbegin, beforeend, afterend
    this.el.nativeElement.insertAdjacentHTML('beforeend', insertHtml);
  }

}
