import { Injectable } from '@angular/core';
import { CmmDetailCodeVo, CmmGatewayService } from 'cmm-lib';
import { Configuration, OpenAIApi } from 'openai';

@Injectable({
  providedIn: 'root'
})
export class DicesSampleService {

  public grid002Param:any;

  constructor(public cmmGateway: CmmGatewayService) { }

  public selectMassDataExcelTest(searchVo: CmmDetailCodeVo){
    return this.cmmGateway.post('com/code/selectMassDataExcelTest_ex.do', searchVo);
  }

  public insertMassDataExcelTest(paramList: Array<CmmDetailCodeVo>){
    return this.cmmGateway.post('com/code/insertMassDataExcelTest_ex.do', paramList);
  }

}
