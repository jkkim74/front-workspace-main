import { Directive, ElementRef, Input, SimpleChanges, OnInit, OnChanges } from '@angular/core';

/**
 * 이미지 zoom처리시 background처리
 *
 * Jeong SeungJin
 */
@Directive({ 
  selector: '[cmmMovebackground]' 
})
export class CmmMoveBackgroundDirective implements OnInit, OnChanges {
  public el: HTMLImageElement;
  private oldBackgroundSrc = '';
  constructor(el: ElementRef) {
    this.el = el.nativeElement;
  }

  @Input('backgroundSrc') backgroundSrc: string = '';
  @Input('xPos') xPos: number = 0;
  @Input('yPos') yPos: number = 0;

  ngOnInit(){
    this.el.style.backgroundImage = this.buildBackground(this.backgroundSrc);
    this.oldBackgroundSrc = this.backgroundSrc;
  }

  ngOnChanges(changes: SimpleChanges) {
    if(this.backgroundSrc!==this.oldBackgroundSrc){
      this.el.style.backgroundImage = this.buildBackground(this.backgroundSrc);
      this.oldBackgroundSrc = this.backgroundSrc;
    }
    if (this.xPos && this.yPos && this.backgroundSrc) {
      this.el.style.backgroundPosition = this.buildPosition(this.xPos, this.yPos);
    }
  }

  buildPosition(xPos: number, yPos: number): string {
    return xPos + 'px ' + yPos + 'px';
  }

  buildBackground(src: string): string {
    return 'url(' + src + ')';
  }

}
