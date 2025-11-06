
export class ComTrnVo {

  public chkSel: boolean;
  public userId: string;
  public trnCrsId: string;
  public valdStrYmd: string;
  public valdEndYmd: string;

  constructor(){
    this.chkSel = false;
    this.userId = '';
    this.trnCrsId = '';
    this.valdStrYmd = '';
    this.valdEndYmd = '';
  }

}
