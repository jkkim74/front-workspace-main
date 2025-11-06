import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

export class CheckVo extends DefaultVo {

  public checkbox: Array<any>;
  public readOnly: Array<any>;
  public typeCode: Array<any>;
  public typeCodeLabel: Array<any>;

  public addItem: Array<any>;
  public removeItem: Array<any>;
  public color: Array<any>;
  public checkColor: Array<any>;
  public itemSource: Array<any>;
  public colWidth: Array<any>;

  public checkyn1: string;
  public checkyn2: string;
  public checkyn3: string;

  constructor(){
    super();

    this.checkbox = [];
    this.readOnly = [];
    this.typeCode = [];
    this.typeCodeLabel = [];

    this.addItem = [];
    this.removeItem = [];
    this.color = [];
    this.checkColor = [];
    this.itemSource = [];
    this.colWidth = [];

    this.checkyn1 = 'N';
    this.checkyn2 = 'Y';
    this.checkyn3 = 'N';
  }

  public inputValid = {
    checkbox: [ValidUtil.required]
  };
}
