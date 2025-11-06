import { DefaultVo } from './DefaultVo';
import { ValidUtil } from '../utils/ValidUtil';

export class CmmLangVo extends DefaultVo {
  /** 언어내용 */
  public langCn: string;

  constructor(){
    super();

    this.langCd = '';
    this.langCn = '';
  }

  public inputValid = {
    langCd: [ValidUtil.required, ValidUtil.maxLength(2)],
    langCn: [ValidUtil.maxLength(500)]
  };
}
