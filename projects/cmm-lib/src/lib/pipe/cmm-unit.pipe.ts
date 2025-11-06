import { Pipe, PipeTransform } from '@angular/core';
import { CmmCodeService } from '../services/cmm-code.service';
import { PipeUtil } from '../utils/PipeUtil';
import { ArrayUtil } from '../utils/ArrayUtil';
import { ItemInf } from '../model/item-inf';
import { ObjectUtil } from '../utils/ObjectUtil';

@Pipe({
  name: 'cmmUnit'
})
export class CmmUnitPipe implements PipeTransform {

  private codeList: Map<string, any> = new Map<string, any>();

  constructor(
    private cmmCodeService: CmmCodeService
  ) {
    this.codeList = this.cmmCodeService.codeList;
  }

  transform(value: any, codeId:string, unitCd: string, digits?:string): any {
    const unitCode = this.getCode(codeId, unitCd);
    return PipeUtil.unit(value, unitCode, digits);
  }

  /**
   * 코드값 가져오기
   * label : id, name
   */
  private getCode(codeId: string, value: string){
    const codeArray = this.codeList.get(codeId);
    if(ArrayUtil.isEmpty(codeArray)){
      return value;
    }
    const code: ItemInf|undefined = ArrayUtil.findBy(codeArray, 'item', value);
    if(!code){
      return value;
    }else{
      return code.itemNm;
    }
  }

}
