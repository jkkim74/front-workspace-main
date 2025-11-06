import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
 * 항구공항Vo는 지역코드Vo로 통합(미사용)
 */
export class ComPortAirptCdVo extends DefaultVo {

  /** 항구공항코드명 */
  public portAirptNm: string;
  /** 항구공항코드 */
  public portAirptCd: string;
  /** 항구공항구분코드 */
  public portAirptTpCd: string;
  /** 항구공항구분코드 명*/
  public portAirptTpCdNm: string;
  /** 최초여부*/
  public frstChk: string;
  /** 체크박스 */
  public chkSel: boolean;
  /** inputCds */
  public inputCds: string;
  /** locale */
  public locale: string;

  constructor(){

    super();
    this.portAirptNm = '';
    this.portAirptCd = '';
    this.portAirptTpCd = '';
    this.portAirptTpCdNm = '';
    this.frstChk = 'on';
    this.chkSel = false;
    this.inputCds = '';
    this.locale = '';
  }
}
