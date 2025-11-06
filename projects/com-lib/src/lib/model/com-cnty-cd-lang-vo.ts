import { DefaultVo } from 'cmm-lib';

export class ComCntyCdLangVo extends DefaultVo {
  /** 국가코드 */
  public cntyCd: string;
  /** 국가명 */
  public cntyNm: string;
  /** 제외국가코드 */
  public exCntyCd: string;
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
    this.cntyNm = '';
    this.cntyCd = '';
    this.exCntyCd = '';
    this.chkSel = false;
    this.frstChk = 'on';
    this.inputCds = '';
    this.locale = '';
  }
}
