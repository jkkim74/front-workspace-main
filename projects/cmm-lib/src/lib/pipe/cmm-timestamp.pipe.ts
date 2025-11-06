import { Pipe, PipeTransform } from '@angular/core';
import { PipeUtil } from '../utils/PipeUtil';

@Pipe({
  name: 'cmmTimestamp'
})
export class CmmTimestampPipe implements PipeTransform {

  transform(value: any, format?: string): any {
    return PipeUtil.timestamp(value, format);
  }

}
