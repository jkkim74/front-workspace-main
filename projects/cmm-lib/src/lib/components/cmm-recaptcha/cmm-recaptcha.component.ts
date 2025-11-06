import { Component, OnInit, Output, EventEmitter, ViewChild } from '@angular/core';

@Component({
  selector: 'cmm-recaptcha',
  templateUrl: './cmm-recaptcha.component.html',
  styleUrls: ['./cmm-recaptcha.component.css']
})
export class CmmRecaptchaComponent implements OnInit {

  @Output() resolved: EventEmitter<any> = new EventEmitter();
  @Output() error: EventEmitter<any> = new EventEmitter();

  private response: any = null;
  private result: boolean = false;

  @ViewChild('reCaptcha') reCaptcha:any;

  constructor() { }

  ngOnInit(): void {
    
  }

  public event_resolved(event: string){
    this.response = event;
    if(event && event.length > 0){
      this.result = true;
    }else{
      this.result = false;
    }
    this.resolved.emit(this.result);
  }

  public event_errored(event){
    this.error.emit(event);
  }

  public reset(){
    this.reCaptcha.reset();
  }

  public getResponse(): boolean {
    return this.result;
  }

}
