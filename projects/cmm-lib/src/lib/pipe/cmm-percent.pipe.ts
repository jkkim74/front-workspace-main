import { Pipe, PipeTransform } from '@angular/core';
import { PipeUtil } from '../utils/PipeUtil';

@Pipe({
  name: 'cmmPercent'
})
export class CmmPercentPipe implements PipeTransform {

  transform(value: any, digits?: any): any {
    return PipeUtil.percent(value, digits);
  }

}
