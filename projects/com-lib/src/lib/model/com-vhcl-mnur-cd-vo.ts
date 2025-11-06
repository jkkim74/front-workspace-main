import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

export class ComVhclMnurCdVo extends DefaultVo {
  /** 차량제조사코드 */
  public vhclMnurCd: string;
  /** 차량제조사명 */
  public vhclMnurNm: string;

  constructor(){
    super();

    this.vhclMnurCd = '';
    this.vhclMnurNm = '';
  }

  public searchValid = {
    vhclMnurCd: ValidUtil.maxLength(4),
    vhclMnurNm: ValidUtil.maxLength(255)
  };

  public inputValid = {
    vhclMnurCd: [ValidUtil.required, ValidUtil.maxLength(4)],
    vhclMnurNm: ValidUtil.maxLength(255)
  };
}
