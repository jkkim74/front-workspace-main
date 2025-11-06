import { Component, OnInit, AfterViewInit, OnDestroy,
  Input, ViewChild, ChangeDetectorRef, Output, EventEmitter, ViewContainerRef } from '@angular/core';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';

import { FormUtil } from '../../utils/FormUtil';
import { CmmLocaleService } from '../../services/cmm-locale.service';
import { CmmBase } from '../cmm-base/cmm-base.component';
import { CmmLoadingSpinnerComponent } from '../../components/cmm-loading-spinner/cmm-loading-spinner.component';

/**
 * Composant View popup
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'cmm-view-popup',
  templateUrl: './cmm-view-popup.component.html',
  styleUrls: ['./cmm-view-popup.component.css']
})
export class CmmViewPopupComponent implements OnInit, AfterViewInit, OnDestroy {

  /** Popup Title */
  public title = 'Component popup';
  /** Popup Title - screen ID */
  public scrnId = '';
  /** Si le composant pageHeader du composant cible est visible */
  public headerVisible = false;
  /** ReadOnly and fieldset */
  public readOnly = false;
  /** Le paramètre à transmettre au composant cible */
  public dataParam:any;
  /** Form Util */
  public formUtil: FormUtil;
  /** View Component */
  @Input() public viewComponent:any;
  /** inputParameter */
  public inputParam: any;
  /** outputParameter */
  public outputParam: any;

  public contentHeight = '500px';

  @Output() outputEvent = new EventEmitter<any>();
  @ViewChild('spinner', {read: ViewContainerRef}) spinner?: ViewContainerRef;
  @ViewChild('compLoader', {read: ViewContainerRef}) compLoader?: ViewContainerRef;

  constructor(
    public bsModalRef: BsModalRef,
    private cdr: ChangeDetectorRef,
    public toastr?: ToastrService,
    public localeService?: CmmLocaleService,
    public modalService?: BsModalService,
  ) {
    this.formUtil = new FormUtil(this.toastr, this.localeService, this.modalService);
  }

  ngOnInit() {
    setTimeout(()=>{
      this.loadSpinner();
    });
  }

  ngAfterViewInit() {
    this.contentHeight = (window.innerHeight - 150)+'px';
    this.loadComponent();
  }

  ngOnDestroy(){
    this.bsModalRef.content.closePopup = this.scrnId;
  }

  public loadSpinner() {
    const viewContainerRef = this.spinner;
    viewContainerRef?.clear();
    viewContainerRef?.createComponent(CmmLoadingSpinnerComponent);
  }

  public loadComponent() {
    this.compLoader?.clear();
    const componentRef:any = this.compLoader?.createComponent(this.viewComponent).instance;
    (<CmmBase>componentRef).headerVisible = this.headerVisible;
    (<CmmBase>componentRef).fieldReadOnly = this.readOnly;
    (<CmmBase>componentRef).dataParameter = this.dataParam;
    (<CmmBase>componentRef).outputEvent.subscribe((data)=>{
      this.outputEvent.emit(data);
      if(data==='CLOSE'){
        this.click_Close(data);
      }
    });
    if(!this.scrnId){
      this.scrnId = (<CmmBase>componentRef).scrnId;
    }
    this.cdr.detectChanges();
  }

  /**
   * fermer modal
   */
  public click_Close(event: any){
    this.bsModalRef.hide();
  }

}
