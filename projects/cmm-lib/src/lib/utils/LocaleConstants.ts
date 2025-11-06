import { LocalStorageUtil } from "./LocalStorageUtil";

export class LocaleConstants{
  /** context-root */
  public static contextRoot = 'ipt';
  public static eptLocation = ''; 
  // 'http://cis.unipass.or.kr/ept/'; // publishing과 같이 외부 url로 접근이 필요한 경우 세팅
  public static environment = {
    production: false,
    mobile: false,
    dateTime: 123456789
  };

  public static dateFormat = 'YYYY-MM-DD';
  public static defaultLocale = 'ko-KR';
  
  /** Google Recaptcha SiteKey */
  public static GOOGLE_RECAPTCHA_SITE_KEY = '6LdrPYAmAAAAAG5kKAuOY_lIppC3yWH1cdXjtPJC';
  public static GOOGLE_RECAPTCHA_SECRET_KEY = '6LdrPYAmAAAAAHkFJ7oTNfzwGztEhauyo8sJBPwC';
  /** openAI: https://api.openai.com/v1/completions(jsj) */
  public static OPEN_AI_API_KEY = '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';

  /** 언어선택 : en-US, fr-FR, ko-KR */
  private static _locale: string = '';

  static get locale(){
    let result: string = '';
    if(!this._locale){
      if(localStorage.getItem('locale')){
        result = localStorage.getItem('locale') as string;
      }else{
        // const pLocale = 'fr-FR';
        document['locale'] = this.defaultLocale;
        localStorage.setItem('locale', this.defaultLocale);
        this._locale = this.defaultLocale;
        result = this.defaultLocale;
      }
    }else{
      result = this._locale;
    }

    return result;
  }

  static set locale(pLocale: string){
    LocalStorageUtil.removeCdGroup('localeCd');

    document['locale'] = pLocale; // document 기본 locale 속성 변경
    localStorage.setItem('locale', pLocale);
    this._locale = pLocale;
  }

  public static getLocale(){
    return LocaleConstants.locale;
  }

  public static getLanguage(){
    return LocaleConstants.locale.split('-')[0];
  }
}

export function getLocaleFactory() {
  return LocaleConstants.locale;
}