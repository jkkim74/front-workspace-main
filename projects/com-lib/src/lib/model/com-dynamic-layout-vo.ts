import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

export class ComDynamicLayoutVo extends DefaultVo {
  public label: string;
  public propNm: string;
  public input: string;
  public width: string;
  public gridWidth: any;
  public valid: string;
  public chkSel: boolean;

  constructor(){
    super();
    
    this.label = '';
    this.propNm = '';
    this.input = '';
    this.width = '';
    this.gridWidth = '*';
    this.valid = '';
    this.chkSel = false;

  }
}
