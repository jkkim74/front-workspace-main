import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

export class RadioVo extends DefaultVo {

  public radiobox: string;
  public readOnly: string;
  public typeCode: string;
  public typeCodeLabel: string;

  public addItem: string;
  public removeItem: string;
  public color: string;
  public checkColor: string;
  public itemSource: string;
  public colWidth: string;

  public checkyn1: string;
  public checkyn2: string;
  public checkyn3: string;

  constructor(){
    super();

    this.radiobox = '';
    this.readOnly = '';
    this.typeCode = '';
    this.typeCodeLabel = '';

    this.addItem = '';
    this.removeItem = '';
    this.color = '';
    this.checkColor = '';
    this.itemSource = '';
    this.colWidth = '';

    this.checkyn1 = '';
    this.checkyn2 = '';
    this.checkyn3 = '';
  }

  public inputValid = {
    radiobox: [ValidUtil.required]
  };
}
