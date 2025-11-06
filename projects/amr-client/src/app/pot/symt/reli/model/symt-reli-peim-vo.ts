import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

export class SymtReliPeimVo extends DefaultVo {

  ctMchnId: number;
  ctRcptSeq: number;
  ctrentlPerd: number;
  ctYcgMbrNo: number;
  ctPayAmt: number;
  ctInsrCd: number;
  ctMchnDtlNM: string;
  mchnGrpNm: string;
  amdNm: string;
  mchnId: number;
  rentlAmt: number;
  ctMbrNo: number;
  rentl_pred: number;
  accYmd: string;
  mchnDtlNm: string;
  accDetail: string;
  accReason: string;
  damageAmt: number; // Use BigDecimal or string if precision is crucial
  accInjury: number;
  accDeath: number;
  ctPurchsAmt: number;
  ctAllRus: number;
  ctRus1: number;
  ctRus2: number;
  ctRus3: number;
  ctRus4: number;
  ctRus5: number;
  ctRus99: number;
  searchYmd : string;
  ciPr: string;
  ciCo: string;
  totalM2 : number;
  totalHa : number;
  sumHa: number;
  finalNm: string;
  casualties : number;
  reprAmt : number;
  daysUsed : number;
  avgRentlAmt : number;

  constructor() {
    super();

    this.ctMchnId = 0;
    this.ctRcptSeq = 0;
    this.ctrentlPerd = 0;
    this.ctYcgMbrNo = 0;
    this.ctPayAmt = 0;
    this.ctInsrCd = 0;
    this.ctMchnDtlNM ='';
    this.mchnGrpNm='';
    this.amdNm='';
    this.mchnId = 0;
    this.rentlAmt = 0;
    this.ctMbrNo = 0;
    this.rentl_pred = 0;
    this.accYmd='';
    this.mchnDtlNm='';
    this.accDetail='';
    this.accReason='';
    this.damageAmt  = 0;// Use BigDecimal or string if precision is crucial
    this.accInjury = 0;
    this.accDeath = 0;
    this.ctPurchsAmt = 0;
    this.ctAllRus = 0;
    this.ctRus1 = 0;
    this.ctRus2 = 0;
    this.ctRus3 = 0;
    this.ctRus4 = 0;
    this.ctRus5 = 0;
    this.ctRus99 = 0;
    this.searchYmd='';
    this.ciCo ='';
    this.ciPr = '';
    this.totalM2 = 0;
    this.totalHa = 0;
    this.sumHa = 0;
    this.finalNm ='';
    this.casualties =0;
    this.reprAmt =0;
    this.daysUsed = 0;
    this.avgRentlAmt = 0;
  }

  public searchValid = {
    searchYmd: ValidUtil.maxLength(300),
  };
  
}
