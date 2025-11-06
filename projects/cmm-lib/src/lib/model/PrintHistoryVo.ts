import { DefaultVo } from "./DefaultVo";

/**
 * 게시판 조회 Vo
 *
 * jsj
 */
export class PrintHistoryVo extends DefaultVo {

  public printNo: number;

  public printNm: string;

  public prvcYn: string;

  public printTypeCd: string;

  public frstRgsrDttm: string;
  

  constructor() {
    super();
    this.printNm = "";
    this.prvcYn = "";
    this.printTypeCd = "";
    this.frstRgsrDttm = "";
    this.printNo = 0;
  }

  public searchValid = {

  };

  public inputValid = {

  };
}