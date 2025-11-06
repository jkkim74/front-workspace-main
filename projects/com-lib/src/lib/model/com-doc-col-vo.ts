import { DefaultVo } from 'cmm-lib';

export class ComDocColVo extends DefaultVo {

  public docTmplCd: string;
  public sctnCd: string;
  public colId: string;
  public colNm: string;
  public enlrColYn: string;
  public subGrpCd: string;
  public subGrpCdNm: string;
  public trgtColNm: string;

  constructor() {
    super();
    this.docTmplCd = '';
    this.sctnCd = '';
    this.colId = '';
    this.colNm = '';
    this.enlrColYn = '';
    this.subGrpCd = '';
    this.subGrpCdNm = '';
    this.trgtColNm = '';
  }
}
