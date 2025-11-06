import { Injectable, Inject, LOCALE_ID } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { TranslateService } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';

import { StringUtil } from '../utils/StringUtil';
import { LocalStorageUtil } from '../utils/LocalStorageUtil';
import { LocaleConstants } from '../utils/LocaleConstants';
import { CmmGatewayService } from './cmm-gateway.service';

import * as wijmo from '@grapecity/wijmo';
import "@grapecity/wijmo.cultures/wijmo.culture.en";
import "@grapecity/wijmo.cultures/wijmo.culture.fr";
import "@grapecity/wijmo.cultures/wijmo.culture.ko";
import "@grapecity/wijmo.cultures/wijmo.culture.es";
import "@grapecity/wijmo.cultures/wijmo.culture.pt";
import "@grapecity/wijmo.cultures/wijmo.culture.ar-AE";

@Injectable({
  providedIn: 'root'
})
export class CmmLocaleService {

  /** label 정보 */
  public localeResource: any;
  /** message 정보 */
  public _messageResource: any;
  /** locale 정보 */
  public localeId: string; // 달력, 통화 및 숫자형식을 정하는 국가정보
  /** wijmo locale */
  private _culture = 'en';

  constructor(
    @Inject(LOCALE_ID) private _localeId: string,
    private translateService: TranslateService,
    public cmmGateway: CmmGatewayService
  ) {
    this.localeId = _localeId;
  }

  get messageResource(){
    if(this._messageResource){
      return this._messageResource;
    }else{
      this._messageResource = LocalStorageUtil.loadLocal('message-' + LocaleConstants.getLocale());
      return this._messageResource;
    }
  }

  /**
   * Locale Resource Call
   * @param locale : en-US, fr-FR, ko-KR
   */
  public getLocaleResources() { // 라벨링을 정하는 언어선택정보
    this.translateService.addLangs(['locale-' + LocaleConstants.getLocale(), 'message-' + LocaleConstants.getLocale()]);
    this.translateService.setDefaultLang('locale-' + LocaleConstants.getLocale());
    this.translateService.getTranslation('message-' + LocaleConstants.getLocale()).subscribe(res=>{
      this._messageResource = res;
      LocalStorageUtil.saveLocal('message-' + LocaleConstants.getLocale(), res);
    });
  }

  /**
   * Label translate
   */
  public translate(value: any, args?: any): any {
    if(StringUtil.isBlank(value)){
      return '';
    }
    return this.translateService.instant(value);
  }

  /**
   * Message translate
   */
  public messageformat(value: any, args?: any): any {
    if (!value || !this.messageResource) {
      return;
    }
    let rtnValue = this.messageResource[value];
    if (StringUtil.isBlank(rtnValue)) {
      rtnValue = value;
    }else{
      rtnValue = StringUtil.messageFormat(rtnValue, args);
    }
    return rtnValue;
  }

  /**
   * Wijmo component locale
   */
  public getWijmoCulture() {
    let value = 'en';
    if(LocaleConstants.getLocale().startsWith('ar')){
      value = 'ar-AE';
    }else{
      value = LocaleConstants.getLocale().substring(0, 2);
    }
    if (this._culture !== value) {
      this._culture = value;
      wijmo.changeCulture(value);
    }
  }
}

/**
 * 언어팩 로딩
 */
export const createTranslateLoader = (http: HttpClient) => {
  // return new TranslateHttpLoader(http, `./${LocaleConstants.contextRoot}/angular/assets/i18n/`, '.json');
  return new TranslateHttpLoader(http, `assets/i18n/`, '.json');
};
