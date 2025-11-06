import { CmmUploadInf } from 'cmm-lib';
import { DefaultVo } from 'cmm-lib';
import { ItemInf } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';
import { Timestamp } from 'rxjs';

/**
 * 게시판 조회 Vo
 *
 * jsj
 */
export class PotRtmtWorkVo extends DefaultVo {

  public rcptSeq: string;
  public rcptClsCd: string;
  public rcptDt: any;
  public mbrNm: string;
  public mbrId: string;
  public rentlOffCd: string;
  public rcptUsrId: string;
  public mchnId: number;
  public odrStsCd: string;
  public rentBgnYmd: string;
  public rentEndYmd: string;
  public dlvryDt: any;
  public rentlAmt: number;
  public storDt: any;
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
  public brthYmd2: string;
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
  public rentlAmtTotal: number;
  public user_sign: string;
  public examTrm: number;
  public wkLoadUnitCd: string;
  public dutyFreeFuel: string;
  public dlvryCount : string;
  public workCount : string;
  public restEndYmd : string;
  public picFilepath : string;
  public reductionRate : number;

  public wkType: string;
  public wkTypeSelf: string;
  public wkLoad: number;
  public rentlPerd: number;
  public basicRentlAmt: number;
  public basicRentlAmtDis: number;

  public getWkLoadUnitCd: string;

  public phoneMobileNumber: string;
  public mobileNumber: string;
  public phoneNumber: string

  public dt: string;
  public type: string;
  // public mchnId: string;
  public fromDay: string;
  public toDay: string;
  public comments: string;
  public rangeDay: number;

  public searchWork: string;
  public searchGroup: string;
  public searchTotal: string;
  public searchId: string;


  // 운송관련
  public workPlace: string;
  public workLotPlace : string
  public workDtlPlace : string;
  public workTime: any;
  public workMm: string;
  public workDis: number;
  public workAmt: number;

  public continuous: string;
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
    this.brthYmd2 = '';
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
    this.rentlAmtTotal = 0;
    this.rangeDay = 1;
    this.examTrm = 0;
    this.wkLoadUnitCd = '';
    this.dutyFreeFuel = '';
    this.dlvryCount = '';
    this.workCount = '';
    this.restEndYmd = '';
    this.reductionRate = 0;

    this.wkType = '';
    this.wkTypeSelf = '';
    this.wkLoad = 0;
    this.rentlPerd = 1;
    this.basicRentlAmt = 0;
    this.basicRentlAmtDis = 0;

    this.getWkLoadUnitCd = '';

    this.searchWork = '';
    this.searchGroup = '';
    this.searchTotal = '';
    this.searchId = '';

    this.dt = '';
    this.type = '';
    this.fromDay = '';
    this.toDay = '';
    this.comments = '';
  

    this.phoneMobileNumber = '';
    this.mobileNumber = '';
    this.phoneNumber = '';

    this.workPlace = '';
    this.workLotPlace = '';
    this.workDtlPlace = '';
    this.workTime = '';
    this.workMm = '';
    this.workDis = 0;
    this.workAmt = 0;
    this.frstRegstId = '';
    this.frstRgsrDttm = '';
    this.lastChprId = '';
    this.lastChgDttm = '';
    
    this.continuous = 'N';
    this.picFilepath = "";
  }

  public searchValid = {
    mbrNm: ValidUtil.maxLength(50),
    mbrId: ValidUtil.maxLength(50),

    celPhLst: [ValidUtil.maxLength(50), ValidUtil.isNumber],
    rcptUsrId: ValidUtil.maxLength(50),

    rentBgnYmd: ValidUtil.maxLength(50),
    rentEndYmd: ValidUtil.maxLength(50),

    rentlOffCd: ValidUtil.maxLength(50),
    odrStsCd: ValidUtil.maxLength(50),
  };

  public inputValid = {
    userId: [ValidUtil.required],
    mchnId: [ValidUtil.required],
    rangeDay: [ValidUtil.required],
    rentBgnYmd: [ValidUtil.required],
    rentEndYmd: [ValidUtil.required],
    rentlPerd: [ValidUtil.required, ValidUtil.min(1)],
    payAmt: [ValidUtil.isNumber],

  };
}
