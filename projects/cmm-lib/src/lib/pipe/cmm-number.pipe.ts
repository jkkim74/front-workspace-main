import { Pipe, PipeTransform } from '@angular/core';
import { PipeUtil } from '../utils/PipeUtil';

@Pipe({
  name: 'cmmNumber'
})
export class CmmNumberPipe implements PipeTransform {

  transform(value: any, digit?: string): any {
    return PipeUtil.number(value, digit);
  }

}
