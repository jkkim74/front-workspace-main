import { CmmUploadInf } from 'cmm-lib';
import { DefaultVo } from 'cmm-lib';
import { ItemInf } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
 * 게시판 조회 Vo
 *
 * jsj
 */
export class PotPtmtMchnCdVo extends DefaultVo {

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
  public remarks: string;

  
  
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
      this.remarks = '';
  
  
      this.frstRegstId = '';
      this.frstRgsrDttm = '';
      this.lastChprId = '';
      this.lastChgDttm = '';
    }
  
    public searchValid = {
      amdNm: ValidUtil.maxLength(300),
      formNm: ValidUtil.maxLength(300),
      workNm: ValidUtil.maxLength(300),
      companyNm: ValidUtil.maxLength(300),
      amdType: ValidUtil.maxLength(300),
    };
  
    public inputValid = {
      workNm: [ValidUtil.required, ValidUtil.maxLength(300)]
    };
}
