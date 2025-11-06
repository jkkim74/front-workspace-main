import { CmmLangVo, DefaultVo } from 'cmm-lib';

export class ComScrnIdVo extends DefaultVo {

  /**  !==라벨 명==!*/
  public lblNm: string;
  /** ID du libellé !==라벨 아이디==!*/
  public lblId: string;
  /** 언어목록 */
  public langList: Array<CmmLangVo>;
  
  constructor(){
    super();

    this.lblNm = '';
    this.lblId = '';
    
    this.langList = new Array<CmmLangVo>();
  }

}
