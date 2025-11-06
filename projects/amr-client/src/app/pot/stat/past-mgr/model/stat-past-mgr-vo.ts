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
export class StatPastMgrVo extends DefaultVo {

  public rentlOffCd: string;
  public payMethCd: string;
  public workAmdNm: string;
  public mbrNm: string;
  public roadAddr: string;
  public rentBgnYmd: string;
  public rentEndYmd: string;
  public rentlPerd: number;
  public rentlAmtTotal: number;
  public searchIf: string;
  public index: number;
  public searchKeywordFrom2: string;
  public searchKeywordTo2: string;
  public rentlTpCd: string;


  constructor() {
    super();
    this.rentlOffCd = "";
    this.payMethCd = "";
    this.workAmdNm = "";
    this.mbrNm = "";
    this.roadAddr = "";
    this.rentBgnYmd = "";
    this.rentEndYmd = "";
    this.rentlPerd = 0;
    this.rentlAmtTotal = 0;
    this.searchIf = "";
    this.searchKeywordFrom2 = "";
    this.searchKeywordTo2 = "";
    this.rentlTpCd = "";
  }

  public searchValid = {

  };

  public inputValid = {

  };
}
