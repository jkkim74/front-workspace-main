import { DecimalPipe, PercentPipe, CurrencyPipe, DatePipe, SlicePipe, LowerCasePipe, UpperCasePipe, TitleCasePipe } from '@angular/common';

import { ObjectUtil } from './ObjectUtil';
import { ArrayUtil } from './ArrayUtil';
import { DateUtil } from './DateUtil';
import { LocaleConstants } from '../utils/LocaleConstants';
import { TextformatPipe } from '../pipe/textformat.pipe';
import { ItemInf } from '../model/item-inf';

/**
 * PipeUtil
 *
 * Jeong SeungJin
 */
export class PipeUtil {
  /**
   * Formatage des valeurs de type numérique
   * !==숫자타입 값의 포매팅 처리==!
   * digit : {minIntegerDigits}.{minFractionDigits}-{maxFractionDigits}
   * minIntegerDigits : Minimum number of integer digits. Default is 1.
   * minFractionDigits : Minimum number of fraction digits. Default is 0.
   * maxFractionDigits : Maximum number of fraction digits. Default is 3.
   */
  public static number(value: any, digit?: string): string | null {
    return new DecimalPipe(LocaleConstants.locale).transform(value, digit);
  }

  /**
   * Pourcentage de mise en forme des valeurs de type numérique
   * !==숫자타입 값의 백분율 포매팅 처리==!
   * digit : {minIntegerDigits}.{minFractionDigits}-{maxFractionDigits}
   * minIntegerDigits : Minimum number of integer digits. Default is 1.
   * minFractionDigits : Minimum number of fraction digits. Default is 0.
   * maxFractionDigits : Maximum number of fraction digits. Default is 3.
   */
  public static percent(value: any, digit?: string): string | null {
    // return new PercentPipe(LocaleConstants.locale).transform(value, digit);
    return new DecimalPipe(LocaleConstants.locale).transform(value, digit) + ' %';
  }

  /**
   * Traitement de la mise en forme des devises de valeurs de type numérique
   * !==숫자타입 값의 통화단위 포매팅 처리==!
   * digit : {minIntegerDigits}.{minFractionDigits}-{maxFractionDigits}
   * minIntegerDigits : Minimum number of integer digits. Default is 1.
   * minFractionDigits : Minimum number of fraction digits. Default is 0.
   * maxFractionDigits : Maximum number of fraction digits. Default is 3.
   */
  public static currency(value: any, currencyCode?: string, symbolDisplay?: boolean, digits: string='1.2-2'): string | null {
    let symbol = ' ' + currencyCode;
    if(!symbolDisplay){
      symbol = '';
    }
    return new DecimalPipe(LocaleConstants.locale).transform(value, digits) + symbol;
  }

  /**
   * Format de la date du DB (YYYYMMDD) au format de la date de l'écran (DD/MM/YYYY)
   * !==DB날짜(YYYYMMDD)를 화면 날짜포맷(DD/MM/YYYY)로 포매팅 처리==!
   */
  public static date(value: any, format?: string): string | null {
    return DateUtil.formatStringDate(value, format);
  }

  /**
   * Timestamp를 날짜포맷으로 포매팅 처리
   */
  public static timestamp(value: any, format?: string): string | null {
    if(!format){
      format = LocaleConstants.dateFormat + ' HH:mm:ss';
    }
    if(!value){
      return '';
    }
    const date = new Date(value);
    return DateUtil.formatDate(date, format);
  }

    public static timestampMin(value: any, format?: string): string | null {
    if (!format) {
      format = LocaleConstants.dateFormat + ' HH:mm';
    }
    if (!value) {
      return '';
    }
    const date = new Date(value);
    return DateUtil.formatDate(date, format);
  }

  public static timestampYYYYMMDD(value: any, format?: string): string | null {
    if (!format) {
      format = LocaleConstants.dateFormat;
    }
    if (!value) {
      return '';
    }
    const date = new Date(value);
    return DateUtil.formatDate(date, format);
  }

  /**
   * Gérer le formatage des valeurs de type numérique et autre formatage d'unité
   * !==숫자타입 값의 중수량 및 기타단위 포매팅 처리==!
   * digit : {minIntegerDigits}.{minFractionDigits}-{maxFractionDigits}
   * minIntegerDigits : Minimum number of integer digits. Default is 1.
   * minFractionDigits : Minimum number of fraction digits. Default is 0.
   * maxFractionDigits : Maximum number of fraction digits. Default is 3.
   */
  public static unit(value: any, unitCode: string, digits?: string): string | null {
    return new DecimalPipe(LocaleConstants.locale).transform(value, digits) + ' ' + unitCode;
  }

  /**
   * Spécifiez un code de région (en-US, fr-FR) pour formater le numéro
   * !==지역코드(en-US, fr-FR)를 지정하여 숫자를 포매팅==!
   * locale: en-US, fr-FR
   */
  public static localeNumber(value: any, digit?: string, locale?:string, symbol?: string): string | null {
    if(!locale){
      locale = 'fr-FR';
    }
    if(!symbol){
      symbol = '';
    }else{
      symbol = ' ' + symbol;
    }
    if(value === null){
      return '';
    }
    return new DecimalPipe(locale).transform(value, digit) + symbol;
  }

  /**
   * Obtenir des valeurs de code
   * !==코드값 가져오기==!
   * label : label, codeLabel
   */
  public static code(value: any, codeArray:Array<ItemInf>, label?: string): string {
    if(ArrayUtil.isEmpty(codeArray)){
      return '';
    }
    let code: ItemInf | undefined;
    for(let i = 0; i<codeArray.length; i++){
      if(codeArray[i].item === value){
        code = codeArray[i];
        break;
      }
    }
    if(ObjectUtil.hasNoValue(code)){
      return '';
    }
    if(label === 'id'){
      return code!.item;
    }else if(label === 'codeLabel'){
      return code!.item + ' | ' + code!.itemNm;
    }else{
      return code!.itemNm;
    }
  }

  /**
   * Importer une chaîne formatée
   * !==format된 string 가져오기==!
   */
  public static textformat(value: any, pattern: string): string | null {
    return new TextformatPipe().transform(value, pattern);
  }

  /**
   * Renvoie la chaîne en minuscule
   * !==문자열을 소문자로 반환==!
   */
  public static lowercase(value: any): string {
    return new LowerCasePipe().transform(value);
  }

  /**
   * Renvoie une chaîne en majuscules
   * !==문자열을 대문자로 반환==!
   */
  public static uppercase(value: any): string {
    return new UpperCasePipe().transform(value);
  }

  /**
   * Renvoie la première lettre de la chaîne en majuscule et le reste en minuscule
   * !==문자열의 첫글자를 대문자로 나머지를 소문자로 반환==!
   */
  public static titlecase(value: any): string {
    return new TitleCasePipe().transform(value);
  }

  public static phone(num: string, displayType: 'normal' | 'secret' = 'normal'): string {
    num = num.replace(/[^0-9]/g, '');
    let formatNum = '';
    if (num.length < 4) {
      return num;
    } else if (num.length < 8) {
      // 지역번호 제외 집전화 : @@@ - @@@@
      formatNum = displayType === 'secret' ? num.replace(/(\d{3})(\d{4})/, '***-$2') : num.replace(/(\d{3})(\d{4})/, '$1-$2');
    } else if (num.length < 9) {
      // 전국대표번호. Ex)1544-...., 1588-.... : @@@@ - @@@@
      formatNum = displayType === 'secret' ? num.replace(/(\d{4})(\d{4})/, '****-$2') : num.replace(/(\d{4})(\d{4})/, '$1-$2');
    } else if (num.length < 11) {
      if (num.startsWith('02')) {
        if (num.length < 10) {
          // 서울 일반 전화번호 : 02 - @@@ - @@@@
          formatNum = displayType === 'secret' ? num.replace(/02(\d{3})(\d{4})/, '02-***-$2') : num.replace(/02(\d{3})(\d{4})/, '02-$1-$2');
        } else {
          // 서울 국번 : 02 - @@@@ - @@@@
          formatNum = displayType === 'secret' ? num.replace(/02(\d{4})(\d{4})/, '02-****-$2') : num.replace(/02(\d{4})(\d{4})/, '02-$1-$2');
        }
      } else {
        // 지역번호 포함된 집전화 / 01x 구번호 사용자 가운데 3자리. @@@ - @@@ - @@@@
        formatNum = displayType === 'secret' ? num.replace(/(\d{3})(\d{3})(\d{4})/, '$1-***-$3') : num.replace(/(\d{3})(\d{3})(\d{4})/, '$1-$2-$3');
      }
    } else {
      // 핸드폰 번호, 인터넷 전화. : @@@ - @@@@ - @@@@
      formatNum = displayType === 'secret' ? num.replace(/(\d{3})(\d{4})(\d{4})/, '$1-***-$3') : num.replace(/(\d{3})(\d{4})(\d{4})/, '$1-$2-$3');
    }
    return formatNum;
  }
  
  public static BusinessNumber(num: string) {
    let formatNum = '';
    // var brnRe = /^[0-9]{3}-[0-9]{2}-[0-9]{5}$/;
    if (num.length < 10) {
      return num;
    } else {
      formatNum = num.replace(/(\d{3})(\d{2})(\d{5})/, '$1-$2-$3');
    }

    return formatNum;
  }
}
