import { DefaultVo } from 'cmm-lib';

export class SmpDynamicVo extends DefaultVo {
  
  public docCd: string;
  public uniqId: string;
  public reProcDiv: Array<string>;

  public saveList: Array<any>;

  constructor() {
      super();
      this.docCd = '';
      this.uniqId = '';
      this.reProcDiv = new Array<string>();
      this.saveList = Array<any>();
  }

  public searchValid = {

  };

  public inputValid = {
    
  };
}
