import { CmmUploadInf } from 'cmm-lib';
import { DefaultVo } from 'cmm-lib';
import { ItemInf } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
 * 게시판 조회 Vo
 *
 * jsj
 */
export class PotRtmtTrngVo extends DefaultVo {

  // public ntarSrno: number;
  public trnCrsId: number;
  public trnCrsCd: string;
  public trnTrsYr: string;
  public trnCrsTm: number;
  public trnTitleNm: string;
  public trnStrYmd: string;
  public trnEndYmd: string;
  public trnPlace: string;
  public trnTime: string;
  public trnAppYmd: string;
  public rcvStrYmd: string;
  public rcvEndYmd: string;
  public effStrYmd: string;
  public effEndYmd: string;
  public trnCap: number;
  public trnCntnt: string;
  public trnSttCd: string;

  public trnProfAtchFileId: string;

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

    // this.ntarSrno = 0;
    this.trnCrsId = 0;
    this.trnCrsCd = '';
    this.trnTrsYr = '';
    this.trnCrsTm = 0;
    this.trnTitleNm = '';
    this.trnStrYmd = '';
    this.trnEndYmd = '';
    this.trnPlace = '';
    this.trnTime = '';
    this.trnAppYmd = '';
    this.rcvStrYmd = '';
    this.rcvEndYmd = '';
    this.effStrYmd = '';
    this.effEndYmd = '';
    this.trnCap = 0;
    this.trnCntnt = '';

    this.trnProfAtchFileId = '';

    this.frstRegstId = '';
    this.frstRgsrDttm = '';
    this.lastChprId = '';
    this.lastChgDttm = '';
    this.trnSttCd = '';
  }

  public searchValid = {
    trnTitleNm: ValidUtil.maxLength(300),
    trnTrsYr: ValidUtil.maxLength(300),
    trnCrsCd: ValidUtil.maxLength(300),
    trnSttCd: ValidUtil.maxLength(300),
  };

  public inputValid = {
    trnCrsCd: [ValidUtil.required, ValidUtil.maxLength(300)],
    trnTrsYr: [ValidUtil.required, ValidUtil.maxLength(300)],
    trnCrsTm: [ValidUtil.required, ValidUtil.maxLength(300)],
    trnTitleNm: [ValidUtil.required, ValidUtil.maxLength(300)],
    trnSttCd: [ValidUtil.required, ValidUtil.maxLength(300)],
    // trnStrYmd: [ValidUtil.required, ValidUtil.maxLength(300)],
    // trnEndYmd: [ValidUtil.required, ValidUtil.maxLength(300)],
    // effStrYmd: [ValidUtil.required, ValidUtil.maxLength(300)],
    // effEndYmd: [ValidUtil.required, ValidUtil.maxLength(300)],
  };
}
