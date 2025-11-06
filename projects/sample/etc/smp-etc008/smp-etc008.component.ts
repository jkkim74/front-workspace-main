import { AfterViewInit, Component, ElementRef, OnInit } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';

import { PageHeaderVo } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { CmmSpinnerService } from 'cmm-lib';

@Component({
  selector: 'smp-etc008',
  templateUrl: './smp-etc008.component.html',
  styleUrls: ['./smp-etc008.component.css']
})
export class SmpEtc008Component extends CmmBase implements OnInit, AfterViewInit {
  
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;

  constructor(
    private toastr: ToastrService, // Simple Message
    private localeService: CmmLocaleService, // 다국어 처리
    private modalService: BsModalService, // 모달 메세지
    private spinner: CmmSpinnerService,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit(): void {
    this.pageHeader.title = 'Spinner';
    this.pageHeader.scrnId = this.scrnId;
  }
  
  ngAfterViewInit(): void {
  }

  public click_Reset(){
    
  }

  public click_Search(){
    this.spinner.start();

    let cnt = 60;
    const interval = setInterval(()=>{
      if(cnt > 0){
        cnt--;
        const progVal = Math.round((1-(cnt / 60))*100);
        this.spinner.progress({label: progVal+'%', val: progVal});
      }else{
        clearInterval(interval);
        this.spinner.stop();
      }
    }, 100);
    /*setTimeout(()=>{
      this.spinner.stop();
    }, 2000);*/
  }

}
