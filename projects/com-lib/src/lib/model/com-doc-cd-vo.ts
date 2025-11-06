import { DefaultVo } from 'cmm-lib';

export class ComDocCdVo extends DefaultVo {
  /** 문서코드 */
  public docCd: string;
  /** 문서명 */
  public docNm: string;  
  /** 기관코드 */
  public ittCd: string;
  /** 기관명 */
  public ittNm: string;
  /** locale */
  public locale: string;

  constructor(){
    super();
    this.docCd = '';
    this.docNm = '';
    this.ittCd = '';
    this.ittNm = '';
    this.locale = '';
  }
}
