import { Component, OnInit, Input, ViewChild, ChangeDetectorRef, EventEmitter, Output, ElementRef, ViewContainerRef, AfterViewInit } from '@angular/core';
import { CmmBase } from 'cmm-lib';

@Component({
  selector: 'com-emrg-mtr-popup',
  templateUrl: './com-emrg-mtr-popup.component.html',
  styleUrls: ['./com-emrg-mtr-popup.component.css']
})
export class ComEmrgMtrPopupComponent extends CmmBase implements OnInit, AfterViewInit {
  public visible = false;
  public positionXY: any;
  public componentRef: any;

  @Input() public mtrId:any;
  @Input() public viewComponent:any;
  @Input() public dataParam:any;
  @Input() public posX= 10;
  @Input() public posY= 50;
  @Output() outputEvt: EventEmitter<any> = new EventEmitter<any>();
  @ViewChild('compLoader', {read: ViewContainerRef}) compLoader?: ViewContainerRef;
  public compRef: any;

  constructor(
    private cdr: ChangeDetectorRef,
    public elRef: ElementRef
  ) {
    super(elRef);
   }

  ngOnInit() {
    this.positionXY = {left: this.posX+'px', top: this.posY+'px'}; // 위치 초기화
    this.visible = true;
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.loadComponent();
    });
  }

  public loadComponent() {
    this.compLoader?.clear();
    this.compRef = this.compLoader?.createComponent(this.viewComponent).instance;
    (<CmmBase>this.compRef).dataParameter = this.dataParam;
    (<CmmBase>this.compRef).outputEvent.subscribe((data)=>{
      if(data.indexOf('CLOSE_')>-1){
        this.click_Close(data);
      }else if(data==='CLOSE'){
        this.click_Close();
      }
    });
    this.cdr.detectChanges();
  }

  public click_Close(mtrId?: any){
    if(mtrId){
      this.visible = false;
      this.outputEvt.emit(mtrId);
    }else{
      this.visible = false;
    }
  }
}
