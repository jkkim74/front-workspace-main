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
export class StatRentalStateVo extends DefaultVo {

  public list : string[] = [];
  public year: string; 
  public selectDt : string;
  public dtSeconds : string;
  public dateType: string;
  public rentlOffCd: string;
  
  public yearFirstInput: string;
  public yearEndInput: string;

  /** 첨부파일 목록 */
  public fileList: CmmUploadInf[];
  public fileList2: CmmUploadInf[];

  /** 최초등록자ID **/
  public frstRegstId: string;
  /** 최초등록일시 **/
  public frstRgsrDttm: string;
  /** 최종변경자ID **/
  public lastChprId: string;
  /** 최종변경일시 **/
  public lastChgDttm: string;


  constructor(){
    super();

  this.list = [];
  this.year = '';
  this.dtSeconds = '';
  this.dateType = 'TOT0002';
  
  this.yearFirstInput = new Date().getFullYear.toString();
  this.yearEndInput = new Date().getFullYear.toString();

  this.selectDt = '';
  this.rentlOffCd = '';

  this.frstRegstId = '';
  this.frstRgsrDttm = '';
  this.lastChprId = '';
  this.lastChgDttm = '';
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
