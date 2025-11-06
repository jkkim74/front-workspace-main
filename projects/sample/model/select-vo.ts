import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

export class SelectVo extends DefaultVo {

  public selectbox: string;
  public readOnly: string;
  public typeCode: string;
  public typeCodeLabel: string;

  public addAll: string;
  public addSelect: string;
  public removeItem: string;
  public searchable: string;
  public itemSource: string;
  public changed: string;
  public multiselect: string;

  public selectbox2: string;
  public readOnly2: string;
  public autocomplete: string;
  public iconSelect: string;
  public modalSelect: string;

  constructor(){
    super();

    this.selectbox = '';
    this.readOnly = '';
    this.typeCode = '';
    this.typeCodeLabel = '';

    this.addAll = '';
    this.addSelect = '';
    this.removeItem = '';
    this.searchable = '';
    this.itemSource = '';
    this.changed = '';
    this.multiselect = '';

    this.selectbox2 = '';
    this.readOnly2 = '';
    this.autocomplete = '';
    this.iconSelect = '';
    this.modalSelect = '';
  }

  public inputValid = {
    addSelect: [ValidUtil.required]
  };
}
