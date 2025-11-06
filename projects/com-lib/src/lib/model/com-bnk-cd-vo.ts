import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

export class ComBnkCdVo extends DefaultVo {
  /** 은행코드 */
  public bnkCd: string;
  /** 은행명 */
  public bnkNm: string;
  /** !== 은행구분코드 ==! */
  public bnkTpCd: string;
  /** !== 은행구분코드명 ==! */
  public bnkTpNm: string;
  /** !== 은행약어명 ==! */
  public bnkAbrtNm: string;
  /** 삭제여부 */
  public delYn: string;
  /** 최초등록자ID */
  public frstRegstId: string;
  /** 최초등록일시시작 */
  // public frstRgsrDttmFrom: string;
  /** 최초등록일시종료 */
  // public frstRgsrDttmTo: string;
  /** 최초등록일시 */
  public frstRgsrDttm: string;
  /** 최종변경자ID */
  public lastChprId: string;
  /** 최종변경일시시작 */
  // public lastChgDttmFrom: string;
  /** 최종변경일시종료 */
  // public lastChgDttmTo: string;
  /** 최종변경일시 */
  public lastChgDttm: string;
  /** locale */
  public locale: string;

  constructor(){
    super();

    this.bnkCd = '';
    this.bnkNm = '';
    this.bnkTpNm = '';
    this.bnkTpCd = '';
    this.bnkAbrtNm = '';
    this.delYn = '';
    this.frstRegstId = '';
    // this.frstRgsrDttmFrom = '';
    // this.frstRgsrDttmTo = '';
    this.frstRgsrDttm = '';
    this.lastChprId = '';
    // this.lastChgDttmFrom = '';
    // this.lastChgDttmTo = '';
    this.lastChgDttm = '';
    this.locale = '';
  }

  public searchValid = {
    bnkCd: ValidUtil.maxLength(4),
    bnkNm: ValidUtil.maxLength(75),
    delYn: ValidUtil.maxLength(1),
    frstRegstId: ValidUtil.maxLength(17),
    frstRgsrDttm: ValidUtil.maxLength(11),
    lastChprId: ValidUtil.maxLength(17),
    lastChgDttm: ValidUtil.maxLength(11)
  };

  public inputValid = {
    bnkCd: [ValidUtil.required, ValidUtil.maxLength(4)],
    bnkNm: ValidUtil.maxLength(75),
    delYn: [ValidUtil.required, ValidUtil.maxLength(1)],
    frstRegstId: [ValidUtil.required, ValidUtil.maxLength(17)],
    frstRgsrDttm: [ValidUtil.required, ValidUtil.maxLength(11)],
    lastChprId: [ValidUtil.required, ValidUtil.maxLength(17)],
    lastChgDttm: [ValidUtil.required, ValidUtil.maxLength(11)]
  };
}
