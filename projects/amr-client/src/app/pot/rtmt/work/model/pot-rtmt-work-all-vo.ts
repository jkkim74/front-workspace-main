import { CmmUploadInf } from 'cmm-lib';
import { DefaultVo } from 'cmm-lib';
import { ItemInf } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
 * 게시판 조회 Vo
 *
 * jsj
 */
export class PotRtmtWorkAllVo extends DefaultVo {

  public selectWorkList: string;
  public selectWorkListTodayOut: string;
  public selectWorkListTomorrowOut: string;
  public selectWorkListAfterTomorrowOut: string;
  public selectWorkListShipping: string;
  public selectWorkListTodayIn: string;
  public selectWorkListYesterdayNonOut: string;
  public selectWorkListYesterdayNonIn: string;

  /** 최초등록자ID **/
  public frstRegstId: string;
  /** 최초등록일시 **/
  public frstRgsrDttm: string;
  /** 최종변경자ID **/
  public lastChprId: string;
  /** 최종변경일시 **/
  public lastChgDttm: string;

  constructor() {
    super();
    this.selectWorkList = '0';
    this.selectWorkListTodayOut = '0';
    this.selectWorkListTomorrowOut = '0';
    this.selectWorkListAfterTomorrowOut = '0';
    this.selectWorkListShipping = '0';
    this.selectWorkListTodayIn = '0';
    this.selectWorkListYesterdayNonOut = '0';
    this.selectWorkListYesterdayNonIn = '0';

    this.frstRegstId = '';
    this.frstRgsrDttm = '';
    this.lastChprId = '';
    this.lastChgDttm = '';
  }

  public searchValid = {
    mbrNm: ValidUtil.maxLength(300),
    mbrId: ValidUtil.maxLength(300),
    celPhLst: ValidUtil.maxLength(300),
    rentlOffCd: ValidUtil.maxLength(300),
    odrStsCd: ValidUtil.maxLength(300),
  };

  public inputValid = {
    agncyNm: [ValidUtil.required, ValidUtil.maxLength(300)]
  };
}
