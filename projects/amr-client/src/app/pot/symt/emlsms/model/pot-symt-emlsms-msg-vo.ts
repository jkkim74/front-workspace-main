import { CmmLangVo, DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

export class PotSymtEmlSmsMsgVo extends DefaultVo {

  /** 알림메시지ID(조회) */
  public searNtceMsgId: string;
  /** 알림구분코드(조회) */
  public searNtceTpCd: string;
  /** 업무분류코드(조회) */
  public searBsopClsfCd: string;
  /** 응용분류코드(조회) */
  public searAppClsfCd: string;
  /** 알림메시지명(조회) */
  public searNtceMsgNm: string;
  /** 알림메시지ID(원본) */
  public orgNtceMsgId: string;
  /** 알림메시지ID */
  public ntceMsgId: string;
  /** 알림구분코드 */
  public ntceTpCd: string;
  /** 업무분류코드 */
  public bsopClsfCd: string;
  /** 알림메시지명 */
  public ntceMsgNm: string;
  /** 알림메시지내용 */
  public ntceMsgCn: string;
  /** 사용여부 */
  public useYn: string;
  /** 삭제여부 */
  public delYn: string;
  /** 최초등록자ID */
  public frstRegstId: string;
  /** 최초등록일시 */
  public frstRgsrDttm: string;
  /** 최종변경자ID */
  public lastChprId: string;
  /** 최종변경일시 */
  public lastChgDttm: string;
  /** 응용분류코드 */
  public appClsfCd: string;
  /** 필수수신여부 */
  public esntRcpnYn: string;
  /** 언어목록 */
  public langList: Array<CmmLangVo>;

  constructor(){
    super();
    this.searNtceMsgId = '';
    this.searNtceTpCd = '';
    this.searBsopClsfCd = '';
    this.searNtceMsgNm = '';
    this.searAppClsfCd = '';
    this.orgNtceMsgId = '';
    this.ntceMsgId = '';
    this.ntceTpCd = '';
    this.bsopClsfCd = '';
    this.ntceMsgNm = '';
    this.ntceMsgCn = '';
    this.useYn = '';
    this.delYn = '';
    this.frstRegstId = '';
    this.frstRgsrDttm = '';
    this.lastChprId = '';
    this.lastChgDttm = '';
    this.appClsfCd = '';
    this.esntRcpnYn = '';

    this.langList = new Array<CmmLangVo>();
  }

  public searchValid = {
    searNtceMsgId: [ ValidUtil.maxLength(6) ],
    searNtceMsgNm: [ ValidUtil.maxLength(200) ]
  };

  public registerValid = {
    ntceTpCd:  [ ValidUtil.required ],
    bsopClsfCd: [ ValidUtil.required ],
    ntceMsgNm: [ ValidUtil.required,  ValidUtil.maxLength(200) ],
    esntRcpnYn:  [ ValidUtil.required ]
  };
}
