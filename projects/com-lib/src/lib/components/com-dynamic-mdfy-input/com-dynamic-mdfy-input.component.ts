import { OnInit, AfterViewInit, Component, Input, SimpleChanges, OnChanges, Output, EventEmitter, Renderer2, Inject, ElementRef } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { distinctUntilChanged, throttleTime } from 'rxjs';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';

import { ArrayUtil, FormUtil, CmmLocaleService, CmmModalSelectComponent } from 'cmm-lib';
import { ComDynamicService } from '../../services/com-dynamic.service';

declare function validScript(item: any, parentVo: any): any;

/**
 * 가변컬럼에 대한 정정입력 컴포넌트
 */
@Component({
  selector: 'com-dynamic-mdfy-input',
  templateUrl: './com-dynamic-mdfy-input.component.html',
  styleUrls: ['./com-dynamic-mdfy-input.component.css']
})
export class ComDynamicMdfyInputComponent implements OnInit, AfterViewInit, OnChanges {
  private formUtil: FormUtil;

  @Input() public layout: Array<any> = [];
  @Input() public readOnly = false;
  @Input() public bfItemSource: Array<any> = [];
  public bizValidScript = '';

  public dynamicForm!: FormGroup;
  public applyLayout: Array<any> = [];
  private _itemSource: Array<any> = [];
  
  private popupRef?: BsModalRef;
  @Output() itemSourceChange: EventEmitter<any> = new EventEmitter();

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private comDynamicService: ComDynamicService,
    private renderer2: Renderer2,
    private elRef: ElementRef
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
      this.dynamicForm = new FormGroup({});

      setTimeout(()=>{
        this.applyLayout = applyLayout;
        this.dynamicForm = new FormBuilder().group(dynamicVo); // Form Validation 재구성
        this.dynamicForm.valueChanges.pipe(
          distinctUntilChanged(),
          // throttleTime(5)
        ).subscribe((formValue)=>{
          this._itemSource.forEach((item)=>{
            if(formValue.hasOwnProperty(item.propNm)){
              item.value = formValue[item.propNm];
            }
          });
          setTimeout(()=>{
            this.itemSourceChange.emit(this._itemSource);
          });
        });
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

  /**
   * Form Validation
   */
  public validForm(preValid: string = 'true', parentVo?: any){
    const validVo = {};
    this.itemSource.forEach(item=>{
      validVo[item.propNm] = item.value;
    });
    const validResult = this.formUtil.formValidMessage(this.dynamicForm!, validVo);
    if(preValid === 'true'){
      return validResult;
    }else{
      return preValid + validResult;
    }
  }

  /**
   * 사용자 지정 validation
   */
  public bizValid(parentVo: any){
    if(!this.bizValidScript){
      return true; // valid script가 없으면 정상처리
    }
    let validResult = '';
    let scriptEl = this.renderer2.createElement('script');
    scriptEl.id = 'validScript';
    scriptEl.type = 'text/javascript';
    scriptEl.text = 'function validScript(item, parentVo){return "script를 확인하시기 바랍니다.";}';
    this.elRef.nativeElement.appendChild(scriptEl);
    validResult = validScript('', '');
    this.elRef.nativeElement.removeChild(scriptEl);

    scriptEl = this.renderer2.createElement('script');
    scriptEl.id = 'validScript';
    scriptEl.type = 'text/javascript';
    scriptEl.text = `function validScript(item, parentVo){
      ${this.bizValidScript}
    }`;
    this.elRef.nativeElement.appendChild(scriptEl);

    const sourceVo = {};
    this.itemSource.forEach(item => {
      sourceVo[item.propNm] = item.value;
    });
    validResult = validScript(sourceVo, parentVo);
    this.elRef.nativeElement.removeChild(scriptEl);

    if(validResult){
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
      return false;
    }
    return true;
  }

  /**
   * Popup Open
   */
  public click_popupComponent(cmp: CmmModalSelectComponent, type: string){
    if(!type) { // 빈값일 경우 리턴
      return;
    }
    let initParam: any = {};
    if(type.includes('COMN_CD')){
      const typeArr = type.split('|');
      initParam.inputParam = typeArr.length > 1? typeArr[1]:'';
      type = 'COMN_CD';
    }else if(type.includes('BANK') && !type.includes('BRNH')){
      const typeArr = type.split('|');
      initParam.bnkTpCd = typeArr.length > 1? typeArr[1]:'';
      type = 'BANK';
    }else if(type.includes('BANK_BRNH')){
      const typeArr = type.split('|');
      if(typeArr.length > 1){
        const bnkProp = this.itemSource.find(s => s.propNm === typeArr[1]);
        initParam.bnkCd = bnkProp? bnkProp.value:'';
      }
      type = 'BANK_BRNH';
    }else if(type.includes('CO_DCLR')){
      const typeArr = type.split('|');
      initParam.coDclrTpCd = typeArr.length > 1? typeArr[1]:'';
      type = 'CO_DCLR';
    }else if(type.includes('WRHS')){
      const typeArr = type.split('|');
      initParam.wrhsTpCd = typeArr.length > 1? typeArr[1]:'';
      type = 'WRHS';
    }else if(type.includes('VHCL_MDL')){
      const typeArr = type.split('|');
      if(typeArr.length > 1){
        const mnurProp = this.itemSource.find(s => s.propNm === typeArr[1]);
        initParam.vhclMnurCd = mnurProp? mnurProp.value:'';
      }
      type = 'VHCL_MDL';
    }
    const popupType = this.comDynamicService.getPopupType(type);
    this.popupRef = this.modalService.show(popupType.popup, {class: popupType.size, initialState: initParam});
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if(this.formUtil.checkClosePopup(this.popupRef)){
        if(this.popupRef?.content.confirm){
          const outputParam: any = this.popupRef.content.outputParam;
          cmp.value = outputParam[popupType.code]; // 코드 세팅
          cmp.valueNm = outputParam[popupType.codeNm]; // 코드명 세팅
        }
        subscription.unsubscribe();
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
