import { CmmUploadInf } from "cmm-lib";
import { DefaultVo } from "cmm-lib";
import { ItemInf } from "cmm-lib";
import { ValidUtil } from "cmm-lib";
import { Timestamp } from "rxjs";
import internal from "stream";

/**
 * 게시판 조회 Vo
 *
 * jsj
 */
export class StatTestStateVo extends DefaultVo {
  public list: string[] = [];
  public key: string;
  public selectDt: string;
  public dateType: string;
  public rentlOffCd: string;
  public type: number;
  public index: number;
  private deli_1 : number;
	private deli_2 : number;
	private deli_3 : number;
	private deli_4 : number;
	private deli_5 : number;
	private deli_6 : number;
	private deli_7 : number;
	private deli_8 : number;
	private deli_9 : number;
	private deli_10 : number;

  constructor() {
    super();

    this.list = [];
    this.key = "";
    this.selectDt = "";
    this.dateType = "TOT0002";
    this.type = 0;
    this.index = 0;
    this.deli_1 = 0;
    this.deli_2 = 0;
    this.deli_3 = 0;
    this.deli_4 = 0;
    this.deli_5 = 0;
    this.deli_6 = 0;
    this.deli_7 = 0;
    this.deli_8 = 0;
    this.deli_9 = 0;
    this.deli_10 = 0;
  }

  public searchValid = {
    // trnTitleNm: ValidUtil.maxLength(300),
    // trnTrsYr: ValidUtil.maxLength(300),
    // trnCrsCd: ValidUtil.maxLength(300),
    // trnSttCd: ValidUtil.maxLength(300),
  };

  public inputValid = {
    // trnCrsCd: [ValidUtil.required, ValidUtil.maxLength(300)],
    // trnTrsYr: [ValidUtil.required, ValidUtil.maxLength(300)],
    // trnCrsTm: [ValidUtil.required, ValidUtil.maxLength(300)],
    // trnTitleNm: [ValidUtil.required, ValidUtil.maxLength(300)],
    // trnSttCd: [ValidUtil.required, ValidUtil.maxLength(300)],
    // trnStrYmd: [ValidUtil.required, ValidUtil.maxLength(300)],
    // trnEndYmd: [ValidUtil.required, ValidUtil.maxLength(300)],
    // effStrYmd: [ValidUtil.required, ValidUtil.maxLength(300)],
    // effEndYmd: [ValidUtil.required, ValidUtil.maxLength(300)],
  };
}
