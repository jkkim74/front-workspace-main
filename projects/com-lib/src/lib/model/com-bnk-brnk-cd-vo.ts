import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

export class ComBnkBrnkCdVo extends DefaultVo {
  /** 은행코드 */
  public bnkCd: string;
  /** 은행명 */
  public bnkNm: string;
  /** 은행지점코드 */
  public bnkBrnkCd: string;
  /** 은행지점명 */
  public bnkBrnkNm: string;
  /** 은행지점전화번호 */
  public bnkBrnkTlphNo: string;
  /** 은행지점팩스번호 */
  public bnkBrnkFaxNo: string;
  /** 은행지점주소명 */
  public bnkBrnkAddrNm: string;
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
  /** 최초 여부 */
  public firstChk: boolean;
  /** locale */
  public locale: string;

  constructor(){
    super();

    this.bnkNm = '';
    this.bnkCd = '';
    this.bnkBrnkNm = '';
    this.bnkBrnkCd = '';
    this.bnkBrnkNm = '';
    this.bnkBrnkTlphNo = '';
    this.bnkBrnkFaxNo = '';
    this.bnkBrnkAddrNm = '';
    this.delYn = '';
    this.frstRegstId = '';
    // this.frstRgsrDttmFrom = '';
    // this.frstRgsrDttmTo = '';
    this.frstRgsrDttm = '';
    this.lastChprId = '';
    // this.lastChgDttmFrom = '';
    // this.lastChgDttmTo = '';
    this.lastChgDttm = '';
    this.firstChk = false;
    this.locale = '';
  }

  public searchValid = {
    bnkCd: ValidUtil.maxLength(4),
    bnkBrnkCd: ValidUtil.maxLength(6),
    bnkBrnkNm: ValidUtil.maxLength(75),
    bnkBrnkTlphNo: ValidUtil.maxLength(60),
    bnkBrnkFaxNo: ValidUtil.maxLength(60),
    bnkBrnkAddrNm: ValidUtil.maxLength(250),
    delYn: ValidUtil.maxLength(1),
    frstRegstId: ValidUtil.maxLength(17),
    frstRgsrDttm: ValidUtil.maxLength(11),
    lastChprId: ValidUtil.maxLength(17),
    lastChgDttm: ValidUtil.maxLength(11)
  };

  public inputValid = {
    bnkCd: [ValidUtil.required, ValidUtil.maxLength(4)],
    bnkBrnkCd: [ValidUtil.required, ValidUtil.maxLength(6)],
    bnkBrnkNm: ValidUtil.maxLength(75),
    bnkBrnkTlphNo: ValidUtil.maxLength(60),
    bnkBrnkFaxNo: ValidUtil.maxLength(60),
    bnkBrnkAddrNm: ValidUtil.maxLength(250),
    delYn: [ValidUtil.required, ValidUtil.maxLength(1)],
    frstRegstId: [ValidUtil.required, ValidUtil.maxLength(17)],
    frstRgsrDttm: [ValidUtil.required, ValidUtil.maxLength(11)],
    lastChprId: [ValidUtil.required, ValidUtil.maxLength(17)],
    lastChgDttm: [ValidUtil.required, ValidUtil.maxLength(11)]
  };
}
