import { OnInit, AfterViewInit, Component, Input, SimpleChanges, OnChanges } from '@angular/core';
import { BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';

import { ArrayUtil, FormUtil, CmmLocaleService, CmmModalSelectComponent } from 'cmm-lib';
import { ComDynamicService } from '../../services/com-dynamic.service';

/**
 * 가변컬럼에 대한 조회 컴포넌트
 */
@Component({
  selector: 'com-dynamic-view',
  templateUrl: './com-dynamic-view.component.html',
  styleUrls: ['./com-dynamic-view.component.css']
})
export class ComDynamicViewComponent implements OnInit, AfterViewInit, OnChanges {
  private formUtil: FormUtil;

  @Input() public layout: Array<any> = [];
  @Input() public readOnly = false;

  public applyLayout: Array<any> = [];
  private _itemSource: Array<any> = [];

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private comDynamicService: ComDynamicService
  ) {
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit(): void {
    
  }

  ngAfterViewInit(): void {
    
  }

  ngOnChanges(changes: SimpleChanges): void {
    if(changes.hasOwnProperty('layout')){
      let itemCnt = 0;
      this.applyLayout = [];
      const applyLayout: Array<any> = [];
      const dynamicVo: any = {};
      this.layout.forEach((item: any, idx: number)=>{
        item.value = this.comDynamicService.initValue(item);
        applyLayout.push(item);
        const sourceItem = this._itemSource.find(s => s.propNm === item.propNm);
        if(!sourceItem && item.propNm){
          this._itemSource.push({propNm: item.propNm, value: item.value});
        }
        if(item.width !== 'HALF'){
          applyLayout.push({propNm: 'blank_'+idx, input: 'span', width: 'HALF'}); // 레이아웃 짝수개 맞춤
          itemCnt += 2;
        }else{
          itemCnt++;
        }
        if(item.input !== 'detailtitle'){
          dynamicVo[item.propNm] = this.comDynamicService.setValid(item);
        }
      });
      if(itemCnt % 2 !== 0) {
        applyLayout.push({propNm: 'blank_last', input: 'span', width: 'HALF'}); // 레이아웃 짝수개 맞춤
      }
      setTimeout(()=>{
        this.applyLayout = applyLayout;
      });
    }
  }

  trackByItem = (item:any): number => item.colId;
  
  @Input() 
  get itemSource(){
    return this._itemSource;
  }
  set itemSource(source: Array<any>){
    if(ArrayUtil.isEmpty(source)){
      source = [];
    }
    this._itemSource = source;
    this.applyLayout.forEach((layoutItem)=>{
      let sourceItem = source.find(s => s.propNm === layoutItem.propNm);
      if(sourceItem){
        layoutItem.value = sourceItem.value;
      }else{
        if(layoutItem.propNm && !layoutItem.propNm.startsWith('blank_')){
          layoutItem.value = this.comDynamicService.initValue(layoutItem);
          this._itemSource.push({propNm: layoutItem.propNm, value: layoutItem.value});
        }
      }
    });
  }

  public event_changePopupValue(cmp: CmmModalSelectComponent, type: string){
    this.comDynamicService.event_changePopupValue(cmp, type);
  }

  
}
