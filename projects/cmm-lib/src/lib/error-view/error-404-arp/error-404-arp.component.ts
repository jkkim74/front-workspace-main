import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute, Params } from '@angular/router';
import { CmmLocaleService } from '../../services/cmm-locale.service';

@Component({
  selector: 'cmm-error-404-arp',
  templateUrl: './error-404-arp.component.html',
  styleUrls: ['./error-404-arp.component.css']
})
export class Error404ArpComponent implements OnInit {
  public errorTitle = 'Page Not Found';
  public errorDetail = 'Please contact us.';

  constructor(
    private localeService: CmmLocaleService, // Translate
    private route: ActivatedRoute
  ) { }

  ngOnInit() {
    setTimeout(()=>{
      this.errorTitle = this.localeService.messageformat('msg.00564');
      this.errorDetail = this.localeService.messageformat('msg.00569');
      this.errorDetail += '\n' + this.localeService.messageformat('msg.00570');
      this.errorDetail += '\n' + this.localeService.messageformat('msg.00571');
    }, 1000);
    /*this.route.queryParams.subscribe(query => {
      console.log('======' + query.errMsg);
    });
    this.route.params.subscribe(query => {
      console.log('===404errMsg===' + query.errMsg);
    });*/
  }

}
