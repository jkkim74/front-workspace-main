import { CmmUploadInf } from 'cmm-lib';
import { DefaultVo } from 'cmm-lib';
import { ItemInf } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
 * 게시판 조회 Vo
 *
 * jsj
 */
export class PotPrtmtBupaVo extends DefaultVo {

  // public ntarSrno: number;
  public agncyId: number;
  public agncyNm: string;
  public reptNm: string;
  public bizRegNo: string;
  public reptPhNo: string;
  public faxNo: string;
  public hmPage: string;
  public chrgrNm: string;
  public chrgrPhNo: string;
  public chrgrEMail: string;
  public lotNoAddr: string;
  public roadNoAddr: string;
  public zipCode: string;
  public dtlAddr: string;
  public delYn: string;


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
    this.agncyId = 0;
    this.agncyNm = '';
    this.reptNm = '';
    this.bizRegNo = '';
    this.reptPhNo = '';
    this.faxNo = '';
    this.hmPage = '';
    this.chrgrNm = '';
    this.chrgrPhNo = '';
    this.chrgrEMail = '';
    this.lotNoAddr = '';
    this.roadNoAddr = '';
    this.zipCode = '';
    this.dtlAddr = '';
    this.delYn = '';


    this.frstRegstId = '';
    this.frstRgsrDttm = '';
    this.lastChprId = '';
    this.lastChgDttm = '';
  }

  public searchValid = {
    agncyNm: ValidUtil.maxLength(300),
  };
  
  public inputValid = {
    agncyNm: [ValidUtil.required, ValidUtil.maxLength(50), ValidUtil.minLength(2)],
    reptNm: [ValidUtil.maxLength(50)],
    chrgrNm: [ValidUtil.maxLength(50)],
    bizRegNo: [ValidUtil.bizNumber, ValidUtil.maxLength(12)],
    reptPhNo: ValidUtil.telNumber,
    faxNo: ValidUtil.telNumber,
    chrgrPhNo: ValidUtil.telNumber,
    chrgrEMail: ValidUtil.email,
  };
}
