
export class ComRestVo {

  public chkSel: boolean;
  public mbrNo: string;
  public restCd: string;
  public userId: string;
  public userNm: string;
  public restDtlNm: string;
  public valdStrYmd: string;
  public valdEndYmd: string;

  constructor(){
    this.chkSel = false;
    this.mbrNo = '';
    this.userId = '';
    this.restCd = '';
    this.userNm = '';
    this.restDtlNm = '';
    this.valdStrYmd = '';
    this.valdEndYmd = '';
  }

}
