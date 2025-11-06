import { Component, OnInit, AfterViewInit } from '@angular/core';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { BsModalService } from 'ngx-bootstrap/modal';
import { CmmLocaleService } from '../../services/cmm-locale.service';

@Component({
  selector: 'cmm-error-popup',
  templateUrl: './cmm-error-popup.component.html',
  styleUrls: ['./cmm-error-popup.component.css']
})
export class CmmErrorPopupComponent implements OnInit, AfterViewInit {
  /** 메세지 제목 */
  public title: string = 'error';
  /** 메세지 내용 */
  public message: string = '';
  public stackTraces: string = '';
  public confirmYn = false;
  public list: any[] = [];
  public allClose = false;

  constructor(
    private bsModalRef: BsModalRef,
    private modalService: BsModalService,
    private cmmLocaleService: CmmLocaleService
  ) { }

  ngOnInit() {
    this.message = this.cmmLocaleService.messageformat(this.message);
  }

  ngAfterViewInit() {
    if(this.modalService.getModalsCount() > 1){
      this.allClose = true;
      if(this.modalService.getModalsCount() > 4){
        setTimeout(()=>{
          this.bsModalRef.hide();
        });
      }
    }
  }

  /**
   * 모달창을 닫는다.
   */
  public click_Close(event: MouseEvent){
    this.bsModalRef.hide();
  }

  public click_AllClose(event: MouseEvent){
    /*const loaders: Array<any> = this.modalService['loaders'];
    loaders.forEach(modal => modal.hide());
    this.modalService.removeBackdrop();*/
    this.modalService.hide();
  }

}
