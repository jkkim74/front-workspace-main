import { Component, OnInit } from '@angular/core';
import { CmmLocaleService } from '../../services/cmm-locale.service';

@Component({
  selector: 'cmm-error-401',
  templateUrl: './error-401.component.html',
  styleUrls: ['./error-401.component.css']
})
export class Error401Component implements OnInit {
  // public errorTitle = 'Cannot Access this Page';
  // public errorDetail = 'Please contact us.';
  public errorTitle = '이 페이지에 접근 권한이 없습니다.';
  public errorDetail = '만약 웹 페이지의 문제로 이 문제가 발생되었다고 생각되면, 관리자에게 문의하십시오.';

  constructor(
    private localeService: CmmLocaleService
  ) { }

  ngOnInit() {
    setTimeout(()=>{
      this.errorTitle = this.localeService.messageformat('msg.00357');
      this.errorDetail = this.localeService.messageformat('msg.00571');
    }, 1000);
  }

}
