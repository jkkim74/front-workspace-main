import { Component, OnInit, AfterViewInit, OnDestroy, NgZone,
  Input, ViewChild, ElementRef, ComponentFactoryResolver, ViewContainerRef } from '@angular/core';
import { EventEmitter, Output } from '@angular/core';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';
import * as wjcCore from '@grapecity/wijmo';

import { StringUtil } from '../../utils/StringUtil';
import { FormUtil } from '../../utils/FormUtil';
import { CmmComponentLoaderDirective } from '../../directives/cmm-component-loader.directive';
import { CmmLocaleService } from '../../services/cmm-locale.service';
import { CmmPrintService } from '../../services/cmm-print.service';
import { CmmPrtmPblsVo } from '../../model/cmm-prtm-pbls-vo';
import { CmmPrintBase } from '../../components/cmm-print-base/cmm-print-base.component';
import { CmmLoadingSpinnerComponent } from '../../components/cmm-loading-spinner/cmm-loading-spinner.component';

declare var $: any;

/**
 * Composant Print popup
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'cmm-print-popup',
  templateUrl: './cmm-print-popup.component.html',
  styleUrls: ['./cmm-print-popup.component.css']
})
export class CmmPrintPopupComponent implements OnInit, AfterViewInit, OnDestroy {

  /** Popup Title */
  public title = 'Print';
  /** Popup Title - screen ID */
  public scrnId = 'sample print';
  public watermark = false;
  public printHeader = '12345'; // 미사용
  public printFooter = ''; // 미사용
  public pblsNo = ''; // publish Number
  public pblsYn = 'N'; // publish Y/N
  public rpdcId = ''; // reportId
  public dclrReffNo = '';
  public printParam: any;
  public autoClose = false;
  public publishAtPrint = false;
  /** Form Util */
  public formUtil: FormUtil;
  /** print target Component */
  @Input() public printComponent:any;
  @Output() published: EventEmitter<any> = new EventEmitter();
  /** inputParameter */
  public inputParam: any;
  /** outputParameter */
  public outputParam: any;

  public zoomLevels: wjcCore.CollectionView;

  private componentRef: any;

  @ViewChild('zoomEle') zoomEle?: ElementRef;
  @ViewChild('spinner', {read: ViewContainerRef}) spinner?: ViewContainerRef;
  @ViewChild(CmmComponentLoaderDirective) printContainer?: CmmComponentLoaderDirective;

  constructor(
    private ngZone: NgZone,
    private _componentFactoryResolver: ComponentFactoryResolver,
    public cmmPrintService: CmmPrintService,
    public bsModalRef: BsModalRef,
    public toastr?: ToastrService,
    public localeService?: CmmLocaleService,
    public modalService?: BsModalService
  ) {
    this.formUtil = new FormUtil(this.toastr, this.localeService, this.modalService);

    // zoom levels
    this.zoomLevels = new wjcCore.CollectionView([
      { header: '25%', value: 0.25 },
      { header: '50%', value: 0.5 },
      { header: '75%', value: 0.75 },
      { header: '100%', value: 1 },
      { header: '125%', value: 1.25 }
    ], {
      currentChanged: (s, e)=> {
        const view = this.zoomEle?.nativeElement;
        if (view) {
          view.style.zoom = s.currentItem.value;
        }
      }
    });
  }

  ngOnInit() {
    setTimeout(()=>{
      this.loadSpinner();
    });
  }

  ngAfterViewInit() {
    this.zoomLevels.moveCurrentToPosition(3);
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
    const componentFactory = this._componentFactoryResolver.resolveComponentFactory(this.printComponent);
    const viewContainerRef = this.printContainer?.viewContainerRef;
    viewContainerRef?.clear();

    this.componentRef = viewContainerRef?.createComponent(componentFactory);
    if(StringUtil.isBlank(this.pblsNo) || ! this.pblsNo.startsWith('COM')){
      this.pblsNo = '';
    }
    if(this.pblsYn === 'N' && StringUtil.isNotBlank(this.pblsNo)){ // publish number exist
      const searchVo: CmmPrtmPblsVo = new CmmPrtmPblsVo();
      searchVo.pblsNo = this.pblsNo;
      this.cmmPrintService.selectPrtmPbls(searchVo).subscribe((res)=>{
        const resultVo = res.resultVo as CmmPrtmPblsVo;
        const view = this.zoomEle?.nativeElement;
        view.innerHTML = resultVo.pblsCn;
      });
      (<CmmPrintBase>this.componentRef.instance).printParam = {};
      (<CmmPrintBase>this.componentRef.instance).loadYn = true;
    }else{
      (<CmmPrintBase>this.componentRef.instance).printParam = this.printParam;
    }
  }

  public click_print() {
    const doc = new wjcCore.PrintDocument({
        title: this.title
    });

    const view = this.zoomEle?.nativeElement;
    if(this.pblsYn === 'Y'){
      this.saveDoc(view, doc);
    }else{
      for (let i = 0; i < view.children.length; i++) {
        doc.append(view.children[i]);
      }
      doc.print();

      if(this.publishAtPrint){
        if(StringUtil.isNotBlank(this.pblsNo)){
          this.published.emit(this.pblsNo);
        }else{
          this.published.emit('printClose');
        }
      }
      if(this.autoClose){
        this.click_Close();
      }
    }
    // work around the "More tasks executed then were scheduled." exception
    // this.ngZone.runOutsideAngular(() => doc.print());
  }

  private saveDoc(view, doc){
    // const cmmPrtmPblsVo: CmmPrtmPblsVo = new CmmPrtmPblsVo();
    // this.cmmPrintService.selectPblsNo(cmmPrtmPblsVo).subscribe((resNo)=>{ // !==발행번호 채번==!
    //   const resultVo = resNo.resultVo as CmmPrtmPblsVo;
    //   this.pblsNo = resultVo.pblsNo;
    //   $('#pblsNo').html(this.pblsNo); // !==인쇄물 헤더에 발행번호 insert==!
    //   (<CmmPrintBase>this.componentRef.instance).published(this.pblsNo);
    //   // Server save
    //   setTimeout(()=>{
    //     cmmPrtmPblsVo.pblsNo = this.pblsNo;
    //     cmmPrtmPblsVo.rpdcId = this.rpdcId;
    //     cmmPrtmPblsVo.dclrReffNo = this.dclrReffNo;
    //     // cmmPrtmPblsVo.pblsCn = view.children[0].children[0].innerHTML.toString();
    //     cmmPrtmPblsVo.pblsCn = view.innerHTML.toString();
        
    //     this.cmmPrintService.insertPrtmPbls(cmmPrtmPblsVo).subscribe((resHtml)=>{
    //       this.pblsYn = 'N'; // !==발행된 건은 인쇄시 재발행 하지 않음==!
    //       for (let i = 0; i < view.children.length; i++) {
    //         doc.append(view.children[i]);
    //       }
    //       doc.print();
  
    //       if(this.publishAtPrint){
    //         this.published.emit(this.pblsNo);
    //       }
    //       if(this.autoClose){
    //         this.click_Close();
    //       }
    //     });
    //   }, 1000);
      
    // });

    for (let i = 0; i < view.children.length; i++) {
      doc.append(view.children[i]);
    }
    doc.print();
    this.click_Close();
    // insertVo.printData = this.cleanupTemplateString(insertVo.printData);
  }

  private cleanupTemplateString(template: string): string {
    return template
      .replace(/\s?ng\-reflect\-.+=""/g, '') // Remove `ng-reflect-` things : .replace(/\s?ng\-reflect\-.+=".*"/g, '')
      .replace(/\s?_nghost\-.+=""/g, '')     // Remove `_nghost-` things
      .replace(/\s?_ngcontent\-.+=""/g, ''); // Remove `_ngcontent-` things
      // .replace(/<tbody>/g, '<tbody><tr>');
  }

  /**
   * fermer modal
   */
  public click_Close(event?: any){
    if(StringUtil.isNotBlank(this.pblsNo)){
      this.bsModalRef.content.outputParam = this.pblsNo;
    }else{
      this.bsModalRef.content.outputParam = 'printClose';
    }
    // this.bsModalRef.content.closePopup = this.scrnId;
    this.bsModalRef.hide();
  }

  // @Grapecity > ActiveReports 고려
  // canvas이미지 변환방식: 이미지를 떠서 pdf로 변환하는 방식이라 해상도의 문제, 멀티페이지 문제 발생
  // import jsPDF from 'jspdf';
  // import html2canvas from 'html2canvas';
  /*public openPDF(htmlData: ElementRef):void {
    let DATA = document.getElementById('htmlData');
        
    html2canvas(DATA).then(canvas => {
      const pageHeight = 290;
      let fileWidth = 190;
      let fileHeight = canvas.height * fileWidth / canvas.width;
      let heightLeft = fileHeight;
      
      const FILEURI = canvas.toDataURL('image/png')
      let PDF = new jsPDF('p', 'mm', 'a4');
      let position = 5;
      PDF.addImage(FILEURI, 'PNG', 10, position, fileWidth, fileHeight);
      heightLeft -= pageHeight;

      while (heightLeft >= 0) {
        position = heightLeft - fileHeight;
        PDF.addPage();
        PDF.addImage(FILEURI, 'PNG', 10, position, fileWidth, fileHeight);
        heightLeft -= pageHeight;
      }
      
      PDF.save('angular-demo.pdf');
    });     
  }*/

}
