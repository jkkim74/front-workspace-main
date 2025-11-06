import { Pipe, PipeTransform } from '@angular/core';
import { PipeUtil } from '../utils/PipeUtil';

@Pipe({
  name: 'cmmLocaleNumber'
})
export class CmmLocaleNumberPipe implements PipeTransform {

  transform(value: any, digit?: string, locale?:string, symbol?: string): any {
    return PipeUtil.localeNumber(value, digit, locale, symbol);
  }

}
