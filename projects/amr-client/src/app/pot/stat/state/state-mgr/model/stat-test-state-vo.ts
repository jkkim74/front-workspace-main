import { CmmUploadInf } from 'cmm-lib';
import { DefaultVo } from 'cmm-lib';
import { ItemInf } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
 * 게시판 조회 Vo
 *
 * jsj
 */
export class StatTestStateVo extends DefaultVo {

  public list: string[] = [];
  public key: string;
  public rentlOffCd: string;
  private countVal: number;
  private sumVal: number;
  private priceVal: number;
  private countVal1: number;
  private sumVal1: number;
  private priceVal1: number;
  private countVal2: number;
  private sumVal2: number;
  private priceVal2: number;
  private countVal3: number;
  private sumVal3: number;
  private priceVal3: number;
  private countVal4: number;
  private sumVal4: number;
  private priceVal4: number;
  private countVal5: number;
  private sumVal5: number;
  private priceVal5: number;
  private countVal6: number;
  private sumVal6: number;
  private priceVal6: number;
  private countVal7: number;
  private sumVal7: number;
  private priceVal7: number;
  private countVal8: number;
  private sumVal8: number;
  private priceVal8: number;
  private countVal9: number;
  private sumVal9: number;
  private priceVal9: number;
  private countVal10: number;
  private sumVal10: number;
  private priceVal10: number;
  private countVal11: number;
  private sumVal11: number;
  private priceVal11: number;
  private countVal12: number;
  private sumVal12: number;
  private priceVal12: number;
  private countVal13: number;
  private sumVal13: number;
  private priceVal13: number;
  private countVal14: number;
  private sumVal14: number;
  private priceVal14: number;
  public dateType: string;
  public selectDt: string;
  public type: number;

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
  this.key ='';
  this.countVal = 0;
  this.sumVal = 0;
  this.priceVal = 0;
  this.countVal1 = 0;
  this.sumVal1 = 0;
  this.priceVal1 = 0;
  this.countVal2 = 0;
  this.sumVal2 = 0;
  this.priceVal2 = 0;
  this.countVal3 = 0;
  this.sumVal3 = 0;
  this.priceVal3 = 0;
  this.countVal4 = 0;
  this.sumVal4 = 0;
  this.priceVal4 = 0;
  this.countVal5 = 0;
  this.sumVal5 = 0;
  this.priceVal5 = 0;
  this.countVal6 = 0;
  this.sumVal6 = 0;
  this.priceVal6 = 0;
  this.countVal7 = 0;
  this.sumVal7 = 0;
  this.priceVal7 = 0;
  this.countVal8 = 0;
  this.sumVal8 = 0;
  this.priceVal8 = 0;
  this.countVal9 = 0;
  this.sumVal9 = 0;
  this.priceVal9 = 0;
  this.countVal10 = 0;
  this.sumVal10 = 0;
  this.priceVal10 = 0;
  this.countVal11 = 0;
  this.sumVal11 = 0;
  this.priceVal11 = 0;
  this.countVal12 = 0;
  this.sumVal12 = 0;
  this.priceVal12 = 0;
  this.countVal13 = 0;
  this.sumVal13 = 0;
  this.priceVal13 = 0;
  this.countVal14 = 0;
  this.sumVal14 = 0;
  this.priceVal14 = 0;
  this.dateType = 'TOT0002';
  this.selectDt = '';
  this.rentlOffCd = '';
  this.type = 0;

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
