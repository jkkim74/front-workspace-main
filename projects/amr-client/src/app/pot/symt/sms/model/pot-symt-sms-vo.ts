import { CmmUploadInf } from 'cmm-lib';
import { DefaultVo } from 'cmm-lib';
import { ItemInf } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';


export class PotSymtSmsVo extends DefaultVo {

  public smsId: number;
  public sndrId: string;
  public sndrDt: string;
  public rcvrCell: string;
  public rcvrCn: string;
  public autoYn: string;
  public rcptUsrId: string;
  public delYn: string;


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

    this.smsId = 0;
    this.sndrId = '';
    this.sndrDt = '';
    this.rcvrCell = '';
    this.rcvrCn = '';
    this.autoYn = '';
    this.rcptUsrId = '';
    this.delYn = '';


    this.frstRegstId = '';
    this.frstRgsrDttm = '';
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
