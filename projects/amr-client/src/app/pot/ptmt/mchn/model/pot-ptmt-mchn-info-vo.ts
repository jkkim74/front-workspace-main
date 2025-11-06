import { CmmUploadInf } from 'cmm-lib';
import { DefaultVo } from 'cmm-lib';
import { ItemInf } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
 * 게시판 조회 Vo
 *
 * jsj
 */
export class PotPtmtMchnInfoVo extends DefaultVo {

    public mchnId: number;
    public rentlOffCd: string;
    public mchnCd: string;
    
    public workCd: string;
    public amdNm: string;
    public mchnStsCd: string;
    public mchnGrpNm: string;
    public mchnDtlNm: string;
    public spptGovCd: string;
    public workNm: string;
    public companyNm: string;
    public usgTpCd: string;
    public oprtTpCd: string;
    public rsvsTpCd: string;
    public rentlAmt: string;
    public wrkAgntAmt: string;
    public wrkUnit: string;
    public wrkPerHr: string;
    public maxRentlCnt: string;
    public examTrm: string;
    public satRentlYn: string;
    public sunRentlYn: string;
    public spptBizCd: string;
    public spptBizDtl: string;
    public purchsYmd: string;
    public purchsAmt: string;
    public govSpptRate: string;
    public prvSpptRete: string;
    public ctySpptRate: string;
    public rentlTpCd: string;
    public womFrndFlag: string;
    public wrkTpVd: string;
    public spptCrps: string;
    public leglTrm: string;
    public drblTrm: string;
    public mchnIdntNo: string;
    public etcReate: string;


  
  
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
  zipCode: any;
  
  
    constructor(){
      super();
  
      // this.ntarSrno = 0;
      this.mchnId = 0;
      this.rentlOffCd = '';
      this.workCd = '';
      this.amdNm = '';
      this.mchnStsCd = '';
      this.mchnGrpNm = '';
      this.mchnDtlNm = '';
      this.spptGovCd = '';
      this.mchnCd = '';
      this.workNm = '';
      this.companyNm = '';
      this.usgTpCd = '';
      this.oprtTpCd = '';
      this.rsvsTpCd = '';
      this.rentlAmt = '';
      this.wrkAgntAmt = '';
      this.wrkUnit = '';
      this.wrkPerHr = '';
      this.maxRentlCnt = '';
      this.examTrm = '';
      this.satRentlYn = '';
      this.sunRentlYn = '';
      this.spptBizCd = '';
      this.spptBizDtl = '';
      this.purchsYmd = '';
      this.purchsAmt = '';
      this.govSpptRate = '';
      this.prvSpptRete = '';
      this.ctySpptRate = '';
      this.rentlTpCd = '';
      this.womFrndFlag = '';
      this.wrkTpVd = '';
      this.spptCrps = '';
      this.leglTrm = '';
      this.drblTrm = '';
      this.mchnIdntNo = '';
      this.etcReate = '';


  
  
      this.frstRegstId = '';
      this.frstRgsrDttm = '';
      this.lastChprId = '';
      this.lastChgDttm = '';
    }
  
    public searchValid = {
      amdNm: ValidUtil.maxLength(300),
    };
  
    public inputValid = {
      amdNm: [ValidUtil.required, ValidUtil.maxLength(300)]
    };
}
