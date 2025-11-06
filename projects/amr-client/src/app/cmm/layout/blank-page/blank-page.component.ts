import { Component, OnInit } from '@angular/core';
import { PageHeaderVo } from 'cmm-lib';

@Component({
  selector: 'cmm-blank-page',
  templateUrl: './blank-page.component.html',
  styleUrls: ['./blank-page.component.css']
})
export class BlankPageComponent implements OnInit {

  public pageHeader: PageHeaderVo = new PageHeaderVo();

  constructor() { }

  ngOnInit() {
    this.pageHeader.title = 'Blank Page';
    this.pageHeader.nav1 = 'Error Page';
    this.pageHeader.nav2 = 'Blank';
  }

}
