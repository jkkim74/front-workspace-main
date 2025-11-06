import { CmmUploadInf } from 'cmm-lib';
import { DefaultVo } from 'cmm-lib';
import { ItemInf } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
 * 게시판 조회 Vo
 *
 * jsj
 */
export class PotPtmtRepaToursVo extends DefaultVo {

  public reprRcptId: number;
  public mchnNm: string;
  public reprYmd: string;
  public defectNm: string;
  public reprRp: string;
  public reprCntnts: string;
  public paidYn: number;
  public paidAmt: number;
  public comments: string;
  public delYn: string;
  public rentlOffCd: string;
  public mchnCd: string;
  public mchnIdntNo: string;
  public mchnStsCd: string;
  public mchnGrpNm: string;
  public mchnGrpAlias: string;
  public mchnDtlNm: string;
  public amdNm: string;
  public workNm: string;
  public formNm: string;
  public companyNm: string;
  public amdType: string;
  public limit: string;
  public mchnCmpny: string;
  public searchId: string;
  public ycgNo: string;
  public mobileNumber: string;
  public phoneNumber: string;
  public phoneMobileNumber: string;
  public gndrCd: string;
  public reprDist: string;

  public userSttsCd: string;
  public ycgMbrNo: number;
  public mbrId: string;
  public mbrNm: string;
  public discCode: string;
  public workerNm: string;
  public examTrm: number;
  public userDesc: string;
  public mbrLvlCd: string;
  public dtlAddr: string;
  public roadNoAddr: string;
  public lotNoAddr: string;
  public zipCode: string;
  public rentlOffCdArp: string;
  public celPhMdl: string;
  public phNoMdl: string;
  public brthYmd: string;
  public brthYmd2: string;
  public userId: string;
  public userNm: string;

  public userYn: string;
  public depoYmd: string;
  public freeAmt: number;
  public unfreeAmt: number;
  public depoAmt: number;
  public depoNm: string;
  public payMethCd: string;
  public outAmt: number;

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

    this.reprRcptId = 0;
    this.mchnNm = '';
    this.reprYmd = '';
    this.defectNm = '';
    this.reprRp = '';
    this.reprCntnts = '';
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
    this.ycgNo = '';
    this.mobileNumber = '';
    this.phoneNumber = '';
    this.phoneMobileNumber = '';
    this.gndrCd = '';
    this.reprDist = '';

    this.userSttsCd = '';
    this.ycgMbrNo = 0;
    this.mbrId = '';
    this.mbrNm = '';
    this.discCode = '';
    this.workerNm = '';
    this.examTrm = 0;
    this.userDesc = '';
    this.mbrLvlCd = '';
    this.dtlAddr = '';
    this.roadNoAddr = '';
    this.lotNoAddr = '';
    this.zipCode = '';
    this.rentlOffCdArp = '';
    this.celPhMdl = '';
    this.phNoMdl = '';
    this.brthYmd = '';
    this.brthYmd2 = '';
    this.userId = '';
    this.userNm = '';
    this.userYn = 'Y';
    this.depoYmd = "";
    this.freeAmt = 0;
    this.unfreeAmt = 0;
    this.depoAmt = 0;
    this.depoNm = "";
    this.payMethCd = "";
    this.outAmt = 0;

  }

  public searchValid = {
    userNm: ValidUtil.maxLength(300),
    phoneMobileNumber: ValidUtil.maxLength(300),
    brthYmd: ValidUtil.maxLength(300),
    gndrCd: ValidUtil.maxLength(300),
    reprYmd: ValidUtil.maxLength(300),
    reprRp: ValidUtil.maxLength(300),
  };

  public inputValid = {
    mchnId: [ValidUtil.required],
    mobileNumber: ValidUtil.telNumber, 
    phoneNumber: ValidUtil.telNumber,
    reprYmd: [ValidUtil.required, ValidUtil.maxLength(300)],
  };
}
