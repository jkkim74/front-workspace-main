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
export class StatRemeStateVo extends DefaultVo {

  public list : string[] = [];
  public key: number;
  private total_addr: number;
  public kam_addr: number;
  public ga_addr : number;
  public bo_addr : number;
  public young_addr : number;
  public young_mun_addr : number;
  public yu_addr : number;
  public eu_addr : number;
  public ji_addr : number;
  public poung_addr : number;
  public huo_addr : number;
  public ye_addr : number;
  public houng_addr : number;
  public other_addr : number;
  public dateType: string;
  public selectDt : string;
  public lotNoAddr : string;
  public type: number;
  public year: number;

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
    this.key = 0;
    this.total_addr = 0;
    this.kam_addr= 0;
    this.ga_addr = 0; 
    this.bo_addr = 0; 
    this.young_addr = 0; 
    this.young_mun_addr = 0; 
    this.yu_addr = 0; 
    this.eu_addr = 0;
    this.ji_addr = 0;
    this.poung_addr = 0;
    this.huo_addr = 0;
    this.ye_addr = 0;
    this.houng_addr = 0;
    this.other_addr = 0;
    this.selectDt = '';
    this.dateType = "";
    this.lotNoAddr = '';
    this.type = 0;
    this.year = 0;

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
