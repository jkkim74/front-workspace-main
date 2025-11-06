import { CmmUploadInf } from 'cmm-lib';
import { DefaultVo } from 'cmm-lib';
import { ItemInf } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
 * 게시판 조회 Vo
 *
 * jsj
 */
export class PotPtmtGrpMchnCdVo extends DefaultVo {

  public groupFstCd: string;
  public groupFstNm: string;
  public groupSndCd: string;
  public groupSndNm: string;
  public mchnId: number;
  public mchnDtlNm: string;

  
  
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

      this.groupFstCd = '';
      this.groupFstNm = '';
      this.groupSndCd = '';
      this.groupSndNm = '';
      this.mchnId = 0;
      this.mchnDtlNm = '';
  
  
      this.frstRegstId = '';
      this.frstRgsrDttm = '';
      this.lastChprId = '';
      this.lastChgDttm = '';
    }
  
    public searchValid = {
      groupFstNm: ValidUtil.maxLength(300),
      groupSndNm: ValidUtil.maxLength(300),
    };
  
    public inputValid = {
      workNm: [ValidUtil.required, ValidUtil.maxLength(300)]
    };
}
