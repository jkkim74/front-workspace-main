import { Component, OnInit } from '@angular/core';
import { CmmBase, PageHeaderVo } from 'cmm-lib';

@Component({
  selector: 'privacy',
  templateUrl: './privacy.component.html',
  styleUrls: ['./privacy.component.css']
})
export class PrivacyComponent extends CmmBase {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  
  ngOnInit(): void {
    this.pageHeader.title = "개인정보 처리방침";
    this.pageHeader.topMenuNm = "메인";
    this.pageHeader.nav2 = "개인정보 처리방침";
    this.pageHeader.scrnId = this.scrnId;
  }

}
