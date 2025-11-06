import { CmmUploadInf } from 'cmm-lib';
import { DefaultVo } from 'cmm-lib';
import { ItemInf } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';
import { Timestamp } from 'rxjs';
import internal from 'stream';

/**
 * 게시판 조회 Vo
 *
 * jsj
 */
export class StatPrintHistoryVo extends DefaultVo {

  public printNo: number;

  public printNm: string;

  public prvcYn: string;

  public printTypeCd: string;

  public frstRgsrDttm: string;

  public frstRegstId: string;
  

  constructor() {
    super();
    this.printNm = "";
    this.prvcYn = "";
    this.printTypeCd = "";
    this.frstRgsrDttm = "";
    this.frstRegstId = "";
    this.printNo = 0;
  }

  public searchValid = {

  };

  public inputValid = {

  };
}
