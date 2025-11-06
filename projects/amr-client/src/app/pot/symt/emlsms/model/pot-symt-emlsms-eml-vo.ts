import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

export class PotSymtEmlSmsEmlVo extends DefaultVo {

  /** 업무분류코드(조회) */
  public searBsopClsfCd: string;
  /** 수신자ID(조회) */
  public searRcvrId: string;
  /** 메일제목(조회) */
  public searEmlTtle: string;
  /** 발송일시(시작 조회) */
  public searSndrDttmStrt: string;
  /** 발송일시(시작 조회) */
  public searSndrDttmEnd: string;
  /** 메일상태(조회) */
  public searEmlSttsCd: string;
  /** 메일ID */
  public emlId: string;
  /** 업무분류코드 */
  public bsopClsfCd: string;
  /** 발송자ID */
  public sndrId: string;
  /** 발송자이메일 */
  public sndrEml: string;
  /** 발송일시 */
  public sndrDttm: string;
  /** 수신자ID */
  public rcvrId: string;
  /** 수신자이메일 */
  public rcvrEml: string;
  /**  메일제목 */
  public emlTtle: string;
  /** 메일내용 */
  public emlCn: string;
  /** 메일상태코드 */
  public emlSttsCd: string;
  /** 메일상태코드 명 */
  public emlSttsCdNm: string;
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

  constructor(){
    super();
    this.searBsopClsfCd = '';
    this.searRcvrId = '';
    this.searEmlTtle = '';
    this.searSndrDttmStrt = '';
    this.searSndrDttmEnd = '';
    this.searEmlSttsCd = '';
    this.emlId = '';
    this.bsopClsfCd = '';
    this.sndrId = '';
    this.sndrEml = '';
    this.sndrDttm = '';
    this.rcvrId = '';
    this.rcvrEml = '';
    this.emlTtle = '';
    this.emlCn = '';
    this.emlSttsCd = '';
    this.delYn = '';
    this.frstRegstId = '';
    this.frstRgsrDttm = '';
    this.lastChprId = '';
    this.lastChgDttm = '';
  }

  public searchValid = {
    searSndrDttmStrt: ValidUtil.required,
    searSndrDttmEnd: ValidUtil.required,
    searRcvrId: [ ValidUtil.maxLength(50) ],
    searEmlTtle: [ ValidUtil.maxLength(300) ]
  };

}
