import { CmmUploadInf } from 'cmm-lib';
import { DefaultVo } from 'cmm-lib';
import { ItemInf } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
 * 게시판 조회 Vo
 *
 * jsj
 */
export class PotRtmtReceAllVo extends DefaultVo {

  public selectRcecList: string;
  public selectRcecListTodayOut: string;
  public selectRcecListTomorrowOut: string;
  public selectRcecListAfterTomorrowOut: string;
  public selectRcecListShipping: string;
  public selectRcecListTodayIn: string;
  public selectRcecListYesterdayNonOut: string;
  public selectRcecListYesterdayNonIn: string;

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
    this.selectRcecList = '0';
    this.selectRcecListTodayOut = '0';
    this.selectRcecListTomorrowOut = '0';
    this.selectRcecListAfterTomorrowOut = '0';
    this.selectRcecListShipping = '0';
    this.selectRcecListTodayIn = '0';
    this.selectRcecListYesterdayNonOut = '0';
    this.selectRcecListYesterdayNonIn = '0';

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
