import { CmmLangVo, DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

export class PotMsglblMsgVo extends DefaultVo {

  /** 메시지 아이디(조회) */
  public searMsgId: string;
  /** 메시지 명(조회) */
  public searMsgNm: string;
  /** 메시지 아이디 */
  public msgId: string;
  /** 메시지 명 */
  public msgNm: string;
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
  /** 언어목록 */
  public langList: Array<CmmLangVo>;

  constructor(){
    super();

    this.searMsgId = '';
    this.searMsgNm = '';
    this.msgId = '';
    this.langCd = '';
    this.msgNm = '';
    this.useYn = '';
    this.delYn = '';
    this.frstRgsrDttm = '';
    this.frstRegstId = '';
    this.lastChgDttm = '';
    this.lastChprId = '';

    this.langList = new Array<CmmLangVo>();
  }

  public searchValid = {
    searMsgId: [ ValidUtil.maxLength(9)],
    searMsgNm: ValidUtil.maxLength(3000)
  };

  public registerValid = {
    useYn: [ValidUtil.required]
  };
}
