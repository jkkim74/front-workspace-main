import { CmmUploadInf } from 'cmm-lib';
import { DefaultVo } from 'cmm-lib';
import { ItemInf } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
 * 게시판 조회 Vo
 *
 * jsj
 */
export class PotRtmtReceMaintDayVo extends DefaultVo {

  public dt: string;
  public type: string;
  public mchnId: string;
  public fromDay: string;
  public toDay: string;
  public comments: string;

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
    this.dt = '';
    this.type = '';
    this.mchnId = '';
    this.fromDay = '';
    this.toDay = '';
    this.comments = '';

    this.frstRegstId = '';
    this.frstRgsrDttm = '';
    this.lastChprId = '';
    this.lastChgDttm = '';
  }

  public searchValid = {
  };

  public inputValid = {
  };
}
