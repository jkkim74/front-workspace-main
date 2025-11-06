import { CmmUploadInf } from 'cmm-lib';
import { DefaultVo } from 'cmm-lib';
import { ItemInf } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';


export class PotSymtLogVo extends DefaultVo {

  public logId: number;
  public rentlOffCd: string;
  public logType: string;
  public userId: string;
  public rcptType: string;
  public comment: string;
  public delYn: string;
  public memo: string;


  /** 최초등록자ID **/
  public frstRegstId: string;
  /** 최초등록일시 **/
  public frstTegstDttm: string;
  /** 최종변경자ID **/
  public lastChprId: string;
  /** 최종변경일시 **/
  public lastChgDttm: string;


  constructor(){
    super();

    this.logId = 0;
    this.rentlOffCd = '';
    this.logType = '';
    this.userId = '';
    this.rcptType = '';
    this.rcptType = '';
    this.comment = '';
    this.delYn = '';
    this.memo = '';


    this.frstRegstId = '';
    this.frstTegstDttm = '';
    this.lastChprId = '';
    this.lastChgDttm = '';
  }

  public searchValid = {
    rcvrCell: ValidUtil.isNumber,
  };

  public inputValid = {
    rcvrCell: [ValidUtil.required, ValidUtil.telNumber],
    rcvrCn: [ValidUtil.required],
  };
}
