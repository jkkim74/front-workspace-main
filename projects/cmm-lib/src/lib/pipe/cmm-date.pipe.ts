import { Pipe, PipeTransform } from '@angular/core';
import { PipeUtil } from '../utils/PipeUtil';

@Pipe({
  name: 'cmmDate'
})
export class CmmDatePipe implements PipeTransform {

  transform(value: any, format?: string): any {
    return PipeUtil.date(value, format);
  }

}
