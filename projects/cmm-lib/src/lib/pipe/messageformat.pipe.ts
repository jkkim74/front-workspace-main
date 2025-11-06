import { Pipe, PipeTransform } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { ObjectUtil } from '../utils/ObjectUtil';
import { StringUtil } from '../utils/StringUtil';
import { LocaleConstants } from '../utils/LocaleConstants';
import { CmmLocaleService } from '../services/cmm-locale.service';

@Pipe({
  name: 'messageformat'
})
export class MessageformatPipe implements PipeTransform {

  public localeData: any;

  constructor(
    private localeService: CmmLocaleService,
    private translate: TranslateService
  ) {
    this.localeData = this.localeService.messageResource;
    if(ObjectUtil.isEmpty(this.localeData)){
      this.translate.getTranslation('message-' + LocaleConstants.getLocale()).subscribe(res => {
        this.localeData = res;
      });
    }
  }

  transform(value: any, args?:any): any {
    if (!value) {
      return;
    }
    if (ObjectUtil.hasNoValue(this.localeData) || ! this.localeData.hasOwnProperty(value)) {
      return value;
    }
    let rtnValue = this.localeData[value];
    if (StringUtil.isBlank(rtnValue)) {
      rtnValue = value;
    }else{
      rtnValue = StringUtil.messageFormat(rtnValue, args);
    }
    return rtnValue;
  }

}
