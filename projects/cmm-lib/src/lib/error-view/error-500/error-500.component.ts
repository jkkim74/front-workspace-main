import { Component, OnInit } from '@angular/core';

import { PageHeaderVo } from '../../model/PageHeaderVo';

@Component({
  selector: 'cmm-error-500',
  templateUrl: './error-500.component.html',
  styleUrls: ['./error-500.component.css']
})
export class Error500Component implements OnInit {

  public pageHeader: PageHeaderVo = new PageHeaderVo();
  public title = '';
  public message = '';
  public stackTraces = '';

  constructor() { }

  ngOnInit() {
    this.pageHeader.title = '500 Error Page';
    this.pageHeader.nav1 = 'Error Page';
    this.pageHeader.nav2 = '500 error';
  }

  public click_Close($event){
  }

}
