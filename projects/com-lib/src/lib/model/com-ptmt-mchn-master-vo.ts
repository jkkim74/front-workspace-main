import { CmmUploadInf } from 'cmm-lib';
import { DefaultVo } from 'cmm-lib';
import { ItemInf } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
 * 게시판 조회 Vo
 *
 * jsj
 */
export class ComPtmtMchnMasterVo extends DefaultVo {

  public mchnId: number;
  public mchnCd: string;
  public rentlOffCd: string;
  public mchnIdntNo: string;
  public mchnStsCd: string;
  public mchnGrpNm: string;
  public mchnDtlNm: string;
  public spptBizDtl: string;
  public amdNm: string;
  public workNm: string;
  public formNm: string;
  public companyNm: string;
  public amdType: string;
  public rentlTpCd: string;


  constructor() {
    super();
    this.mchnId = 0;
    this.mchnCd = '';
    this.rentlOffCd = '';
    this.mchnIdntNo = '';
    this.mchnStsCd = '';
    this.mchnGrpNm = '';
    this.mchnDtlNm = '';
    this.spptBizDtl = '';
    this.amdNm = '';
    this.workNm = '';
    this.formNm = '';
    this.companyNm = '';
    this.amdType = '';
    this.rentlTpCd = '';
  }

  public searchValid = {
    amdNm: ValidUtil.maxLength(300),
    workNm: ValidUtil.maxLength(300),
    mchnGrpNm: ValidUtil.maxLength(300),
    mchnDtlNm: ValidUtil.maxLength(300),
    spptBizDtl: ValidUtil.maxLength(300),
    // inOut: ValidUtil.maxLength(300),
  };

  public inputValid = {
    // partsNm: [ValidUtil.required, ValidUtil.maxLength(300)],
    // partsSpec: [ValidUtil.required, ValidUtil.maxLength(300)],
    // trnStrYmd: [ValidUtil.required, ValidUtil.maxLength(300)],
    // trnEndYmd: [ValidUtil.required, ValidUtil.maxLength(300)],
    // trnPlace: [ValidUtil.required, ValidUtil.maxLength(300)],
    // trnSttCd: [ValidUtil.required, ValidUtil.maxLength(300)],
  };
}
