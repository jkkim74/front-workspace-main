import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

export class ComVhclMdlCdVo extends DefaultVo {
  /** 차량모델코드 */
  public vhclMdlCd: string;
  /** 차량모델명 */
  public vhclMdlNm: string;
  /** 차량제조사코드 */
  public vhclMnurCd: string;

  constructor(){
    super();

    this.vhclMdlCd = '';
    this.vhclMdlNm = '';
    this.vhclMnurCd = '';
  }

  public searchValid = {
    vhclMdlCd: ValidUtil.maxLength(9),
    vhclMdlNm: ValidUtil.maxLength(255),
    vhclMnurCd: ValidUtil.maxLength(4)
  };

  public inputValid = {
    vhclMdlCd: [ValidUtil.required, ValidUtil.maxLength(9)],
    vhclMdlNm: ValidUtil.maxLength(255),
    vhclMnurCd: [ValidUtil.required, ValidUtil.maxLength(4)]
  };
}
