import { Component, OnInit, Injectable, AfterViewInit, ElementRef } from '@angular/core';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';

import { PageHeaderVo } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { ItemVo } from 'projects/sample/model/item-vo';

@Injectable()
export class SmpForm012ResolveService {
  constructor(
    private cmmCodeService: CmmCodeService
  ) { }

  public codeSet = 'COM_0040, CLR_0012, CLR_0014';

  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return Promise.all([
      this.cmmCodeService.setComCodeList(this.codeSet)
    ]);
  }
}

@Component({
  selector: 'smp-form012',
  templateUrl: './smp-form012.component.html',
  styleUrls: ['./smp-form012.component.css']
})
export class SmpForm012Component extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;

  public com0040: Array<ItemVo> = [];

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmCodeService: CmmCodeService,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.pageHeader.title = 'PIPE';
    this.pageHeader.scrnId = this.scrnId;
    this.pageHeader.pageGuide = [
      
    ];
    this.com0040 = this.cmmCodeService.codeList.get('COM_0040');
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_Reset();
    }); 
  }

  public click_Reset(){

  }

  public translatePipe() {
    const orgLabel = 'B_IMP_MNFS_TRFM';
    const tranLabel = this.localeService.translate(orgLabel);
    this.formUtil.toastrMessage('info', orgLabel + ' : ' + tranLabel, 'translate');
  }

  public messageformatPipe(){
    let msgId = 'msg.00045';
    let tranMsg = this.localeService.messageformat(msgId);
    this.formUtil.toastrMessage('info', msgId + ' : ' + tranMsg, 'messageformat');

    msgId = 'msg.00040';
    tranMsg = this.localeService.messageformat(msgId, ['국가코드']);
    this.formUtil.toastrMessage('warning', msgId + ' : ' + tranMsg, 'messageformat');
  }

}
