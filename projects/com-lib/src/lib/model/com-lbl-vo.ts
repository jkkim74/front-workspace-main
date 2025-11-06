import { CmmLangVo, DefaultVo } from 'cmm-lib';

export class ComLblVo extends DefaultVo {

  public lblNm: string;
  public lblId: string;
  public langList: Array<CmmLangVo>;
  
  constructor() {
    super();

    this.lblNm = '';
    this.lblId = '';
    
    this.langList = new Array<CmmLangVo>();
  }

}
