import { DefaultVo } from './DefaultVo';
import { ValidUtil } from '../utils/ValidUtil';
import { CmmLangVo } from './cmm-lang-vo';

export class CmmDetailCodeVo extends DefaultVo {

  /** 공통코드 */
  public comnCd: string;
  /** 공통코드명 */
  public comnCdNm: string;
  

  /** 코드유효값 */
  public cdVdval: string;
  /** 코드유효값명 */
  public cdVdvalNm: string;
  
  /** 체크박스 */
  public chkSel: boolean;
  /** 최초체크 */
  public frstChk: string;
  /** inputCds */
  public inputCds: string;
  /** locale */
  public locale: string;
  /** 상위코드 */
  public uprComnCd: string;
  /** 상위코드유효값 */
  public uprCdVdval: string;
  /** 사용여부 */
  public useYn: string;
  /** 언어목록 */
  public langList: Array<CmmLangVo>;

  constructor(){
    super();

    this.comnCd = '';
    this.useYn = '';
    this.cdVdval = '';
    this.cdVdvalNm = '';
    this.comnCdNm = '';
    this.chkSel = false;
    this.frstChk = 'on';
    this.inputCds = '';
    this.locale = '';
    this.uprComnCd = '';
    this.uprCdVdval = '';
    this.langList = new Array<CmmLangVo>();
  }

  public comDetailCodeValid = {
    comnCd: [ValidUtil.minLength(6), ValidUtil.maxLength(6)],
    comnNm: ValidUtil.maxLength(30)
  };
}
