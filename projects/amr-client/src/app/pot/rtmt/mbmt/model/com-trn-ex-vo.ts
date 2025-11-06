
export class ComTrnExVo {

  public chkSel: boolean;
  public ycgNo: number;
  public trnTitleNm: string;
  public comment: string;
  public valdStrYmd: string;
  public valdEndYmd: string;
  public trnCd: string;

  constructor(){
    this.chkSel = false;
    this.ycgNo = 0;
    this.trnTitleNm = '';
    this.comment = '';
    this.trnCd = '';
    this.valdStrYmd = '';
    this.valdEndYmd = '';
  }

}
