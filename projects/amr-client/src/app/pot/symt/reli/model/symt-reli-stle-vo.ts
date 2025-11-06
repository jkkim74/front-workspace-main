import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

export class SymtReliStleVo extends DefaultVo {

  mchnId?: number;
  mchnCd?: string;
  rentlOffCd?: string;
  mchnIdntNo?: string;
  mchnStsCd?: string;
  disposalDt?: Date;
  mchnGrpNm?: string;
  mchnDtlNm?: string;
  spptGovCd?: string;
  spptBizCd?: string;
  spptBizDtl?: string;
  purchsYmd?: string;
  purchsAmt?: number;
  govSpptRate?: number;
  prvSpptRate?: number;
  ctySpptRate?: number;
  etcRate?: number;
  smplDesc?: string;
  picFilepath?: string;
  usgAidCd?: string;
  rentlTpCd?: string;
  womFrndYn?: string;
  usgTpCd?: string;
  wrkTpCd?: string;
  spptCrps?: string;
  pwrSrcCd?: string;
  leglTrm?: number;
  drblTrm?: number;
  oprtTpCd?: string;
  rsvsTpCd?: string;
  rentlAmt?: number;
  wrkPerHr?: number;
  wrkAgntAmt?: number;
  maxDlyWrk?: number;
  wrkUnit?: string;
  dlyRentlCnt?: number;
  maxRentlCnt?: number;
  examTrm?: number;
  cntnRentlCnt?: number;
  insrSbjtCd?: string;
  trnSbjtYn?: string;
  trnCrsNm?: string;
  certiNm?: string;
  satRentlYn?: string;
  sunRentlYn?: string;
  holiRentlYn?: string;
  nongcallId?: string;
  instlYmd?: string;
  delYn?: string;
  amdNm?: string;
  amdType?: string;
  workNm?: string;
  companyNm?: string;
  mchnFormNm?: string;
  rentlPred?: number;
  ycgMbrNo?: number;
  sumMale?: number;
  sumFemale?: number;
  totalGender?: number;
  realSumMale?: number;
  realSumFemale?: number;
  realTotalGender?: number;
  managementNo?: string;
  longgrpTpCd?: string;
  longgrpNm?: string;
	longStrYmd?: string;
	longEndYmd?: string;
  govSpptRateOne ?: number;
  prvSpptRateOne ?: number;
  etcRateOne ?: number;
  location1 ?: number;
  location2 ?: number;
  zero?:number;
  sumMchnId? : number;
  graphSelect: string;
  mchnGrpNmCount : number;
  mchnIdCount : number;
  ycgMbrNoCount : number;
  rentlPredSum : number;
  dlvryTypeSum : number;
  wkLoadSum : number;
  payAmtSum : number;
  dlvryAmtSum : number;
  sumAmt : number;
  payMethCdSum : number;
  mchnFormNmCount : number;

  constructor(){
    super();

    this.mchnId = undefined;
    this.mchnCd = '';
    this.rentlOffCd = '';
    this.mchnIdntNo = '';
    this.mchnStsCd = '';
    this.disposalDt = undefined;
    this.mchnGrpNm = '';
    this.mchnDtlNm = '';
    this.spptGovCd = '';
    this.spptBizCd = '';
    this.spptBizDtl = '';
    this.purchsYmd = '';
    this.purchsAmt = undefined;
    this.govSpptRate = undefined;
    this.prvSpptRate = undefined;
    this.ctySpptRate = undefined;
    this.etcRate = undefined;
    this.smplDesc = '';
    this.picFilepath = '';
    this.usgAidCd = '';
    this.rentlTpCd = '';
    this.womFrndYn = '';
    this.usgTpCd = '';
    this.wrkTpCd = '';
    this.spptCrps = '';
    this.pwrSrcCd = '';
    this.leglTrm = undefined;
    this.drblTrm = undefined;
    this.oprtTpCd = '';
    this.rsvsTpCd = '';
    this.rentlAmt = undefined;
    this.wrkPerHr = undefined;
    this.wrkAgntAmt = undefined;
    this.maxDlyWrk = undefined;
    this.wrkUnit = '';
    this.dlyRentlCnt = undefined;
    this.maxRentlCnt = undefined;
    this.examTrm = undefined;
    this.cntnRentlCnt = undefined;
    this.insrSbjtCd = '';
    this.trnSbjtYn = '';
    this.trnCrsNm = '';
    this.certiNm = '';
    this.satRentlYn = '';
    this.sunRentlYn = '';
    this.holiRentlYn = '';
    this.nongcallId = '';
    this.instlYmd = '';
    this.delYn = '';
    this.amdNm = '';
    this.amdType = '';
    this.workNm = '';
    this.companyNm = '';
    this.rentlPred = undefined;
    this.ycgMbrNo = undefined;
    this.sumMale = undefined;
    this.sumFemale = undefined;
    this.totalGender = undefined;
    this.realSumMale = undefined;
    this.realSumFemale = undefined;
    this.realTotalGender = undefined;
    this.managementNo = '';
    this.longgrpTpCd ='';
    this.longgrpNm ='';
    this.longStrYmd ='';
    this.longEndYmd ='';
    this.govSpptRateOne = undefined;
    this.prvSpptRateOne = undefined;
    this.etcRateOne = undefined;
    this.location1 = undefined;
    this.location2 = undefined;
    this.zero = undefined;
    this.sumMchnId = 0;
    this.graphSelect ='STLE001'
    this.mchnGrpNmCount = 0;
    this.mchnIdCount = 0;
    this.ycgMbrNoCount = 0;
    this.rentlPredSum = 0;
    this.dlvryTypeSum = 0;
    this.wkLoadSum = 0;
    this.payAmtSum = 0;
    this.dlvryAmtSum = 0;
    this.sumAmt = 0;
    this.payMethCdSum = 0;
    this.mchnFormNmCount = 0;

  }

  public searchValid = {
    rentBgnYmd: [ValidUtil.maxLength(50)],
  };

  public registerValid = {
    bsopClsfCd: [ValidUtil.required, ValidUtil.maxLength(3)],
    prmtId: [ValidUtil.required, ValidUtil.maxLength(50)],
    aplyStrtDt: [ValidUtil.required, ValidUtil.maxLength(10)],
    aplyEndDt: [ValidUtil.required, ValidUtil.maxLength(10)],
    prmtValCn : [ValidUtil.required, ValidUtil.maxLength(256)],
    prmtDesc: [ValidUtil.maxLength(512)],
    prmtNm: [ValidUtil.required, ValidUtil.maxLength(512)]
  };
}
