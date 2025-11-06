import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

export class EditorVo extends DefaultVo {
  public id: number;
  public htmlEdit: string;
  public readOnly: string;

  constructor(){
    super();
    
    this.id = 0;
    this.htmlEdit = '';
    this.readOnly = '';
  }

  public inputValid = {
    htmlEdit: ValidUtil.byteMax(400)
  };
}
