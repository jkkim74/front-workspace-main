import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

export class TextareaVo extends DefaultVo {

  public textarea: string;
  public readOnly: string;
  public maxLength: string;
  public maxByte: string;
  public readArea: string;

  public rows: string;
  public mentionStr: string;
  public mentionObj: string;

  constructor(){
    super();

    this.textarea = '';
    this.readOnly = '';
    this.maxLength = '';
    this.maxByte = '';
    this.readArea = '';

    this.rows = '';
    this.mentionStr = '';
    this.mentionObj = '';
  }

  public inputValid = {
    maxLength: [ValidUtil.maxLength(50)],
    maxByte: [ValidUtil.byteMax(50)]
  };
}
