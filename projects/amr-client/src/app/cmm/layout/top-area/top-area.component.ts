import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CmmShareService } from 'cmm-lib';
import { LocaleConstants } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';

@Component({
  selector: 'cmm-top-area',
  templateUrl: './top-area.component.html',
  styleUrls: ['./top-area.component.css']
})
export class TopAreaComponent implements OnInit {
  public minTitle = 'CUP';
  public systemTitle = 'PORTAL';
  private formUtil: FormUtil;
  public direction = 'ltr'; // 텍스트 방향
  public dmscCntyNm = '';

  constructor(
    private router: Router,
    private cmmCodeService: CmmCodeService,
    private cmmShareService: CmmShareService
  ) {
    this.formUtil = new FormUtil();
    if( LocaleConstants.locale.startsWith('ar')) {
      this.direction = 'rtl';
    }else{
      this.direction = 'ltr';
    }
  }

  ngOnInit() {
    this.dmscCntyNm = this.cmmCodeService.getParam('DMSC_CNTY_NM');
  }

  public click_home(){
    this.router.navigate(['/main']);
  }

  public event_resize(){
    this.cmmShareService.sidebarToggleSubj.next(undefined);
    setTimeout(()=>{
      this.formUtil.changeWinSize();
    }, 500);
  }

}
