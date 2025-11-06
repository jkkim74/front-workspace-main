import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

export class DateVo extends DefaultVo {

  public dateinput: string;
  public readOnly: string;
  public minDate: string;
  public maxDate: string;

  public datetime: string;
  public dtSeconds: string;
  public dtMeridian: string;
  public timeinput: string;
  public timeSeconds: string;
  public timeMeridian: string;

  public yearinput: string;
  public quarterinput: string;
  public dateSelect: string;
  public monthSelect: string;
  
  public comnCd: string;
  public comnCdNm: string;
  public cdDesc: string;
  public bsopClsfCd: string;
  public uprComnCd: string;
  public xtrnOfrYn: string;
  public useYn: string;
  public atchFileId: string;
  public frstRgsrDttm: string;
  public frstRegstId: string;
  public lastChgDttm: string;
  public lastChprId: string;

  public chkSel: boolean;

  constructor(){
    super();

    this.dateinput = '';
    this.readOnly = '';
    this.minDate = '';
    this.maxDate = '';

    this.datetime = '';
    this.dtSeconds = '';
    this.dtMeridian = '';
    this.timeinput = '';
    this.timeSeconds = '';
    this.timeMeridian = '';

    this.yearinput = '';
    this.quarterinput = '';
    this.dateSelect = '';
    this.monthSelect = '';

    this.comnCd = '';
    this.comnCdNm = '';
    this.cdDesc = '';
    this.bsopClsfCd = '';
    this.uprComnCd = '';
    this.xtrnOfrYn = '';
    this.useYn = '';
    this.atchFileId = '';
    this.frstRgsrDttm = '';
    this.frstRegstId = '';
    this.lastChgDttm = '';
    this.lastChprId = '';

    this.chkSel = false;
  }

  public inputValid = {
    dateinput: [ValidUtil.required, ValidUtil.isDate]
  };
}
