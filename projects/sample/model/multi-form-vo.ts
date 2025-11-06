import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';
import { CmmCodeVo } from 'cmm-lib';
import { CmmLangVo } from 'cmm-lib';

export class MultiFormVo extends DefaultVo {

  public param1: string;
  public param2: string;

  public codeVo: CmmCodeVo;
  public langList: Array<CmmLangVo>;

  constructor(){
    super();

    this.param1 = '';
    this.param2 = '';

    this.codeVo = new CmmCodeVo();
    this.langList = new Array<CmmLangVo>();
  }

  public inputValid = {
    param1: ValidUtil.required,
    param2: ValidUtil.maxLength(3)
  };
}
