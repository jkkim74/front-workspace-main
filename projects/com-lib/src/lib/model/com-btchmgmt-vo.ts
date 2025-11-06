import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

export class ComBtchmgmtVo extends DefaultVo  {
  /**   !==배치실행ID==! */
  public batchOpertId: string;
  /**   !==배치실행명==! */
  public batchOpertNm:string;
  /**   !==배치프로그램==! */
  public batchProgrm:string;

  /**   !==배치스케줄ID==! */
  public batchSchdulId: string;
  /**   !==실행시작시간==! */
  public executBeginTime:string;
  /**   !==실행종료시간==! */
  public executEndTime:string;

  /**   !==파라미터==! */
  public paramtr: string;
  /**   !==배치결과ID==! */
  public batchResultId: string;
  /**   !==상태==! */
  public sttus: string;
  /**   !==상태명==! */
  public sttusNm:string;
  /**   !==결과==! */
  public result:string;
  /**   !==에러정보==! */
  public errorInfo:string;

  /**   !==최종변경자ID==! */
  public lastUpdusrId:string;
  /**   !==최종변경일시==! */
  public lastUpdusrPnttm:string;
  /**   !==최초등록자ID==! */
  public frstRegisterId:string;
  /**   !==최초등록일시==! */
  public frstRegisterPnttm:string;
  
  /** 체크박스 */
  public chkSel: boolean;
  /** 최초체크 */
  public frstChk: string;
  /** inputCds */
  public inputCds: string;

  constructor(){
    super();

    this.batchResultId = '';
    this.batchSchdulId = '';
    this.batchOpertId = '';
    this.paramtr = '';
    this.sttus = '';

    this.executBeginTime = '';
    this.executEndTime = '';
    this.lastUpdusrId = '';
    this.lastUpdusrPnttm = '';
    this.frstRegisterId = '';

    this.frstRegisterPnttm = '';
    this.errorInfo = '';
    this.batchOpertNm = '';
    this.batchProgrm = '';
    this.sttusNm = '';
    this.result = '';

    this.chkSel = false;
    this.frstChk = 'on';
    this.inputCds = '';
  }
  public searchValid = {
  };

  public registerValid = {
  };
}
