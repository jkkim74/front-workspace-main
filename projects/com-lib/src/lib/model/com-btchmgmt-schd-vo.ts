import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

export class ComBtchmgmtSchdVo extends DefaultVo{
  /**   !==배치 작업명==! */
  public batchOpertId: string;
  /**   !==배치실행자명==! */
  public batchOpertNm: string;
  /**   !==배치프로그램==! */
  public batchProgrm: string;
  /**   !==배치시스템ID==! */
  public batchSystemId: string;

  /**   !==스케줄id==! */
  public batchSchdulId: string;
  
  /**   !==실행주기==! */
  public executCycle: string;
  /**   !==실행주기명==! */
  public executCycleNm: string;
  /**   !==실행주기 일==! */
  public executSchdulDe: string;
  /**   !==실행 스케줄 시==! */
  public executSchdulHour: string;
  /**   !==실행 스케줄 분==! */
  public executSchdulMnt: string;
  /**   !==실행 스케줄 초==! */
  public executSchdulSecnd: string;
  /**   !==실행 스케줄==! */
  public executSchdulDfkSes: string[];

  /**   !==최종변경자ID==! */
  public lastUpdusrId: string;
  /**   !==최종변경일시==! */
  public lastUpdusrPnttm: string;
  /**   !==최초등록자ID==! */
  public frstRegisterId: string;
  /**   !==최초등록일시==! */
  public frstRegisterPnttm: string;
  
  /**   !==파라미터==! */
  public paramtr: string;
  /**   !==실행스케줄==! */
  public executSchdul: string;
  /**   !==실행스케줄명==! */
  public exeSchNm: string;
  /**   !==결과==! */
  public result:string;

  public useYn: string;
  public limitHour: string;

  constructor(){
    super();
    this.batchSchdulId = '';
    this.batchOpertId = '';
    this.executCycle = '';
    this.executSchdulDe = '';
    this.executSchdulHour = '';
    this.executSchdulMnt = '';
    this.executSchdulSecnd = '';
    this.executSchdulDfkSes = [];
    this.lastUpdusrId = '';
    this.lastUpdusrPnttm = '';
    this.frstRegisterId = '';
    this.frstRegisterPnttm = '';
    this.batchOpertNm = '';
    this.batchProgrm = '';
    this.paramtr = '';
    this.executCycleNm = '';
    this.executSchdul = '';
    this.result = '';
    this.exeSchNm = '';
    this.batchSystemId = '';
    this.useYn = '';
    this.limitHour = '';
  }

  public searchValid = {

  };

  public registerValid = {
    /* executSchdulSecnd : [ValidUtil.maxLength(4), ValidUtil.isNumber],
    executSchdulHour : [ValidUtil.maxLength(2), ValidUtil.isNumber],
    executSchdulMnt : [ValidUtil.maxLength(2), ValidUtil.isNumber] */
  };

}
