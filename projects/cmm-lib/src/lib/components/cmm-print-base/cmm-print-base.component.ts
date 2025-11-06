import { OnDestroy, Output, EventEmitter, Directive, Component } from '@angular/core';
import { Subscription } from 'rxjs';
import { ObjectUtil } from '../../utils/ObjectUtil';
import { LocaleConstants } from '../../utils/LocaleConstants';

/**
 * Classe de base du composant d'impression
 *
 * Jeong SeungJin
 */
@Component({
  template: ''
})
export class CmmPrintBase implements OnDestroy{
  public loadYn = false; // 기발행건이 로드된 경우 true
  /** paramètre d'impression */
  public printParam:any; // !==컴포넌트 로딩시 해당 컴포넌트에 데이터 전달==!
  /** subscribe */
  public sub?: Subscription;
  /** base path */
  // private baseDir: string = AppConstants.APP_CONTEXT_PATH+'/angular';
  private baseDir: string = LocaleConstants.contextRoot+'/angular';
  /** image path */
  public cmmSrc: string;
  /** qrcode base url */
  public qrText = LocaleConstants.eptLocation + 'pbls?';
  /** component output event */
  @Output() outputEvent = new EventEmitter<any>();

  constructor( ) {
    this.cmmSrc = window.location.origin + this.baseDir;
  }

  ngOnDestroy() {
    if(ObjectUtil.hasValue(this.sub)){
      this.sub?.unsubscribe();
    }
  }

  published(pblsNo: String):void{
    
  };
}
