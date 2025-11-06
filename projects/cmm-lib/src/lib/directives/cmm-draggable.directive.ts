import { OnInit, Directive, HostListener, ElementRef, Input, AfterViewInit, Inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { BsModalService } from 'ngx-bootstrap/modal';

@Directive({
  selector: '[cmmDraggable]'
})
export class CmmDraggableDirective implements OnInit, AfterViewInit {

  clientY_top: number = 0;
  clientX_left: number = 0;
  isMouseDown: boolean = false;
  elementType: string = '';
  dragElement: any;

  constructor(
    private modalService: BsModalService,
    public element: ElementRef,
    @Inject(DOCUMENT) private document: Document
  ) {}

  @Input() set cmmDraggable(value:string){
    this.elementType = value;
    if(value === 'popup'){
      this.popup_AllClose();
    }
  }

  ngOnInit() {
    
  }

  ngAfterViewInit(): void {
    if(this.elementType === 'popup'){
      const backdrop: HTMLElement|null = this.document.querySelector('bs-modal-backdrop');
      if(backdrop){
        backdrop.style.display = 'none';
      }
      const container: HTMLElement|null = this.document.querySelector('modal-container');
      container!.style.visibility = 'hidden';
      
      this.dragElement = this.document.querySelector('modal-container div.modal-content');
      this.dragElement.style.visibility = 'visible';
      this.dragElement.style.position = 'relative';
    }else{
      this.dragElement = this.element.nativeElement;
      this.dragElement.style.position = 'absolute';
    }
  }

  @HostListener('mousedown', ['$event'])
  onMouseDown(event: MouseEvent) {
    if (event.button === 2 || !this.dragElement) return; // prevents right click drag
    this.isMouseDown = true;
    this.clientY_top = event.clientY - Number(this.dragElement.style.top.replace('px', ''));
    this.clientX_left = event.clientX - Number(this.dragElement.style.left.replace('px', ''));
  }

  @HostListener('document:mouseup')
  onMouseUp(event: MouseEvent) {
    this.isMouseDown = false;
  }

  @HostListener('document:mousemove', ['$event'])
  onMouseMove(event: MouseEvent) {
    if (this.isMouseDown) {
      this.dragElement.style.top = event.clientY - this.clientY_top + 'px';
      this.dragElement.style.left = event.clientX - this.clientX_left + 'px';
    }
  }

  public popup_AllClose(){
    const loaders: Array<any> = this.modalService['loaders'];
    loaders.forEach(modal => modal.hide());
    this.modalService.removeBackdrop();
  }

}
