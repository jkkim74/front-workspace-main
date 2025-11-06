import { CmmUploadInf } from 'cmm-lib';
import { DefaultVo } from 'cmm-lib';
import { ItemInf } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
 * 게시판 조회 Vo
 *
 * jsj
 */
export class PotPtmtMchnCdWorkVo extends DefaultVo {

  public amdCd: string;
  public workCd: string;
  public formCd: string;
  public formNm: string;
  public amdType: string;

  
  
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
  
      // this.ntarSrno = 0;

      this.amdCd = '';
      this.workCd = '';
      this.formCd = '';
      this.formNm = '';
      this.amdType = '';
  
  
      this.frstRegstId = '';
      this.frstRgsrDttm = '';
      this.lastChprId = '';
      this.lastChgDttm = '';
    }
  
    public searchValid = {
    };
  
    public inputValid = {
      workNm: [ValidUtil.required, ValidUtil.maxLength(300)]
    };
}
