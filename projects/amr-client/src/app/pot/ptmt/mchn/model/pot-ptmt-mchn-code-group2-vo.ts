import { CmmUploadInf } from 'cmm-lib';
import { DefaultVo } from 'cmm-lib';
import { ItemInf } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
 * 게시판 조회 Vo
 *
 * jsj
 */
export class PotPtmtMchnCdGrp2Vo extends DefaultVo {

  public groupFstCd: string;
  public groupSndCd: string;

  
  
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
      this.groupSndCd = '';
  
  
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
