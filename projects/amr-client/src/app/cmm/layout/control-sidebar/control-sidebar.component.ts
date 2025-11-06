import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';

import { CmmLocaleService, CmmShareService, FormUtil, UIUtil } from 'cmm-lib';

@Component({
  selector: 'cmm-control-sidebar',
  templateUrl: './control-sidebar.component.html',
  styleUrls: ['./control-sidebar.component.css']
})
export class ControlSidebarComponent implements OnInit {
  private formUtil: FormUtil;
  public darkYn = 'N';
  public styleColor = 'RED';
  public styleArr = [
    {item: 'RED', itemNm: 'Red'},
    {item: 'BLUE', itemNm: 'Blue'},
    {item: 'MARINE', itemNm: 'Marine'}
  ];

  @ViewChild('controlSidebar') private controlSidebar: ElementRef;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmShareService: CmmShareService
  ) { 
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.cmmShareService.controlSidebarToggleSubj.subscribe((tp: string)=>{
      if(tp !== 'ready'){
        const classList = this.controlSidebar.nativeElement.classList;
        const existYn = classList.contains('control-sidebar-open');
        setTimeout(()=>{
          if(existYn){ // open시에 false, close시에 true
            this.controlSidebar.nativeElement.classList.remove('control-sidebar-open');
          }else{
            this.controlSidebar.nativeElement.classList.add('control-sidebar-open');
          }
        });
      }
    });
  }

  public event_changeDarkYn(event: string){
    if(event === 'Y'){
      UIUtil.loadStyle('wijmo-dark.css');
    }else{
      UIUtil.loadStyle('wijmo-light.css');
    }
  }

  public event_changeStyleColor(event: string){
    UIUtil.changeCssProperty(event);
  }

}
