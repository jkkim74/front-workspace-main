import { CmmUploadInf } from 'cmm-lib';
import { DefaultVo } from 'cmm-lib';
import { ItemInf } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
 * 게시판 조회 Vo
 *
 * jsj
 */
export class PotPtmtRepaVo extends DefaultVo {
    
    public reprRcptId: number;
    public mchnId: string;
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
    public etcPartsAmt: number;
    public reprAmt: number;
    public etcPartsCntns : string;
    public sumAmt : number;
  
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
  
      this.reprRcptId = 0;
      this.mchnId = '';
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
      this.etcPartsAmt = 0;
      this.reprAmt = 0;
      this.etcPartsCntns = '';
      this.sumAmt = 0;
    
    }
  
    public searchValid = {
      amdNm: ValidUtil.maxLength(300),
      workNm: ValidUtil.maxLength(300),
      mchnGrpNm: ValidUtil.maxLength(300),
      mchnDtlNm: ValidUtil.maxLength(300),
      reprYmd: ValidUtil.maxLength(300),
      reprRp: ValidUtil.maxLength(300),
  };
  
  public inputValid = {
    mchnId: [ValidUtil.required],
    reprYmd: [ValidUtil.required, ValidUtil.maxLength(300)],
    };
}
