import { CmmUploadInf } from 'cmm-lib';
import { DefaultVo } from 'cmm-lib';
import { ItemInf } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
 * 게시판 조회 Vo
 *
 * jsj
 */
export class PotPtmtMaintVo extends DefaultVo {

    public maintId: number;
    public mchnId: number;
    public maintFromYmd: string;
    public maintToYmd: string;
    public comments: string;

  
  
    /** 최초등록자ID **/
    public frstRegstId: string;
    /** 최초등록일시 **/
    public frstRgsrDttm: string;
    /** 최종변경자ID **/
    public lastChprId: string;
    /** 최종변경일시 **/
    public lastChgDttm: string;

  /** 첨부파일 목록 */
  public fileList: CmmUploadInf[];
  
  
    constructor(){
      super();
  
      this.maintId = 0;
      this.mchnId = 0;
      this.maintFromYmd = '';
      this.maintToYmd = '';
      this.comments = '';


  
  
      this.frstRegstId = '';
      this.frstRgsrDttm = '';
      this.lastChprId = '';
      this.lastChgDttm = '';
      this.fileList = [];
    }
  
    public searchValid = {
    };
  
    public inputValid = {
      maintFromYmd: [ValidUtil.required, ValidUtil.maxLength(300)],
      maintToYmd: [ValidUtil.required, ValidUtil.maxLength(300)]
    };
}
