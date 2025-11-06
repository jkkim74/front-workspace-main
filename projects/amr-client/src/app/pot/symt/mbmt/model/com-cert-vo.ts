
export class ComCertVo {

  public chkSel: boolean;
  public userId: string;
  public certiCd: string;
  public valdStrYmd: string;
  public valdEndYmd: string;

  constructor(){
    this.chkSel = false;
    this.userId = '';
    this.certiCd = '';
    this.valdStrYmd = '';
    this.valdEndYmd = '';
  }

}
