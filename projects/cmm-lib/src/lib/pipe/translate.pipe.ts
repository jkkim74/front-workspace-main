import { Pipe, PipeTransform, ChangeDetectorRef } from '@angular/core';
import { CmmLocaleService } from '../services/cmm-locale.service';
import { StringUtil } from '../utils/StringUtil';
import { ObjectUtil } from '../utils/ObjectUtil';

/**
 * 미사용 : ngx-translate 로 대체됨
 */
@Pipe({
  name: 'cmmTranslate'
})
export class TranslatePipe implements PipeTransform {

  public localeData:any;

  constructor(
    private localeService: CmmLocaleService
  ) {
    this.localeData = this.localeService.localeResource;
  }

  transform(value: any, args?: any): any {
    if (!value) {
      return;
    }
    if (ObjectUtil.hasNoValue(this.localeData) || ! this.localeData.hasOwnProperty(value)) {
      return value;
    }
    let rtnValue = this.localeData[value];
    if(StringUtil.isBlank(rtnValue)){
      rtnValue = value;
    }
    return rtnValue;
  }

}
