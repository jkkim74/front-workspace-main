import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

export class SamtStsaVo extends DefaultVo {

  accId: number;
  accYmd: string;
  accDetail: string;
  accReason: string;
  damageAmt;
  accInjury: number;
  accDeath: number;
  casualties: number;
  ciPr: string;
  ciCo: string;

  mchnId: string;
  reprYmd: string;
  defectNm: string;
  reprRp: string;
  reprCntnts: string;
  paidYn: number;
  paidAmt: number;
  comments: string;
  delYn: string;
  rentlOffCd: string;
  mchnCd: string;
  mchnIdntNo: string;
  mchnStsCd: string;
  mchnGrpNm: string;
  mchnGrpAlias: string;
  mchnDtlNm: string;
  amdNm: string;
  workNm: string;
  formNm: string;
  companyNm: string;
  amdType: string;
  limit: string;
  mchnCmpny: string;
  searchId: string;
  mchnIdSearch : String;

  /** 최초등록자ID **/
  frstRegstId: string;
  /** 최초등록일시 **/
  frstRgsrDttm: string;
  /** 최종변경자ID **/
  lastChprId: string;
  /** 최종변경일시 **/
  lastChgDttm: string;


  constructor() {
    super();

    this.accId = 0;
    this.accYmd = '';
    this.accDetail = '';
    this.accReason = '';
    this.damageAmt = 0;
    this.accInjury = 0;
    this.accDeath = 0;
    this.casualties = 0;
    this.ciPr= '';
    this.ciCo= '';

    this.mchnId = '';
    this.paidYn = 0;
    this.paidAmt = 0;
    this.comments = '';
    this.delYn = '';
    this.rentlOffCd = '';
    this.mchnCd = '';
    this.mchnIdntNo = '';
    this.mchnStsCd = '';
    this.mchnGrpNm = '';
    this.mchnGrpAlias = '';
    this.mchnDtlNm = '';
    this.amdNm = '';
    this.workNm = '';
    this.formNm = '';
    this.companyNm = '';
    this.amdType = '';
    this.limit = '';
    this.mchnCmpny = '';
    this.searchId = '';
    this.mchnIdSearch = ''
  }

  public searchValid = {
    accYmd: ValidUtil.maxLength(300),
    amdNm: ValidUtil.maxLength(300),
    workNm: ValidUtil.maxLength(300),
    mchnGrpNm: ValidUtil.maxLength(300),
    mchnDtlNm: ValidUtil.maxLength(300),
    reprYmd: ValidUtil.maxLength(300),
    reprRp: ValidUtil.maxLength(300),
  };
  
  public registerValid = {
    mchnId: [ValidUtil.required, ValidUtil.maxLength(256)],
    accDetail: [ValidUtil.required, ValidUtil.maxLength(100)],
    accYmd: [ValidUtil.required, ValidUtil.maxLength(256)],
  };
}
