
export class ComInsrVo {

  public chkSel: boolean;
  public mbrNo: string;
  public insrCd: string;
  public userId: string;
  public userNm: string;
  public insrDtlNm: string;
  public valdStrYmd: string;
  public valdEndYmd: string;

  constructor(){
    this.chkSel = false;
    this.mbrNo = '';
    this.userId = '';
    this.insrCd = '';
    this.userNm = '';
    this.insrDtlNm = '';
    this.valdStrYmd = '';
    this.valdEndYmd = '';
  }

}
