import { CmmUploadInf } from 'cmm-lib';
import { DefaultVo } from 'cmm-lib';
import { ItemInf } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
 * 게시판 조회 Vo
 *
 * jsj
 */
export class PotRtmtReceComVo extends DefaultVo {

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
  public dlvryDt: string;
  public rentlAmt: number;
  public workLoad: number;
  public storDt: string;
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
  public signDt: string;
  public totPrtYn: string;
  public dlvryMm: string;
  public dlayRsnCd: string;
  public storMm: string;
  public initModYn: string;
  public ycgMbrNo: number;
  public delYn: string;
  public ycgNo: string;
  public userId: string;
  public admDongNm: string;
  public brthYmd: string;
  public celPhFst: string;
  public celPhLst: string;
  public celPhMdl: string;
  public emlAddr: string;
  public frmLndAddr: string;
  public gndrCd: string;
  public lotNoAddr: string;
  public mbrLvlCd: string;
  public phNoFst: string;
  public phNoLst: string;
  public phNoMdl: string;
  public rentlOffCdArp: string;
  public roadNoAddr: string;
  public userDesc: string;
  public userNm: string;
  public userSttsCd: string;
  public widrwDt: string;
  public widrwRsn: string;
  public zipCode: string;
  public mbspProfAtchFileId: string;
  public dtlAddr: string;
  public orgnMgmtCd: string;
  public mchnCd: string;
  public rentlOffCdMc: string;
  public mchnIdntNo: string;
  public mchnGrpNm: string;
  public mchnDtlNm: string;
  public amdNo: string;
  public amdCd: string;
  public amdNm: string;
  public workCd: string;
  public workNm: string;
  public formCd: string;
  public formNm: string;
  public companyCd: string;
  public companyNm: string;
  public amdType: string;
  public examTrm: number;
  public wkLoadUnitCd: string;
  public rentlAmtTotal: number;
  public dutyFreeFuel: string;
  public waiverTypeCd: string;
  public mchnHp: string;
  public rentlTpCd: string;

  public wkType: string;
  public wkTypeSelf: string;
  public wkLoad: number;
  public dlvryType: string;
  public rentlPerd: number;
  public basicRentlAmt: number;
  public basicRentlAmtDis: number;

  public getWkLoadUnitCd: string;
    
  public phoneMobileNumber: string;
  public mobileNumber: string;
  public phoneNumber: string;
  public reductionRate: number;
  public dlvryCount: number;

  // 운송관련
  public dlvryPlace: string;
  public dlvryDate: string;
  public dlvryAgent: string;
  public dlvryAgentMm: string;
  public dlvryAmt: number;
  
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
    this.dlvryDt = '';
    this.rentlAmt = 0;
    this.workLoad = 0;
    this.storDt = '';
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
    this.signDt = '';
    this.totPrtYn = '';
    this.dlvryMm = '';
    this.dlayRsnCd = '';
    this.storMm = '';
    this.initModYn = '';
    this.ycgMbrNo = 0;
    this.delYn = '';
    this.ycgNo = '';
    this.userId = '';
    this.admDongNm = '';
    this.brthYmd = '';
    this.celPhFst = '';
    this.celPhLst = '';
    this.celPhMdl = '';
    this.emlAddr = '';
    this.frmLndAddr = '';
    this.gndrCd = '';
    this.lotNoAddr = '';
    this.mbrLvlCd = '';
    this.phNoFst = '';
    this.phNoLst = '';
    this.phNoMdl = '';
    this.rentlOffCdArp = '';
    this.roadNoAddr = '';
    this.userDesc = '';
    this.userNm = '';
    this.userSttsCd = '';
    this.widrwDt = '';
    this.widrwRsn = '';
    this.zipCode = '';
    this.mbspProfAtchFileId = '';
    this.dtlAddr = '';
    this.orgnMgmtCd = '';
    this.mchnCd = '';
    this.rentlOffCdMc = '';
    this.mchnIdntNo = '';
    this.mchnGrpNm = '';
    this.mchnDtlNm = '';
    this.amdNo = '';
    this.amdCd = '';
    this.amdNm = '';
    this.workCd = '';
    this.workNm = '';
    this.formCd = '';
    this.formNm = '';
    this.companyCd = '';
    this.companyNm = '';
    this.amdType = '';
    this.examTrm = 0;
    this.wkLoadUnitCd = '';
    this.rentlAmtTotal = 0;
    this.dutyFreeFuel = '';
    this.mchnHp = '';
    this.reductionRate = 0;
    this.waiverTypeCd = '';
    this.rentlTpCd = '';

    this.wkType = '';
    this.wkTypeSelf = '';
    this.wkLoad = 0;
    this.dlvryType = '';
    this.rentlPerd = 1;
    this.basicRentlAmt = 0;
    this.basicRentlAmtDis = 0;

    this.getWkLoadUnitCd = '';

    this.phoneMobileNumber = '';
    this.mobileNumber = '';
    this.phoneNumber = '';

    this.dlvryPlace = '';
    this.dlvryDate = '';
    this.dlvryAgent = '';
    this.dlvryAgentMm = '';
    this.dlvryAmt= 0;
    this.dlvryCount= 0;


    this.frstRegstId = '';
    this.frstRgsrDttm = '';
    this.lastChprId = '';
    this.lastChgDttm = '';
  }
  
  public searchValid = {
    agncyNm: ValidUtil.maxLength(300),
  };

  public inputValid = {
    agncyNm: [ValidUtil.required, ValidUtil.maxLength(300)]
  };
}
