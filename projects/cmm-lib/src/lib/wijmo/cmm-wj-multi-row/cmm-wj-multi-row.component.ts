import { Component, OnInit, OnDestroy, AfterViewInit, forwardRef, ContentChild, TemplateRef, EventEmitter, Input } from '@angular/core';
// import { ElementRef, Injector, Inject, SkipSelf, Optional, ChangeDetectorRef } from "@angular/core";
import { WjFlexGrid, wjFlexGridMeta } from '@grapecity/wijmo.angular2.grid';
import { WjMultiRow, wjMultiRowMeta } from '@grapecity/wijmo.angular2.grid.multirow';
import { EventArgs } from '@grapecity/wijmo';
import { CmmShareService } from '../../services/cmm-share.service';

import * as wjGrid from '@grapecity/wijmo.grid';
// import * as wjCore from '@grapecity/wijmo';
import * as wjcCore from '@grapecity/wijmo';
import * as wjcMultiRow from '@grapecity/wijmo.grid.multirow';

// import * as $ from 'jquery';
import { CmmInjector } from '../../cmm-lib.module';
import { CmmSpinnerService } from '../../services/cmm-spinner.service';

declare var $: any;

@Component({
  selector: 'cmm-wj-multi-row',
  // templateUrl: './cmm-wj-multi-row.component.html',

  template: `&lt;wj-multi-row&gt;&lt;/wj-multi-row&gt;`,
  // tslint:disable-next-line:use-input-property-decorator
  // inputs: [...wjMultiRowMeta.inputs ],
  // tslint:disable-next-line:use-output-property-decorator
  // outputs: [...wjMultiRowMeta.outputs],
  providers: [
    { provide: 'WjComponent', useExisting: forwardRef(() => CmmWjMultiRowComponent) },
    ...wjMultiRowMeta.providers
  ],
  styleUrls: ['./cmm-wj-multi-row.component.css']
})
export class CmmWjMultiRowComponent extends WjMultiRow implements OnInit, OnDestroy, AfterViewInit {
  // @Input() public isReadOnly = true;
  @Input() public override headersVisibility = wjGrid.HeadersVisibility.Column;
  @Input() public override allowSorting = wjGrid.AllowSorting.None;
  @Input() public override selectionMode = wjGrid.SelectionMode.Row;
  @Input() public override autoSizeMode = wjGrid.AutoSizeMode.Both;
  
  @Input() public displayRowCnts = 10;
  @Input() public flexRowCnts = false;
  @Input() public maxRowCnts = 100;
  @Input() public displayRowDefaultSize = 26;
  @Input() public displayRowDefaultHeaderSize = 26;
  @Input() public wordwrap = false;

  public isSetAutoSized = false;
  public isSetAutoSized2 = false;
  public isSetScroll = false;
  public needAutoSize = false;
  public oneRowCnts = 2; // row count for Item
  @Input() public displayRowCnt: EventEmitter<number> = new EventEmitter<number>();
  @ContentChild(TemplateRef) template;

  /*constructor(
    @Inject(ElementRef) public elRef: ElementRef<any>, 
    @Inject(Injector) public injector: Injector, 
    @Inject('WjComponent') @SkipSelf() @Optional() public parentCmp: any, 
    @Inject(ChangeDetectorRef) public cdRef: ChangeDetectorRef
  ) {
    super(elRef, injector, parentCmp, cdRef);
  }*/
  override created() {
    // Make component initializations in the created() method, 
    // instead of of declaring a constructor
    super.created();
  }

  override ngOnInit(): void {
    super.ngOnInit();
    const cmmShareService = <CmmShareService>CmmInjector.get(CmmShareService);
    cmmShareService.sidebarToggleSubj.subscribe(()=>{
      this.invalidate();
    });
  }

  override ngAfterViewInit(): void{
    super.ngAfterViewInit();
    const spinnerService = <CmmSpinnerService>CmmInjector.get(CmmSpinnerService);
    
    this.columnHeaders.rows.defaultSize = this.displayRowDefaultSize;
    this.displayRowCnt.subscribe(e=> {
      this.displayRowCnts = e;
      this.isSetAutoSized = false;
      let currHeight = this.getHeaderSize(this.hostElement) + this.displayRowCnts * this.oneRowCnts * this.displayRowDefaultSize + 2;
      currHeight += this.getScrollHeight(this.hostElement);
      if(this.hostElement!==null){
        this.hostElement.style.height = currHeight + 'px';
      }
    });
    
    this.initialized.subscribe(e=>{
      spinnerService.start();
      this.oneRowCnts = this.columnHeaders.rows.length -1; // row count for Item
      this.columnHeaders.rows.defaultSize = this.displayRowDefaultSize;
      const row = this.columnHeaders.rows[0];
      row.wordWrap = true;
      this.doAutoResizeRow();
      if(this.columnHeaders.rows[0].height !== this.displayRowDefaultSize){
        for(let i = 0; i<this.columnHeaders.rows.length; i++){
          this.columnHeaders.rows[i].height = this.displayRowDefaultSize;
        }
      }
      let currHeight = this.getHeaderSize(this.hostElement) + this.displayRowCnts * this.oneRowCnts * this.displayRowDefaultSize + 2;
      currHeight += this.getScrollHeight(this.hostElement);
      if(this.hostElement!==null){
        this.hostElement.style.height = currHeight + 'px';
      }
    });
    
    this.updatedView.addHandler((sender: any, args: EventArgs)=>{
      if(this.needAutoSize===true){
        return;
      }
      if($(this.hostElement).find('[wj-part="ch"]').find('.wj-row').children().length > 0){
        this.doAutoResizeRow();
        this.needAutoSize = true;
        for(let i = 0; i<this.columnHeaders.rows.length; i++){
          if(this.columnHeaders.rows[i].height! < this.displayRowDefaultSize){
            this.columnHeaders.rows[i].height = this.displayRowDefaultSize;
          }
        }
        let currHeight = this.getHeaderSize(this.hostElement) + this.displayRowCnts * this.oneRowCnts * this.displayRowDefaultSize + 2;
        currHeight += this.getScrollHeight(this.hostElement);
        if(this.hostElement!==null){
          this.hostElement.style.height = currHeight + 'px';
        }
      }
    });

    this.updatedLayout.addHandler((sender: any, args: EventArgs)=>{
      if(sender.isSetAutoSized===true){
         return;
      }
      /*if($(sender.hostElement).parents('modal-container').length > 0){
        if($($(sender.hostElement).parents('modal-container').get(0)).prop('class')==='modal fade'){
          return;
        }
      }*/

      if($(sender.hostElement).find('[wj-part="ch"]').find('.wj-row').children().length > 0){
        sender.isSetAutoSized = true;
        sender.needAutoSize = true;
        sender.doAutoResizeRow();
        if(sender.columnHeaders.rows[0].height===undefined){
          sender.columnHeaders.rows[0].height = sender.displayRowDefaultSize;
        }
        for(let i = 0; i<sender.columnHeaders.rows.length; i++){
          if(sender.columnHeaders.rows[i].height < sender.displayRowDefaultSize){
            sender.columnHeaders.rows[i].height = sender.displayRowDefaultSize;
          }
        }
        
        // 위즈모에서 autoResize 마지막 시점을 이벤트로 제공하지 않아서 어쩔수 없이 timeout 처리...
        setTimeout(()=>{
          let currHeight = sender.getHeaderSize(sender.hostElement) + sender.displayRowCnts * sender.oneRowCnts * sender.displayRowDefaultSize + 2;
          currHeight += sender.getScrollHeight(sender.hostElement);
          if(sender.hostElement!==null){
            sender.hostElement.style.height = currHeight + 'px';
          }
          if(sender.collectionView && sender.collectionView.refresh){
            sender.collectionView.refresh();
          }
          spinnerService.stop(); // 컴포넌트가 초기화되기 전에 destroy되지 않도록 함
        }, 500);
      }
    });


    this.loadedRows.addHandler((sender: any, args: EventArgs)=>{
      this.flexRowCheck(sender);
      /*if($(this.hostElement).find('[wj-part="ch"]').find('.wj-row').children().length > 0 && this.isSetAutoSized2 === false){
        this.isSetAutoSized2 = true;
        this.doAutoResizeRow();
        for(let i = 0; i<this.columnHeaders.rows.length; i++){
          if(this.columnHeaders.rows[i].height < this.displayRowDefaultSize){
            this.columnHeaders.rows[i].height = this.displayRowDefaultSize;
          }
        }
      }*/
    });


    this.itemsSourceChanged.addHandler((sender: wjGrid.FlexGrid, args: EventArgs)=>{
      if(this.wordwrap){
        this.autoSizeRows(0, this.rows.length, false, 0); // wordwrap
        let currHeight = this.getHeaderSize(this.hostElement) + 2;
        this.rows.forEach((item: wjGrid.Row, idx: number)=>{
          currHeight += item.height!;
        });
        if(sender.hostElement!==null){
          sender.hostElement.style.height = currHeight + 'px';
        }
      }
    });


    const cmmShareService = <CmmShareService>CmmInjector.get(CmmShareService);
    cmmShareService.cmmWinSize.subscribe(e=>{
      this.isSetAutoSized2 = false;
      this.isSetAutoSized = false;
      this.invalidate();
    });
  }

  public doAutoResizeRow(): void{
    if(this.columnHeaders.rows.length>1){
      this.autoSizeRows(0, this.columnHeaders.rows.length-1, true, 1);
      // this.autoSizeRows(0, this.oneRowCnts-1, true, 1);
    }else{
      this.autoSizeRow(0, true, 1);
    }
  }

  public getHeaderSize(element: HTMLElement): number{
    return parseInt($(element).find('[wj-part="ch"]').css('height'), 10);
  }

  public getScrollHeight(element: HTMLElement): number{
    let result = 0;
    const wjPart_elem = $(element).find('[wj-part="root"]').get(0);
    if(wjPart_elem===undefined){
      result = 0;
    }else{
      result = wjPart_elem.offsetHeight - wjPart_elem.clientHeight;
    }
    return result;
  }

  public flexRowCheck(sender: wjGrid.FlexGrid){
    if(this.flexRowCnts){ // 가변높이
      const itemCount: number = sender.itemsSource?.itemCount;
      let changeRowCnts: number = 1;
      if(itemCount === 0){
        changeRowCnts = 1;
      }else if(itemCount > this.maxRowCnts){
        changeRowCnts = this.maxRowCnts;
      }else{
        changeRowCnts = itemCount;
      }
      if(this.displayRowCnts !== changeRowCnts){
        this.displayRowCnts = changeRowCnts;
        this.displayRowCnt.emit(this.displayRowCnts);
      }
    }
  }

  override ngOnDestroy(): void{
    super.ngOnDestroy();
  }

}
