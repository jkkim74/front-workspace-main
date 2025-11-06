import { Pipe, PipeTransform } from '@angular/core';
import { ItemInf } from '../model/item-inf';
import { ObjectUtil } from '../utils/ObjectUtil';
import { ArrayUtil } from '../utils/ArrayUtil';

/**
 * 구성된 코드리스트에서 라벨을 표시
 */
@Pipe({
  name: 'codelist'
})
export class CodelistPipe implements PipeTransform {

  transform(value: any, codeList:Array<any>, label?: string): any {
    return this.getCode(codeList, value, label);
  }

  /**
   * 코드값 가져오기
   * label : id, name
   */
  private getCode(codeArray: Array<any>, value: string, label?: string){
    if(ArrayUtil.isEmpty(codeArray)){
      return value;
    }
    let code: ItemInf = codeArray.find(item => item.item === value);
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
