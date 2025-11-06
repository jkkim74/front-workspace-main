import { CmmUploadInf } from 'cmm-lib';
import { DefaultVo } from 'cmm-lib';
import { ItemInf } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
 * 게시판 조회 Vo
 *
 * jsj
 */
export class PotRtmtReceComListVo extends DefaultVo {
  
  public rcptSeq: string;
  public rcptClsCd: string;
  public rcptDt: string;
  public mbrNm: string;
  public mbrId: string;
  public rentlOffCd: string;
  public rcptUsrId: string;
  public mchnId: number;
  public odrStsCd: string;
  public rentBgnYmd: string;
  public rentEndYmd: string;
  public dlvryDt: Date;
  public rentlAmt: number;
  public storDt: Date;
  public payAmt: number;
  public discCode: string;
  public usgTpCd: string;
  public rentWorkVolCd: string;
  public payMethCd: string;
  public depoYmd: string;
  public depoNm: string;
  public workerNm: string;
  public rcptMm: string;
  public userSign: string;
  public signDt: Date;
  public totPrtYn: string;
  public dlvryMm: string;
  public dlayRsnCd: string;
  public storMm: string;
  public initModYn: string;
  public ycgMbrNo: number;
  public delYn: string;
  public celPhFst: string;
  public celPhLst: string;
  public celPhMdl: string;
  public phNoFst: string;
  public phNoLst: string;
  public phNoMdl: string;
  public amdNm: string;
  public mchnCd: string;
  public workNm: string;
  public formNm: string;
  public amdType: string;
  public companyNm: string;
  public mchnGrpNm: string;
  public mchnDtlNm: string;
  public mchnIdntNo: string;
  public mchnStsCd: string;
  public disposalDt: string;
  public dutyFreeFuel: string 
  public mchnHp: string 

  public dlvryPlace: string;
  public dlvryPlaceLot : string
  public dlvryDtlPlace : string;
  public dlvryDate: any;
  public dlvryAgent: string;
  public dlvryAgentMm: string;
  public dlvryDis: number;
  public dlvryAmt: number;

  public roadNoAddr: string;
  public lotNoAddr: string;

  public userNm: string;
  public userId: string;
  
  public phoneMobileNumber: string;
  public brthYmd: string;
  public gndrCd: string;
  public rentlTpCd: string;
  
  /** 최초등록자ID **/
  public frstRegstId: string;
  /** 최초등록일시 **/
  public frstRgsrDttm: string;
  /** 최종변경자ID **/
  public lastChprId: string;
  /** 최종변경일시 **/
  public lastChgDttm: string;
  
  constructor() {
    super();
    this.rnum = 1;
    this.rcptSeq = '';
    this.rcptClsCd = '';
    this.rcptDt = '';
    this.mbrNm = '';
    this.mbrId = '';
    this.rentlOffCd = '';
    this.rcptUsrId = '';
    this.mchnId = 0;
    this.odrStsCd = '';
    this.rentBgnYmd = '';
    this.rentEndYmd = '';
    this.dlvryDt = new Date();
    this.rentlAmt = 0;
    this.storDt = new Date();
    this.payAmt = 0;
    this.discCode = '';
    this.usgTpCd = '';
    this.rentWorkVolCd = '';
    this.payMethCd = '';
    this.depoYmd = '';
    this.depoNm = '';
    this.workerNm = '';
    this.rcptMm = '';
    this.userSign = '';
    this.signDt = new Date();
    this.totPrtYn = '';
    this.dlvryMm = '';
    this.dlayRsnCd = '';
    this.storMm = '';
    this.initModYn = '';
    this.ycgMbrNo = 0;
    this.delYn = '';
    this.celPhFst = '';
    this.celPhLst = '';
    this.celPhMdl = '';
    this.phNoFst = '';
    this.phNoLst = '';
    this.phNoMdl = '';
    this.amdNm = '';
    this.mchnCd = '';
    this.workNm = '';
    this.formNm = '';
    this.amdType = '';
    this.companyNm = '';
    this.mchnGrpNm = '';
    this.mchnDtlNm = '';
    this.mchnIdntNo = '';
    this.mchnStsCd = '';
    this.disposalDt = '';
    this.roadNoAddr = '';
    this.lotNoAddr = '';
    this.dutyFreeFuel = '';
    this.mchnHp = '';

    this.userNm  = '';
    this.userId = '';
    this.phoneMobileNumber = '';
    this.brthYmd = '';
    this.gndrCd = '';
    this.rentlTpCd = '';

    this.frstRegstId = '';
    this.frstRgsrDttm = '';
    this.lastChprId = '';
    this.lastChgDttm = '';

    this.dlvryPlace = '';
    this.dlvryPlaceLot = '';
    this.dlvryDtlPlace = '';
    this.dlvryDate = '';
    this.dlvryAgent = '';
    this.dlvryAgentMm = '';
    this.dlvryDis = 0;
    this.dlvryAmt = 0;
  }
  
  public searchValid = {
    agncyNm: ValidUtil.maxLength(300),
    celPhLst: ValidUtil.isNumber,
  };

  public inputValid = {
    agncyNm: [ValidUtil.required, ValidUtil.maxLength(300)]
  };
}
