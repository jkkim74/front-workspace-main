import { OnInit, AfterViewInit, Component, Input, SimpleChanges, OnChanges } from '@angular/core';
import { BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';

import { ArrayUtil, FormUtil, CmmLocaleService, CmmModalSelectComponent } from 'cmm-lib';
import { ComDynamicService } from '../../services/com-dynamic.service';

/**
 * 가변컬럼에 대한 정정조회 컴포넌트
 */
@Component({
  selector: 'com-dynamic-mdfy-view',
  templateUrl: './com-dynamic-mdfy-view.component.html',
  styleUrls: ['./com-dynamic-mdfy-view.component.css']
})
export class ComDynamicMdfyViewComponent implements OnInit, AfterViewInit, OnChanges {
  private formUtil: FormUtil;

  @Input() public layout: Array<any> = [];
  @Input() public readOnly = false;
  @Input() public bfItemSource: Array<any> = [];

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
          applyLayout.push({propNm: 'blank_'+idx, input: '', width: 'HALF'}); // 레이아웃 짝수개 맞춤
          itemCnt += 2;
        }else{
          itemCnt++;
        }
        if(item.input !== 'detailtitle'){
          dynamicVo[item.propNm] = this.comDynamicService.setValid(item);
        }
      });
      if(itemCnt % 2 !== 0) {
        applyLayout.push({propNm: 'blank_last', input: '', width: 'HALF'}); // 레이아웃 짝수개 맞춤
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

  public getBfItem(item: any){
    const bfItem = this.bfItemSource.find((bfItem: any) => bfItem.propNm === item.propNm);
    return bfItem? bfItem : {propNm:item.propNm, value:this.comDynamicService.initValue(item)};
  }

  public checkCompare(item: any){
    const bfItem: any = this.bfItemSource.find((bfItem: any) => bfItem.propNm === item.propNm);
    if(!bfItem){ // 항목이 없는 경우
      return false;
    }else if(bfItem.value === item.value){
      return false;
    }else{
      return true; // 색상표시
    }
  }

  
}
