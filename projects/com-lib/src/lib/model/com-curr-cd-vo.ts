import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

export class ComCurrCdVo extends DefaultVo {

  /** 통화명 */
  public currNm: string;
  /** 통화코드 */
  public currCd: string;
  /** 체크박스 */
  public chkSel: boolean;
  /** 최초체크 */
  public frstChk: string;
  /** inputCds */
  public inputCds: string;
  /** locale */
  public locale: string;

  constructor(){
    super();

    this.currCd = '';
    this.currNm = '';
    this.chkSel = false;
    this.frstChk = 'on';
    this.inputCds = '';
    this.locale = '';
  }

  public searchValid = {

  };

}
