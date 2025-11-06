import { CmmUploadInf } from 'cmm-lib';
import { DefaultVo } from 'cmm-lib';
import { ItemInf } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
 * 게시판 조회 Vo
 *
 * jsj
 */
export class PotPtmtMchnVo extends DefaultVo {

  public mchnId: number = 0;
  public mchnCd: string = '';
  public rentlOffCd: string = '';
  public mchnIdntNo: string = '';
  public mchnStsCd: string = '';
  public disposalDt: any = '';
  public mchnGrpNm: string = '';
  public mchnHp: string = '';
  public mchnDtlNm: string = '';
  public spptGovCd: string = '';
  public spptBizCd: string = '';
  public spptBizDtl: string = '';
  public purchsYmd: string = '';
  public purchsAmt: number = 0;
  public govSpptRate: number = 0;
  public prvSpptRate: number = 0;
  public ctySpptRate: number = 0;
  public etcRate: number = 0;
  public smplDesc: string = '';
  public picFilepath: string = '';
  public picFilepath1: string = '';
  public picFilepath2: string = '';
  public usgAidCd: string = '';
  public rentlTpCd: string = '';
  public womFrndYn: string = '';
  public usgTpCd: string = '';
  public wrkTpCd: string = '';
  public spptCrps: string = '';
  public pwrSrcCd: string = '';
  public leglTrm: number = 0;
  public drblTrm: number = 0;
  public oprtTpCd: string = '';
  public rsvsTpCd: string = '';
  public rentlAmt: number = 0;
  public wrkPerHr: number = 0;
  public wrkAgntAmt: number = 0;
  public maxDlyWrk: number = 0;
  public wrkUnit: string = '';
  public dlyRentlCnt: number = 0;
  public maxRentlCnt: number = 0;
  public examTrm: number = 0;
  public cntnRentlCnt: number = 0;
  public insrSbjtCd: string = '';
  public insrSbjtStrYmd: string ='';
  public insrSbjtEndYmd: string ='';
  public trnSbjtYn: string = '';
  public trnCrsNm: string = '';
  public certiNm: string = '';
  public satRentlYn: string = '';
  public sunRentlYn: string = '';
  public holiRentlYn: string = '';
  public nongcallId: string = '';
  public instlYmd: string = '';
  public amdNm: string = '';
  public workNm: string = '';
  public formNm: string = '';
  public amdType: string = '';
  public companyNm: string = '';
  public purchsY: number =0;
  public delYn: string = '';
  public useYn: string = '';
  public dutyFreeFuel: string = '';
  public pndYn: String = 'N';
  public dlvryYn: String = 'N';

  public longgrpTpCd: string = '';
  public longgrpNm: string = '';
  public longStrYmd: string = '';
  public longEndYmd: string = '';
  public longgrpReptNm: string = '';
  public longgrpTel: string = '';
  public longgrpBizNo: string = '';
  public longgrpZip: string = '';
  public longgrpAddr: string = '';

  public zipCode: string = '';
  public lotNoAddr: string = '';

  public searchWork: string;
  public searchGroup: string;
  public searchTotal: string;

  public amdCd: string = '';
  public workCd: string = '';
  public briefNm : string = '';
  public reptPhNo : string = '';

  public longgrpRentlAmt: number = 0;
  public countdlyRentlCnt: number = 0;
  public sumdlyRentlCnt: number = 0;

  public groupFstNm: String = '';
  public groupSndNm: String = '';
  
  
    /** 최초등록자ID **/
    public frstRegstId: string;
    /** 최초등록일시 **/
    public frstRgsrDttm: string;
    /** 최종변경자ID **/
    public lastChprId: string;
    /** 최종변경일시 **/
    public lastChgDttm: string;
    mdpnId: any;
    mdpnNm: any;

  /** 첨부파일 목록 */
  public fileList: CmmUploadInf[];
  public fileList1: CmmUploadInf[];
  public fileList2: CmmUploadInf[];
  
  
    constructor(){
      super();
  
      // this.ntarSrno = 0;
      // this.mchnId = 0;
      // this.mchnCd = '';
      // this.amdNm = '';
      // this.workNm = '';
      // this.mchnGrpNm = '';
      // this.mchnDtlNm = '';
      // this.companyNm = '';
      // this.mchnStsCd = '';
      // this.rentlOffCd = '';
      // this.usgTpCd = '';
      // this.oprtTpCd = '';
      // this.rsvsTpCd = '';
      // this.rentlAmt = '';
      // this.wrkAgntAmt = '';
      // this.wrkUnit = '';
      // this.wrkPerHr = '';
      // this.maxRentlCnt = '';
      // this.examTrm = '';
      // this.satRentlYn = '';
      // this.sunRentlYn = '';
      // this.spptGovCd = '';
      // this.spptBizCd = '';
      // this.spptBizDtl = '';
      // this.purchsYmd = '';
      // this.purchsAmt = '';
      // this.govSpptRate = '';
      // this.prvSpptRate = '';
      // this.ctySpptRate = '';
      // this.rentlTpCd = '';
      // this.womFrndFlag = '';
      // this.wrkTpVd = '';
      // this.spptCrps = '';
      // this.leglTrm = '';
      // this.drblTrm = '';
      // this.mchnIdntNo = '';
      // this.etcRate = '';
      // this.formNm = '';
      // this.amdType = '';



      this.searchWork = '';
      this.searchGroup = '';
      this.searchTotal = '';
  
      this.frstRegstId = '';
      this.frstRgsrDttm = '';
      this.lastChprId = '';
      this.lastChgDttm = '';
      this.fileList = [];
      this.fileList1 = [];
      this.fileList2 = [];
    }
  
    public searchValid = {
      amdNm: ValidUtil.maxLength(300),
      workNm: ValidUtil.maxLength(300),
      mchnGrpNm: ValidUtil.maxLength(300),
      mchnDtlNm: ValidUtil.maxLength(300),
      rentlOffCd: ValidUtil.maxLength(300),
      mchnStsCd: ValidUtil.maxLength(300),
    };
  
    public inputValid = {
      mchnCd: [ValidUtil.required, ValidUtil.maxLength(300)],
      mchnDtlNm: [ValidUtil.required, ValidUtil.maxLength(300)],
      mchnGrpNm: [ValidUtil.required, ValidUtil.maxLength(300)],
      mchnIdntNo: [ValidUtil.required, ValidUtil.maxLength(300)],
      nongcallId: [ValidUtil.nognCallNumber],
      longgrpBizNo: [ValidUtil.bizNumber, ValidUtil.maxLength(12)],
      longgrpTel: ValidUtil.telNumber,
    };
}
