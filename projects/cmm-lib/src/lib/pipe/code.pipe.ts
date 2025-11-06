import { Pipe, PipeTransform } from '@angular/core';
import { CmmCodeService } from '../services/cmm-code.service';
import { ItemInf } from '../model/item-inf';
import { ArrayUtil } from '../utils/ArrayUtil';
import { ObjectUtil } from '../utils/ObjectUtil';

@Pipe({
  name: 'code'
})
export class CodePipe implements PipeTransform {

  private codeList: Map<string, any> = new Map<string, any>();

  constructor(
    private cmmCodeService: CmmCodeService
  ) {
    this.codeList = this.cmmCodeService.codeList;
  }

  transform(value: any, codeId:string, labelType?: string): any {
    return this.getCode(codeId, value, labelType);
  }

  /**
   * 코드값 가져오기
   * label : id, name
   */
  private getCode(codeId: string, value: string, label?: string){
    let codeArray:any;
    codeArray = this.cmmCodeService.codeList.get(codeId);
    if(ArrayUtil.isEmpty(codeArray)){
      return value;
    }
    const code: ItemInf|undefined = ArrayUtil.findBy(codeArray, 'item', value);
    if(!code){
      return value;
    }
    if(label === 'CodeLabel'){
      return code.item + ' | ' + code.itemNm;
    }else{
      return code.itemNm;
    }
  }

}
